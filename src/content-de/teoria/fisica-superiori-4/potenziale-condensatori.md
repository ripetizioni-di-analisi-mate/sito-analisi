---
titolo: "Elektrisches Potenzial und Kondensatoren"
sommario: "Arbeit der elektrischen Kraft, potenzielle Energie, Spannung, Äquipotenzialflächen, Kapazität und Energiebilanzen bei Kondensatoren."
---

## Potenzielle Energie und Arbeit

:::definizione{#energia-potenziale titolo="Elektrische Energie zweier Ladungen"}
Die elektrostatische Kraft ist konservativ. Daher hängt die Arbeit zwischen zwei Punkten nur vom Anfangs- und Endpunkt ab. Für zwei Punktladungen $Q$ und $q$ im Vakuum wählen wir die Energie bei unendlich großem Abstand gleich null. Dann beträgt die potenzielle Energie
$$
U=k_e\frac{Qq}{r}.
$$
Hier ist $r$ die Entfernung und $k_e\simeq8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}$. Das Produkt $Qq$ enthält beide Zeichen. So wie Ladungen haben $U>0$, während entgegengesetzte Ladungen haben $U<0$. Mit $Q=+2{,}0\,\mathrm{nC}$, $q=-1{,}0\,\mathrm{nC}$ und $r=0{,}10\,\mathrm{m}$ befindet sich $U\simeq-1{,}80\cdot10^{-7}\,\mathrm{J}$.

Die **Arbeit der elektrischen Kraft** ist $W_{A\to B}=U_A-U_B=-\Delta U$. Wenn nur die elektrische Kraft wirkt, wird mechanische Energie $K+U$ konserviert, so dass jede Abnahme in $U$ eine gleiche Zunahme in $K$ begleitet. Wenn ein externer Agent die Ladung langsam bewegt, mit vernachlässigbarer Veränderung der kinetischen Energie, ist die externe Arbeit $W_{\mathrm{est}}=\Delta U$. Die Trennung der beiden Ladungen im Beispiel erfordert eine Erhöhung von $U$ von einem negativen Wert auf Null, so dass der externe Agent Energie liefern muss.
:::

:::esempio{titolo="Energie dreier Ladungen"}
Drei Ladungen $+2{,}0\,\mathrm{nC}$, $-2{,}0\,\mathrm{nC}$ und $+2{,}0\,\mathrm{nC}$ besetzen die Spitze eines gleichseitigen Dreiecks von Seite $0{,}10\,\mathrm m$. Die Energie des Systems ist die Summe der Energien der drei Paare, alle in der Entfernung $r=0{,}10\,\mathrm m$:
$$
U=k_e\frac{q^2}{r}\,(-1+1-1)\simeq-3{,}60\cdot10^{-7}\,\mathrm J.
$$
Dieser Wert ist die Arbeit, die ein externer Agent tut, um die drei Ladungen langsam von Unendlichkeit zu den Eckpunkten zu bringen. Es ist negativ, weil die beiden Paare des entgegengesetzten Vorzeichens mehr wiegen als das Paar gleichen Vorzeichens.
:::

:::esempio{titolo="Energie als Funktion des Abstands"}
Mit $k_e\simeq9\cdot10^9\,\mathrm{N\,m^2/C^2}$ haben zwei Ladungen der Größenordnung $4\,\mathrm{nC}$ und $2\,\mathrm{nC}$ $|U|=\dfrac{k_e|Qq|}{r}=\dfrac{72\,\mathrm{nJ\,m}}{r}$, das heißt $720\,\mathrm{nJ}$ bei $10\,\mathrm{cm}$. $Qq>0$ (wie Ladungen) $U$ ist positiv und sinkt mit $r$ wächst auf Null. $Qq<0$ (Gegenladungen) $U$ ist negativ und steigt auf Null an.

::grafico{f="7200/x;-7200/x" xmin=0 xmax=60 ymin=-1000 ymax=1000 punti="10,720,pieno,A;10,-720,pieno,B" nomi="r,U" legenda="Qq>0;Qq<0" titolo="Abstand in Zentimetern und Energie in Nanojoule. Die Punkte A und B liegen bei $r=10\,\mathrm{cm}$."}
:::

:::attenzione
Das Vorzeichen $U$ stimmt nicht mit dem Vorzeichen der elektrischen Arbeit überein. Zwei Ladungen $+4\,\mathrm{nC}$ und $-2\,\mathrm{nC}$ kommen von $0{,}20\,\mathrm m$ zu $0{,}10\,\mathrm m$. Die Energie reicht von $-360\,\mathrm{nJ}$ bis $-720\,\mathrm{nJ}$ und bleibt negativ, während die elektrische Arbeit $W=U_i-U_f=+360\,\mathrm{nJ}$ positiv ist, da die attraktive Kraft die gleiche Richtung wie die Verschiebung hat.
:::

## Potenzial und Potenzialdifferenz

