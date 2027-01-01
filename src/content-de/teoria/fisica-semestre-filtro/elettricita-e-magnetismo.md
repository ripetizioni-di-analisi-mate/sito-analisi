---
titolo: "Elektrizität, Stromkreise und Magnetismus"
sommario: "Von den Ladungsvorzeichen zu Energiebilanzen, von Stromkreisen und Kondensatoren zu magnetischer Kraft und Induktion."
---

## Ladung und Wechselwirkung bei der Wahl des Systems

:::osservazione
Die **elektrische Ladung** ist eine Eigenschaft der Teilchen, aus denen Materie besteht. Es gibt positive und negative Ladungen. Die Protonen im Atomkern sind positiv geladen, die Elektronen in der Atomhülle negativ. Ein Körper ist **elektrisch neutral**, wenn sich seine positiven und negativen Ladungen ausgleichen. Reibt man zwei Materialien aneinander, wechseln einige Elektronen vom einen zum anderen. Das Material, das Elektronen aufnimmt, lädt sich negativ auf, das andere positiv. Die Ladungen sind betragsgleich. Elektrische Ladung kann weder erzeugt noch vernichtet werden. In einem abgeschlossenen System bleibt die Summe aller Ladungen unter Berücksichtigung ihrer Vorzeichen konstant. Das ist der **Satz von der Erhaltung der elektrischen Ladung**.
:::

