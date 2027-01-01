---
titolo: "Maxwell-Gleichungen und elektromagnetische Wellen"
sommario: "Wie der Verschiebungsstrom das Ampèresche Gesetz ergänzt, welche vier Maxwell-Gleichungen gelten, warum aus ihnen Wellen mit Lichtgeschwindigkeit folgen und wie viel Energie und Impuls diese Wellen transportieren."
---

## Verschiebungsstrom

Sofern nicht ausdrücklich anders angegeben, betrachten wir in diesem Kapitel Felder im Vakuum. Für die Stromstärke verwenden wir den Kleinbuchstaben $i$, da $I$ die Intensität einer Welle bezeichnet.

:::richiamo{titolo="Ampèresches Gesetz"}
Im steady state, für jede orientierte geschlossene Kurve $\gamma$ haben wir $\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{umschl}}$, wo $i_{\text{umschl}}$ der Strom ist, der von $\gamma$ eingeschlossen ist, das heißt der Strom durch jede von $\gamma$ begrenzte Fläche, mit der positiven Richtung, die durch die rechte Regel festgelegt wird. Es wird auf das Thema der Quellen des Magnetfeldes verwiesen.
:::

:::osservazione{#incoerenza-legge-ampere titolo="Gesetz von Ampere und Aufzug Kondensator"}
Betrachten Sie einen parallelen Kondensator, der durch einen Draht geladen wird, der den Strom $i$ trägt, und eine geschlossene Kurve $\gamma$, die den Draht umkreist. Die flache Oberfläche $S_1$ wird durch den Draht gekreuzt, so dass der Strom durch ihn $i$ beträgt. Die Oberfläche $S_2$, die die gleiche Grenze hat, geht zwischen den Platten, wo es keine beweglichen Ladungen gibt, so dass der Strom durch sie Null ist. Das Gesetz von Ampère würde daher zwei verschiedene Werte für denselben Umlauf $\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l}$ geben, und in der angegebenen Form hält es nur für konstante Ströme.

Zwischen den Platten gibt es jedoch ein elektrisches Feld, das wächst, während der Kondensator auflädt, und sein Fluss durch $S_2$ variiert in der Zeit. Maxwell fügte Ampères Gesetz einen Begriff hinzu, der proportional zur Veränderungsrate dieses Flusses ist.

::grafico{assi=0 uguale=1 unicolore=1 linee="0,0 4,0;5,0 9,0;4,-1.6 4,1.6;5,-1.6 5,1.6" curve="2.5+0.25*cos(t),1.0*sin(t),0,6.29" segmenti="2.5,1,2.9,1.6;2.9,1.6,3.5,2.05;3.5,2.05,4.1,2.1;4.1,2.1,4.5,1.85;4.5,1.85,4.5,-1.85;4.5,-1.85,4.1,-2.1;4.1,-2.1,3.5,-2.05;3.5,-2.05,2.9,-1.6;2.9,-1.6,2.5,-1" vettori="0.6,0,1.6,0,i;6.8,0,7.8,0,i" etichette="2.0,1.2,γ;1.85,-0.65,S₁;3.3,2.35,S₂;3.35,-1.25,+q;5.15,-1.25,−q" xmin=-0.2 xmax=9.2 ymin=-2.6 ymax=2.7 titolo="Beim Laden des Kondensators fließt durch die ebene Fläche $S_1$ der Strom $i$. Die Fläche $S_2$ mit demselben Rand $\gamma$ verläuft zwischen den Platten, wo nur der Verschiebungsstrom fließt"}

:::

