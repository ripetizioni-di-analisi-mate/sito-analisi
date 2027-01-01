---
titolo: "Erster Hauptsatz und thermodynamische Zustandsänderungen"
sommario: "Vorzeichen von Wärme und Arbeit, innere Energie, Zustandsänderungen idealer Gase, Druck-Volumen-Diagramme und Bilanzen bei Kreisprozessen."
---

## System und Vorzeichenkonventionen

:::definizione{#sistema titolo="Geschlossenes System und Energieaustausch"}
Das **System** ist der Teil der Materie, den wir untersuchen. Alles Übrige bildet die Umgebung. Ein geschlossenes System kann Energie, aber keine Materie austauschen. Das Gas in einem durch einen Kolben verschlossenen Zylinder kann von der heißen Wand Energie aufnehmen und einen Teil davon wieder abgeben, indem es den Kolben verschiebt. Die bewegliche Wand ist Teil der Systemgrenze, über die der Energieaustausch erfolgt.

Wärme $Q$ ist positiv, wenn sie in das System eintritt. Arbeit $W$ ist positiv, wenn das System es auf die Umgebung tut. Die Ausdehnung gegen einen positiven Außendruck hat daher $W>0$. Während der Kompression übt die Umgebung eine Kraft in Richtung der Kolbenverdrängung aus und überträgt Energie auf das System, so dass die Arbeit **durch das Gas** ist negativ. In diesem Kapitel werden geschlossene Systeme als Ganzes betrachtet, wobei sich die makroskopische Kinetik und die potentielle Energie vernachlässigbar verändern.
:::

:::esempio{titolo="Die Wahl der Grenze"}
Ein Heizelement erwärmt das Gas in einem starren, isolierten Behälter. Wenn das System sowohl das Gas als auch das Element enthält, gelangt Energie als elektrische Arbeit durch die Drähte. Besteht das System aus dem Gas allein, liegt das heiße Element außerhalb der gewählten Grenze und kann als Wärme Energie auf das Gas übertragen. Die Energiebilanz wird nach der Entscheidung geschrieben, welche Objekte zum System gehören.
:::

:::osservazione{titolo="Zylinder mit Kolben"}
Im Diagramm nimmt das Gas den Teil des Zylinders unter dem Kolben ein. Der Wärmepfeil, der auf das Gas zeigt, zeigt $Q>0$ an, und der Arbeitspfeil, der nach außen zeigt, zeigt $W>0$. Wenn der Kolben steigt, steigt das Volumen und das Gas funktioniert. Wenn der Kolben absteigt, kehrt der Arbeitspfeil um und $W<0$.

::grafico{linee="2,1 2,4.6;5,1 5,4.6;2,1 5,1;2,3 5,3" vettori="3.5,0.1,3.5,0.9,Q;3.5,3.1,3.5,4.4,W" etichette="3.5,2,Gas" xmin=0 xmax=7 ymin=0 ymax=5.5 assi=0 titolo="Die Wärme $Q$ gelangt durch den Zylinderboden ins Gas. Das Gas verrichtet die Arbeit $W$ am Kolben."}
:::

:::attenzione
Einige Texte verwenden $W$ für die Arbeit, die an *on* das Gas gemacht wurde und schreiben $\Delta U=Q+W$. Mit dieser Konvention hat eine Kompression positive Arbeit. Ein Gas, das $500\,\mathrm{J}$ als Wärme und $300\,\mathrm{J}$ als Arbeit vom Kolben empfängt, hat $\Delta U=800\,\mathrm{J}$ in beiden Konventionen. In diesem Kapitel $W$ ist die vom Gas verrichtete Arbeit, so $W=-300\,\mathrm{J}$ und
$$
\Delta U=500\,\mathrm{J}-(-300\,\mathrm{J})=800\,\mathrm{J}.
$$
:::

## Erster Hauptsatz

:::teorema{#primo-principio titolo="Energieerhaltung"}
Unter den genannten Annahmen gibt die Energieerhaltung für ein geschlossenes System
$$
\Delta U=Q-W,
$$
wobei $\Delta U=U_f-U_i$ die Änderung der inneren Energie, die mikroskopische Energie des Systems ist. Wenn das Gas $800\,\mathrm{J}$ absorbiert und $300\,\mathrm{J}$ Arbeit leistet, tritt $800\,\mathrm{J}$ ein und $300\,\mathrm{J}$ Blätter. Die innere Energie steigt damit um $500\,\mathrm{J}$.

Die innere Energie ist eine **Zustandsfunktion**, da ihre Veränderung nur von den Ausgangs- und Endzuständen abhängt. Die Berechnung von Wärme und Arbeit erfordert auch das Wissen über den Prozess, der sie verbindet. Zwei unabhängige Messungen können verwendet werden, um die dritte Menge bis $Q=\Delta U+W$ oder $W=Q-\Delta U$ zu finden.
:::

:::esempio{titolo="Wärmeübertragungskompression"}
Ein Gas gibt $200\,\mathrm{J}$ ab und erhält $500\,\mathrm{J}$ Arbeiten vom Kolben. Mit dem gewählten Kongress, $Q=-200\,\mathrm{J}$ und $W=-500\,\mathrm{J}$. Somit gilt
$$
\Delta U=-200\,\mathrm{J}-(-500\,\mathrm{J})=300\,\mathrm{J}.
$$
Das Gas verliert durch die Wand Energie, während der Kolben eine größere Menge an sie überträgt. Das Gleichgewicht ist positiv und die innere Energie steigt.
:::

:::esempio{titolo="Zeichenkombinationen"}
Die Bilanz $\Delta U=Q-W$ gibt je nach den Zeichen der Börsen unterschiedliche Ergebnisse.
- Mit $Q=+600\,\mathrm{J}$ und $W=+200\,\mathrm{J}$ hat man $\Delta U=+400\,\mathrm{J}$.
- Mit $Q=+200\,\mathrm{J}$ und $W=+600\,\mathrm{J}$ hat man $\Delta U=-400\,\mathrm{J}$. Das Gas arbeitet mehr als die Wärme, die es erhält, und der Unterschied kommt von seiner inneren Energie.
- Mit $Q=0$ und $W=+300\,\mathrm{J}$ hat man $\Delta U=-300\,\mathrm{J}$.
- Mit $Q=-300\,\mathrm{J}$ und $W=0$ hat man $\Delta U=-300\,\mathrm{J}$.

Die letzten beiden Fälle haben die gleiche Änderung der inneren Energie. Im dritten verliert das Gas durch die Arbeit Energie, im vierten verliert es durch die Freisetzung von Wärme.
:::

:::attenzione
Die absorbierte Wärme entspricht nur dann der Zunahme der inneren Energie, wenn die Gesamtarbeit Null ist. In einer reversiblen isothermen Ausdehnung eines idealen Gases $\Delta U=0$ und $Q=W>0$. Die gesamte Energie, die als Wärme empfangen wird, wird als Arbeit in die Umgebung übertragen.
:::

## Arbeit im Druck-Volumen-Diagramm

::::teorema{#lavoro-volume titolo="Expansions- und Kompressionsarbeiten"}
Betrachten Sie ein Gas in einem Zylinder mit einem idealen Kolben von vernachlässigbarer Masse und Reibung. Der Außendruck $p_{\mathrm{est}}$ ist konstant, und die einzige Arbeit ist Volumenarbeit. Die Volumenarbeit durch das Gas durchgeführt ist $W=p_{\mathrm{est}}(V_f-V_i)$. Ist der Prozess quasistatisch, kann der Gasdruck $p$ auf dem $p$-$V$ Diagramm verwendet werden. Die Arbeit ist der unter dem Pfad signierte Bereich, positiv während der Expansion und negativ während der Kompression.

:::dimostrazione
Der Kolben hat die Fläche $A$. Die Verschiebung $\Delta x$ zählt nach außen positiv. Die auf den Kolben wirkende Gegenkraft hat den Betrag $p_{\mathrm{est}}A$ und die Volumenänderung ist $\Delta V=A\Delta x$. Somit beträgt die ausgetauschte Arbeit $W=p_{\mathrm{est}}A\Delta x=p_{\mathrm{est}}\Delta V$. Ändert sich der Druck quasistatisch, lässt sich der Weg in immer kleinere Abschnitte zerlegen. Für jeden Abschnitt nähert das Produkt $p\Delta V$ die Arbeit an. Bei immer feinerer Unterteilung geht die Summe dieser Produkte in die vorzeichenbehaftete Fläche unter der Kurve über. Bei einem geradlinigen Abschnitt ist dies die Fläche eines Trapezes und beträgt
$$
W=\frac{p_i+p_f}{2}(V_f-V_i).
$$
:::
::::

:::esempio{titolo="Arbeiten an einer Isobarexpansion"}
A $150\,\mathrm{kPa}$ wird von $1$ auf $3\,\mathrm{L}$ erhöht. Da $1\,\mathrm{kPa}\cdot\mathrm{L}=10^3\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=1\,\mathrm{J}$ ergibt das Rechteck der Höhe $150\,\mathrm{kPa}$ und der Breite $2\,\mathrm{L}$ direkt $W=300\,\mathrm{J}$. Das gleiche Segment unter Druck zu bewegen, kehrt das Vorzeichen der Arbeit, weil $\Delta V=-2\,\mathrm{L}$.

::grafico{linee="1,150 3,150" area="150;0;1;3" punti="1,150,pieno,A;3,150,pieno,B" vettori="1.5,150,2.55,150" xmin=0 xmax=4 ymin=0 ymax=200 nomi="V,p (kPa)" titolo="Der Abschnitt von A nach B verläuft zu größeren Volumina. Der farbige Flächeninhalt beträgt $300\,\mathrm{J}$. Volumen in Litern."}
:::

:::esempio{titolo="Arbeit entlang eines geraden Abschnitts"}
Ein Gas geht quasi statisch von $A=(2\,\mathrm{L},240\,\mathrm{kPa})$ bis $B=(6\,\mathrm{L},120\,\mathrm{kPa})$ entlang eines Segments. Die Fläche unter dem Segment ist die eines Trapez mit Basen $240\,\mathrm{kPa}$ und $120\,\mathrm{kPa}$ und Höhe $4\,\mathrm{L}$. Daher gilt
$$
W=\frac{240+120}{2}\cdot4\,\mathrm{J}=720\,\mathrm{J}.
$$
Das Volumen steigt, so dass die Arbeit positiv ist. Der durchschnittliche Druck entlang des Segments beträgt $180\,\mathrm{kPa}$, ein Zwischenwert zwischen den Endpunkten und multipliziert mit $\Delta V=4\,\mathrm{L}$ ergibt den gleichen $720\,\mathrm{J}$.

::grafico{linee="2,240 6,120" area="300-30*x;0;2;6" punti="2,240,pieno,A;6,120,pieno,B" vettori="3.5,195,4.5,165" xmin=0 xmax=7 ymin=0 ymax=300 nomi="V,p (kPa)" titolo="Das Trapez unter der Strecke $AB$ hat den Flächeninhalt $720\,\mathrm{J}$. Volumen in Litern."}
:::

:::osservazione{titolo="Druck in der Atmosphäre"}
Wenn der Druck in Atmosphären und Volumen in Litern gegeben wird, ist das Produkt $1\,\mathrm{atm}\cdot\mathrm{L}$ ungefähr $101{,}3\,\mathrm{J}$, weil $1\,\mathrm{atm}\simeq1{,}013\cdot10^{5}\,\mathrm{Pa}$ und $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$. Ein Gas, das sich um $3\,\mathrm{L}$ bei konstantem Druck von $2\,\mathrm{atm}$ ausdehnt, macht $6\,\mathrm{atm\cdot L}\simeq608\,\mathrm{J}$.
:::

:::attenzione
Während eines schnellen Prozesses kann der Innendruck von Punkt zu Punkt im Gas variieren. In diesem Fall ist eine zwischen den Anfangs- und Endgleichgewichtszuständen gezogene Kurve nicht ausreichend, um die Arbeit zu finden. Im Ideal-Kolben-Modell wird der Außendruck während der Verschiebung benötigt.
:::

## Innere Energie und molare Wärmekapazitäten

:::definizione{#calori-molari titolo="Molwärmen bei konstantem Volumen und konstantem Druck"}
Die innere Energie eines idealen Gases hängt nur von der Temperatur ab. Wenn die molare Wärmekapazität bei konstantem Volumen $C_V$ ungefähr konstant über den berücksichtigten Temperaturbereich ist, dann $\Delta U=nC_V\Delta T$, wo $n$ die Menge in Molen ist und $\Delta T=T_f-T_i$. $C_V$ die Energie misst, die als Wärme pro Mol pro Kelvin geliefert werden muss, während das Volumen konstant gehalten wird. Ein klassisches monatomisches Idealgas hat $C_V=\dfrac{3}{2}R$. Ein diatomic ideales Gas mit aktiven Rotationen und vernachlässigbaren Vibrationen hat $C_V\simeq\dfrac{5}{2}R$. Diese Mol-Wärme-Kapazitäten werden im Jahr $\mathrm{J/(mol\,K)}$ gemessen.

Für einen einatomigen Gaskolben mit einer Erwärmung von $20\,\mathrm{K}$ mit $R=8{,}314\,\mathrm{J/(mol\,K)}$ wird $\Delta U=1\cdot\dfrac{3}{2}\cdot8{,}314\cdot20\,\mathrm{J}\simeq249\,\mathrm{J}$ erreicht. Die Wärme entspricht diesem Wert, wenn das Gas in einem starren Behälter eingeschlossen ist und nur Volumenarbeit leisten kann. Ein Zylinder mit Kolben ermöglicht auch den Austausch von Arbeiten.
:::

:::esempio{titolo="Zweiatomgas"}
Zwei Mol diatomisches Idealgas, mit $C_V=\dfrac{5}{2}R$, werden durch $30\,\mathrm{K}$ erhitzt. Die Änderung der inneren Energie ist
$$
\Delta U=2\cdot\frac{5}{2}\cdot8{,}314\cdot30\,\mathrm{J}\simeq1247\,\mathrm{J}.
$$
Mit denselben Molen und der gleichen Temperaturerhöhung würde ein einatomisches Gas $\Delta U=2\cdot\dfrac{3}{2}\cdot8{,}314\cdot30\,\mathrm{J}\simeq748\,\mathrm{J}$ haben. Diatomische Moleküle speichern auch Energie in Rotation, so dass sie für die gleichen $\Delta T$ mehr Energie benötigen.
:::

:::attenzione
Die Formel $\Delta U=nC_V\Delta T$ hält für jeden Prozess eines idealen Gases, nicht nur bei konstantem Volumen. Für einen Mol monatomaren Gases, der mit $100\,\mathrm{K}$ bei konstantem Druck erhitzt wird, $\Delta U=\dfrac{3}{2}R\cdot100\,\mathrm{K}\simeq1247\,\mathrm{J}$. Das Produkt $nC_p\Delta T\simeq2079\,\mathrm{J}$ ist die Wärme absorbiert und übersteigt $\Delta U$, weil es auch die Arbeit von etwa $831\,\mathrm{J}$ umfasst.
:::

:::richiamo{titolo="Ideale Gasstatusgleichung"}
Für $n$ Mol ideale Gas mit $p$, Volumen $V$ und absolute Temperatur $T$ ist $pV=nRT$, mit $R=8{,}314\,\mathrm{J/(mol\,K)}$. Wenn der Druck konstant ist, $p\,\Delta V=nR\,\Delta T$. Siehe das Kapitel über Temperatur, Wärme und ideale Gase.
:::

::::teorema{#relazione-mayer titolo="Bericht von Mayer"}
Für ein ideales Gas erfüllen die molare Wärmekapazität bei konstantem Druck $C_p$ und die bei konstantem Volumen $C_p-C_V=R$. Für die gleiche Temperaturerhöhung benötigt die konstante Einhaltung des Drucks mehr Wärme, weil das Gas sich ausdehnt und arbeitet.

:::dimostrazione
In einem quasistatischen isobarischen Heizprozess ergibt die Zustandsgleichung $p\Delta V=nR\Delta T$. Da $nC_p\Delta T$ als Wärme eintritt und das Gas $nR\Delta T$ Arbeit leistet, gibt das erste Gesetz
$$
nC_V\Delta T=nC_p\Delta T-nR\Delta T.
$$
Die Aufteilung durch $n\Delta T$ für eine nicht Null Änderung ergibt $C_V=C_p-R$.
:::
::::

## Isochoren und Isobaren

::::teorema{#isocora-isobara titolo="Zwei Transformationen mit konstanter Bindung"}
In einem **isochorischen Prozess** ist das Volumen konstant. Wenn Volumenarbeit die einzig mögliche Form der Arbeit ist, dann $W=0$ und $Q=nC_V\Delta T$. Das Segment auf dem Diagramm ist vertikal und hat eine Fläche von Null. Bei fester Menge und Volumen des Gases, $p\propto T$, so kann der Druckwechsel verwendet werden, um die Temperaturänderung zu finden.

Bei einem quasistatischen **isobarischen Prozess** ist der Druck konstant. Für ein ideales Gas, $W=nR\Delta T$ und $Q=nC_p\Delta T$. In der isobarischen Kühlung, $\Delta T<0$, so dass das Gas Verträge, arbeitet negativ und setzt Wärme. Für einen Mol monatomisches Gas, das in beiden Prozessen von $300$ auf $400\,\mathrm{K}$, $\Delta U\simeq1247\,\mathrm{J}$ erhitzt wird. Im isochorischen Prozess ist dies auch die Wärme absorbiert. Im isobarischen Prozess beträgt die Arbeit etwa $831\,\mathrm{J}$ und die Wärme etwa $2079\,\mathrm{J}$, berechnet vor dem Abrunden der Beiträge.

:::dimostrazione
Im isochorischen Prozess $\Delta V=0$, so $W=p\,\Delta V=0$ und das erste Gesetz gibt $Q=\Delta U$. Für ein ideales Gas $\Delta U=nC_V\Delta T$, also $Q=nC_V\Delta T$. Im quasistatischen isobarischen Prozess ergibt die Zustandsgleichung $W=p\,\Delta V=nR\,\Delta T$. Die innere Energie ändert sich noch um $\Delta U=nC_V\Delta T$, weil sie nur von der Temperatur abhängt. Das erste Gesetz gibt dann
$$
Q=\Delta U+W=n(C_V+R)\Delta T.
$$
Mayers Beziehung gibt $C_V+R=C_p$, also $Q=nC_p\Delta T$.
:::
::::

:::esempio{titolo="Heizung auf konstantem Volumen"}
Ein Gas in einem starren Behälter geht von $300$ bis $450\,\mathrm{K}$ ab $100\,\mathrm{kPa}$. Mit konstantem Volumen und Gasmenge, $\dfrac{p_f}{p_i}=\dfrac{T_f}{T_i}=\dfrac{450}{300}=\dfrac{3}{2}$, also $p_f=150\,\mathrm{kPa}$. Wenn das Gas aus $0{,}5\,\mathrm{mol}$ Monoatomen besteht, wird die absorbierte Wärme
$$
Q=\Delta U=0{,}5\cdot\frac{3}{2}\cdot8{,}314\cdot150\,\mathrm{J}\simeq935\,\mathrm{J}.
$$
:::

:::esempio{titolo="Isokora und Isobara mit der gleichen Temperaturänderung"}
Ein monatomisches Idealgas beginnt mit dem Zustand $A=(2\,\mathrm{L},100\,\mathrm{kPa})$. Ein isochorischer Prozess führt zu $B=(2\,\mathrm{L},150\,\mathrm{kPa})$ und ein isobarischer Prozess führt zu $C=(3\,\mathrm{L},100\,\mathrm{kPa})$. Da $p_BV_B=300\,\mathrm{J}=p_CV_C$ haben die Zustände $B$ und $C$ die gleiche Temperatur und in beiden Prozessen
$$
nR\Delta T=(300-200)\,\mathrm{J}=100\,\mathrm{J},
\qquad
\Delta U=\frac{3}{2}\cdot100\,\mathrm{J}=150\,\mathrm{J}.
$$
Im isochorischen Prozess $Q_{AB}=150\,\mathrm{J}$. Im isobarischen Prozess ist die Arbeit $W=100\cdot1\,\mathrm{J}=100\,\mathrm{J}$, also $Q_{AC}=(150+100)\,\mathrm{J}=250\,\mathrm{J}$. Die zusätzliche Wärme im Vergleich zum isochorischen Prozess entspricht der Arbeit.

::grafico{f="300/x" punti="2,100,pieno,A;2,150,pieno,B;3,100,pieno,C" linee="2,100 2,150;2,100 3,100" vettori="2,115,2,140;2.3,100,2.75,100" xmin=0 xmax=4 ymin=0 ymax=250 nomi="V,p (kPa)" legenda="\text{Isotherme }pV=300\,\mathrm{J}" titolo="Die Zustände $B$ und $C$ liegen auf derselben Isotherme und haben dieselbe Temperatur. Volumen in Litern."}
:::

:::esempio{#cammini titolo="Gleiche Zustände, zwei verschiedene Arbeitsbeträge"}
Ein ideales einatomiges Gas wird von $A=(2\,\mathrm{L},100\,\mathrm{kPa})$ auf $C=(4\,\mathrm{L},200\,\mathrm{kPa})$ erhöht. Seine Änderung der inneren Energie kann auch ohne Wissen $n$ berechnet werden, weil $nR\Delta T=\Delta(pV)$. Daher
$$
\Delta U=\frac32\left(p_CV_C-p_AV_A\right)
=\frac32(800-200)\,\mathrm{J}=900\,\mathrm{J}.
$$

::grafico{linee="2,100 2,200 4,200;2,100 4,100 4,200" punti="2,100,pieno,A;2,200,pieno,B;4,200,pieno,C;4,100,pieno,D" vettori="2,123,2,173;2.5,200,3.5,200;2.5,100,3.5,100;4,123,4,173" xmin=0 xmax=5 ymin=0 ymax=250 nomi="V,p (kPa)" titolo="Die Wege A-B-C und A-D-C haben dieselben Endpunkte. Der obere waagerechte Abschnitt entspricht der größeren Arbeit. Volumen in Litern."}

Die Arbeit entlang des isochorischen Segments $AB$ ist Null. Der Druck entlang des isobarischen Segments $BC$ beträgt $200\,\mathrm{kPa}$, also $W_{ABC}=200\cdot2\,\mathrm{J}=400\,\mathrm{J}$. Entlang des Pfades $ADC$ tritt die Ausdehnung nur bei $100\,\mathrm{kPa}$ auf, also $W_{ADC}=100\cdot2\,\mathrm{J}=200\,\mathrm{J}$. In beiden Fällen muss das Gas die gleichen $900\,\mathrm{J}$ inneren Energie gewinnen. $Q=\Delta U+W$ gibt $1300\,\mathrm{J}$ entlang $ABC$ und $1100\,\mathrm{J}$ entlang $ADC$.
:::

## Isothermen und Adiabaten

::::teorema{#isoterma titolo="Ideale umkehrbare Gasisoterm"}
In einem **isothermen Prozess** bleibt die Temperatur konstant. Für ein ideales Gas, $\Delta U=0$, also $Q=W$. Ist der Prozess reversibel, ist die Arbeit der signierte Bereich unter der Hyperbel $p=\dfrac{nRT}{V}$ und gleich
$$
W=nRT\ln\frac{V_f}{V_i}.
$$
Das Volumenverhältnis ist dimensionslos, und der Logarithmus ist natürlich. A $300\,\mathrm{K}$ ein Gasmol, das sein Volumen verdoppelt, erreicht $W\simeq1729\,\mathrm{J}$ und absorbiert ebenso viel Wärme. Wenn der isotherme Pfad umgekehrt durchquert wird, wird das Volumenverhältnis umgekehrt, der Logarithmus ändert sich das Vorzeichen, und das Gas gibt die gleiche Menge an Wärme frei.

:::dimostrazione
In jedem Zustand der Isotherme gibt das Gasgesetz $p=\dfrac{nRT}{V}$, mit $nRT$ Konstante. Die Arbeit ist die signierte Fläche unter dieser Kurve zwischen $V_i$ und $V_f$, so dass es $nRT$ mal die Fläche unter der Kurve $\dfrac{1}{V}$ über das gleiche Intervall. Da die Ableitung $\ln V$ $\dfrac1V$ ist, entspricht diese Fläche $\ln V_f-\ln V_i=\ln\dfrac{V_f}{V_i}$. Folgende
$$
W=nRT\ln\frac{V_f}{V_i}.
$$
Da $nRT=p_iV_i$, die Arbeit wird auch $W=p_iV_i\ln\dfrac{V_f}{V_i}$, und für ein ideales Gas $\Delta U=0$ gibt $Q=W$.
:::
::::

:::esempio{titolo="Isoterm aus 1 zu 3 Liter"}
Ein ideales Gas mit $nRT=600\,\mathrm{J}$ dehnt sich reversibel bei konstanter Temperatur von $1$ auf $3\,\mathrm{L}$ aus. Der Druck sinkt von $600$ auf $200\,\mathrm{kPa}$ und die Arbeit ist
$$
W=600\ln3\,\mathrm{J}\simeq659\,\mathrm{J}.
$$
Der Wert liegt zwischen $200\cdot2\,\mathrm{J}=400\,\mathrm{J}$ und $600\cdot2\,\mathrm{J}=1200\,\mathrm{J}$, also zwischen der Arbeit zweier isobarische Prozesse bei minimalem Druck und bei maximalem Druck über denselben Volumenbereich.

::grafico{f="600/x" area="600/x;0;1;3" punti="1,600,pieno,A;3,200,pieno,B" xmin=0 xmax=4 ymin=0 ymax=800 nomi="V,p (kPa)" legenda="p=\dfrac{600}{V}" titolo="Die Fläche unter der Hyperbel zwischen $1$ und $3\,\mathrm{L}$ hat den Inhalt $600\ln3\,\mathrm{J}\simeq659\,\mathrm{J}$. Volumen in Litern."}
:::

:::richiamo{titolo="Bericht von Mayer"}
Für ein ideales Gas mit konstantem $C_V$, erfüllt die molare Wärmekapazität bei konstantem Druck $C_p-C_V=R$. Das Verhältnis $\gamma=\dfrac{C_p}{C_V}$ beträgt $1+\dfrac{R}{C_V}$, das heißt $\dfrac{5}{3}$ für ein monatomisches Gas.
:::

::::teorema{#adiabatica titolo="Adiabatische Zustandsänderung"}
Ein Prozess ist **adiabatic**, wenn $Q=0$. Das erste Gesetz gibt $\Delta U=-W$. Ein ideales Gas, das sich ausdehnt und arbeitet, verliert daher innere Energie und kühlt. Für einen Mol monatomisches Gas, das während einer adiabatischen Expansion von $400$ bis $300\,\mathrm{K}$ reicht, $\Delta U=\dfrac32 R\cdot(-100\,\mathrm{K})\simeq-1247\,\mathrm{J}$, also $W\simeq1247\,\mathrm{J}$.

Für einen *reversiblen* adiabatischen Prozess eines idealen Gases mit konstanten molare Wärmekapazitäten,
$$
pV^\gamma=\text{konstant},
\qquad TV^{\gamma-1}=\text{konstant},
\qquad \gamma=\frac{C_p}{C_V}.
$$
Die zweite Beziehung folgt aus der ersten weil $p=\dfrac{nRT}{V}$. Für ein monatomisches Gas, $\gamma=\dfrac53$. Wenn das Volumen reversible verdoppelt, ist das Verhältnis zwischen End- und Ausgangstemperatur $2^{-\frac23}\simeq0{,}63$. Bei einem Gas, das zunächst bei $400\,\mathrm{K}$ liegt, sinkt die Temperatur daher auf etwa $252\,\mathrm{K}$. Die Beziehungen zwischen Druck, Volumen und Temperatur erfordern eine Umkehrbarkeit, während das Gleichgewicht $\Delta U=-W$ für jeden adiabatischen Prozess unter den Annahmen des Kapitels gilt.


:::dimostrazione
Während eines kleinen reversiblen Schrittes arbeitet das Gas $p\,dV$. Da $Q=0$ erfüllt der Rückgang der inneren Energie $nC_V\,dT=-p\,dV$. $p=\dfrac{nRT}{V}$ ersetzen und durch $nT$ teilen
$$
C_V\frac{dT}{T}=-R\frac{dV}{V}.
$$
Wenn die kleinen Schritte summiert werden, gibt der Begriff $\dfrac{dT}{T}$ den Logarithmus des Temperaturverhältnisses an, da die Ableitung von $\ln T$ $\dfrac1T$ ist. Das gleiche gilt für die Bände. Daher
$$
\ln\frac{T_f}{T_i}=-\frac{R}{C_V}\ln\frac{V_f}{V_i}.
$$
Mayers Beziehung gibt $\dfrac{R}{C_V}=\gamma-1$ an. Von dem Logarithmus auf sein Argument zu übergeben gibt $T_fV_f^{\gamma-1}=T_iV_i^{\gamma-1}$. Da $T=\dfrac{pV}{nR}$ mit $n$ Konstanten, in die vorherige Beziehung zu ersetzen gibt auch $p_fV_f^\gamma=p_iV_i^\gamma$.
:::

::grafico{f="400/x;400/x^(5/3)" punti="1,400,pieno,A;2,200,pieno,B;2,125.992,pieno,C" xmin=0 xmax=3.1 ymin=0 ymax=500 nomi="V,p (kPa)" legenda="\text{Isotherme};\text{Adiabate}" titolo="Vom Zustand A mit $V=1\,\mathrm{L}$ und $p=400\,\mathrm{kPa}$ aus ergibt die Expansion bis $2\,\mathrm{L}$ entlang der reversiblen Adiabate einen geringeren Druck, weil das Gas abkühlt. Volumen in Litern."}
::::

:::esempio{titolo="Reversibler adiabatischer Kompression"}
Ein monatomisches Idealgas bei $300\,\mathrm{K}$ wird reversibel, ohne Wärmeaustausch, zur Hälfte seines Anfangsvolumens komprimiert. Aus dem Verhältnis $TV^{\gamma-1}=\text{konstant}$ mit $\gamma=\dfrac{5}{3}$,
$$
\frac{T_f}{T_i}=\left(\frac{V_i}{V_f}\right)^{\frac{2}{3}}=2^{\frac{2}{3}}\simeq1{,}59,
$$
$T_f\simeq476\,\mathrm{K}$. Der Enddruck ist $2^{\frac{5}{3}}\simeq3{,}17$ mal so groß wie der Anfang, weil $p_fV_f^\gamma=p_iV_i^\gamma$. Das Gas erwärmt sich, da die erhaltenen Arbeiten die innere Energie vollständig erhöhen.
:::

:::esempio{titolo="Adiabatische Arbeit aus den Daten des Staates"}
Ein monatomisches Idealgas dehnt sich reversibel und adiabistisch von $V_i=1\,\mathrm{L}$ und $p_i=400\,\mathrm{kPa}$ bis $V_f=2\,\mathrm{L}$ aus. Der endgültige Druck ist $p_f=400\cdot2^{-\frac{5}{3}}\,\mathrm{kPa}\simeq126\,\mathrm{kPa}$. Da $nR\Delta T=\Delta(pV)$ und $\Delta U=\dfrac{3}{2}nR\Delta T$ ist die Arbeit
$$
W=-\Delta U=\frac{3}{2}\left(p_iV_i-p_fV_f\right)\simeq\frac{3}{2}(400-252)\,\mathrm{J}\simeq222\,\mathrm{J}.
$$
Die reversible Isotherme zwischen den gleichen Volumen würde $400\ln2\,\mathrm{J}\simeq277\,\mathrm{J}$ ergeben. Der adiabatische Prozess funktioniert weniger, weil der Druck schneller abnimmt.
:::

## Kreisprozesse und Wegabhängigkeit

:::definizione{#ciclo titolo="Bilanz in einem Zyklus"}
Ein **Zyklus** zeigt das System in den Ausgangszustand. Die innere Energie kehrt zu ihrem Ausgangswert zurück, so
$$
\Delta U_{\mathrm{ciclo}}=0,\qquad Q_{\mathrm{tot}}=W_{\mathrm{tot}}.
$$
In einem rechteckigen Zyklus im Uhrzeigersinn breitet sich das Gas bei Druck $p_h$ aus und wird bei Druck $p_l<p_h$ komprimiert. Indem mit $V_h$ und $V_l$ das größere bzw. das geringere Volumen, die horizontalen Abschnitte, die $p_h(V_h-V_l)$ und $-p_l(V_h-V_l)$. Auf vertikalen Seiten ist die Arbeit null. Die Gesamtarbeit ist also der Bereich, der vom Zyklus umgeben ist, $(p_h-p_l)(V_h-V_l)$. Gegen den Uhrzeigersinn werden die einzelnen Strecken verkehrt verlaufen, und die Gesamtarbeit ändert sich.
:::

:::esempio{titolo="Expansion und Komprimierung in einem Zeitzyklus"}
Mit Drücken von $300$ und $100\,\mathrm{kPa}$ und Volumen von $1$ und $3\,\mathrm{L}$ ergibt die Erweiterung $W_{\mathrm{esp}}=600\,\mathrm{J}$ und die Kompression $W_{\mathrm{comp}}=-200\,\mathrm{J}$. Sie geben $W_{\mathrm{tot}}=400\,\mathrm{J}$ und $Q_{\mathrm{tot}}=400\,\mathrm{J}$. Die Nettowärme ist die signierte Summe aller Wärmeübertragungen. Bei der Berechnung des Wirkungsgrades der Wärmekraftmaschine unterscheidet sich dieser Wert von der Gesamtwärmeaufnahme während der Segmente mit $Q>0$.

::grafico{linee="1,100 1,300 3,300 3,100 1,100" area="300;100;1;3" vettori="1,145,1,240;1.45,300,2.55,300;3,250,3,155;2.55,100,1.45,100" xmin=0 xmax=4 ymin=0 ymax=350 nomi="V,p (kPa)" titolo="Beim Kreisprozess im Uhrzeigersinn entspricht die Rechtecksfläche der Nettoarbeit von $400\,\mathrm{J}$. Volumen in Litern."}
:::

:::esempio{titolo="Dreieckiger Zyklus eines einatomigen Gases"}
Ein monatomisches Idealgas durchquert den Zyklus $A\to C\to B\to A$ im Uhrzeigersinn, mit $A=(1\,\mathrm{L},100\,\mathrm{kPa})$, $C=(3\,\mathrm{L},300\,\mathrm{kPa})$ und $B=(3\,\mathrm{L},100\,\mathrm{kPa})$. Die Produkte $pV$ sind $100\,\mathrm{J}$ bei $A$, $900\,\mathrm{J}$ bei $C$ und $300\,\mathrm{J}$ bei $B$.
- Im Segment $AC$, $W=\dfrac{100+300}{2}\cdot2\,\mathrm{J}=400\,\mathrm{J}$ und $\Delta U=\dfrac{3}{2}(900-100)\,\mathrm{J}=1200\,\mathrm{J}$, also $Q=1600\,\mathrm{J}$.
- Im isochorischen Prozess $CB$, $W=0$ und $\Delta U=\dfrac{3}{2}(300-900)\,\mathrm{J}=-900\,\mathrm{J}$, also $Q=-900\,\mathrm{J}$.
- Im isobarischen Prozess $BA$, $W=100\cdot(-2)\,\mathrm{J}=-200\,\mathrm{J}$ und $\Delta U=\dfrac{3}{2}(100-300)\,\mathrm{J}=-300\,\mathrm{J}$, also $Q=-500\,\mathrm{J}$.

Die drei Veränderungen in der inneren Energiesumme auf Null. Die Gesamtarbeit ist $W_{\mathrm{tot}}=(400-200)\,\mathrm{J}=200\,\mathrm{J}$, gleich der Nettowärme $(1600-900-500)\,\mathrm{J}$ und der Fläche des Dreiecks, $\dfrac{1}{2}\cdot2\,\mathrm{L}\cdot200\,\mathrm{kPa}$. Entlang $AC$ wächst das Produkt $pV$ und das Volumen steigt, so dass auf jedem Teil von ihm sowohl $\Delta U$ und $W$ positiv sind und Wärme entlang des gesamten Segments eintritt. Die Wärmeaufnahme ist somit $1600\,\mathrm{J}$, und die Gesamtarbeit ist der Bruchteil $\dfrac{200}{1600}=\dfrac{1}{8}$ davon.

::grafico{linee="1,100 3,300 3,100 1,100" area="100*x;100;1;3" punti="1,100,pieno,A;3,300,pieno,C;3,100,pieno,B" vettori="1.7,170,2.3,230;3,230,3,170;2.5,100,1.5,100" xmin=0 xmax=4 ymin=0 ymax=350 nomi="V,p (kPa)" titolo="Der Kreisprozess $A\to C\to B\to A$ verläuft im Uhrzeigersinn. Die Dreiecksfläche entspricht der Nettoarbeit von $200\,\mathrm{J}$. Volumen in Litern."}
:::

## Reale Zustandsänderungen und Überprüfung der Bilanz

:::osservazione{#controlli titolo="Freie Ausdehnung und Kontrolle der Zeichen"}
In einem starren, isolierten Behälter nimmt ein Gas eine Kammer ein, die von einer zweiten, leeren Kammer getrennt ist. Wenn die Partition entfernt wird, dehnt sich das Gas in das Vakuum aus und das System bleibt isoliert. Weil die Ausdehnung gegen Null Außendruck, $W=0$, erfolgt und weil die Isolierung Wärmeaustausch verhindert, $Q=0$. Das erste Gesetz gibt $\Delta U=0$. Für ein ideales Gas folgt es auch, dass $\Delta T=0$.

Freie Expansion ist adiabatikisch und irreversibel. $\Delta U=-W$ gilt daher, $pV^\gamma=\text{konstant}$ beschreibt eine andere Prozessklasse. Wenn das Endvolumen doppelt so groß ist und die Temperatur unverändert ist, gibt das ideale Gasgesetz $p_f=\dfrac12p_i$ an. Eine adiabatische *reversible* Expansion zwischen den gleichen Volumen würde einen geringeren Enddruck verursachen, da das Gas dann durch Arbeit abkühlt.
:::

:::esempio{titolo="Freie Ausdehnung und Isothermie zwischen den beiden gleichen Zustände"}
Ein ideales Gas beginnt bei $V_i=2\,\mathrm{L}$ und $p_i=200\,\mathrm{kPa}$. In einer isolierten freien Ausdehnung auf ein Endvolumen von $4\,\mathrm{L}$ bleiben die innere Energie und die Temperatur konstant. Das Gas erreicht somit $p_f=100\,\mathrm{kPa}$ mit $Q=W=0$. Die gleichen Zustände können auch durch einen reversiblen isothermen Prozess verbunden werden. In diesem Fall ist die Arbeit
$$
W=p_iV_i\ln\frac{V_f}{V_i}=400\ln2\,\mathrm{J}\simeq277\,\mathrm{J}.
$$
Entlang des isothermen Pfades tritt $277\,\mathrm{J}$ als Wärme ein und die gleiche Menge hinterlässt wie die Arbeit. Die Änderung der inneren Energie ist für beide Prozesse gleich Null, wie folgt von den gleichen Temperaturen an ihren Endpunkten.
:::

:::esempio{titolo="Isoterm gegen konstanten Außendruck"}
Ein ideales Gas, in Kontakt mit einem Reservoir, das die Temperatur konstant hält, geht von $V_i=2\,\mathrm{L}$ und $p_i=200\,\mathrm{kPa}$ bis $V_f=4\,\mathrm{L}$ und $p_f=100\,\mathrm{kPa}$. Der Kolben bewegt sich gegen einen konstanten Außendruck von $100\,\mathrm{kPa}$. Die Arbeit ist
$$
W=p_{\mathrm{est}}(V_f-V_i)=100\cdot2\,\mathrm{J}=200\,\mathrm{J},
$$
und seit $\Delta U=0$ ist die Wärmeaufnahme $Q=W=200\,\mathrm{J}$. Die Ausgangs- und Endzustände sind dieselben wie im reversiblen isothermen Prozess, der $277\,\mathrm{J}$ erfordert. Die Änderung der inneren Energie ist in den beiden Prozessen gleich, während Arbeit und Wärme von dem Prozess abhängen, der verfolgt wird.
:::