:::definizione{#coulomb titolo="Ladung und Coulomb-Gesetz"}
Die Ladung wird in Coulombs gemessen (C). Die kleinste Ladung, die frei ist, ist die **Grundladung**, $e\simeq1{,}602\cdot10^{-19}\,\mathrm C$. Das Proton hat Ladung $+e$ und das Elektron $-e$ und die Ladung jedes Körpers ist ein ganzes Vielfaches von $e$. Zwei Ladungen üben eine Kraft auf einander aus. **Coulombs Gesetz** gibt die Größe dieser Kraft für zwei Punktladungen $q_1$ und $q_2$ in Ruhe, in Abstand $r$ in einem Vakuum:
$$
F=k_e\dfrac{|q_1q_2|}{r^2},\qquad k_e=\dfrac{1}{4\pi\varepsilon_0}\simeq8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
Die Kraft wird entlang der Linie, die die beiden Ladungen verbindet, gerichtet. Wie Ladungen abstoßen und gegenteilige Ladungen anziehen.
:::

:::osservazione
Die Kraft ist proportional zum Produkt der Ladungen und umgekehrt proportional zum Quadrat der Entfernung. Wenn eine Ladung verdoppelt, verdoppelt sich die Kraft. Wenn sich die Distanz verdoppelt, wird die Kraft zu einem Viertel. Durch Newtons drittes Gesetz erleben die beiden Ladungen gleiche und entgegengesetzte Kräfte, auch wenn die Ladungen unterschiedlich sind. Zwei Ladungen $2{,}0\,\mu\mathrm C$ und $3{,}0\,\mu\mathrm C$ zu $0{,}30\,\mathrm m$ Fernabweisen mit einer Kraft $F=8{,}99\cdot10^9\cdot\dfrac{2{,}0\cdot10^{-6}\cdot3{,}0\cdot10^{-6}}{0{,}30^2}\simeq0{,}60\,\mathrm N$. In der Berechnung gehen die Ladungen in Coulombs und Entfernungen in Metern. Die Formel gibt die Größe, und der Sinn wird aus den Vorzeichen der Ladungen.

![Zwei gegensätzliche Ladungen und gleiche Anziehungskraft; Vergleich der Kraft in Entfernung r und 2r.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/coulomb-it.svg)

Wenn mehrere Ladungen auf eine Ladung wirken, ist die Gesamtkraft die Vektorsumme der von jedem ausgeübten Kräfte. Jede Kraft wird nach dem Coulomb-Gesetz berechnet und dann werden die Komponenten hinzugefügt. Mit Ladungen in einer Geraden reicht eine Achse aus, und jede Kraft hat das Vorzeichen ihres Sinnes.

Das Gesetz gilt für Punktladungen, d.h. für kleine Ladungen im Vergleich zu der Entfernung, die sie trennt, und für Kugeln mit gleichmäßig verteilter Ladung, die den Abstand zwischen den Zentren nutzen. Werden zwei identische kleine leitende Kugeln mit unterschiedlichen Ladungen in Berührung gebracht, teilt sich die Gesamtladung gleichmäßig zwischen den beiden auf.
:::

## Das elektrische Feld als Eigenschaft des Raums

:::osservazione
Eine Ladung übt Kräfte auf andere Ladungen sogar in der Ferne aus. Um diesen Effekt zu beschreiben, soll die Ladung um sich herum ein **elektrisches Feld** erzeugen, das an jedem Punkt des Raumes vorhanden ist, auch wenn nichts an diesem Punkt ist. Um es zu messen, wird eine kleine Ladung, eine Probeladung genannt, an der Stelle platziert und die Kraft, die sie erlebt, gemessen.
:::

:::definizione{#campo-elettrico titolo="Feld, Überlagerung und Beschleunigung"}
Das elektrische Feld an einem Punkt ist die Kraft, die auf eine Ladung an diesem Punkt platziert, geteilt durch die Ladung selbst, $\vec E=\dfrac{\vec F}{q}$. Es ist ein Vektor. Es hat das Gefühl der Kraft auf eine positive Ladung, und eine negative Ladung erfährt eine Kraft in entgegengesetzter Richtung. Das Feld zu kennen gibt der Kraft auf jede Ladung, $\vec F=q\vec E$. Für eine Punktladung $Q$:
$$
\vec E=k_e\dfrac{Q}{r^2}\hat r,\qquad \vec E_{\mathrm{tot}}=\sum_i\vec E_i,\qquad \vec a=\dfrac{q\vec E}{m}.
$$
Die erste Formel sagt, dass das Feld einer Punktladung mit dem Quadrat der Entfernung abnimmt. Es wird entlang der Geraden durch die Ladung gerichtet, nach außen, wenn $Q$ positiv und nach innen ist, wenn es negativ ist. Das zweite ist das **Superpositionsprinzip**: das Feld mehrerer Ladungen ist die Vektorsumme der Felder jedes einzelnen. Das dritte gibt die Beschleunigung eines Teilchens der Masse $m$ und lädt $q$ im Feld. Das Feld wird in $\mathrm{N/C}$, einer Einheit, die $\mathrm{V/m}$ entspricht, gemessen.
:::

:::osservazione
Das Feld wird durch **Feldlinien** dargestellt, die drei Regeln folgen.

- An jedem Punkt ist die Gerade Tangente auf das Feld.
- Linien hinterlassen positive Ladungen und geben negative ein.
- Wo die Linien dichter sind, ist das Feld intensiver.

Feldlinien geben die Richtung der Kraft und nicht die Bahn einer Ladung an. Die Kraft bestimmt die Beschleunigung, und der Pfad hängt auch von der Anfangsgeschwindigkeit ab.

Ein **gleicher Bereich** hat an allen Punkten den gleichen Wert und die gleiche Richtung. Es wird zwischen zwei parallelen flachen Platten mit entgegengesetzten Ladungen gefunden. Ein Teilchen der Ladung $q$ tritt mit Geschwindigkeit $v_0$ in $x$ Richtung in ein homogenes Feld ein, das entlang $y$ gerichtet ist. Entlang $x$ gibt es keine Kraft und die Bewegung ist einheitlich. Entlang $y$ ist die Kraft $qE$ konstant und die Bewegung wird gleichmäßig beschleunigt:
$$
x=v_0t,\qquad y=\dfrac{qE}{2m}t^2,\qquad y=\dfrac{qE}{2mv_0^2}x^2.
$$
Die Flugbahn ist eine Parabel, wie die eines Körpers, der horizontal in das Gravitationsfeld geworfen wird, mit $\dfrac{qE}{m}$ an Stelle von $g$. Die Zeit, die das Teilchen nimmt, um eine Zone von Länge $L$ zu überqueren, hängt nur von der Bewegung entlang $x$ ab und ist $\dfrac{L}{v_0}$.

![Ein homogenes Feld nach oben; eine positive Ladung geht nach rechts und folgt einer Parabel, die von vertikalen Linien getrennt ist.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/campo-moto-it.svg)

Zwei Beispiele zeigen die Summe der Felder. Am Mittelpunkt zwischen zwei gleichen positiven Ladungen haben die beiden Felder die gleiche Größe und entgegengesetzte Richtungssinne, so dass das Gesamtfeld Null ist. Am Mittelpunkt zwischen zwei gleichen Ladungen von entgegengesetztem Vorzeichen zeigen beide Felder auf die negative Ladung, so dass das gesamte Feld doppelt so hoch ist wie eine einzelne Ladung.
:::

## Vorzeichen bei Potenzial und Energie beibehalten

:::osservazione
Eine Ladung in einem elektrischen Feld hat eine potentielle Energie, wie eine Masse im Gravitationsfeld. Die Energie des **elektrischen Potentials** $U$ hängt von der Ladung und dem Punkt ab, an dem sie sich befindet. Das **elektrische Potential** $V$ an einem Punkt ist die potentielle Energie einer Ladung, die an diesem Punkt platziert wird, geteilt durch die Ladung, $V=\dfrac Uq$. Es hängt nur von den Ladungen, die das Feld erstellen. Es wird in Volt, $1\,\mathrm V=1\,\mathrm{J/C}$ gemessen. Nur der potentielle Unterschied zwischen zwei Punkten zählt, auch **Spannung** genannt, was ein Voltmeter misst. Der Punkt bei Nullpotential wird frei gewählt.
:::

:::teorema{#potenziale titolo="Elektrostatische Arbeit"}
Wenn sich eine Ladung $q$ zwischen zwei Punkten mit einer potenziellen Differenz $\Delta V$ bewegt, ändert sich ihre potentielle Energie um $\Delta U=q\,\Delta V$. Die Arbeit der elektrischen Kraft bei der Bewegung von A bis B und die Veränderung der kinetischen Energie, sind:
$$
W_e=q(V_A-V_B)=-\Delta U,\qquad \Delta K=-q\Delta V+W_{\mathrm{ext}}.
$$
Der Begriff $W_{\mathrm{ext}}$ ist die Arbeit anderer Kräfte. Wenn nur die elektrische Kraft wirkt, die kinetische Energie, die Ladung gewinnt gleich der potenziellen Energie, die sie verliert. Bei Punktladungen mit Nullpotential in unendlicher Entfernung sind das Potential an einem Punkt P und die Energie eines Ladungssystems:
$$
V(P)=k_e\sum_i\dfrac{Q_i}{r_i},\qquad U_{\mathrm{sys}}=k_e\sum_{i<j}\dfrac{q_iq_j}{r_{ij}}.
$$
Potential ist ein Skalar, so dass die Beiträge der Ladungen als Zahlen, jede mit dem Vorzeichen seiner Ladung. In der Energie des Systems erscheint jedes Paar von Ladungen nur einmal.
:::

:::osservazione
Ein Elektron, das durch einen Potentialdifferenz von $1\,\mathrm V$ beschleunigt wird, erhält eine Energie von $1{,}602\cdot10^{-19}\,\mathrm J$. Diese Menge ist eine Energieeinheit, die **elektronvolt**, $1\,\mathrm{eV}\simeq1{,}602\cdot10^{-19}\,\mathrm J$ für Atome und Strahlung verwendet wird. Die Volt misst ein Potential und die Elektronvolt eine Energie.

In einem homogenen Feld nimmt das Potential im Sinne des Feldes ab, und zwischen zwei Punkten beträgt eine Distanz $d$ auseinander entlang des Feldes die potentielle Differenz $Ed$. Zwischen zwei entfernten Platten $2{,}0\,\mathrm{cm}$ mit einer Spannung von $100\,\mathrm V$ ist das Feld $\dfrac{100}{0{,}020}=5000\,\mathrm{V/m}$ wert. Im Allgemeinen ist das Feld die Steigung des Graphen des Potentials gegen Position, mit dem Vorzeichen geändert, $E_x=-\dfrac{dV}{dx}$. Das Feld hängt daher davon ab, wie schnell das Potential variiert und nicht von seinem Wert. Eine **equipotentielle Oberfläche** besteht aus Punkten mit demselben Potential. Das Feld ist senkrecht zu ihm, und eine Ladung entlang zu bewegen erfordert keine Arbeit.

![Absteigendes lineares Potential und positives konstantes Feld; eine Nulländerung ändert die Steigung nicht.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/potenziale-it.svg)

Ein freier positiver Ladevorgang bewegt sich spontan in Richtung Punkte bei geringerem Potential. Eine negative Ladung, wie ein Elektron, bewegt sich in Richtung Punkte bei höherem Potential. In beiden Fällen verliert die Ladung potentielle Energie und gewinnt kinetische Energie. Ein Elektron, das von einem Stopp beginnt und durchquert einen Potentialdifferenz von $100\,\mathrm V$, kauft $100\,\mathrm{eV}=1{,}6\cdot10^{-17}\,\mathrm J$. Von $K=\dfrac{mv^2}{2}$ mit $m=9{,}11\cdot10^{-31}\,\mathrm{kg}$, seine Geschwindigkeit ist $v=\sqrt{\dfrac{2K}{m}}\simeq5{,}9\cdot10^6\,\mathrm{m/s}$. Diese Formel für kinetische Energie hält so lange, wie die Geschwindigkeit viel niedriger ist als die des Lichts.
:::

## Unterschiedliches Verhalten von Leitern und Dielektrika

:::osservazione
Die Materialien fallen je nach Verhalten ihrer Ladung in zwei Gruppen. In den **Conduktoren** wie den Metallen ist ein Teil der Elektronen frei, sich im gesamten Material zu bewegen. In **Isolatoren**, auch **dielektrika** genannt, wie Glas und Kunststoff, bleiben die Elektronen an ihre Atome gebunden. Wird ein positiv geladener Stab in die Nähe eines neutralen Leiters gebracht, werden die freien Elektronen angezogen und bewegen sich zur Seite nahe des Stabes. Die nahe Seite wird negativ und die weitseite positiv, während die Gesamtladung Null bleibt. Dieses Phänomen wird **elektrostatische Induktion** genannt. Der Leiter wird zum Stab angezogen, weil die negativen Ladungen näher sind als die positiven.
:::

:::definizione{#materiali titolo="Gleichgewicht und Polarisation"}
In einem Leiter in **elektrostatischem Gleichgewicht**, d.h. bei Aufladungen in Ruhe, halten drei Eigenschaften.

- Das elektrische Feld im Leiter ist Null.
- Alle Punkte des Leiters sind bei gleichem Potential.
- Die Überladung liegt auf der Oberfläche.

In einem dielektrischen Ladungen nicht durch das Material bewegen. In einem elektrischen Feld jedoch verschieben sich die positiven Ladungen in jedem Molekül in einem Sinne leicht und die negativen in entgegengesetzter Richtung. Dieses Phänomen wird **polarisation** genannt.
:::

:::osservazione
Die erste Eigenschaft wird wie folgt erklärt. Wenn es ein Feld im Leiter gäbe, würden die freien Elektronen eine Kraft erfahren und sich bewegen, und die Ladungen würden nicht in Ruhe sein. Die Eigenschaften halten nur im Gleichgewicht. In einem Draht, der einen Strom trägt, bewegen sich die Ladungen, und es gibt ein elektrisches Feld im Draht. Das Nullfeld bedeutet zudem kein Nullpotential: Das Potential des Leiters ist einheitlich und hat im Allgemeinen einen Wert von nicht Null.

![Neutraler Leiter mit getrennten und dielektrischen Ladungen mit Dipolis im Außenbereich.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/materiali-it.svg)

Die **Bodenbedeckung** ist die Verbindung eines Betriebsinhabers zum Boden, der in nahezu unbegrenzten Mengen Elektronen abgeben oder empfangen kann. Mit ihm wird ein Leiter durch Induktion in drei Schritten geladen.

1. Ein positiver Stab wird in die Nähe des neutralen Leiters gebracht.
2. Der Leiter ist mit der Erde verbunden. Elektronen kommen aus dem Boden, angezogen von der Stange.
3. Die Erdverbindung wird entfernt und dann der Stab weggenommen. Der Leiter bleibt mit überschüssigen Elektronen übrig, so dass er negativ geladen ist.

Ein geschlossenes Leitungsgehäuse schützt sein Inneres vor externen elektrischen Feldern. Dieser Effekt wird **Schildung** genannt und das Gehäuse wird Faraday-Käfig genannt.

In einem polarisierten Dielektrikum erzeugen die verschobenen Ladungen ein Feld gegenüber dem äußeren, so dass das Feld im Material kleiner ist. Die Reduktion wird an der **relativen Permittivität** $\varepsilon_r$ gemessen, einer Zahl größer als 1, die vom Material abhängt. Es ist etwa 1 für Luft und etwa 80 für Wasser. In den Formeln $\varepsilon=\varepsilon_r\varepsilon_0$ wird anstelle von $\varepsilon_0$ verwendet.
:::

## Strom und Widerstand aus Messwerten ablesen

:::osservazione
Der **elektrische Strom** ist eine gerichtete Bewegung elektrischer Ladungen. In Metallen bewegen sich Elektronen. In Lösungen wie den Flüssigkeiten des Körpers bewegen sich positive und negative Ionen. Die Richtung des Stromes ist durch Konvention die Richtung, in der sich positive Ladungen bewegen würden, also in Metallen ist sie der Richtung, in die sich die Elektronen bewegen, entgegengesetzt. In einem Stromkreis wird nicht verbraucht: der Strom, der eine Komponente eingibt, entspricht dem Strom, der sie verlässt. Was die Komponente absorbiert, ist Energie.
:::

:::definizione{#ohm titolo="Strom und ohmsche Gesetze"}
Der **current** $I$ ist die Ladung, die in einer Sekunde einen Teil des Drahtes durchquert, $I=\dfrac{\Delta q}{\Delta t}$. Es wird in Ampere, $1\,\mathrm A=1\,\mathrm{C/s}$ gemessen. Um einen Stromfluss in einem Leiter zu machen, ist ein möglicher Unterschied über seine Enden erforderlich. Für viele Dirigenten gilt **Ohms erstes Gesetz**: Der potentielle Unterschied ist proportional zum Strom. Die Konstante der Verhältnismäßigkeit ist der **Widerstand** $R$, der misst, wie sehr der Leiter dem Stromfluss entgegenwirkt. Die **Zweites Gesetz von Ohm** Gibt die Festigkeit eines Drahtes:
$$
\Delta V=RI,\qquad R=\rho_e\dfrac{L}{A}.
$$
Widerstand wird in Ohm, $1\,\Omega=1\,\mathrm{V/A}$ gemessen. Im zweiten Gesetz $L$ ist die Länge des Drahtes, $A$ die Fläche seines Abschnitts und $\rho_e$ die **Resistivität** des Materials, in $\Omega\,\mathrm m$. Ein längerer Draht hat mehr Widerstand und ein dickerer Draht weniger. Durch einen Widerstand von $100\,\Omega$, der an eine Batterie mit $9\,\mathrm V$ angeschlossen ist, fließt ein Strom von $I=\dfrac{9}{100}=0{,}09\,\mathrm A$.
:::

:::osservazione
spezifischer Widerstand ist eine Eigenschaft des Materials: es ist niedrig in Metallen und extrem hoch in Isolatoren. Widerstand ist eine Eigenschaft des einzelnen Objekts, weil es auch von seiner Form abhängt. Wenn sich der Radius eines Drahtes verdoppelt, wird der Bereich des Abschnitts vierfach und der Widerstand zu einem Viertel. Der Widerstand von Metallen steigt mit der Temperatur.

![Die Spannung-Strom-Grafik von zwei ohmischen Widerstandswiderständen; die Steigung der Geraden V in Funktion von I ist der Widerstand.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/ohm-it.svg)

Ein Dirigent, der Ohms erstes Gesetz folgt, wird **ohmisch** genannt. Die Spannung ist eine Gerade durch den Ursprung, und die Steigung der Geraden ist der Widerstand. Wenn die Achsen getauscht werden, mit Strom gegen Spannung, ist die Steigung $\dfrac1R$. Für eine nicht-ohmische Komponente, wie z.B. eine Diode, ist der Graph eine Kurve und der Widerstand ändert sich mit Spannung.

Eine Schaltung benötigt einen **Generator**, wie eine Batterie, die einen möglichen Unterschied zwischen ihren beiden Terminals aufrecht erhält. Ein idealer Generator hält immer die gleiche Spannung, und der Strom hängt davon ab, was mit ihm verbunden ist. Für Messungen werden zwei Instrumente verwendet.

- Der **ammeter** misst den Strom. Es wird in Reihe mit dem Bauteil eingefügt, so dass der Strom durch ihn hindurchgeht und fast Null Widerstand hat.
- Das **voltmeter** misst die mögliche Differenz. Es ist parallel, über die beiden Enden der Komponente verbunden und hat einen sehr großen Widerstand.
:::

## Widerstände, Knoten und Verlustleistung

:::osservazione
Die Komponenten einer Schaltung sind auf zwei Arten miteinander verbunden.

- Zwei Komponenten sind **in Reihe**, wenn sie miteinander verbunden sind, ohne Äste zwischen ihnen. Durch sie fließt derselbe Strom.
- Zwei Komponenten sind **parallel**, wenn ihre Enden an den gleichen beiden Punkten verbunden sind. Sie haben den gleichen potenziellen Unterschied.

Ein Punkt, an dem drei oder mehr Drähte aufeinandertreffen, wird als **node** bezeichnet. Die Art der Verbindung wird durch die Anschlussleitung erkannt, und nicht durch die Position der Komponenten in der Zeichnung.
:::

:::teorema{#circuiti titolo="Widerstandsnetzwerke und joulesche Wärme"}
An einem Knoten ist die Summe der Ströme, die eingeben, gleich der Summe der Verlassenen, weil Ladung konserviert wird. Mehrere angeschlossene Widerstände entsprechen einem einzigen Widerstand, dessen **äquivalenter Widerstand** $R_s$ für Widerstände in Reihe und $R_p$ für Widerstände in Parallele beträgt:
$$
R_s=\sum_iR_i,\qquad \dfrac{1}{R_p}=\sum_i\dfrac{1}{R_i}.
$$
Ein Widerstand, der eine Stromstärke aufnimmt. Dieses Phänomen wird als **Joule-Effekt** bezeichnet. Die elektrische Energie, die in einer Sekunde Wärme wird, ist die Energie:
$$
P=I\Delta V=RI^2=\dfrac{(\Delta V)^2}{R},\qquad E_{\mathrm{diss}}=Pt
$$
Die drei Formen der Leistung sind gleich und einer geht mit Ohms Gesetz von einem zum anderen. In einer Zeit $t$ ist die Energie verteilt $Pt$. Ein $230\,\mathrm V$ und $1000\,\mathrm W$ Ofen ist von $I=\dfrac{P}{\Delta V}\simeq4{,}3\,\mathrm A$ geflogen und verbraucht in einer Stunde $1000\cdot3600=3{,}6\cdot10^6\,\mathrm J$, d.h. eine Kilowattstunde.
:::

:::osservazione
In der Reihe ist der Ersatzwiderstand die Summe der Widerstände, also größer als jeder. Die Generatorspannung teilt sich im Verhältnis zu den Widerständen unter die Widerstände. Parallel dazu ist der Ersatzwiderstand kleiner als der kleinste, da der Strom mehr Pfade hat. Der Generatorstrom teilt sich zwischen den Zweigen, und der größere Strom durchläuft den Zweig mit weniger Widerstand. Eine Schaltung mit beiden Verbindungsarten wird in Schritten gelöst: Jede Serie oder Parallelgruppe wird durch ihren Ersatzwiderstand ersetzt, bis ein einzelner Widerstand erreicht ist, der Gesamtstrom berechnet wird und dann arbeitet man zurück, um die Spannung und den Strom jedes Widerstandes zu finden.

![12 Volt-Stromkreis: 2 Ohm-Widerstand in Reihe zum 6- und 3 Ohm-Parallel, mit Knoten und Ströme.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/circuito-it.svg)

In der Schaltung in der Abbildung ist ein $2\,\Omega$ Widerstand in Reihe mit zwei Widerständen von $6\,\Omega$ und $3\,\Omega$ parallel zueinander, und der Generator ist $12\,\mathrm V$. Die Berechnung erfolgt in vier Schritten.

1. Das parallele Paar gibt $\dfrac{1}{R_p}=\dfrac16+\dfrac13=\dfrac12$, also $R_p=2\,\Omega$.
2. Der Gesamtwiderstand ist $2+2=4\,\Omega$ und der Gesamtstrom ist $\dfrac{12}{4}=3\,\mathrm A$.
3. Über den $2\,\Omega$ Widerstand beträgt die Spannung $2\cdot3=6\,\mathrm V$. Über das parallele Paar $12-6=6\,\mathrm V$ bleiben.
4. Durch den $6\,\Omega$ Widerstand $\dfrac66=1\,\mathrm A$ fließt und durch den $3\,\Omega$ einen $\dfrac63=2\,\mathrm A$. Die Summe ist $3\,\mathrm A$, wie der Gesamtstrom.

Die abgegebenen Kräfte sind $2\cdot3^2=18\,\mathrm W$, $6\cdot1^2=6\,\mathrm W$ und $3\cdot2^2=12\,\mathrm W$. Die Summe, $36\,\mathrm W$, entspricht der vom Generator gelieferten Leistung, $12\cdot3=36\,\mathrm W$.

Welcher Widerstand mehr ableitet, hängt von der Verbindung ab. In der Reihe ist der Strom gleich, und durch $P=RI^2$ der größere Widerstand zerfällt mehr. Parallel dazu ist die Spannung gleich, und durch $P=\dfrac{(\Delta V)^2}{R}$ wird der kleinere Widerstand mehr abgeführt. In einem offenen Stromkreis, das heißt, ein gebrochener Strom, ist der Strom gleich Null und die gesamte Generatorspannung erscheint über den Bruch. In einem **kurzen Stromkreis** werden die beiden Klemmen des Generators durch einen Draht von fast Null Widerstand verbunden. Der Strom wird sehr groß, und nur der kleine innere Widerstand des Generators begrenzt ihn.
:::

## Geometrie, Ladung und Energie von Kondensatoren

:::osservazione
Ein **Kondensator** ist ein Gerät, das Ladung und Energie sammelt. Es besteht aus zwei nahe gelegenen Leitern, die als "**armaturen**" bezeichnet werden und durch eine Isoliervorrichtung getrennt sind. Wenn sie an einen Generator angeschlossen ist, erhält eine Platte eine Ladung $+q$ und die andere eine Ladung $-q$. Zwischen den Platten bildet sich ein elektrisches Feld. Die Ladung des Kondensators bedeutet $q$, der Wert der Ladung auf einer der beiden Platten.
:::

:::definizione{#condensatori titolo="Kapazität und Speicherung"}
Die gespeicherte Ladung ist proportional zur Spannung zwischen den Platten. Die **Kapazität** $C=\dfrac{q}{\Delta V}$ ist die Ladung pro Volt Spannung gespeichert. Es wird in Faraden, $1\,\mathrm F=1\,\mathrm{C/V}$ gemessen. Die Farade ist eine sehr große Einheit und in der Praxis werden Mikrofarade und Picofaraden verwendet. Für einen parallelen Kondensator, der aus zwei parallelen Platten von Bereich $A$ einen Abstand von $d$ voneinander hat, sind die Kapazität und die gespeicherte Energie:
$$
C=\dfrac{\varepsilon A}{d},\qquad U_C=\dfrac12q\Delta V=\dfrac12C(\Delta V)^2=\dfrac{q^2}{2C}.
$$
Die Kapazität hängt nur von der Form des Kondensators und vom Material zwischen den Platten ab. Es ist größer mit größeren und näheren Platten. Ein Kondensator von $10\,\mu\mathrm F$ geladen auf $12\,\mathrm V$ speichert eine Ladung $q=C\Delta V=120\,\mu\mathrm C$ und Energie $\dfrac12\cdot10\cdot10^{-6}\cdot12^2=7{,}2\cdot10^{-4}\,\mathrm J$.
:::

:::osservazione
Der Faktor $\dfrac12$ erscheint in der Energie, weil die Spannung beim Laden nicht konstant ist: Er wächst von Null auf den Endwert $\Delta V$. Die ersten Ladungen werden fast ohne Arbeit übertragen und die letzten gegen die volle Spannung, so dass im Durchschnitt jede Ladung bei Spannung $\dfrac{\Delta V}{2}$ übertragen wird. Die Energie hängt vom Quadrat der Spannung ab, also ist sie bei doppelter Spannung viermal größer.

![Flacher Kondensator und Vergleich zwischen der Einfügung der elektrischen Festladung und der Spannung.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/condensatore-it.svg)

Wird der Raum zwischen den Platten mit einem Dielektrikum der Erlaubbarkeit $\varepsilon_r$ gefüllt, wird die Kapazität $\varepsilon_r$ mal größer. Die Wirkung auf die anderen Mengen hängt davon ab, wie der Kondensator angeschlossen ist.

- **Kondensator vom Generator getrennt.** Die Ladung kann sich nicht ändern. Die Kapazität steigt, so dass die Spannung $\Delta V=\dfrac qC$ und die Energie $\dfrac{q^2}{2C}$ $\varepsilon_r$ mal kleiner werden.
- **Kondensator mit dem Generator verbunden.** Die Spannung kann sich nicht ändern. Die Kapazität steigt, so dass die Ladung $q=C\Delta V$ und die Energie $\dfrac12C(\Delta V)^2$ $\varepsilon_r$ mal größer werden. Die zusätzliche Ladung wird vom Generator geliefert.

Die **Zellmembran** verhält sich wie ein Kondensator. Die Lipid-Bilayer ist ein dünner Isolator, und die Flüssigkeiten an den beiden Seiten sind Leiter. Gegenüberliegende Ladungen akkumulieren sich auf den beiden Gesichtern, wodurch das Membranpotential von etwa $70\,\mathrm{mV}$ entsteht. Die Membran ist sehr dünn, so dass sehr wenige Ladungen ausreichen, um diese Spannung zu erzeugen, und die Zusammensetzung der Flüssigkeiten auf den beiden Seiten bleibt praktisch unverändert.
:::

## Bedingungen in Kondensatornetzwerken ermitteln

:::osservazione
Auch Kondensatoren sind in Reihe und parallel geschaltet und werden durch einen äquivalenten Kondensator ersetzt. Die Regeln werden gegenüber denen für Widerstände ausgetauscht: Kapazitäten addieren sich parallel, und in Reihe addieren sich ihre Gegensätze.
:::

:::teorema{#reti-condensatori titolo="Ideale Verbindungen"}
Parallel dazu haben alle Kondensatoren die gleiche Spannung $\Delta V$, und die Gesamtladung ist die Summe der Ladungen jeder:
$$
q_{\mathrm{tot}}=\sum_i C_i\Delta V,\qquad C_{\mathrm{eq}}=\sum_iC_i.
$$
In der Reihe haben alle Kondensatoren die gleiche Ladung $q$, und die Gesamtspannung ist die Summe der Spannungen von jeder:
$$
\Delta V_{\mathrm{tot}}=\sum_i\dfrac{q}{C_i},\qquad \dfrac1{C_{\mathrm{eq}}}=\sum_i\dfrac1{C_i}.
$$
:::

:::osservazione
In der Reihe ist die Ladung aus dem folgenden Grund gleich. Die beiden miteinander verbundenen Platten, eine von einem Kondensator und eine von der anderen, bilden einen isolierten, zunächst neutralen Leiter. Wenn die Ladung $-q$ auf einer erscheint, erscheint $+q$ auf der anderen. Da $\Delta V_i=\dfrac{q}{C_i}$ hat der Kondensator mit der kleineren Kapazität in Reihe die größere Spannung.

![3- und 6-Mikrofarads: Vergleich der Serie mit gleicher Ladung und paralleler Spannung.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/reti-capacita-it.svg)

Zwei Kondensatoren von $3\,\mu\mathrm F$ und $6\,\mu\mathrm F$ sind an einen $12\,\mathrm V$ Generator angeschlossen.

- **Serie.** $\dfrac{1}{C_{\mathrm{eq}}}=\dfrac13+\dfrac16=\dfrac12$, dann $C_{\mathrm{eq}}=2\,\mu\mathrm F$. Die Ladung beträgt $q=2\cdot12=24\,\mu\mathrm C$ für beide. Die Spannungen sind $\dfrac{24}{3}=8\,\mathrm V$ und $\dfrac{24}{6}=4\,\mathrm V$, mit Summe $12\,\mathrm V$.
- **Parallel.** $C_{\mathrm{eq}}=3+6=9\,\mu\mathrm F$. Beide haben $12\,\mathrm V$. Die Ladungen betragen $3\cdot12=36\,\mu\mathrm C$ und $6\cdot12=72\,\mu\mathrm C$.

In einem Stromkreis mit Batterie fließt Strom nur in die Drähte, während der Kondensator auflädt. Wenn der Strom geladen wird, fällt er auf Null, da zwischen den Platten ein Isolator liegt. Im Gleichstrom entspricht ein geladener Kondensator somit einem Bruch im Stromkreis.
:::

## Das Magnetfeld ändert die Richtung, ohne an der Ladung Arbeit zu verrichten

:::osservazione
Das **magnetische Feld** ist das Feld, das durch Magnete und elektrische Ströme erzeugt wird. Es zeigt sich mit $\vec B$. Oersteds Experiment zeigte die Verbindung zwischen Elektrizität und Magnetismus: Eine Kompassnadel in der Nähe eines Drahtes bewegt sich, wenn ein Strom in den Draht fließt. Um einen geraden Draht herum sind die Magnetfeldlinien auf dem Draht zentriert. Der Sinn wird mit der rechten Hand gefunden. Der Daumen zeigt in die Richtung des Stroms, und die anderen Finger, gelockt, zeigen den Sinn der Linien. Magnetfeldlinien sind immer geschlossen, da isolierte magnetische Ladungen nicht existieren.
:::

:::definizione{#lorentz titolo="Magnetische Kraft und Bewegung"}
Das Magnetfeld wird in Teslas (T) gemessen. Es übt eine Kraft auf die Bewegung von Ladungen, genannt **Lorentz Kraft**. Die Gesamtkraft auf eine Ladung in Anwesenheit eines elektrischen und eines Magnetfeldes ist $\vec F=q(\vec E+\vec v\times\vec B)$. Der magnetische Teil ist:
$$
\vec F_B=q\vec v\times\vec B,\qquad F_B=|q|vB\sin\theta.
$$
In der Formel $\theta$ ist der Winkel zwischen der Geschwindigkeit und dem Feld. Die Kraft ist senkrecht zur Geschwindigkeit und zum Feld. Es ist am größten, wenn sich die Ladung senkrecht zum Feld bewegt und Null, wenn sie parallel zum Feld bewegt oder sich in Ruhe befindet. Auf einem geraden Draht der Länge $\ell$, der eine Stromstärke $I$ trägt, ist die Kraft $\vec F=I\vec\ell\times\vec B$, mit $\vec\ell$ in Richtung des Stroms.
:::

:::osservazione
Der Richtungssinn der Kraft auf eine positive Ladung findet sich mit der rechten Hand. Der Daumen zeigt entlang der Geschwindigkeit und die anderen Finger entlang des Feldes. Die Kraft kommt aus der Hand. Für eine negative Ladung ist der Sinn entgegengesetzt. In Zeichnungen wird ein Vektor senkrecht zur Seite als $\odot$ angezeigt, wenn er aus der Seite in Richtung des Betrachters kommt und als $\otimes$, wenn er in die Seite geht.

![Positives Laden mit Geschwindigkeit nach rechts in einem eintretenden Feld: Kraft nach oben und Kreisbahn.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/lorentz-it.svg)

Die magnetische Kraft ist immer senkrecht zur Geschwindigkeit, so dass sie nicht funktioniert. Es ändert die Richtung der Geschwindigkeit und nicht ihre Größe, und die kinetische Energie des Teilchens bleibt konstant. Ein Teilchen, das ein homogenes Feld mit einer Geschwindigkeit senkrecht zum Feld eingibt, bewegt sich daher mit konstanter Geschwindigkeit um einen Kreis. Die magnetische Kraft ist die Zentripetalkraft:
$$
|q|vB=\dfrac{mv^2}{r},\qquad r=\dfrac{mv}{|q|B},\qquad T=\dfrac{2\pi m}{|q|B}.
$$
Der Radius $r$ ist größer für schwerere und schnellere Teilchen und kleiner in einem stärkeren Feld. Der Zeitraum $T$ hängt nicht von der Geschwindigkeit ab. Ein Proton ($m=1{,}67\cdot10^{-27}\,\mathrm{kg}$) mit $1{,}0\cdot10^6\,\mathrm{m/s}$ Geschwindigkeit in einem $0{,}50\,\mathrm T$ Feld fährt einen Radius von $r=\dfrac{1{,}67\cdot10^{-27}\cdot1{,}0\cdot10^6}{1{,}602\cdot10^{-19}\cdot0{,}50}\simeq0{,}021\,\mathrm m$. Wenn die Geschwindigkeit auch eine Komponente parallel zum Feld hat, ändert sich diese Komponente nicht und die Flugbahn ist eine Helix.
:::

## Induktion wirkt der Flussänderung entgegen

:::osservazione
Ein sich im Laufe der Zeit veränderndes Magnetfeld erzeugt einen Strom in einer Schaltung, auch ohne Batterie. Dieses Phänomen wird **elektromagnetische Induktion** genannt. Wird ein Magnet in die Nähe einer mit einem Amperemeter verbundenen Spule gebracht, zeigt das Instrument einen Strom während sich der Magnet bewegt. Wenn der Magnet in Ruhe ist, ist der Strom gleich Null, auch wenn der Magnet nahe ist. Der Strom erscheint also, wenn sich das Feld durch die Spule ändert.
:::

:::teorema{#induzione titolo="Faraday-Neumann-Lenz-Gesetz"}
Die Größe, die zählt, ist der **magnetische Fluss** $\Phi_B$ durch den Kreis, der misst, wie viel Feld seine Oberfläche durchquert. Für eine flache Schleife von Bereich $A$ in einem homogenen Feld entspricht sie $\Phi_B=BA\cos\theta$, wobei $\theta$ der Winkel zwischen dem Feld und dem senkrechten zur Schleife ist. Es wird in Weber, $1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}$ gemessen. Der Fluss ändert sich, wenn sich das Feld ändert, wenn sich der Bereich ändert oder wenn sich die Schleife dreht. Das **Gesetz von Faraday-Neumann-Lenz**besagt, dass die Flussänderung im Stromkreis eine**elektromotorische Kraft** $\mathcal E$ erzeugt, d.h. eine Spannung, die der Geschwindigkeit entspricht, mit der der Strom schwankt. für eine Spule von $N$ Umdrehungen:
$$
\mathcal E=-N\dfrac{d\Phi_B}{dt},\qquad \mathcal E_{\mathrm m}=-N\dfrac{\Delta\Phi_B}{\Delta t}.
$$
Die erste Formel gibt den Wert in einem Augenblick und die zweite den Mittelwert über ein Intervall $\Delta t$. Eine Spule von 100 Spirie, in der der Volumenstrom pro Atem steigt um $2{,}0\cdot10^{-3}\,\mathrm{Wb}$ in $0{,}10\,\mathrm s$, hat eine mittlere elektromotorische Kraft des Betrags $100\cdot\dfrac{2{,}0\cdot10^{-3}}{0{,}10}=2{,}0\,\mathrm V$. Die elektrische Kraft ist trotz ihres Namens eine Spannung und wird in Volt gemessen.
:::

:::osservazione
Das Minuszeichen in der Formel ist **Lenz's Gesetz**, das die Richtung des induzierten Stroms gibt: Der induzierte Strom erzeugt ein Magnetfeld, das der Veränderung des Flusses entgegenwirkt, der ihn erzeugt. Es ist gegen die Veränderung, nicht gegen das Feld. Die beiden Fälle sind wie folgt.

- Wenn der Fluss steigt, ist das Feld des induzierten Stromes dem äußeren Feld entgegengesetzt.
- Wenn der Fluss abnimmt, hat das Feld des induzierten Stromes den gleichen Sinn wie das äußere Feld.

Eine Schleife liegt zum Beispiel in einem Feld, das in die Seite geht, die sich erhöht. Der induzierte Strom erzeugt ein Feld, das aus der Seite kommt, und durch die rechte Regel zirkuliert es gegen den Uhrzeigersinn. Wenn das gleiche Feld abnimmt, erzeugt der induzierte Strom ein Feld, das in die Seite geht und im Uhrzeigersinn zirkuliert.

![Leiterschleife im wachsenden eindringenden Feld: Antihorienstrom und abgeleitetes induziertes Feld; das Flussdiagramm unterscheidet Steigung und Wert.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/induzione-it.svg)

Wenn die Schaltung geschlossen ist und Widerstand $R$ hat, ist der induzierte Strom $I=\dfrac{|\mathcal E|}{R}$. Ist die Schaltung geöffnet, ist die elektrische Kraft noch vorhanden und kein Strom fließt.

Das Lenz-Gesetz ist eine Folge der Energieerhaltung. Wenn ein Magnet nahe einer Schleife gebracht wird, tritt der induzierte Strom den Magneten ab. Es muss also gearbeitet werden, um sie näher zu bringen, und diese Arbeit wird zur elektrischen Energie des Stroms, die als Wärme in der Schleife abgeführt wird.

In einem Diagramm des Flusses gegen die Zeit ist die elektrische Kraft die Steigung, mit dem Vorzeichen geändert. Ein großer konstanter Fluss gibt Null elektrische Kraft. Ein sich schnell ändernder Fluss gibt eine große elektrische Kraft, selbst im Moment, wenn der Fluss Null ist.
:::