:::definizione{#corrente-di-spostamento titolo="Verschiebungsstrom"}
$S$ sei eine orientierte Oberfläche und $\Phi_E = \displaystyle\iint_S \vec{E} \cdot \hat{n}\, dA$ sei der Fluss des elektrischen Feldes durch sie. Der **Verlagerungsstrom** bis $S$ ist
$$
i_s = \varepsilon_0 \frac{d\Phi_E}{dt} .
$$
Es wird in Ampere, wie ein Leitstrom gemessen, weil das Produkt $\varepsilon_0 \Phi_E$ in $\mathrm{C^2/(N\cdot m^2)} \cdot \mathrm{N\cdot m^2/C} = \mathrm{C}$ gemessen wird. Der Verschiebungsstrom entspricht nicht ** einer Ladungsbewegung. Wenn beispielsweise das gleichmäßige Feld zwischen den Platten eines Kondensators der Fläche $A = 0{,}010\,\mathrm{m^2}$ mit der Geschwindigkeit $\dfrac{dE}{dt} = 1{,}0 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$ wächst, beträgt der Verschiebungsstrom $i_s = \varepsilon_0 A \dfrac{dE}{dt} = 8{,}85 \cdot 10^{-12} \cdot 0{,}010 \cdot 1{,}0 \cdot 10^{12}\,\mathrm{A} \approx 0{,}089\,\mathrm{A}$.
:::

::::teorema{#corrente-spostamento-condensatore titolo="Verschiebungsstrom in einem Plattenkondensator"}
Betrachten Sie einen Plattenkondensator im Vakuum, mit Platten von Fläche $A$, die an einen Stromkreis angeschlossen sind, der den Strom $i = \dfrac{dq}{dt}$ trägt, wobei $q$ die Ladung auf die positive Platte ist und Kanteneffekte vernachlässigt. Dann ist der Verschiebungsstrom durch eine Oberfläche, die zwischen den Platten, parallel zu ihnen, geht, gleich dem Leitstrom in den Drähten:
$$
i_s = i .
$$
Der Verschiebungsstrom setzt daher den Leitstrom fort, der an den Platten stoppt, über den Raum zwischen ihnen. Die Flächen $S_1$ und $S_2$, die die gleiche Grenze $\gamma$ haben, geben also denselben beiliegenden Strom. Ein Kondensator, der mit $i = 2{,}0\,\mathrm{A}$ aufgeladen wird, wird durch einen $2{,}0\,\mathrm{A}$-Wegstrom überquert, unabhängig von der Kondensatorplatte und deren Entfernung.

:::dimostrazione
Die Kanteneffekte werden vernachlässigbar, das Feld zwischen den Platten ist gleichförmig, senkrecht zu den Platten, mit der Helligkeit $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{q}{\varepsilon_0 A}$, während außerhalb ist es Null. Der Fluss durch die Oberfläche, von der positiven Platte in Richtung der negativen gerichtet, ist daher
$$
\Phi_E = E A = \frac{q}{\varepsilon_0} .
$$
Unterschiedlich in Bezug auf die Zeit gibt $i_s = \varepsilon_0 \dfrac{d\Phi_E}{dt} = \dfrac{dq}{dt} = i$.
:::
::::

## Ampère-Maxwell-Gesetz

:::teorema{#legge-ampere-maxwell titolo="Ampère-Maxwell-Gesetz"}
Für jede orientierte geschlossene Kurve $\gamma$ und jede Fläche $S$ begrenzt durch $\gamma$, orientiert nach der rechten Regel,
$$
\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{umschl}} + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt} = \mu_0 \left( i_{\text{umschl}} + i_s \right) ,
$$
wobei $i_{\text{umschl}}$ der Leitstrom durch $S$ und $\Phi_E$ der Fluss des elektrischen Feldes durch $S$ ist. Es ist ein Postulat, das von Maxwell eingeführt wurde, um Ampères Gesetz mit der Erhaltung der Ladung in Einklang zu bringen und durch die experimentelle Entdeckung elektromagnetischer Wellen bestätigt zu werden.

Das Gesetz besagt, dass das Magnetfeld sowohl durch Ströme als auch durch elektrische Felder erzeugt wird, die in der Zeit variieren. Im steady state ist der Fluss $\Phi_E$ konstant und Ampères Gesetz wird wiedererlangt. Wird beispielsweise ein Kondensator mit $i = 2{,}0\,\mathrm{A}$ geladen, so beträgt die Zirkulation von $\vec{B}$ entlang einer Kurve, die den Draht umkreist, $\mu_0 i \approx 2{,}5 \cdot 10^{-6}\,\mathrm{T\cdot m}$, selbst wenn eine Oberfläche zwischen den Platten verläuft.
:::

::::teorema{#campo-magnetico-nel-condensatore titolo="Magnetfeld zwischen den Kondensatorplatten eines Kondensators"}
Betrachten Sie einen Plattenkondensator im Vakuum mit Kreisplatten im Radius $R$, der mit Strom $i$ geladen wird und die Kanteneffekte vernachlässigen. In der Region zwischen den Ebenen der Platten sind die Magnetfeldlinien mit den Platten koaxiale Kreise, und im Abstand $r$ von der Achse ist der Betrag der Feldstärke

- $B = \dfrac{\mu_0\, i\, r}{2\pi R^2}$ für $0 \le r \le R$;
- $B = \dfrac{\mu_0\, i}{2\pi r}$ für $r \ge R$.

Das Feld wächst linear mit $r$ bis zur Kante der Platten, wo es den Maximalwert $\dfrac{\mu_0 i}{2\pi R}$ erreicht und außerhalb mit dem Feld eines geraden Drahtes zusammenfällt, der den Strom $i$ trägt. Mit $R = 5{,}0\,\mathrm{cm}$ und $i = 2{,}0\,\mathrm{A}$ beträgt das maximale Feld $\dfrac{4\pi \cdot 10^{-7} \cdot 2{,}0}{2\pi \cdot 0{,}050}\,\mathrm{T} = 8{,}0\,\mu\mathrm{T}$.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="2,0 1.879,0.684 1.532,1.286 1,1.732 0.347,1.970 -0.347,1.970 -1,1.732 -1.532,1.286 -1.879,0.684 -2,0 -1.879,-0.684 -1.532,-1.286 -1,-1.732 -0.347,-1.970 0.347,-1.970 1,-1.732 1.532,-1.286 1.879,-0.684" curve="cos(t),sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" vettori="0.45,1.0,-0.45,1.0,B;0.7,3.0,-0.7,3.0,B" segmenti="0,0,1.414,-1.414" etichette="0.75,-0.55,R;-0.12,-0.12,⊙;-1.45,0.15,⊙;1.25,0.15,⊙;-0.12,-1.45,⊙;-0.95,-1.0,⊙" xmin=-3.6 xmax=3.6 ymin=-3.4 ymax=3.6 legenda=0 titolo="In der Draufsicht tritt das wachsende Feld $\vec{E}$ zwischen den Platten aus der Blattebene aus. Die magnetischen Feldlinien sind innen und außen koaxiale Kreise gegen den Uhrzeigersinn"}

::grafico{f="min(x,1/x)+0*sqrt(x)" punti="1,1,pieno" segmenti="1,0,1,1" xmin=-0.3 xmax=4.2 ymin=-0.15 ymax=1.3 nomi="r,B" titolo="Magnetfeldbetrag als Funktion des Achsabstands mit $r$ in Einheiten von $R$ und $B$ in Einheiten von $\dfrac{\mu_0 i}{2\pi R}$. Bis zum Plattenrand verläuft die Kurve linear, danach wie $\dfrac{1}{r}$"}

:::dimostrazione
Das elektrische Feld zwischen den Platten ist gleich und gleich $E = \dfrac{q}{\varepsilon_0 \pi R^2}$, also $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 \pi R^2}$. Durch die Rotationssymmetrie um die Achse tangiert das Magnetfeld die koaxialen Kreise und hat auf jedem von ihnen konstante Größe. Das Ampère-Maxwell-Gesetz auf den Kreis $\gamma$ des Radius $r$ anwenden, in einer Ebene parallel zu den Platten und zwischen ihnen liegend, mit der Oberfläche gleich der Scheibe begrenzt durch $\gamma$. Die Scheibe wird nicht durch Leitströme gekreuzt, also
$$
2\pi r\, B = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt} .
$$
Wenn $r \le R$, der Fluss ist $\Phi_E = E\,\pi r^2$, also $2\pi r\, B = \mu_0 \varepsilon_0\, \pi r^2\, \dfrac{i}{\varepsilon_0 \pi R^2} = \mu_0\, i\, \dfrac{r^2}{R^2}$, die die erste Formel gibt. Wenn $r \ge R$, das elektrische Feld ist Null außerhalb der Platten, so $\Phi_E = E\,\pi R^2 = \dfrac{q}{\varepsilon_0}$ und $2\pi r\, B = \mu_0\, i$, was gibt die zweite.
:::
::::

## Maxwell-Gleichungen

:::richiamo{titolo="Durchlauf und Kreisläufe"}
Der Fluss eines Vektorfeldes $\vec{F}$ durch eine orientierte Oberfläche $S$ mit Einheit normal $\hat{n}$ ist die Oberfläche integral $\displaystyle\iint_S \vec{F} \cdot \hat{n}\, dA$; für eine geschlossene Oberfläche schreibt man $\displaystyle\oint_S \vec{F} \cdot \hat{n}\, dA$, wobei $\hat{n}$ nach außen zeigt. Die Zirkulation von $\vec{F}$ entlang einer orientierte geschlossene Kurve $\gamma$ ist die Linie integral $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l}$. Siehe die Mathematische Analyse 2 Themen zu Kurven und Linien-Integralen und auf Oberflächen, Flüssen und die Theoreme von Gauß und Stokes.
:::

:::teorema{#equazioni-di-maxwell titolo="Maxwell-Gleichungen in voller Form"}
Im Vakuum, in Anwesenheit von Ladungen und Strömen, das elektrische Feld und das Magnetfeld erfüllen, für jede geschlossene Oberfläche $S$ und jede orientierte geschlossene Kurve $\gamma$, die die Grenze einer festen Oberfläche $\Sigma$, die durch die rechte Regel ausgerichtet ist, die vier Gleichungen
$$
\begin{cases}
\displaystyle\oint_S \vec{E} \cdot \hat{n}\, dA = \frac{Q_{\text{innen}}}{\varepsilon_0} \\[14pt]
\displaystyle\oint_S \vec{B} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_\gamma \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt} \\[14pt]
\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{umschl}} + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\end{cases}
$$
wobei $Q_{\text{innen}}$ die in $S$, $\Phi_B$ und $\Phi_E$ enthaltene Ladung die Ströme der beiden Felder bis $\Sigma$ sind und $i_{\text{umschl}}$ die Leitstromstärke bis $\Sigma$. Sie sind Postulate, die Gauß's Gesetz, Gauss' Gesetz für Magnetismus, das Faraday-Neumann-Lenz Gesetz und das Ampère-Maxwell Gesetz zusammenbringen; ihre Folgen werden durch Experiment bestätigt, solange Quanteneffekte vernachlässigbar sind.

