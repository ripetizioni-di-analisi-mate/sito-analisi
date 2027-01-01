---
titolo: "Druck und ruhende Fluide"
sommario: "Druck, Gleichgewicht von Flüssigkeiten, Pascalsches Prinzip, archimedischer Auftrieb und Schwimmbedingungen mit den Einheiten und Voraussetzungen jeder Formel."
---

## Fluide und Dichte

:::definizione{#fluidi titolo="Flüssigkeiten und Gase"}
Flüssigkeiten und Gase heißen **Fluide**, weil sie fließen können und die Form ihres Behälters annehmen. Das Volumen einer Flüssigkeit bleibt annähernd konstant. Ein Gas füllt den verfügbaren Raum aus und sein Volumen kann sich bei Druckänderungen erheblich ändern.

Eine Flüssigkeit ist in **statischem Gleichgewicht**, wenn jeder Teil davon im gewählten Bezugssystem ruht. In diesem Kapitel untersuchen wir Flüssigkeiten in Ruhe, deren Dichte gleichförmig und nahezu konstant ist. Diese Bedingungen beschreiben zum Beispiel noch Wasser in einem Tank. Für Flüssigkeiten im Gleichgewicht gelten nicht unbedingt Formeln für Wasser, das durch ein Rohr fließt.
:::

:::definizione{#densita titolo="Dichte"}
Die **Dichte** eines homogenen Körpers ist das Verhältnis seiner Masse $m$ zu seinem Volumen $V$,
$$
\rho=\frac{m}{V}.
$$
Der griechische Buchstabe $\rho$ wird "Ro" genannt. Im internationalen System wird die Dichte in $\mathrm{kg/m^3}$ gemessen. Die Formel ermöglicht es auch, die Masse aus einem bekannten Volumen, $m=\rho V$.

In den einleitenden Problemen wird häufig für Wasser $\rho=1000\,\mathrm{kg/m^3}$ genommen. In dieser Nähe haben $2\,\mathrm{L}=0{,}002\,\mathrm{m^3}$ Wasser Masse $m=1000\cdot0{,}002=2\,\mathrm{kg}$. Die tatsächliche Dichte hängt von Temperatur und Zusammensetzung ab; in den Übungen werden wir den angegebenen Wert im Text verwenden.
:::

## Kraft und Auflagefläche

:::definizione{#pressione titolo="Druck"}
**Pressure** beschreibt, wie konzentriert sich eine senkrechte Kraft auf eine Oberfläche. Wenn eine Normalkraft von der Stärke $F$ gleichmäßig über einen Bereich $A$ verteilt ist, ist der Druck
$$
p=\frac{F}{A}.
$$
Das Wort *normal* bedeutet senkrecht zur Oberfläche. Die Druckeinheit ist die **pascal** mit Symbol $\mathrm{Pa}$ und wird durch
$$
1\,\mathrm{Pa}=1\,\mathrm{N/m^2}.
$$
Wenn die Kraft ungleich verteilt ist, gibt das Verhältnis $\dfrac{F}{A}$ den durchschnittlichen Druck auf der Oberfläche an. Wenn der Druck gleichförmig ist, wird die Kraft durch $F=pA$ gegeben.

Eine Kraft von $200\,\mathrm{N}$ auf einer Fläche von $0{,}10\,\mathrm{m^2}$ erzeugt durchschnittliche Druck $2000\,\mathrm{Pa}$. Die gleiche Kraft, die auf $0{,}20\,\mathrm{m^2}$ verteilt ist, erzeugt $1000\,\mathrm{Pa}$. Für eine gegebene Kraft, verdoppelt die Fläche den Druck.

::grafico{assi=0 uguale=1 linee="-0.5,0 6,0" poligoni="0,0 1,0 1,1 0,1;3,0 5,0 5,0.5 3,0.5" vettori="0.5,2,0.5,0.8,F;4,2,4,0.8,F" etichette="0.4,-0.5,A;4,-0.5,2A" xmin=-1 xmax=6 ymin=-1 ymax=2.8 titolo="Dieselbe Kraft auf doppelter Fläche erzeugt den halben mittleren Druck. Die Zeichnung vergleicht schematisch die Auflageflächen."}
:::

:::osservazione{titolo="Umrechnung von Flächeneinheiten"}
Ein Meter enthält hundert Zentimeter, also ein Quadratmeter enthält $100\cdot100=10000$ Quadratzentimeter. Daher gilt
$$
1\,\mathrm{cm^2}=0{,}0001\,\mathrm{m^2}.
$$
Zum Beispiel ist ein Bereich von $25\,\mathrm{cm^2}$ $0{,}0025\,\mathrm{m^2}$ wert. Um den Bereich zu konvertieren, ist es notwendig, Druck in Pascal zu erhalten, wenn die Kraft in Newton ausgedrückt wird.
:::

## Druck in einem ruhenden Fluid

:::teorema{#pressione-fluido titolo="Druckkräfte"}
Eine Flüssigkeit im Gleichgewicht übt an einer Wand eine Kraft senkrecht zur Wand aus. An jedem gegebenen Punkt hat der Druck den gleichen Wert in alle Richtungen. Dies ist eine Eigenschaft von Flüssigkeiten im Gleichgewicht.

Druck ist eine skalare Menge. Die Richtungen der Kräfte, die es erzeugt, hängen von den Oberflächen ab, auf die sie wirken. Wasser in einem Tank übt eine Abwärtskraft auf den Boden und horizontale Kräfte auf die vertikalen Wände aus.

Zum Beispiel erzeugt ein gleichmäßiger Druck von $3000\,\mathrm{Pa}$ auf einer kleinen flachen Fläche von $0{,}002\,\mathrm{m^2}$ eine Kraft vom Betrag $6\,\mathrm{N}$, die senkrecht zur Oberfläche gerichtet ist. Wenn sich eine andere Flüssigkeit auf der anderen Seite befindet, trägt auch ihr Druck zur resultierende Kraft bei.
:::

:::definizione{#pressione-assoluta-relativa titolo="Absolutdruck und Relativdruck"}
Die **Absolutdruck** ist auf Leere bezogen. **Relativdruck** ist der Unterschied zwischen dem absoluten Druck $p$ und einem Referenzdruck $p_0$, der häufig atmosphärischer Druck ist,
$$
p_{\mathrm{rel}}=p-p_0.
$$
Die Luft übt auch Druck auf die freie Oberfläche einer Flüssigkeit aus. In den Berechnungen werden wir den Wert $p_0$ in dem Problem angegeben verwenden. Ein gemeinsamer ungefährer Wert ist $100000\,\mathrm{Pa}$.

Wenn der absolute Druck in einem Behälter $130000\,\mathrm{Pa}$ beträgt, während der Luftdruck draußen $100000\,\mathrm{Pa}$ beträgt, beträgt der Relativdruck $30000\,\mathrm{Pa}$. Die beiden Messungen beschreiben den gleichen Zustand im Verhältnis zu verschiedenen Referenzen.
:::

## Druck und Tiefe

::::teorema{#stevino titolo="Hydrostatisches Grundgesetz"}
In einer ruhenden Flüssigkeit mit gleichmäßiger Dichte $\rho$ steigt der Druck mit der Tiefe unter der Oberfläche. Wenn der Oberflächendruck $p_0$ beträgt und die vertikale Tiefe $h$ beträgt, dann
$$
p=p_0+\rho gh.
$$
Das Symbol $g$ bezeichnet die Beschleunigung durch die Schwerkraft, angenommen konstant. Der Begriff $\rho gh$ ist die Druckerhöhung im Verhältnis zur Oberfläche. Die Tiefe wird vertikal gemessen, unabhängig von der Form des Behälters.

:::dimostrazione
Betrachten wir eine imaginäre vertikale Flüssigkeitssäule mit Querschnittsfläche $A$ und Höhe $h$. Sein Volumen ist $Ah$ und seine Masse ist $\rho Ah$, so dass sein Gewicht $\rho Ahg$ ist. Die Kraft $pA$ wirkt nach oben auf der Basis, während $p_0A$ nach unten auf der Oberseite wirkt. Vertikales Gleichgewicht
$$
pA=p_0A+\rho Ahg.
$$
Alle Terme nach dem Gebiet zu unterscheiden $A$ gibt $p=p_0+\rho gh$.
:::
::::

:::esempio{titolo="Zwei Meter unter der Oberfläche"}
Ein Tank hält Wasser mit einer Dichte von $1000\,\mathrm{kg/m^3}$ und einem Oberflächendruck von $p_0=100000\,\mathrm{Pa}$. A $2\,\mathrm{m}$ Tiefe, mit $g=9{,}81\,\mathrm{m/s^2}$, hat man
$$
\begin{aligned}
p_{\mathrm{rel}}&=1000\cdot9{,}81\cdot2\,\mathrm{Pa}\\[6pt]
&=19620\,\mathrm{Pa},\\[6pt]
p&=100000\,\mathrm{Pa}+19620\,\mathrm{Pa}\\[6pt]
&=119620\,\mathrm{Pa}.
\end{aligned}
$$
Der Druck im Verhältnis zur Oberfläche ist proportional zur Tiefe. Der Graph des absoluten Drucks beginnt bei $p_0$, wenn $h=0$.

::grafico{f="9.81*x" xmin=0 xmax=4 ymin=0 ymax=40 nomi="h,p" punti="2,19.62" legenda="p_{\mathrm{rel}}=9{,}81h" titolo="Überdruck im Wasser mit $h$ in Metern und $p_{\mathrm{rel}}$ in Kilopascal für $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$."}
:::

## Flüssigkeitsstände in kommunizierenden Gefäßen

:::teorema{#vasi-comunicanti titolo="Flüssigkeitsstände in kommunizierenden Gefäßen"}
Wenn die angeschlossenen Behälter dieselbe Flüssigkeit in Ruhe halten und ihre freien Oberflächen unter demselben Druck stehen, erreicht die Flüssigkeit in jedem Behälter den gleichen Füllstand. Dies vernachlässigt Oberflächenspannungseffekte, die in sehr engen Rohren signifikant sein können.

Dies ist so, weil der Druck an zwei beliebigen Stellen bei gleicher Höhe in der angeschlossenen Flüssigkeit gleich sein muss. Nach dem hydrostatischen Druckgesetz, wenn $p_0$, $\rho$ und $g$ gleich sind, erfordern gleiche Drücke gleiche Tiefen unter den freien Oberflächen.

Die Flüssigkeit in einem breiten Behälter und einem schmalen Rohr, das an der Basis verbunden ist, erreicht somit die gleiche Höhe, auch wenn sie unterschiedliche Volumen haben. Wenn beispielsweise eine freie Fläche $20\,\mathrm{cm}$ über der Verbindung liegt, ist die andere ebenfalls in gleicher Höhe wie $20\,\mathrm{cm}$ im Gleichgewicht.

::grafico{assi=0 uguale=1 linee="0,3.2 0,0 5,0 5,3.2;2,3.2 2,1 4,1 4,3.2" poligoni="0,0 5,0 5,2.5 4,2.5 4,1 2,1 2,2.5 0,2.5" segmenti="0,2.5,5,2.5" etichette="0.8,2.9,p₀;4.5,2.9,p₀" xmin=-0.7 xmax=5.7 ymin=-0.5 ymax=3.7 titolo="Dieselbe Flüssigkeit in kommunizierenden Gefäßen. Bei gleichem Druck auf den Oberflächen stimmen die Pegel überein."}
:::

:::osservazione{titolo="Tiefen vergleichen"}
Zwei Punkte in derselben Flüssigkeit im Gleichgewicht haben denselben Druck, wenn sie in derselben Tiefe unter den gleichen Druckflächen liegen. Weder die Form der Wand noch die Gesamtflüssigkeitsmenge erscheinen im hydrostatischen Druckgesetz.

Zum Beispiel, bei $0{,}50\,\mathrm{m}$ unter der Wasseroberfläche, erhöht sich der Druck $4905\,\mathrm{Pa}$, sowohl in einem schmalen Behälter als auch in einem breiten. Dies betrifft den Druck, die Kraft am Boden hängt auch von seinem Bereich ab.
:::

## Druckübertragung

:::teorema{#pascal titolo="Pascalsches Prinzip"}
Eine Druckerhöhung, die auf eine im Gleichgewicht befindliche Flüssigkeit angewendet wird, wird auf jeden Teil der Flüssigkeit übertragen. Dies ist das Prinzip von **Pascal**, eine experimentell etablierte Eigenschaft von Flüssigkeiten.

In einer idealen Hydraulikpresse wirken zwei Kolben mit den Bereichen $A_1$ und $A_2$ auf dieselbe Flüssigkeit. Wenn die Kolben auf der gleichen Höhe sind, sind ihre Gewichte und Reibung zu vernachlässigen, und der äußere atmosphärische Druck ist der gleiche auf beiden, dann
$$
\frac{F_1}{A_1}=\frac{F_2}{A_2},
\qquad F_2=F_1\frac{A_2}{A_1}.
$$
Die Mengen $F_1$ und $F_2$ sind die Größen der von den Kolben übertragenen äußeren Kräfte. Der zusätzliche Druck ist an beiden Stellen gleich, während die Kräfte von den Bereichen abhängen.

Wenn die Fläche des zweiten Kolbens fünfmal so groß ist wie die des ersten, kann eine Kraft von $40\,\mathrm{N}$ auf dem ersten $200\,\mathrm{N}$ auf dem zweiten gleichsetzen. Im Betrieb muss der kleinere Kolben weiter verkehren, so dass die Zunahme der Kraft mit der Energieerhaltung übereinstimmt.
:::

## Auftriebskraft

::::teorema{#archimede titolo="Auftriebskraft"}
Die Druckkräfte auf den Körper, der in die Flüssigkeit in der Ruhe eingetaucht ist, erzeugen eine Netzaufwärtskraft. Seine Größe entspricht dem Gewicht der verdrängten Flüssigkeit. Diese Kraft ist die **buoyant Kraft**,
$$
F_A=\rho_f gV_{\mathrm{imm}},
$$
wobei $\rho_f$ die Flüssigkeitsdichte und $V_{\mathrm{imm}}$ das Volumen des eingetauchten Körperteils ist. Wenn der Körper vollständig eingetaucht ist, entspricht dieses Volumen dem Gesamtvolumen. Die Flüssigkeit soll die eingetauchte Oberfläche umgeben; bei einem Körper, der sich am Boden festhält, ist eine Untersuchung der tatsächlich vorhandenen Kräfte erforderlich.

:::dimostrazione
Für einen voll untergetauchten Parallelrohr mit einer horizontalen Grundfläche von $A$ und $H$ stehen die horizontalen Kräfte auf den Seitenseiten aus. Die untere Seite ist tiefer, so dass der Druck auf sie übertrifft, dass auf der oberen Seite durch $\rho_f gH$.

Die durch Druck verursachte Netto-Vertikalkraft ist daher
$$
F_A=(p_{\mathrm{inf}}-p_{\mathrm{sup}})A
=\rho_f gHA
=\rho_f gV.
$$
Die Kraft auf dem unteren Gesicht ist größer und zeigt nach oben, so dass die resultierende Kraft auch nach oben zeigt. Das Ergebnis hält auch für Körper anderer Formen.
:::
::::

:::esempio{titolo="Eingetauchtes Volumen"}
Ein Körper bewegt $0{,}003\,\mathrm{m^3}$ Wasser Dichte $1000\,\mathrm{kg/m^3}$. Die Auftriebskraft ist
$$
F_A=1000\cdot9{,}81\cdot0{,}003\,\mathrm{N}=29{,}43\,\mathrm{N}.
$$
Das gegebene Volumen bezieht sich auf den eingetauchten Teil. Wenn nur die Hälfte eines Volumens von $0{,}006\,\mathrm{m^3}$ unter Wasser ist, ist das Volumen, das Sie verwenden müssen, genau $0{,}003\,\mathrm{m^3}$.
:::

## Schwimmen und scheinbares Gewicht

:::teorema{#galleggiamento titolo="Gleichgewicht eines schwimmenden Körpers"}
Für einen Körper, der unter der Wirkung seines Gewichts und der Auftriebskraft der Flüssigkeit allein in Ruhe schwebt,
$$
F_A=mg,
\qquad V_{\mathrm{imm}}=\frac{m}{\rho_f}.
$$
Die Auftriebskraft der Luft wird vernachlässigt. Für einen homogenen Körper mit Dichte $\rho_c$ und Gesamtvolumen $V$, die Masse ist $m=\rho_c V$, so
$$
\frac{V_{\mathrm{imm}}}{V}=\frac{\rho_c}{\rho_f}.
$$
Ein Körper mit einer Dichte von $600\,\mathrm{kg/m^3}$ schwebt in Wasser der Dichte $1000\,\mathrm{kg/m^3}$ mit $60\%$ seines Volumens untergetaucht. Ist der Körper dichter als die Flüssigkeit, übersteigt sein Gewicht die Auftriebskraft, selbst wenn er vollständig unter Wasser ist, so sinkt der Körper, wenn er nicht unterstützt wird. Wenn die Dichten gleich sind, kann der Körper im Gleichgewicht bleiben, während er vollständig untertaucht ist.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,2.2 0,2.2;1.2,1.4 2.8,1.4 2.8,2.8 1.2,2.8" linee="0,3 0,0 4,0 4,3;0,2.2 1.2,2.2;2.8,2.2 4,2.2" vettori="2,2.1,2,3.4,Fₐ;2,2.1,2,0.8,P" xmin=-0.5 xmax=4.5 ymin=-0.4 ymax=4 titolo="Schwimmender Körper im Gleichgewicht. Gewichtskraft und Auftriebskraft sind gleich groß und entgegengesetzt gerichtet. Die Skizze ist qualitativ."}
:::

:::definizione{#peso-apparente titolo="Scheinbares Gewicht"}
Ein dickerer Körper als die Flüssigkeit, der an einem Leistungsprüfstand fest hängt und vollständig eingetaucht ist, ohne den Boden zu berühren, unterliegt drei Kräften. Das Gewicht ist nach unten gerichtet; die Spannung $T$ der Stütze und der archimedische Auftrieb sind nach oben gerichtet. Aus dem Gleichgewicht folgt
$$
T+F_A=mg,
\qquad T=mg-F_A.
$$
Der Federkraftmesser, die als **scheinliches Gewicht** bezeichnet wird, entspricht $T$. Die Masse und die Gravitationskraft bleiben gleich, während die Unterstützung weniger Kraft ausüben muss.

Wenn das Gewicht $50\,\mathrm{N}$ und die Auftriebskraft $20\,\mathrm{N}$ beträgt, dann ist der Federkraftmesser $30\,\mathrm{N}$. Die Auftriebskraft entspricht dem Unterschied zwischen dem Ablesen der Skala in der Luft, wobei die Auftriebskraft der Luft und das Ablesen in der Flüssigkeit vernachlässigt wird.
:::