:::definizione{#potenziale titolo="Potenzielle Energie pro Ladungseinheit"}
Das **elektrische Potential** $V$ an einem Punkt ist elektrische Potentialenergie pro Einheit Prüfladung, $V=\dfrac{U}{q}$, mit $q\ne0$. Für eine Punktquelle $Q$ und Nullpotential bei Unendlichkeit,
$$
V=k_e\frac{Q}{r}.
$$
Das Potential hängt von der Quelle und der Position ab. Wenn eine Probeladung eingeführt wird, ist seine potentielle Energie $U=qV$ und hängt auch von seinem Zeichen. A $0{,}10\,\mathrm{m}$ von $Q=+1{,}0\,\mathrm{nC}$ ist das Potential $89{,}9\,\mathrm{V}$ wert. An der gleichen Stelle zwei Prüfladungen $+2{,}0\,\mathrm{nC}$ und $-2{,}0\,\mathrm{nC}$ Sie haben Gegenkraft. Das Potential wird in Volt gemessen, mit $1\,\mathrm{V}=1\,\mathrm{J/C}$, während $U$ in Joule gemessen wird.

Zwischen zwei Punkten definieren $\Delta V=V_B-V_A$. Daher
$$
\Delta U=q(V_B-V_A),\qquad W_{A\to B}=-q(V_B-V_A).
$$
Die Nullreferenz wird verschoben und die gleiche Zahl zu $V_A$ und $V_B$ hinzugefügt. Diese Zahl löscht in der Differenz, so dass die Arbeit unabhängig von der Referenz ist.
:::

:::esempio{titolo="Potenzial null bei nicht verschwindendem Feld"}
Die Potentiale aufgrund mehrerer Quellen **add algebraisch**, während die Felder als Vektoren hinzufügen. Die Ladungen sind $+2{,}0\,\mathrm{nC}$ und $-2{,}0\,\mathrm{nC}$ im Abstand von $0{,}20\,\mathrm m$. Der durchschnittlich $P$ liegt $0{,}10\,\mathrm m$ von jeder Unterkunft entfernt. Jede Ladung gibt ein Feld vom Betrag $k_e\dfrac{Q}{r^2}\simeq1{,}80\cdot10^3\,\mathrm{N/C}$ und die beiden Felder haben die gleiche Richtung, also $E_P\simeq3{,}60\cdot10^3\,\mathrm{N/C}$. Das Potential ist $k_e\dfrac{Q}{r}-k_e\dfrac{Q}{r}=0$, obwohl das Feld nicht Null ist. Eine Prüfladung $+1{,}0\,\mathrm{nC}$ in $P$ erleidet die Kraft $3{,}6\,\mathrm{\mu N}$ und hat eine potentielle Energie nichts.

::grafico{assi=0 uguale=1 segmenti="1,2,5,2" vettori="3,2,4.4,2,E" punti="1,2,pieno,+Q;5,2,pieno,−Q;3,2,pieno,P" xmin=0 xmax=6 ymin=0.5 ymax=3.5 titolo="Im Mittelpunkt $P$ zeigt das Feld zur negativen Ladung und das Potenzial ist null."}
:::

:::esempio{titolo="Potenzial einer einzelnen Quelle"}
Die Kurven stellen zwei verschiedene Fälle dar, mit Quelle $+1{,}0\,\mathrm{nC}$ oder $-1{,}0\,\mathrm{nC}$. Bei größeren Entfernungen sinkt die Größe des Potentials als $\dfrac1r$ und das Potential nähert sich von gegenüberliegenden Seiten Null.

::grafico{f="899/x;-899/x" xmin=0 xmax=60 ymin=-130 ymax=130 punti="10,89.9,pieno,A;10,-89.9,pieno,B" nomi="r,V" legenda="Q=+1\,\mathrm{nC};Q=-1\,\mathrm{nC}" titolo="Abstand in Zentimetern und Potenzial in Volt. Die Punkte A und B liegen bei $r=10\,\mathrm{cm}$."}
:::

## Homogenes Feld und Äquipotenzialflächen

::::teorema{#campo-potenziale titolo="Potenzialdifferenz in einem homogenen Feld"}
$\vec E$ sei ein homogenes Feld von $E$. Wenn die Verschiebung von $A$ bis $B$ einen Winkel $\theta$ mit dem Feld macht, dann
$$
V_B-V_A=-E\,d\cos\theta,
$$
wobei $d$ die Größe der Verschiebung ist. Das Potential sinkt in Richtung des Feldes und bleibt konstant, wenn die Verschiebung senkrecht zum Feld ist.

:::dimostrazione
Die Kraft auf die Prüfladung ist $q\vec E$. Die Arbeit entlang der Verschiebung $\vec d$ ist $q\vec E\cdot\vec d=qEd\cos\theta$. Die Formel ergibt, dass dies $-q(V_B-V_A)$ und die Division durch $q\ne0$ ist. Die Projektion der Verschiebung auf das Feld ist ausreichend, weil die senkrechte Komponente ein Nullpunktprodukt ergibt.
:::
::::

:::osservazione{titolo="Das Feld als Änderung des Potenzials"}
Für eine Verschiebung entlang des Feldes ergibt die Formel $E=\dfrac{|\Delta V|}{d}$, so dass das Feld auch in $\mathrm{V/m}$ und $1\,\mathrm{V/m}=1\,\mathrm{N/C}$ gemessen wird, seit $\dfrac{\mathrm V}{\mathrm m}=\dfrac{\mathrm J}{\mathrm C\,\mathrm m}=\dfrac{\mathrm N}{\mathrm C}$. In einem homogenen Feld ist das Potential eine lineare Funktion der Position entlang des Feldes, mit Steigung $-E$.
:::

:::esempio{titolo="Ortsabhängiges Potenzial zwischen zwei Kondensatorplatten"}
Zwei Kondensatorplatten sind $5{,}0\,\mathrm{cm}$ und haben Potential $100\,\mathrm V$ und $0\,\mathrm V$. Das Feld beträgt $E=\dfrac{100\,\mathrm V}{0{,}050\,\mathrm m}=2000\,\mathrm{V/m}$. Im Abstand $x$ von der ersten Platte beträgt das Potential $V(x)=100\,\mathrm V-\left(20\,\mathrm{V/cm}\right)x$. A $x=3{,}0\,\mathrm{cm}$ ist $V=40\,\mathrm V$.

::grafico{f="100-20*x" xmin=0 xmax=5 ymin=0 ymax=120 punti="3,40,pieno,P" nomi="x,V" titolo="Abstand von der ersten Platte in Zentimetern und Potenzial in Volt. Die Steigung beträgt $-20\,\mathrm{V/cm}=-2000\,\mathrm{V/m}$."}
:::

:::attenzione
Das Theorem beinhaltet die Projektion der Verschiebung auf das Feld, nicht den Abstand zwischen den Punkten. In einem Feld von $600\,\mathrm{V/m}$ führt eine Verschiebung von $3{,}0\,\mathrm{cm}$ entlang des Feldes und $4{,}0\,\mathrm{cm}$ senkrecht zu ihm die beiden Punkte in $5{,}0\,\mathrm{cm}$ Entfernung. Der potenzielle Unterschied ist $-600\cdot0{,}030\,\mathrm V=-18\,\mathrm V$. Die Verwendung von $5{,}0\,\mathrm{cm}$ würde $-30\,\mathrm V$ geben.
:::

:::definizione{#equipotenziali titolo="Flächen konstanten Potenzials"}
Eine **equipotentielle Oberfläche** enthält Punkte mit dem gleichen Potential. Zwischen zwei solchen Punkten ist der potentielle Unterschied Null, also ist elektrische Arbeit Null auf jedem Pfad. Das Feld ist senkrecht zur Oberfläche, wo es ungleich Null ist. Wenn es eine Tangente hat, würde es auch während einer kleinen Verschiebung entlang der Oberfläche funktionieren.

Für eine Punktquelle sind die äquipotentials konzentrische Kugeln. Zwischen zwei idealen parallelen Platten sind sie Ebenen parallel zu den Platten. Ein Leiter im elektrostatischen Gleichgewicht ist äquipotential in seinem gesamten Material und auf seiner Oberfläche, weil das Feld im Inneren des Leiters ist Null. Das Potential des Leiters kann einen beliebigen Wert im Verhältnis zur gewählten Referenz haben.
:::

:::esempio{titolo="Äquivalent einer Punktladung"}
Lass $Q=+1{,}0\,\mathrm{nC}$, mit $k_e\simeq9\cdot10^9\,\mathrm{N\,m^2/C^2}$. Die Oberflächen bei $90$, $60$ und $30\,\mathrm V$ sind Kugeln mit Radius $10$, $15$ und $30\,\mathrm{cm}$, weil $r=\dfrac{k_eQ}{V}$. Zwischen den aufeinander folgenden Flächen ist der Unterschied des Potentials der gleiche, $30\,\mathrm V$, während die Entfernungen $5{,}0\,\mathrm{cm}$ und $15\,\mathrm{cm}$. Das mittlere Feld in den beiden Schichten ist somit $\dfrac{30\,\mathrm V}{0{,}050\,\mathrm m}=600\,\mathrm{V/m}$ und $\dfrac{30\,\mathrm V}{0{,}15\,\mathrm m}=200\,\mathrm{V/m}$. Das Feld ist daher stärker, wo die Aggregate näher zusammen sind.

::grafico{assi=0 uguale=1 curve="10*cos(t),10*sin(t),0,6.29;15*cos(t),15*sin(t),0,6.29;30*cos(t),30*sin(t),0,6.29" vettori="10,0,30,0,E" punti="0,0,pieno,+Q" etichette="0,11.5,90 V;0,16.5,60 V;0,31.5,30 V" xmin=-34 xmax=34 ymin=-34 ymax=34 titolo="Schnitt durch die Äquipotenzialflächen von $+1{,}0\,\mathrm{nC}$. Die Längen sind in Zentimetern angegeben und das Feld zeigt radial nach außen."}
:::

:::esempio{titolo="Verschränkte Verschiebung zwischen Kondensatorplatten"}
Zwei Kondensatorplatten sind $4{,}0\,\mathrm{cm}$ und ihre Möglichkeiten sind $120\,\mathrm{V}$ und $0\,\mathrm{V}$. Weit weg von den Kanten $E=\dfrac{120\,\mathrm{V}}{0{,}040\,\mathrm{m}}=3000\,\mathrm{V/m}$. Ein Punkt zwischen den Platten hat $V=60\,\mathrm{V}$. Alle Punkte auf derselben Ebene parallel zu den Platten haben dieses Potential. Von $A$ bis $B$ kommt nur die senkrechte Verschiebung zu den Platten in der Höhe der Hälfte des Abstandes zwischen den Platten, also $V_B-V_A=-60\,\mathrm V$ unabhängig von der Verschiebung parallel zu den Platten.

::grafico{linee="1,1 1,5;3,1 3,5;5,1 5,5" vettori="1.25,2,2.75,2,E;3.25,2,4.75,2,E" punti="1,3.15,pieno,A;3,4.1,pieno,B" segmenti="1,3.15,3,4.1" etichette="1,5.35,120 V;3,5.35,60 V;5,5.35,0 V" xmin=0 xmax=6 ymin=0 ymax=6 assi=0 titolo="Das Feld zeigt zur Platte mit dem niedrigeren Potenzial. Die gestrichelte Linie zeigt die Verschiebung von A nach B."}
:::

## Beschleunigung durch eine Spannung

:::teorema{#accelerazione-tensione titolo="Erworbene kinetische Energie"}
Wenn nur die elektrische Kraft wirkt, $K_f-K_i=q(V_i-V_f)$. Wenn das Teilchen in Ruhe beginnt,
$$
K_f=q(V_i-V_f)=\frac12mv^2.
$$
Um kinetische Energie zu gewinnen, bewegt sich eine positive Ladung in Richtung eines geringeren Potentials. Ein Elektron, das $q=-e$ hat, erhöht seine kinetische Energie, wenn es sich in Richtung höheres Potential bewegt. Die Geschwindigkeitsformel ist klassisch und gilt, wenn $v$ viel weniger als die Lichtgeschwindigkeit ist.

Der **Elektronvolt** ist die Energie, die ein Teilchen mit Ladungsbetrag $e$ erhält, wenn es durch eine mögliche Differenz von $1\,\mathrm V$ beschleunigt wird. Es gilt $1\,\mathrm{eV}\simeq1{,}60\cdot10^{-19}\,\mathrm{J}$. Ein Elektron, das durch $100\,\mathrm{V}$ beschleunigt wird, gewinnt $100\,\mathrm{eV}$, das heißt $1{,}60\cdot10^{-17}\,\mathrm{J}$. Mit $m_e=9{,}11\cdot10^{-31}\,\mathrm{kg}$ ist die klassische Geschwindigkeit $\sqrt{\dfrac{2K_f}{m_e}}\simeq5{,}93\cdot10^6\,\mathrm{m/s}$.
:::

:::esempio{titolo="Proton mit 2,0 kV beschleunigt"}
Ein Proton beginnt in Ruhe und überquert einen möglichen Unterschied von $2{,}0\,\mathrm{kV}$ in der Richtung, in der die elektrische Kraft positive Arbeit leistet. Seine kinetische Energie ist $2000\,\mathrm{eV}=3{,}20\cdot10^{-16}\,\mathrm J$. Mit $m_p=1{,}67\cdot10^{-27}\,\mathrm{kg}$ Geschwindigkeit ist
$$
v=\sqrt{\frac{2K_f}{m_p}}\simeq6{,}19\cdot10^5\,\mathrm{m/s}.
$$
Mit derselben Spannung würde ein Elektron eine Geschwindigkeit von $43$ mal größer erreichen, weil bei gleicher Energie die Geschwindigkeit umgekehrt proportional zur Quadratwurzel der Masse ist.
:::

:::esempio{titolo="Elektron zwischen zwei Kondensatorplatten"}
Ein Elektron beginnt bei $0\,\mathrm V$ von der Platte und erreicht das bei $100\,\mathrm V$. Das Feld weist auf das geringere Potential hin, das heißt links in der Figur. Das Elektron hat eine negative Ladung, so dass die Kraft $\vec F=-e\vec E$ nach rechts zeigt und seine Arbeit positiv ist. Die endgültige kinetische Energie ist $100\,\mathrm{eV}$.

::grafico{assi=0 uguale=1 linee="1,0.8 1,4.2;5,0.8 5,4.2" vettori="4.6,3.5,1.4,3.5,E;2.2,2.2,3.8,2.2,F" punti="2.2,2.2,pieno,e⁻" etichette="1,4.6,0 V;5,4.6,100 V" xmin=0 xmax=6 ymin=0 ymax=5.2 titolo="Das Feld $\vec E$ zeigt zum niedrigeren Potenzial, die Kraft $\vec F$ auf das Elektron in die entgegengesetzte Richtung."}
:::

:::attenzione
Die klassische Formel erfordert $v\ll c$. Ein Elektron, das von $100\,\mathrm{kV}$ beschleunigt wird, hat $K_f=1{,}60\cdot10^{-14}\,\mathrm J$ und die Formel würde $v\simeq1{,}87\cdot10^8\,\mathrm{m/s}$ geben, das heißt $62\%$ der Lichtgeschwindigkeit. Mit dieser Geschwindigkeit ist die Voraussetzung nicht zufrieden und das klassische Ergebnis nicht zuverlässig.
:::

## Elektrische Kapazität

:::definizione{#capacita titolo="Kondensator und Kapazität"}
Ein **Kondensator** besteht aus zwei Leitern, die durch eine Isoliervorrichtung getrennt sind, mit entgegengesetzten Ladungen $+Q$ und $-Q$. Hier ist $Q>0$ der Betrag der Ladung auf einer Platte und $\Delta V=V_+-V_->0$ die Spannung zwischen den Platten. Die Kapazität ist
$$
C=\frac{Q}{\Delta V},
$$
und wird in Faraden gemessen, mit $1\,\mathrm{F}=1\,\mathrm{C/V}$. Ein Kondensator von $2{,}0\,\mathrm{\mu F}$ zu $12\,\mathrm{V}$ hat Ladungen $+24\,\mathrm{\mu C}$ und $-24\,\mathrm{\mu C}$. Die Nettoladung der beiden Platten ist Null, während die Definition der Betrag der Ladung auf nur einer Platte verwendet.
:::

:::osservazione{titolo="Die Kapazität hängt von der Geometrie ab"}
Die Kapazität ist eine Eigenschaft des Kondensators. Es hängt von Form, Größe, Trennung und Dielektrikum ab, nicht von der Ladung. Ein $2{,}0\,\mathrm{\mu F}$-Kondensator mit $Q=24\,\mathrm{\mu C}$ hat $\Delta V=12\,\mathrm V$. Mit $Q=48\,\mathrm{\mu C}$ ha $\Delta V=24\,\mathrm V$ und dem $\dfrac{Q}{\Delta V}$-Verhältnis ist noch $2{,}0\,\mathrm{\mu F}$ wert.
:::

:::richiamo{titolo="Feld zwischen entgegengesetzt geladenen Platten"}
Voraussetzung: zwei unendlich parallele Ebenen im Vakuum haben Oberflächenladungsdichten $+\sigma_q$ und $-\sigma_q$. These: im Spalt ist das Feld gleichmäßig, von der positiven Ebene zur negativen gerichtet, und seine Größe ist $E=\dfrac{\sigma_q}{\varepsilon_0}$.
:::

::::teorema{#capacita-piano titolo="Kapazität des Plattenkondensators im Vakuum"}
Ein idealer Plattenkondensator hat Platten von $A$ im Abstand $d$, viel kleiner als ihre Abmessungen, mit Vakuum zwischen ihnen. Dann gilt
$$
C=\varepsilon_0\frac{A}{d}.
$$
Mit einem homogenen linearen Dielektrikum der Erlaubbarkeit $\varepsilon=\varepsilon_r\varepsilon_0$ anstelle von Vakuum wird $\varepsilon_0$ $\varepsilon$. Mit $A=0{,}010\,\mathrm{m^2}$ und $d=1{,}0\,\mathrm{mm}$ Im Vakuum ist die Kapazität wert $88{,}5\,\mathrm{pF}$. Das Ergebnis ermöglicht es, eine zugewiesene Kapazität zu entwerfen. Für $C=1{,}0\,\mathrm F$ mit $d=1{,}0\,\mathrm{mm}$ Das wäre gut $A=\dfrac{Cd}{\varepsilon_0}\simeq1{,}13\cdot10^8\,\mathrm{m^2}$, ein Quadrat von etwa $10{,}6\,\mathrm{km}$ Seite. Aus diesem Grund haben gewöhnliche Kondensatoren Kapazitäten von Mikrofaraden, Nanofaraden oder Picofaraden.

::grafico{assi=0 uguale=1 poligoni="1,3.5 5,3.5 5,3.8 1,3.8;1,0.2 5,0.2 5,0.5 1,0.5" vettori="2,3.4,2,0.6,E;3,3.4,3,0.6,E;4,3.4,4,0.6,E" segmenti="5.4,0.5,5.9,0.5;5.4,3.5,5.9,3.5;5.65,0.5,5.65,3.5" etichette="0.3,3.65,+Q;0.3,0.35,−Q;3,4.3,A;6.2,2,d" unicolore=1 xmin=0 xmax=6.8 ymin=0 ymax=4.8 titolo="Platten der Fläche $A$ im Abstand $d$. Dazwischen ist das Feld homogen und verläuft von der positiven zur negativen Platte."}

:::dimostrazione
Auf einer Platte der Ladung $Q$ und der Fläche $A$ beträgt die Oberflächendichte $\sigma_q=\dfrac{Q}{A}$. Für das Feld zwischen gegenüberliegenden Platten, $E=\dfrac{\sigma_q}{\varepsilon_0}=\dfrac{Q}{\varepsilon_0A}$. Das Feld ist gleichförmig und parallel zur Verschiebung von der positiven Platte zur negativen, so dass der potentielle Unterschied in einem homogenen Feld $\Delta V=Ed=\dfrac{Qd}{\varepsilon_0A}$ ergibt. $Q$ durch $\Delta V$ zu dividieren, ergibt $C=\dfrac{Q}{\Delta V}=\varepsilon_0\dfrac{A}{d}$, und der Faktor $Q$ storniert.
:::
::::

## Parallel- und Reihenschaltung von Kondensatoren

::::teorema{#associazioni titolo="gleichwertige Kapazität"}
Zwei Kondensatoren, die an die gleichen Knoten angeschlossen sind, sind in **parallel**. Sie haben die gleiche Spannung und die Ladungen auf den Platten, die mit einem Knoten verbunden sind. Zwei Kondensatoren, die in **Serie** angeschlossen sind, teilen sich einen Zwischenknoten. Wenn dieser Knoten von den anderen Zweigen isoliert und zunächst neutral ist, tragen seine beiden Platten Ladungen gleich groß und gegenüber im Zeichen. So addieren sich die Spannungen in Reihe und die Ladungen parallel. Für zwei Kondensatoren ergibt sich daraus
$$
C_{\mathrm{eq,par}}=C_1+C_2,\qquad
\frac1{C_{\mathrm{eq,ser}}}=\frac1{C_1}+\frac1{C_2}.
$$

:::dimostrazione
Parallel dazu beträgt $Q_{\mathrm{tot}}=C_1\Delta V+C_2\Delta V$, also das Verhältnis zur gemeinsamen Spannung $C_1+C_2$. In der Reihe $Q$ ist die übliche Ladungsbetrag und $\Delta V_{\mathrm{tot}}=\dfrac Q{C_1}+\dfrac Q{C_2}$. Die Teilung durch $Q$ ergibt den Gegenwert von $C_{\mathrm{eq,ser}}$.
:::
::::

:::esempio{titolo="Wie sich eine Spannung von 10 Volt aufteilt"}
Zwei $2$- und $3\,\mathrm{\mu F}$-Kondensatoren, die in Reihe angeschlossen sind, haben eine entsprechende Kapazität von $1{,}2\,\mathrm{\mu F}$. A $10\,\mathrm V$, die Serienladung ist $12\,\mathrm{\mu C}$ und die Spannungen sind $\dfrac{12}{2}\,\mathrm V=6\,\mathrm V$ und $\dfrac{12}{3}\,\mathrm V=4\,\mathrm V$. Für die gleiche Ladung ist der Tropfen größer über die kleinere Kapazität. Sind dieselben Kondensatoren parallel angeschlossen, so hat jeder die Quellspannung und die Ladungen $20$ bzw. $30\,\mathrm{\mu C}$. Die äquivalente Kapazität beträgt dann $5\,\mathrm{\mu F}$.

::schema{riferimento=0 linee="0,1.48 0,3 2.65,3;3.05,3 4.3,3;4.7,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.65,2.5 2.65,3.5;3.05,2.5 3.05,3.5;4.3,2.5 4.3,3.5;4.7,2.5 4.7,3.5" etichette="0.9,1.32,10 V;2.85,3.9,2 μF;4.5,3.9,3 μF" titolo="Die beiden in Reihe geschalteten Kondensatoren sind an eine Spannungsquelle von $10\,\mathrm V$ angeschlossen"}
:::

:::attenzione
In Reihe teilt sich die Spannung nicht in gleiche Teile. Zwei $2\,\mathrm{\mu F}$ und $8\,\mathrm{\mu F}$ Kondensatoren, die mit $10\,\mathrm V$ verbunden sind, haben $C_{\mathrm{eq}}=1{,}6\,\mathrm{\mu F}$ und $Q=16\,\mathrm{\mu C}$. Die Spannungen sind $\dfrac{16}{2}\,\mathrm V=8\,\mathrm V$ und $\dfrac{16}{8}\,\mathrm V=2\,\mathrm V$, nicht $5\,\mathrm V$. Im Allgemeinen $\Delta V_1=\Delta V\,\dfrac{C_2}{C_1+C_2}$.
:::

## Gespeicherte Energie

:::teorema{#energia-condensatore titolo="Energie des elektrischen Feldes"}
Als idealer Kondensator wird geladen, die Spannung wächst als $\Delta V=\dfrac QC$. Für eine kleine zusätzliche Ladung $\Delta Q$, quasi statisch übertragen, beträgt die Ladearbeit $\Delta V\,\Delta Q$. Die Endenergie ist der Bereich des Dreiecks unter der Geraden im Spannungs-Ladungsdiagramm und gleich
$$
U_C=\frac12Q\Delta V=\frac12C(\Delta V)^2=\frac{Q^2}{2C}.
$$

::grafico{f="0.5*x" area="0.5*x;0;0;24" punti="24,12,pieno,A" xmin=0 xmax=30 ymin=0 ymax=16 nomi="Q,ΔV" legenda="C=2\,\mathrm{\mu F}" titolo="Ladung in Mikrocoulomb und Spannung in Volt. Die Dreiecksfläche beträgt $144\,\mathrm{\mu J}$."}

Der Faktor $\dfrac12$ erscheint, weil die Spannung beim Laden bei Null beginnt und auf ihren Endwert steigt. Für einen Plattenkondensator im Vakuum ergibt der Ersatz $C=\dfrac{\varepsilon_0 A}{d}$ und $\Delta V=Ed$ $U_C=\dfrac12\varepsilon_0E^2Ad$. Die Verteilung durch das Volumen $Ad$ ergibt die Energiedichte $u_E=\dfrac12\varepsilon_0E^2$ in der Region zwischen den Platten, wo das Feld gleichförmig ist.
:::

:::esempio{titolo="Blitz einer Kamera"}
Ein Kondensator von $100\,\mathrm{\mu F}$ ist bei $300\,\mathrm V$ geladen. Die gespeicherte Energie ist
$$
U_C=\frac12\cdot100\cdot10^{-6}\cdot300^2\,\mathrm J=4{,}5\,\mathrm J.
$$
Wenn Sie in $1{,}0\,\mathrm{ms}$ herunterladen, ist die durchschnittliche Leistung $\dfrac{4{,}5\,\mathrm J}{1{,}0\cdot10^{-3}\,\mathrm s}=4{,}5\,\mathrm{kW}$. Der Kondensator sammelt die Energie langsam an und gibt sie in kurzer Zeit frei, und deshalb ist die Energie viel größer als die der Quelle, die sie auflädt.
:::

:::osservazione{titolo="Energiedichte: zwei Feldwerte"}
Mit $\varepsilon_0=8{,}85\cdot10^{-12}\,\mathrm{F/m}$, ein $3{,}0\cdot10^3\,\mathrm{V/m}$ Feld hat $u_E=\dfrac12\varepsilon_0E^2\simeq4{,}0\cdot10^{-5}\,\mathrm{J/m^3}$. In der Luft beginnt eine Entladung bei ca. $3\cdot10^6\,\mathrm{V/m}$, und auf diesem Feld $u_E\simeq40\,\mathrm{J/m^3}$. Das Feld ist tausendmal größer und die Energiedichte eine Million mal größer, weil $u_E$ vom Quadrat von $E$ abhängt.
:::

## Einbringen eines Dielektrikums

:::osservazione{#dielettrico titolo="Isolierter oder an den Generator angeschlossener Kondensator"}
Enthält der Spalt zunächst ein Vakuum und bleibt die Geometrie fixiert, so vervielfacht das Füllen mit einem homogenen linearen Dielektrikum die Kapazität bis $\varepsilon_r$. Wenn der Kondensator **isoliert** ist, bleibt seine Ladung konstant, so dass Spannung und Energie als $\dfrac1C$. Bleibt sie an einer **idealen Spannungsquelle** angeschlossen, bleibt die Spannung konstant, so dass Ladung und gespeicherte Energie im Verhältnis zu $C$ wachsen.
:::

:::osservazione{titolo="Warum die elektrisch gesteuerten Felder reduzieren"}
Zwischen den Platten polarisiert das Feld die Moleküle des Dielektrikums. Auf der Vorderseite nahe der positiven Platte erscheint eine negative Polarisationsladung, und auf der Vorderseite nahe der negativen Platte eine positive. Diese Ladungen erzeugen ein Feld, das dem der Platten entgegengesetzt ist. Bei konstanter Ladung $Q$ wird das innere Feld $E=\dfrac{E_0}{\varepsilon_r}$, wobei $E_0$ das Feld im Vakuum ist. $d$ fest, $\Delta V=Ed$ wird auch durch $\varepsilon_r$ geteilt, in Übereinstimmung mit $C'=\varepsilon_rC$. Für $\varepsilon_r=3$ geht die Spannung von $12\,\mathrm V$ bis $4\,\mathrm V$.

::grafico{assi=0 uguale=1 poligoni="1,0.5 5,0.5 5,3.5 1,3.5" linee="0.5,3.5 5.5,3.5;0.5,0.5 5.5,0.5" etichette="0.2,4,+Q;0.2,0,−Q;1.6,3.1,− − − −;1.6,0.75,+ + + +;3,2,E = E₀/εᵣ" xmin=0 xmax=6 ymin=-0.5 ymax=4.5 titolo="Das Dielektrikum zwischen den Platten trägt Polarisationsladungen auf seinen Oberflächen. Die Feldstärke sinkt um den Faktor $\varepsilon_r$."}
:::

:::esempio{titolo="Das gleiche dielektrische in zwei Schaltkreisen"}
Ein Kondensator von $2\,\mathrm{\mu F}$ ist zunächst bei $12\,\mathrm V$, so dass es $Q=24\,\mathrm{\mu C}$ und $U_C=144\,\mathrm{\mu J}$. Ein Dielektrikum mit $\varepsilon_r=3$ erhöht die Kapazität auf $6\,\mathrm{\mu F}$.

- Wenn der Kondensator vor dem Einsetzen getrennt ist, $Q=24\,\mathrm{\mu C}$. Die Spannung sinkt auf $4\,\mathrm V$ und die Energie auf $\dfrac12\cdot24\cdot4\,\mathrm{\mu J}=48\,\mathrm{\mu J}$. Der Unterschied von $96\,\mathrm{\mu J}$ kann mechanische Arbeiten oder zerstreut werden.
- Wenn die Quelle verbunden bleibt, $\Delta V=12\,\mathrm V$. Die Ladung steigt auf $72\,\mathrm{\mu C}$ und die Energie steigt auf $432\,\mathrm{\mu J}$. Die Quelle bewegt $48\,\mathrm{\mu C}$ Ladung durch $12\,\mathrm V$, liefert $576\,\mathrm{\mu J}$. $288\,\mathrm{\mu J}$ erhöht die Energie des Kondensators. Die restlichen $288\,\mathrm{\mu J}$ können als mechanische Arbeit übertragen oder abgeführt werden, je nachdem, wie die Dielektrik eingesetzt wird.
:::

## Kugelförmige Leiter

:::richiamo{titolo="Feld einer geladenen leitfähigen Kugel"}
Voraussetzung: Eine leitende Kugel mit Radius $R$ befindet sich im elektrostatischen Gleichgewicht und trägt die Gesamtladung $Q$ auf der Oberfläche. These: Das Feld ist Null für $r<R$ und entspricht $E=k_e\dfrac{Q}{r^2}$ für $r>R$, wie bei einer Punktladung $Q$ in der Mitte.
:::

::::teorema{#sfera-conduttrice titolo="Potential und Fähigkeit einer Leitsphäre"}
Für eine isolierte leitende Kugel mit Radius $R$ und Ladung $Q$, mit Nullpotential bei Unendlichkeit,
$$
V=\begin{cases}k_e\dfrac{Q}{r} & r\ge R,\\[8pt] k_e\dfrac{Q}{R} & r\le R.\end{cases}
$$
Die Kugel hat daher Kapazität $C=\dfrac{Q}{V}=4\pi\varepsilon_0R$. Die Kapazität eines isolierten Leiters wird relativ zur Referenz in der Unendlichkeit gemessen.

::grafico{f="x<10?899:8990/x" xmin=0 xmax=60 ymin=0 ymax=1000 punti="10,899,pieno,R" nomi="r,V" titolo="Abstand vom Mittelpunkt in Zentimetern und Potenzial in Volt für $R=10\,\mathrm{cm}$ und $Q=10\,\mathrm{nC}$. Im Inneren ist das Potenzial konstant."}

:::dimostrazione
Außerhalb der Kugel ist das Feld das gleiche wie das einer Punktladung $Q$ in der Mitte. Daher sind die potenziellen Unterschiede zwischen zwei äußeren Punkten gleich und mit Null bei Unendlichkeit ist das Potential $k_e\dfrac{Q}{r}$. Auf der Oberfläche ist es $k_e\dfrac{Q}{R}$. Innerhalb der Kugel ist das Feld gleich Null, also ist der potentielle Unterschied zwischen zwei inneren Punkten gleich Null und das Potential gleich dem Wert auf der Oberfläche. Schließlich erhalten wir seit $k_e=\dfrac{1}{4\pi\varepsilon_0}$ $C=\dfrac{Q}{k_eQ/R}=4\pi\varepsilon_0R$.
:::
::::

:::esempio{titolo="Die Erde als kugelförmiger Leiter"}
Mit $R=6{,}37\cdot10^6\,\mathrm m$ ist die Kapazität $C=\dfrac{R}{k_e}\simeq7{,}09\cdot10^{-4}\,\mathrm F=709\,\mathrm{\mu F}$. Eine leitende Kugel von $10\,\mathrm{cm}$ Radius mit $Q=10\,\mathrm{nC}$ hat $V=\dfrac{8{,}99\cdot10^9\cdot10\cdot10^{-9}}{0{,}10}\,\mathrm V=899\,\mathrm V$, und seine Kapazität ist $11{,}1\,\mathrm{pF}$.
:::

::::teorema{#sfere-collegate titolo="Verwandte Übertragungskugeln"}
Zwei leitende Kugeln von Radien $R_1$ und $R_2$ sind sehr weit voneinander entfernt und durch einen dünnen Draht verbunden. Sie haben das gleiche Potential, die Ladungen sind im Verhältnis $\dfrac{Q_1}{Q_2}=\dfrac{R_1}{R_2}$, und die Oberflächendichten sind im Verhältnis $\dfrac{\sigma_1}{\sigma_2}=\dfrac{R_2}{R_1}$.

:::dimostrazione
Der Draht und die beiden Kugeln bilden einen einzelnen Leiter im Gleichgewicht, so dass die Potentiale gleich sind, $k_e\dfrac{Q_1}{R_1}=k_e\dfrac{Q_2}{R_2}$. Daraus folgt, dass $\dfrac{Q_1}{Q_2}=\dfrac{R_1}{R_2}$. Da $\sigma=\dfrac{Q}{4\pi R^2}$ ist das Verhältnis der Dichten
$$
\frac{\sigma_1}{\sigma_2}=\frac{Q_1}{Q_2}\cdot\frac{R_2^2}{R_1^2}=\frac{R_1}{R_2}\cdot\frac{R_2^2}{R_1^2}=\frac{R_2}{R_1}.
$$
:::
::::

:::esempio{titolo="Wirkung der Spitzen"}
Zwei Kugeln mit Radius $10\,\mathrm{cm}$ und $2{,}0\,\mathrm{cm}$ sind verbunden und tragen zusammen $12\,\mathrm{nC}$. Die Ladungen sind im $5$-Bericht, also $Q_1=10\,\mathrm{nC}$ und $Q_2=2{,}0\,\mathrm{nC}$, und das gemeinsame Potential ist $899\,\mathrm V$. Die Felder außerhalb der Flächen, $E=k_e\dfrac{Q}{R^2}$, sind $8{,}99\cdot10^3\,\mathrm{V/m}$ und $4{,}5\cdot10^4\,\mathrm{V/m}$ wert. Wo der Krümmungsradius kleiner ist, sind die Ladungsdichte und das Feld größer, und deshalb beginnt eine Entladung leichter von einem Punkt aus.
:::

::::teorema{#condensatore-sferico titolo="Kugelkondensator"}
Eine leitfähige Kugel mit Radius $R_1$ mit Ladung $+Q$ ist von einer konzentrischen leitfähigen Kugelschale mit Radius $R_2>R_1$ mit Gesamtladung $-Q$ umgeben. Die Spannung und die Kapazität sind
$$
\Delta V=k_eQ\left(\frac{1}{R_1}-\frac{1}{R_2}\right),\qquad
C=4\pi\varepsilon_0\frac{R_1R_2}{R_2-R_1}.
$$

:::dimostrazione
Für $R_1\le r\le R_2$ ist das Potential die Summe aus zwei Beiträgen. Die innere Kugel gibt $k_e\dfrac{Q}{r}$. Die Schale, mit Ladung $-Q$ auf einer kugelförmigen Oberfläche des Radius $R_2$ verteilt, gibt ein konstantes Potential in sich, gleich dem Wert auf der Oberfläche, das heißt, $-k_e\dfrac{Q}{R_2}$. Daher gilt $V(r)=k_eQ\left(\dfrac{1}{r}-\dfrac{1}{R_2}\right)$. Auf der Außenplatte $V(R_2)=0$ und auf der Innenplatte $V(R_1)=k_eQ\left(\dfrac{1}{R_1}-\dfrac{1}{R_2}\right)$, die Spannung $\Delta V$. $Q$ durch $\Delta V$ teilen und $k_e=\dfrac{1}{4\pi\varepsilon_0}$ zurückrufen, finden wir $C=\dfrac{R_1R_2}{k_e(R_2-R_1)}$.
:::
::::

:::osservazione{titolo="Vergleich mit dem Plattenkondensator"}
Mit $R_1=5{,}0\,\mathrm{cm}$ und $R_2=6{,}0\,\mathrm{cm}$ hat man $C\simeq33{,}4\,\mathrm{pF}$. Wenn der Raum zwischen den Kondensatorplatten auf $d=1{,}0\,\mathrm{mm}$ reduziert wird, mit $R_1=5{,}0\,\mathrm{cm}$ und $R_2=5{,}1\,\mathrm{cm}$, gibt die Formel $283{,}6\,\mathrm{pF}$. Der Plattenkondensator mit $A=4\pi R_1^2$ und der gleiche Abstand gibt $\varepsilon_0\dfrac{A}{d}\simeq278{,}0\,\mathrm{pF}$, mit einem Abstand von $2{,}0\%$. Wenn $d\ll R_1$ die beiden Formeln übereinstimmen, weil $R_1R_2\simeq R_1^2$.
:::

## Verbinden geladener Kondensatoren

::::teorema{#condensatori-collegati titolo="Endspannung und Energieverlust"}
Zwei Kondensatoren mit Kapazität $C_1$ und $C_2$, mit Ausgangsspannungen $V_1$ und $V_2$, werden von ihren Quellen getrennt und miteinander verbunden, wobei die positiven Platten miteinander verbunden und die negativen Platten miteinander verbunden sind. Die gemeinsame Endspannung ist
$$
V=\frac{C_1V_1+C_2V_2}{C_1+C_2},
$$
und die gespeicherte Energie sinkt um
$$
\Delta U=\frac{1}{2}\,\frac{C_1C_2}{C_1+C_2}\,(V_1-V_2)^2\ge0.
$$

:::dimostrazione
Die positiven Platten bilden ein isoliertes System, so dass ihre Gesamtladung erhalten bleibt und $Q_1+Q_2=C_1V_1+C_2V_2$ entspricht. Nach dem Anschluss sind die Kondensatoren parallel zur gemeinsamen Spannung $V$, so dass die Gesamtladung auch $(C_1+C_2)V$ beträgt. Äquieren gibt die Formel für $V$. Die Endenergie ist $U_f=\dfrac{1}{2}(C_1+C_2)V^2=\dfrac{(C_1V_1+C_2V_2)^2}{2(C_1+C_2)}$ und die Anfangsenergie $U_i=\dfrac{1}{2}C_1V_1^2+\dfrac{1}{2}C_2V_2^2$. Ihr Unterschied ist
$$
\begin{aligned}
U_i-U_f&=\frac{(C_1+C_2)(C_1V_1^2+C_2V_2^2)-(C_1V_1+C_2V_2)^2}{2(C_1+C_2)} \\[6pt]
&=\frac{C_1C_2V_1^2+C_1C_2V_2^2-2C_1C_2V_1V_2}{2(C_1+C_2)} \\[6pt]
&=\frac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}.
\end{aligned}
$$
Der Zähler ist ein Quadrat, also $U_i-U_f\ge0$.
:::
::::

:::esempio{titolo="Ein Ladekondensator, der mit einem Abgas verbunden ist"}
Ein Kondensator von $4{,}0\,\mathrm{\mu F}$ zu $12\,\mathrm V$ wird mit einem von $2{,}0\,\mathrm{\mu F}$ Entlade. Die Anfangsladung ist $48\,\mathrm{\mu C}$, also $V=\dfrac{48}{6}\,\mathrm V=8{,}0\,\mathrm V$. Die Energie reicht von $288\,\mathrm{\mu J}$ bis $\dfrac{1}{2}\cdot6\cdot8^2\,\mathrm{\mu J}=192\,\mathrm{\mu J}$. Ein Verlust von $96\,\mathrm{\mu J}$ tritt auf, gleich $\dfrac{1}{2}\cdot\dfrac{8}{6}\cdot12^2\,\mathrm{\mu J}$. Die fehlende Energie wird in Wärme in den Drähten, in einen möglichen Funken und in Strahlung umgewandelt.
:::

:::attenzione
Sind die Platten mit entgegengesetzter Polarität verbunden, so tritt die Spannung des zweiten Kondensators mit einem negativen Zeichen ein. Mit $4{,}0\,\mathrm{\mu F}$ zu $12\,\mathrm V$ und $2{,}0\,\mathrm{\mu F}$ zu $6{,}0\,\mathrm V$ verbunden positiv mit negativem steht $V_2=-6{,}0\,\mathrm V$ und befindet sich $V=\dfrac{48-12}{6}\,\mathrm V=6{,}0\,\mathrm V$. Mit $+6{,}0\,\mathrm V$ würden die Ladungen $48$ und $12\,\mathrm{\mu C}$ überschwemmt und $10\,\mathrm V$. In diesem Fall geht die Energie von $324\,\mathrm{\mu J}$ auf $108\,\mathrm{\mu J}$.
:::