Zusammen mit der **Lorentz-Kraft** $\vec{F} = q \left( \vec{E} + \vec{v} \times \vec{B} \right)$, die die Wirkung der Felder auf Ladungen beschreibt, enthalten Maxwells Gleichungen alle klassischen Elektromagnetismus.
:::

:::osservazione{#significato-equazioni-maxwell titolo="Bedeutung der vier Gleichungen"}
- Gauß' Gesetz besagt, dass Ladungen die Quellen des elektrischen Feldes sind; siehe das Thema über den Fluss des elektrischen Feldes und Gauß' Gesetz.
- Gauß' Gesetz für Magnetismus besagt, dass der Fluss des Magnetfeldes durch jede geschlossene Oberfläche Null ist, so dass es keine isolierten magnetischen Ladungen gibt und die Magnetfeldlinien weder einen Anfang noch ein Ende haben.
- Das Faraday-Neumann-Lenz-Gesetz besagt, dass ein unterschiedliches Magnetfeld ein elektrisches Feld mit nichtzero Zirkulation erzeugt, daher *nicht* konservativ; siehe das Thema elektromagnetische Induktion.
- Das Ampère-Maxwell-Gesetz besagt, dass das Magnetfeld durch Ströme und durch unterschiedliche elektrische Felder erzeugt wird.

In der Statik sind die Zeitableitungen Null und die Gleichungen für $\vec{E}$ und für $\vec{B}$ Entkoppelung; wenn die Felder variieren, verbinden die dritte und die vierte Gleichungen sie miteinander.
:::

:::osservazione{#maxwell-nel-vuoto titolo="Maxwell-Gleichungen weit weg von Ladungen und Ströme"}
In einer Region ohne Ladungen und ohne Ströme haben wir $Q_{\text{innen}} = 0$ und $i_{\text{umschl}} = 0$ und die Gleichungen werden
$$
\begin{cases}
\displaystyle\oint_S \vec{E} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_S \vec{B} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_\gamma \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt} \\[14pt]
\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\end{cases}
$$
Ein variabler Magnetfeld erzeugt ein elektrisches Feld, und ein variabler elektrisches Feld erzeugt ein Magnetfeld. Die beiden Felder können sich daher sogar weit von den Ladungen, die sie erzeugten, gegenseitig stützen und sich als **elektromagnetische Wellen** durch den Raum verbreiten.
:::

## Lokale Form der Maxwell-Gleichungen

:::richiamo{titolo="Theorien der Divergenz und Stokes"}
$\vec{F}$ sei ein Vektorfeld der Klasse $C^1$. Für eine Region $V$, die von einer geschlossenen Oberfläche $S$ mit außennormal begrenzt wird, haben wir $\displaystyle\oint_S \vec{F} \cdot \hat{n}\, dA = \iiint_V \nabla \cdot \vec{F}\, dV$, und für eine orientierte Oberfläche $\Sigma$ mit Rand $\gamma$, die von der rechten Regel ausgerichtet ist, haben wir $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l} = \iint_\Sigma \left( \nabla \times \vec{F} \right) \cdot \hat{n}\, dA$. Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

::::teorema{#forma-locale-maxwell titolo="Maxwell-Equipment in lokaler Form"}
Angenommen, die Felder sind der Klasse $C^1$ und die Ladungen und Ströme werden durch eine kontinuierliche Volumenladungsdichte $\rho$ und eine kontinuierliche Stromdichte $\vec{J}$ beschrieben. Dann sind Maxwells Gleichungen in integraler Form den Gleichungen gleichwertig
$$
\begin{cases}
\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0} \\[10pt]
\nabla \cdot \vec{B} = 0 \\[10pt]
\nabla \times \vec{E} = -\dfrac{\partial \vec{B}}{\partial t} \\[10pt]
\nabla \times \vec{B} = \mu_0 \vec{J} + \mu_0 \varepsilon_0 \dfrac{\partial \vec{E}}{\partial t}
\end{cases}
$$
zu jedem Zeitpunkt und in jedem Augenblick. Der Begriff $\varepsilon_0 \dfrac{\partial \vec{E}}{\partial t}$ ist die **Verschiebungsstromdichte**, die, über eine feste Oberfläche integriert, den Verschiebungsstrom gibt.

:::dimostrazione
Wir beweisen, dass Gauss' Gesetz die erste Gleichung impliziert. $V$ sei jede Region mit der Grenze $S$. Die beiliegende Ladung ist $Q_{\text{innen}} = \displaystyle\iiint_V \rho\, dV$, und durch die Divergenz Satz Gauß's Gesetz wird
$$
\iiint_V \left( \nabla \cdot \vec{E} - \frac{\rho}{\varepsilon_0} \right) dV = 0 .
$$
Der Integrand ist kontinuierlich; wäre er irgendwann nicht Null, wäre das Integral über eine kleine Kugel um diesen Punkt durch die Eigenschaft sign-preservation nicht Null. Da das Integral über *jede* Region verschwindet, haben wir überall $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$. Die zweite Gleichung folgt auf die gleiche Weise.

Für die dritte, gelten Stokes' Satz auf das Faraday-Neumann-Lenz-Gesetz auf einer festen Oberfläche $\Sigma$; da $\Sigma$ nicht von der Zeit abhängig ist, ist die Ableitung des Flusses der Fluss der Ableitung, und
$$
\iint_\Sigma \left( \nabla \times \vec{E} + \frac{\partial \vec{B}}{\partial t} \right) \cdot \hat{n}\, dA = 0
$$
für jeden $\Sigma$; die Wahl kleiner Scheiben senkrecht zum integrand Vektor, man schlussfolgert, dass die integrand ist Null. Das vierte wird in der gleichen Weise erhalten, mit $i_{\text{umschl}} = \displaystyle\iint_\Sigma \vec{J} \cdot \hat{n}\, dA$. Die umgekehrten Implikationen werden durch Integration erzielt.
:::
::::

:::osservazione{#conservazione-carica-maxwell titolo="Ladungserhaltung"}
Für Felder der Klasse $C^2$ ist die Abweichung einer Locke gleich Null, so dass die Abweichung beider Seiten der vierten Gleichung in lokaler Form ergibt $0 = \mu_0 \nabla \cdot \vec{J} + \mu_0 \varepsilon_0 \dfrac{\partial}{\partial t} \left( \nabla \cdot \vec{E} \right)$. $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$ von der ersten Gleichung ersetzen,
$$
\nabla \cdot \vec{J} + \frac{\partial \rho}{\partial t} = 0 ,
$$
die **Kontinuitätsgleichung**: integriert über eine feste Region, besagt, dass die Ladung, die die Region pro Zeiteinheit verlässt, der Abnahme der Ladung entspricht, die darin enthalten ist. Ohne Maxwells Begriff würde dieselbe Berechnung $\nabla \cdot \vec{J} = 0$ ergeben, eine Beziehung, die falsch ist, wo Ladung sich ansammelt, wie auf den Platten eines Ladekondensators. Der Verschiebungsstrom macht daher Maxwells Gleichungen mit der Erhaltung der Ladung vereinbar.
:::

## Wellengleichung und Lichtgeschwindigkeit

:::definizione{#onda-piana titolo="Flache Welle"}
Eine elektromagnetische Welle wird **Plane** genannt, wenn die Felder in jedem Augenblick an allen Punkten jeder Ebene senkrecht zu einer festen Richtung, die Richtung der Ausbreitung genannt, gleich sind. Mit der $x$ Achse, die entlang der Ausbreitungsrichtung ausgerichtet ist, betrachten wir den Fall
$$
\vec{E} = E(x,t)\,\hat{\jmath} , \qquad \vec{B} = B(x,t)\,\hat{k} ,
$$
in dem das elektrische Feld entlang $y$ und das magnetische Feld entlang $z$ zeigt. Aus Maxwells Gleichungen im Vakuum ergibt sich, dass die Komponenten der Felder entlang der Ausbreitungsrichtung konstant sind und in einer Welle gleich Null gesetzt werden können; deshalb werden elektromagnetische Wellen **transversal** genannt. Die von einer kleinen Quelle ausgesandte Welle hat kugelförmige Wellenfronten, die weit von der Quelle entfernt sind, um eine gute Annäherung zu erreichen.
:::

:::richiamo{titolo="Satz von Schwarz"}
Wenn eine Funktion $f(x,t)$ kontinuierlich gemischte zweite partielle Ableitungen hat, dann $\dfrac{\partial^2 f}{\partial x\, \partial t} = \dfrac{\partial^2 f}{\partial t\, \partial x}$. Siehe dazu das Argument der Differenzberechnung in mehreren Variablen der Analyse 2.
:::

::::teorema{#equazione-delle-onde titolo="Wellengleichung"}
Betrachten Sie eine ebene Welle im Vakuum, in einer Region ohne Ladungen und ohne Ströme, mit $\vec{E} = E(x,t)\,\hat{\jmath}$ und $\vec{B} = B(x,t)\,\hat{k}$ der Klasse $C^2$. Dann gilt
$$
\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t} , \qquad \frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t} ,
$$
und jedes der beiden Felder erfüllt die **Wellengleichung**
$$
\frac{\partial^2 E}{\partial x^2} = \mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} , \qquad \frac{\partial^2 B}{\partial x^2} = \mu_0 \varepsilon_0 \frac{\partial^2 B}{\partial t^2} .
$$
Die ersten beiden Beziehungen verbinden die Variation im Raum jedes Feldes mit der Variation in der Zeit des anderen und werden verwendet, um $B$ zu finden, wenn $E$ bekannt ist. Die Konstante $\mu_0 \varepsilon_0$ wird in $\mathrm{s^2/m^2}$ gemessen, also ist sie die Gegenstelle des Quadrats einer Geschwindigkeit.

::grafico{assi=0 uguale=1 unicolore=1 linee="2,0 4.4,0 4.4,3 2,3 2,0" vettori="2,0.7,2,2.1,E(x);4.4,0.5,4.4,2.7,E(x+dx);3.6,3.35,3.0,3.35" etichette="3.0,1.4,⊙ B;3.0,-0.45,dx;1.15,1.4,h" riferimento="-0.6,-0.4,0,1.1,x,y" xmin=-1 xmax=6.6 ymin=-1 ymax=3.9 titolo="Rechteck mit Seiten $dx$ und $h$ in der $xy$-Ebene, gegen den Uhrzeigersinn durchlaufen. Die Zirkulation von $\vec{E}$ beträgt $\left[ E(x+dx) - E(x) \right] h$ und das Feld $\vec{B}$ senkrecht zur Blattebene durchsetzt die Fläche"}

:::dimostrazione
Das Faraday-Neumann-Lenz-Gesetz auf das Rechteck in der $xy$-Ebene mit parallel zu den Achsen verlaufenden Seiten der Längen $dx$ und $h$ anwenden, mit seiner linken Seite an der Abszisse $x$, die von der positiven Seite der $z$-Achse entgegen dem Uhrzeigersinn durchquert wird, so dass die Normale $\hat{k}$ ist. Auf den Seiten parallel zur $x$ Achse ist das elektrische Feld, das entlang $y$ gerichtet ist, senkrecht zum Pfad und trägt nicht zur Zirkulation bei. Auf der Seite bei Abszisse $x + dx$, nach oben gequert, der Beitrag ist $E(x+dx,t)\,h$; auf der Seite bei Abszisse $x$, nach unten gequert, ist es $-E(x,t)\,h$. In erster Ordnung in $dx$, $E(x+dx,t) - E(x,t) = \dfrac{\partial E}{\partial x}\, dx$ und der Fluss des Magnetfeldes durch das Rechteck ist $B\, h\, dx$; daher
$$
\frac{\partial E}{\partial x}\, h\, dx = -\frac{\partial B}{\partial t}\, h\, dx
\quad\Longrightarrow\quad
\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t} .
$$
Als nächstes gelten die Ampère-Maxwell-Gesetz, ohne Leitströme, auf das Rechteck in der $xz$ Ebene mit Seiten $dx$ und $h$, mit normalen $\hat{\jmath}$ ausgerichtet. Mit dieser Ausrichtung wird die Seite bei Abszisse $x$ in die positive Richtung der $z$ Achse und die Seite bei Abszisse $x + dx$ in die negative Richtung durchquert, so dass die Zirkulation von $\vec{B}$ $\left[ B(x,t) - B(x+dx,t) \right] h = -\dfrac{\partial B}{\partial x}\, h\, dx$ ist, während der Fluss des elektrischen Feldes $E\, h\, dx$ ist. Daher gilt
$$
-\frac{\partial B}{\partial x}\, h\, dx = \mu_0 \varepsilon_0 \frac{\partial E}{\partial t}\, h\, dx
\quad\Longrightarrow\quad
\frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t} .
$$
Die Unterscheidung der ersten Beziehung zu $x$ und der zweiten in Bezug auf $t$ und den Austausch der Reihenfolge der Differenzierung durch **Schwarz's Satz**, erhalten wir
$$
\begin{aligned}
\frac{\partial^2 E}{\partial x^2} &= -\frac{\partial^2 B}{\partial x\, \partial t} \\[6pt]
&= -\frac{\partial}{\partial t} \left( \frac{\partial B}{\partial x} \right) \\[6pt]
&= \mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} .
\end{aligned}
$$
Die Gleichung für $B$ wird in gleicher Weise ermittelt, wobei die erste Beziehung in Bezug auf $t$ und die zweite in Bezug auf $x$ unterschieden wird.
:::
::::

::::teorema{#soluzioni-equazione-onde titolo="Fortschritte"}
$v = \dfrac{1}{\sqrt{\mu_0 \varepsilon_0}}$ und $f$ sollen eine Funktion einer Variable der Klasse $C^2$ sein. Dann gilt
$$
E(x,t) = f(x - vt)
$$
Die Wellengleichung ist eine Lösung der Wellengleichung, und dasselbe gilt für $E(x,t) = g(x + vt)$ mit $g$ der Klasse $C^2$. Im Moment $t$ ist der Graph von $f(x - vt)$ der Graph von $f$, der von $vt$ in die positive Richtung der $x$ Achse übersetzt wird, so dass sich das Profil des Feldes ohne Änderung der Form mit Geschwindigkeit $v$ bewegt; die Funktion $g(x + vt)$ beschreibt ein Profil, das sich in die negative Richtung bewegt. Man beweist auch, dass jede Lösung der Wellengleichung die Summe $f(x - vt) + g(x + vt)$ einer Welle ist, die in Richtung $x$ steigt und in Richtung $x$ (d'Alemberts Formel) reist.

::grafico{f="exp(-(x-2)^2);exp(-(x-6.5)^2)" vettori="2,1.18,6.5,1.18,v t₁" xmin=-0.5 xmax=9.5 ymin=-0.3 ymax=1.5 nomi="x,E" legenda="t = 0;t = t_1" titolo="Ein Impuls $E(x,t) = f(x - vt)$ zu den Zeiten $0$ und $t_1$. Das Profil ist unverändert und in Ausbreitungsrichtung um $v t_1$ verschoben"}

:::dimostrazione
Die Einstellung $s = x - vt$, nach der Kettenregel $\dfrac{\partial E}{\partial x} = f'(s)$ und $\dfrac{\partial E}{\partial t} = -v\, f'(s)$; die Unterscheidung ergibt wieder $\dfrac{\partial^2 E}{\partial x^2} = f''(s)$ und $\dfrac{\partial^2 E}{\partial t^2} = v^2 f''(s)$. Da $\mu_0 \varepsilon_0 v^2 = 1$,
$$
\mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} = \mu_0 \varepsilon_0\, v^2 f''(s) = f''(s) = \frac{\partial^2 E}{\partial x^2} .
$$
Für $g(x + vt)$ ist die Berechnung die gleiche, mit $v$ an Stelle von $-v$ in der Zeitableitung.
:::
::::

:::teorema{#velocita-della-luce titolo="Geschwindigkeit der elektromagnetischen Wellen"}
Elektromagnetische Wellen verbreiten sich im Vakuum mit Geschwindigkeit
$$
c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = \frac{1}{\sqrt{4\pi \cdot 10^{-7} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{m/s} \approx 3{,}00 \cdot 10^{8}\,\mathrm{m/s} .
$$
Das Ergebnis ergibt sich aus dem Satz auf Wanderwellen, und der Wert fällt mit der gemessenen Lichtgeschwindigkeit zusammen; aus diesem Zufall zog Maxwell den Schluss, dass Licht eine elektromagnetische Welle ist. Die Geschwindigkeit hängt weder von der Frequenz noch von der Amplitude der Welle ab. Das Licht der Sonne, das $1{,}50 \cdot 10^{11}\,\mathrm{m}$ von der Erde ist, kommt nach $\dfrac{1{,}50 \cdot 10^{11}}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 500\,\mathrm{s}$ an, das heißt etwa $8{,}3$ Minuten.
:::

:::osservazione{#sorgenti-onde titolo="Wie elektromagnetische Wellen entstehen"}
Elektromagnetische Wellen werden durch **beschleunigte** Ladungen erzeugt. In einer Antenne schwingen die Ladungen entlang eines Leiters mit der Frequenz $f$ des in sie fließenden Wechselstroms, und die Antenne sendet eine Welle derselben Frequenz aus. Der Strom in der Antenne wird durch einen Schwingungskreis erzeugt, für den das Thema elektrische Schwingungen und Wechselstromkreise zu sehen ist.
:::

## Ebene harmonische Wellen

:::definizione{#onda-armonica titolo="Harmonische Welle"}
Eine flache Welle, die sich in der positiven Richtung der Achse $x$ ausbreitet, wird **harmonisch** gesagt, wenn das elektrische Feld die Form hat
$$
E(x,t) = E_0 \sin(kx - \omega t) ,
$$
wobei $E_0 > 0$ die Amplitude, $k > 0$ die Wellenzahl und $\omega > 0$ die Kreisfrequenz ist. An einem festen Punkt schwingt das Feld mit Periode $T = \dfrac{2\pi}{\omega}$ und Frequenz $f = \dfrac{1}{T}$; in einem festen Moment ist das Feld periodisch im Raum mit Periode $\lambda = \dfrac{2\pi}{k}$, die **Wellenlänge** genannt. Da $E_0 \sin(kx - \omega t) = E_0 \sin\left( k \left( x - \dfrac{\omega}{k}\, t \right) \right)$ ist die Welle eine reisende Welle mit Geschwindigkeit $\dfrac{\omega}{k}$, die im Vakuum $c$ entspricht; daher
$$
c = \frac{\omega}{k} = \lambda f ,
$$
Das heißt, in einer Periode schreitet ein Kamm der Welle um eine Wellenlänge vor. Das Feld $E_0 \sin(kx + \omega t)$ beschreibt eine harmonische Welle, die in der negativen Richtung der $x$-Achse bewegt. Eine Funkwelle der Frequenz $f = 100\,\mathrm{MHz}$ hat zum Beispiel $\lambda = \dfrac{3{,}00 \cdot 10^{8}}{1{,}00 \cdot 10^{8}}\,\mathrm{m} = 3{,}00\,\mathrm{m}$, $\omega = 2\pi f \approx 6{,}28 \cdot 10^{8}\,\mathrm{rad/s}$ und $k = \dfrac{2\pi}{\lambda} \approx 2{,}09\,\mathrm{rad/m}$.

::grafico{f="sin(pi*x/2)" segmenti="1,1.25,5,1.25;1,0,1,1;5,0,5,1" punti="1,1,pieno;5,1,pieno" etichette="2.85,1.38,λ;6.3,-1.25,E₀ sin(kx)" xmin=-0.5 xmax=9.2 ymin=-1.5 ymax=1.6 nomi="x,E" titolo="Elektrisches Feld einer harmonischen Welle zum Zeitpunkt $t = 0$ in Einheiten von $E_0$. Zwei benachbarte Wellenberge liegen eine Wellenlänge $\lambda$ auseinander"}

:::

::::teorema{#relazione-e-cb titolo="Verhältnis zwischen elektrischem Feld und Magnetfeld"}
In einer planen reisenden Welle im Vakuum, die sich in der positiven Richtung der $x$ Achse ausbreitet, mit elektrischem Feld $\vec{E} = E(x,t)\,\hat{\jmath}$, ist das Magnetfeld $\vec{B} = B(x,t)\,\hat{k}$ mit
$$
B(x,t) = \frac{E(x,t)}{c} .
$$
An jedem Punkt und jedem Augenblick erfüllen die Größen daher $E = cB$. Die beiden Felder schwingen sich in der Phase, sind senkrecht zueinander und zur Ausbreitungsrichtung, und das Kreuzprodukt $\vec{E} \times \vec{B}$ Punkte in Richtung der Ausbreitung der Welle. Für eine Welle, die in der negativen Richtung der $x$ Achse, stattdessen $B = -\dfrac{E}{c}$ und $\vec{E} \times \vec{B}$ Punkte entlang $-\hat{\imath}$. Die Beziehung gibt das Magnetfeld einer Welle, wenn das elektrische Feld bekannt ist; zum Beispiel entspricht $E_0 = 300\,\mathrm{V/m}$ $B_0 = \dfrac{300}{3{,}00 \cdot 10^{8}}\,\mathrm{T} = 1{,}00\,\mu\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="0,0 10.2,0;0,0 0,2.3;0,0 -1.2,-1.2" curve="t,1.6*sin(t),0,9.42;t-0.75*sin(t),-0.75*sin(t),0,9.42" vettori="7.854,0,7.854,1.6,E;8.9,-1.4,10.3,-1.4,c;7.854,0,7.104,-0.75,B" etichette="10.35,-0.1,x;0.12,2.4,y;-1.55,-1.45,z" xmin=-1.8 xmax=10.8 ymin=-2 ymax=2.6 legenda=0 titolo="Ebene harmonische Welle entlang der $x$-Achse. Das elektrische Feld schwingt längs $y$, das magnetische phasengleich längs $z$. Dabei zeigt $\vec{E} \times \vec{B}$ in Ausbreitungsrichtung"}

:::dimostrazione
Lassen Sie $E(x,t) = f(x - ct)$ und suchen Sie nach dem Magnetfeld in Form $B(x,t) = g(x - ct)$ einer Welle, die in die gleiche Richtung reist. Die erste Beziehung der Wellengleichung, $\dfrac{\partial E}{\partial x} = -\dfrac{\partial B}{\partial t}$, wird
$$
f'(x - ct) = c\, g'(x - ct) ,
$$
$g = \dfrac{f}{c}$ bis zu einer additiven Konstante. Die Konstante stellt ein statisches, homogenes Magnetfeld dar, das auf der Welle überlagert wird, die nicht Teil der Welle ist und gleich Null ist; daher $B = \dfrac{E}{c}$. Schließlich $\vec{E} \times \vec{B} = E B \left( \hat{\jmath} \times \hat{k} \right) = \dfrac{E^2}{c}\,\hat{\imath}$, die entlang $\hat{\imath}$ an jedem Punkt, wo $E \neq 0$ zeigt. Für die Welle, die in die negative Richtung reist, mit $E = f(x + ct)$ und $B = g(x + ct)$, ergibt das gleiche Verhältnis $f' = -c\, g'$, das heißt $B = -\dfrac{E}{c}$.
:::
::::

:::osservazione{#sovrapposizione-onde titolo="Wellenüberlagerung"}
Die Wellengleichung ist linear, so dass die Summe zweier Lösungen wieder eine Lösung ist. Zwei Wellen, die aufeinandertreffen, werden überlagert, und das resultierende Feld ist die Vektorsumme der Felder. Interferenz und Beugung basieren auf Überlagerung; für diese siehe das Thema geometrische und Wellenoptik. Zum Beispiel ist die Summe von zwei harmonischen Wellen mit der gleichen Amplitude in entgegengesetzte Richtungen reisen
$$
E_0 \sin(kx - \omega t) + E_0 \sin(kx + \omega t) = 2 E_0 \sin(kx) \cos(\omega t) ,
$$
eine **stehende Welle**, in der das elektrische Feld in jedem Augenblick an den Punkten mit $\sin(kx) = 0$, die $\dfrac{\lambda}{2}$ voneinander getrennt sind, Null ist.
:::

## Energie und Poynting-Vektor

:::richiamo{titolo="Energiedichte des elektrischen Feldes und des Magnetfeldes"}
Im Vakuum hat das elektrische Feld Energiedichte $u_E = \dfrac{1}{2} \varepsilon_0 E^2$ und das Magnetfeld Energiedichte $u_B = \dfrac{B^2}{2\mu_0}$. Die Argumente für Leiter, Kondensatoren und dielektrischen Strom sowie für die elektromagnetische Induktion sind zu nennen.
:::

::::teorema{#densita-energia-onda titolo="Energiedichte einer Welle"}
In einer planmäßigen Welle im Vakuum sind die elektrischen und magnetischen Energiedichten an jedem Punkt und jedem Augenblick gleich, und die Gesamtenergiedichte ist
$$
u = u_E + u_B = \varepsilon_0 E^2 = \frac{B^2}{\mu_0} .
$$
Bei einer harmonischen Welle oszilliert die Dichte $u = \varepsilon_0 E_0^2 \sin^2(kx - \omega t)$ zwischen $0$ und $\varepsilon_0 E_0^2$, und ihr Zeitdurchschnitt beträgt $\langle u \rangle = \dfrac{1}{2} \varepsilon_0 E_0^2$, da der Durchschnittswert von $\sin^2$ über einen Zeitraum $\dfrac{1}{2}$ beträgt. Mit $E_0 = 100\,\mathrm{V/m}$ gilt $\langle u \rangle = \dfrac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot 100^2\,\mathrm{J/m^3} \approx 4{,}4 \cdot 10^{-8}\,\mathrm{J/m^3}$.

:::dimostrazione
Die Beziehung zwischen den Feldern ergibt $B = \dfrac{E}{c}$, und die Geschwindigkeit der elektromagnetischen Wellen ergibt $c^2 = \dfrac{1}{\mu_0 \varepsilon_0}$, so
$$
u_B = \frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0 c^2} = \frac{\mu_0 \varepsilon_0 E^2}{2\mu_0} = \frac{1}{2} \varepsilon_0 E^2 = u_E .
$$
Hinzufügen gibt $u = \varepsilon_0 E^2$, und ersetzen $E = cB$ gibt $u = \varepsilon_0 c^2 B^2 = \dfrac{B^2}{\mu_0}$.
:::
::::

:::definizione{#vettore-di-poynting titolo="Poynting-Vektor"}
Der **Poynting-Vektor** ist
$$
\vec{S} = \frac{1}{\mu_0}\, \vec{E} \times \vec{B} ,
$$
und es wird in $\mathrm{W/m^2}$ gemessen, weil $\dfrac{\mathrm{V/m} \cdot \mathrm{T}}{\mathrm{T \cdot m/A}} = \mathrm{V \cdot A/m^2}$. In einer flugfähigen Welle $\vec{S}$ Punkte in Richtung der Ausbreitung und, da $\vec{E}$ und $\vec{B}$ senkrecht und $B = \dfrac{E}{c}$ sind, hat sie eine Größe
$$
S = \frac{EB}{\mu_0} = \frac{E^2}{\mu_0 c} .
$$
Die Stärke von $\vec{S}$ ist die Leistung durch eine Fläche von Einheitsfläche senkrecht zur Ausbreitungsrichtung, wie der Theorem auf dem Energiefluss einer ebenen Welle angegeben. An einem Punkt, wo $E = 300\,\mathrm{V/m}$ und $B = 1{,}00\,\mu\mathrm{T}$ haben wir $S = \dfrac{300 \cdot 1{,}00 \cdot 10^{-6}}{4\pi \cdot 10^{-7}}\,\mathrm{W/m^2} \approx 239\,\mathrm{W/m^2}$.
:::

::::teorema{#poynting-e-densita titolo="Energiestrom einer flachen Welle"}
In einer wave im Vakuum reisenden Ebene ist die Energie, die in der Zeit $dt$ eine Fläche von $A$ senkrecht zur Ausbreitungsrichtung durchquert, $dU = S A\, dt$, mit
$$
S = u\, c .
$$
Die Energie des Feldes bewegt sich daher mit der Welle bei der Geschwindigkeit $c$, und die Größe des Poynting-Vektors ist die Leistung pro Einheitsbereich, die von der Welle getragen wird.

::grafico{assi=0 uguale=1 linee="2,0 5,0;2,2 5,2" curve="5+0.35*cos(t),1+sin(t),0,6.29;2+0.35*cos(t),1+sin(t),0,6.29" vettori="5.4,1,7.2,1,S" segmenti="2,-0.45,5,-0.45" etichette="3.15,-0.85,c dt;4.95,0.85,A" xmin=0.8 xmax=7.8 ymin=-1.2 ymax=2.6 legenda=0 titolo="In der Zeit $dt$ durchquert die Fläche $A$ die Energie des Zylinders mit Grundfläche $A$ und Höhe $c\,dt$, also $u A c\,dt$"}

:::dimostrazione
Die Welle bewegt sich in der Entfernung $c\, dt$ Im Laufe der Zeit $dt$, dann überquert die Oberfläche die Energie im Basiszylinder $A$ und Höhe $c\, dt$ die ihr vorausgeht. Wenn $dt$ klein genug ist, dass die Energiedichte im Zylinder als konstant angesehen werden kann, $dU = u A c\, dt$. Die Energiedichte einer Welle ergibt $u c = \varepsilon_0 c E^2$, und seit $\varepsilon_0 c = \dfrac{\varepsilon_0 \mu_0 c^2}{\mu_0 c} = \dfrac{1}{\mu_0 c}$ erhalten wir
$$
u\, c = \frac{E^2}{\mu_0 c} = \frac{E B}{\mu_0} = S .
$$
:::
::::

:::definizione{#intensita titolo="Wellenintensität"}
Die **Intensität** $I$ einer Welle ist der Zeitdurchschnitt der Größe des Poynting-Vektors, d.h. der durchschnittlichen Leistung pro Flächeneinheit, die von der Welle getragen wird, und sie wird in $\mathrm{W/m^2}$ gemessen. Für eine harmonische Amplitudenwelle $E_0$, da der Durchschnittswert von $\sin^2$ über einen Zeitraum $\dfrac{1}{2}$ beträgt,
$$
I = \langle S \rangle = \frac{E_0^2}{2\mu_0 c} = \frac{1}{2}\, c\, \varepsilon_0 E_0^2 = \frac{E_0 B_0}{2\mu_0} = c \langle u \rangle .
$$
Die Intensität ist proportional zum Quadrat der Amplitude, so dass die Verdoppelung der Amplitude des elektrischen Feldes die Intensität vervierfacht. Wenn die Intensität bekannt ist, $E_0 = \sqrt{\dfrac{2I}{c\, \varepsilon_0}}$. Die Sonnenstrahlung außerhalb der Erdatmosphäre hat eine Intensität $I \approx 1{,}36\,\mathrm{kW/m^2}$; eine harmonische Welle mit derselben Intensität hat $E_0 = \sqrt{\dfrac{2 \cdot 1360}{3{,}00 \cdot 10^{8} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{V/m} \approx 1{,}0 \cdot 10^{3}\,\mathrm{V/m}$ und $B_0 = \dfrac{E_0}{c} \approx 3{,}4\,\mu\mathrm{T}$.
:::

:::teorema{#sorgente-isotropa titolo="Intensität einer Isotropen Quelle"}
Eine Punktquelle, die die mittlere Leistung $P$ in allen Richtungen, die sogenannte **isotrope Quelle**, gleichmäßig ausstrahlt, erzeugt in einem Medium, das keine Energie aufnimmt, die Intensität im Abstand $r$
$$
I(r) = \frac{P}{4\pi r^2} .
$$
Die Formel folgt aus der Erhaltung der Energie. Die durchschnittliche Leistung $P$ kreuzt jede Kugel, die an der Quelle zentriert ist, und verteilt sich gleichmäßig über den Bereich $4\pi r^2$. Die Intensität nimmt ab, als das inverse Quadrat der Distanz und die Amplitude des Feldes, proportional zu $\sqrt{I}$, als das inverse der Entfernung. Eine Lampe, die die Lichtleistung $P = 10\,\mathrm{W}$ ausstrahlt, erzeugt bei $r = 2{,}0\,\mathrm{m}$ die Intensität $I = \dfrac{10}{4\pi \cdot 2{,}0^2}\,\mathrm{W/m^2} \approx 0{,}20\,\mathrm{W/m^2}$.
:::

## Impuls und Strahlungsdruck

:::teorema{#quantita-di-moto-radiazione titolo="Menge der Bewegung einer elektromagnetischen Welle"}
Eine elektromagnetische Welle, die die Energie $U$ im Vakuum trägt, trägt auch einen Impuls von Größenordnung
$$
p = \frac{U}{c} ,
$$
in Richtung der Ausbreitung gerichtet. Dies folgt aus Maxwells Gleichungen und der Lorentzkraft, hier ohne Beweis, und wird durch Messungen der Kraft bestätigt, die durch Licht ausgeübt wird. Der Faktor $\dfrac{1}{c}$ ist sehr klein, beispielsweise trägt ein Laserpuls von $1{,}0\,\mathrm{J}$ $p = \dfrac{1{,}0}{3{,}00 \cdot 10^{8}}\,\mathrm{kg \cdot m/s} \approx 3{,}3 \cdot 10^{-9}\,\mathrm{kg \cdot m/s}$.
:::

:::richiamo{titolo="Impulssatz"}
Wenn sich im Zeitintervall $\Delta t$ der Impuls eines Körpers um $\Delta\vec{p}$ ändert, beträgt die durchschnittliche Kraft, die auf den Körper wirkt, $\vec{F}_m = \dfrac{\Delta \vec{p}}{\Delta t}$. Wir beziehen uns auf das Thema Systeme von Teilchen, Impuls und Kollisionen.
:::

::::teorema{#pressione-di-radiazione titolo="Strahlungsdruck"}
Betrachten Sie eine ebene Welle der Intensität $I$ Zwischenfall senkrecht auf einer ebenen Fläche $A$. Die durchschnittliche Kraft, die die Welle auf der Oberfläche ausübt, ist senkrecht zur Oberfläche und zeigt in Richtung der Ausbreitung der Welle, und der **Strahlungsdruck** $p_{\text{Str}} = \dfrac{F}{A}$ ist

- $p_{\text{Str}} = \dfrac{I}{c}$ wenn die Oberfläche die gesamte Strahlung absorbiert;
- $p_{\text{Str}} = \dfrac{2I}{c}$ wenn die Oberfläche die gesamte Strahlung reflektiert.

Mit $I = 1{,}36\,\mathrm{kW/m^2}$ und einer absorbierenden Oberfläche haben wir $p_{\text{Str}} = \dfrac{1360}{3{,}00 \cdot 10^{8}}\,\mathrm{Pa} \approx 4{,}5 \cdot 10^{-6}\,\mathrm{Pa}$, in der Größenordnung $10^{-11}$ mal atmosphärischen Drucks. Daher ist der Strahlungsdruck nur für sehr leichte Körper mit einer großen Oberfläche, wie Sonnensegeln, und für sehr kleine Staubkörner wichtig.

:::dimostrazione
In der Zeit $\Delta t$ erreicht die Energie $U = I A\, \Delta t$ die Oberfläche, und durch das Theorem auf dem Impuls einer elektromagnetischen Welle trägt sie den Impuls $\dfrac{U}{c} = \dfrac{I A\, \Delta t}{c}$ senkrecht zur Oberfläche. Wenn die Oberfläche die Strahlung absorbiert, wird dieser Impuls auf die Oberfläche übertragen. Wenn es reflektiert, hat die reflektierte Welle Dynamik gegenüber dem der einfallenden Welle; so ändert sich der Impuls der Strahlung um $\dfrac{2U}{c}$ in der Größenordnung, und die Oberfläche erhält einen gleichen und entgegengesetzten Impuls. Durch das **Impuls-Momentum-Theorem** ist die durchschnittliche Kraft der empfangene Impuls geteilt durch $\Delta t$, daher
$$
F = \frac{I A}{c} \quad \text{(Absorption)} , \qquad F = \frac{2 I A}{c} \quad \text{(Reflexion)} ,
$$
und die Teilung durch $A$ gibt den beiden Drücken.
:::
::::

## Elektromagnetisches Spektrum

:::definizione{#spettro-elettromagnetico titolo="Elektromagnetisches Spektrum"}
Elektromagnetische Wellen haben alle dieselbe Natur und im Vakuum die gleiche Geschwindigkeit $c$, und sie unterscheiden sich durch ihre Frequenz oder, äquivalent, durch ihre Wellenlänge $\lambda = \dfrac{c}{f}$. Die Menge aller möglichen Frequenzen wird als das **elektromagnetische Spektrum** bezeichnet, und es wird in Bänder unterteilt, die je nach der Art und Weise, wie die Wellen erzeugt und erkannt werden, unterschiedliche Namen tragen. Die Grenzen zwischen den Bändern sind konventionell und ungefähr:

- Radiowellen mit einer Leistung von $\lambda$ mehr als $1\,\mathrm{m}$, die für Rundfunk- und Fernsehsendungen verwendet werden;
- Mikrowellen mit $\lambda$ von etwa $1\,\mathrm{mm}$ bis $1\,\mathrm{m}$, die in Radar-, Mobiltelefon- und Mikrowellenöfen verwendet werden;
- Infrarot, mit $\lambda$ von etwa $700\,\mathrm{nm}$ bis $1\,\mathrm{mm}$, die reichlich von heißen Körpern emittiert;
- sichtbares Licht, mit $\lambda$ von etwa $400\,\mathrm{nm}$ (violett) bis $700\,\mathrm{nm}$ (rot);
- Ultraviolett, mit $\lambda$ von etwa $10\,\mathrm{nm}$ bis $400\,\mathrm{nm}$;
- Röntgenstrahlen, mit $\lambda$ von etwa $0{,}01\,\mathrm{nm}$ bis $10\,\mathrm{nm}$;
- Gammastrahlen, mit $\lambda$ weniger als etwa $0{,}01\,\mathrm{nm}$, emittiert in kerntechnischen Prozessen.

Gelbes Licht mit $\lambda = 580\,\mathrm{nm}$ hat Frequenz $f = \dfrac{3{,}00 \cdot 10^{8}}{5{,}80 \cdot 10^{-7}}\,\mathrm{Hz} \approx 5{,}17 \cdot 10^{14}\,\mathrm{Hz}$.

::grafico{assi=0 poligoni="-13,0 3,0 3,0.8 -13,0.8;-6.4,0 -6.15,0 -6.15,0.8 -6.4,0.8" segmenti="-11,0,-11,0.8;-8,0,-8,0.8;-6.4,0,-6.4,0.8;-6.15,0,-6.15,0.8;-3,0,-3,0.8;0,0,0,0.8" linee="-12,0 -12,-0.18;-9,0 -9,-0.18;-6,0 -6,-0.18;-3,0 -3,-0.18;0,0 0,-0.18;3,0 3,-0.18" vettori="-6.27,2.0,-6.27,0.95" etichette="-12.3,0.3,γ;-9.75,0.3,X;-7.55,0.3,UV;-4.9,0.3,IR;-2.85,0.3,microonde;0.9,0.3,radio;-7.0,2.25,visibile;-12.6,-0.6,1 pm;-9.6,-0.6,1 nm;-6.6,-0.6,1 μm;-3.7,-0.6,1 mm;-0.45,-0.6,1 m;2.4,-0.6,1 km" xmin=-13.5 xmax=3.5 ymin=-1.1 ymax=2.7 uguale=1 titolo="Elektromagnetisches Spektrum mit logarithmischer Skala der Wellenlänge $\lambda$. Nach links nimmt sie ab, während die Frequenz $f = \dfrac{c}{\lambda}$ steigt. Sichtbares Licht liegt im schmalen Bereich zwischen $400\,\mathrm{nm}$ und $700\,\mathrm{nm}$"}

:::

:::osservazione{#onde-nei-mezzi titolo="Elektromagnetische Wellen in den materiellen Mitteln"}
In einem homogenen Isoliermedium mit relativer Permeabilität $\varepsilon_r$ und relativer magnetischer Permeabilität $\mu_r$, abseits von freien Ladungen, haben Maxwells Gleichungen die gleiche Form mit $\varepsilon_0 \varepsilon_r$ und $\mu_0 \mu_r$ anstelle von $\varepsilon_0$ und $\mu_0$, und die Welle propagiert sich mit Geschwindigkeit
$$
v = \frac{1}{\sqrt{\mu_0 \mu_r\, \varepsilon_0 \varepsilon_r}} = \frac{c}{\sqrt{\mu_r\, \varepsilon_r}} .
$$
Das Verhältnis $n = \dfrac{c}{v}$ ist der **Index der Brechung** des Mediums, für das das Thema geometrische und Wellenoptiken zu sehen ist. In transparenten Medien $\mu_r \approx 1$ und $\varepsilon_r$ hängt von der Frequenz der Welle ab.
:::
