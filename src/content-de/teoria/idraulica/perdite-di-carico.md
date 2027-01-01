---
titolo: "Kontinuierliche und örtliche Druckverluste"
sommario: "Strömungswiderstand in Druckleitungen, Wandschubspannung und Energiegefälle, Darcy-Weisbach-Gleichung, laminare Strömung nach Hagen-Poiseuille, Colebrook-White-Gleichung und Moody-Diagramm, Potenzansätze und örtliche Verluste einschließlich des Bordaschen Stoßverlusts."
---

## Druckverlust in Druckleitungen

Bei der Strömung eines realen Fluids durch eine Rohrleitung nimmt die Gesamtenergiehöhe ab. Die Viskosität des Fluids und der Kontakt mit der Rohrwand führen zu Schubspannungen, durch die mechanische Energie dissipiert wird. In diesem Abschnitt führen wir die Größen ein, mit denen sich dieser Verlust beschreiben lässt.

:::richiamo{#bernoulli-fluido-reale titolo="Bernoulli-Gleichung für eine reale Strömung"}
$1$ und $2$ zwei Abschnitte eines gleichmäßigen, eindimensionalen Flusses einer inkompressiblen Flüssigkeit sein, mit Abschnitt $2$ flussabwärts von Abschnitt $1$. Die Gesamt höhe der beiden Abschnitte beträgt $\alpha = 1$, die Gesamthöhe der
$$
H_1 = z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} ,
\qquad
H_2 = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} ,
$$
$H_1 = H_2 + \Delta H$, wobei $\Delta H \geq 0$ der Höhenverlust zwischen den Abschnitten ist. Es wird auf das Thema über Bernoulli Theorem und die gesamte Last verwiesen.
:::

:::definizione{#perdita-di-carico titolo="Kontinuierlicher Energiehöhenverlust und Energieliniengefälle"}
**Kontinuierlicher (oder verteilter) Höhenverlust** ist der gesamte Höhenverlust, der sich durch einen geraden, gleichmäßigen Querschnittsabschnitt durch die Tangentialkräfte an der gesamten Wand ergibt. Für eine Rohrlänge $L$, schreiben
$$
\Delta H = J\,L ,
$$
wobei $J$ der **Energiegradient** ist, der Höhenverlust pro Rohrlänge. Der Gradient ist dimensionslos, weil er ein Verhältnis von zwei Längen ist.

Bei einer Konstantschnittleitung ist die mittlere Geschwindigkeit in jedem Abschnitt gleich, daher ist die kinetische Höhe $\dfrac{v^2}{2g}$ konstant und die Energielinie und die piezometrische Linie parallel: die Kante ist die Steigung beider. Für einen langen Lauf $800\,\mathrm{m}$ mit $J = 0{,}022$ Verlust ist $\Delta H = 17{,}6\,\mathrm{m}$.

::schema{nodi="A,0,2;B,14,2" condotte="A-B,0.6" piezometrica="0,4.6 14,3.2" energia="0,5.1 14,3.7" tratteggi="0,4.6 14,4.6" linee="0,-0.6 14,-0.6" etichette="2.6,5.4,linea dei carichi totali;8.0,2.95,piezometrica;6.8,1.3,D;5.4,-0.3,piano di riferimento" quote="14 3.2,14 4.6,ΔH,0.9;A,B,L,1.3" riferimento=0 titolo="Rohrleitung mit konstantem Querschnitt, Verlusthöhe $\Delta H$ zwischen zwei Schnitten und Energiegefälle $J = \dfrac{\Delta H}{L}$"}
:::

:::osservazione{#perdite-continue-e-localizzate titolo="Kontinuierliche und örtliche Verluste"}
Höhenverlust in einem Rohrleitungssystem entsteht auf zwei Arten.

- Bei geraden Streckenabschnitten mit konstantem Querschnitt ist der Strom gleichmäßig, und der Verlust wächst proportional zur Länge der Strecke: es ist der kontinuierliche Verlust $\Delta H = J L$.
- Bei einem Einlass, einer Schnittänderung, einer Kurve oder einem Einstellorgan wird der Strom verformt, von der Wand getrennt und erzeugt Wirbel, die Energie in einem kurzen Abschnitt ablassen: **örtlicher Verlust**, die sich auf einen einzigen Abschnitt zuteilen.

Der Gesamtverlust zwischen zwei Abschnitten ist die Summe der Reibungsverluste in den Rohrlängen und der geringen Verluste an den Verbindungsstücken zwischen ihnen.
:::

## Wandschubspannung

Der Fall misst die Energie, die in der Länge der Einheit verloren geht; die Tangentialkraft misst die Wirkung der Wand auf die Flüssigkeit. Die Verbindung zwischen den beiden Größen ergibt sich aus der globalen Gleichung.

:::richiamo{#equazione-globale-richiamo titolo="Integraler Impulssatz bei stationärer Strömung"}
Betrachten Sie ein Regelvolumen mit einem Einlass und einem Auslass mit einer gleichmäßigen Durchflussrate $Q$. Dann gilt
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
$\vec{\Pi}_i = p_i A_i \hat{n}_i$ sind die Druckkräfte auf den beiden Querschnitten, die in das Regelvolumen gerichtet sind, $\vec{G}$ ist das Gewicht der Flüssigkeit in ihr, und $\vec{R}$ ist die Kraft, die die Wände auf die Flüssigkeit ausüben. Siehe Kapitel über die Integrale Impulsgleichung.
:::

::::teorema{#sforzo-alla-parete titolo="Wandschubspannung und Energieliniengefälle"}
Sowohl ein gleichmäßiger Strömung in einem Bereich $A$, nasse Kontur $C$ und hydraulische Radius $R = \dfrac{A}{C}$ und $\tau_0$ die Tangentialkraft, die die Wand auf der Flüssigkeit ausübt, gleich an jedem Punkt der Kontur. Dann gilt
$$
\tau_0 = \gamma\,R\,J .
$$
Für ein vollständiges Rundrohr mit Durchmesser $D$ haben wir $R = \dfrac{D}{4}$, also $\tau_0 = \dfrac{\gamma D J}{4}$.

Diese Relation verbindet den Gradienten, der von der hydraulischen Gradlinie gemessen werden kann, mit der Kraft, die der Fluss auf das Rohr ausübt. Für eine Leitung mit $D = 0{,}25\,\mathrm{m}$ und $J = 0{,}0088$ wird $\tau_0 = 9810 \cdot 0{,}0625 \cdot 0{,}0088 = 5{,}40\,\mathrm{Pa}$ erreicht.

::schema{nodi="A,0,1;B,8,3" condotte="A-B,1.2" pressioni="-0.146 1.582,0.146 0.418,0.7,0.7,p_1;7.854 3.582,8.146 2.418,0.7,0.7,p_2,-1" frecce="2.654,2.282,1.684,2.040,τ_0;2.946,1.118,1.976,0.875,;5.854,3.082,4.884,2.840,;6.146,1.918,5.176,1.675,;2.4,1.6,3.6,1.9,v" forze="5 2.25,0,-1.7,G" etichette="0.25,2.3,1;7.3,1.45,2" linee="-1,-0.7 9.4,-0.7" quote="0.146 0.418,0.146 -0.7,z_1,0.9;8.146 2.418,8.146 -0.7,z_2,-0.9" titolo="Strömungsabschnitt zwischen $1$ und $2$ mit den Drücken an beiden Querschnitten, der Gewichtskraft $G$ und der Wandschubspannung $\tau_0$"}

:::dimostrazione
Die Idee ist, dass in der gleichförmigen Strömung die Menge der eintretenden und die austretenden Bewegung gleich sind, so dass die Folge der Kräfte auf den Stromstamm angewendet ist nichts.

Als Kontrollvolumen wird der Stromstamm zwischen zwei $\Delta s$ entfernten Abschnitten entlang der Achse, geneigt um den Winkel $\theta$ auf die Horizontale, und die Gesamtgleichung wird auf die in die Richtung der Bewegung gerichtete Lenkungsachse projiziert. Die beiden Abschnitte haben die gleiche Fläche wie $A$ und werden von der gleichen mittleren Geschwindigkeit $v$, also $\vec{v}_2 - \vec{v}_1 = \vec{0}$ und das erste Mitglied ist null.

Die Druckkräfte nach innen auf den Abschnitten haben axiale Komponenten $p_1 A$ und $-p_2 A$. Das Gewicht $G = \gamma A \Delta s$ wirkt vertikal, so dass seine axiale Komponente $-\gamma A \Delta s \sin\theta$ ist, negativ, weil der Fluss sich bergauf bewegt. Die Wand übt die Scherspannung $\tau_0$ über Fläche $C \Delta s$ in der Richtung gegenüber dem Fluss aus, was einen Kraftbeitrag $-\tau_0 C \Delta s$ ergibt. Die axiale Impulsgleichung wird
$$
0 = p_1 A - p_2 A - \gamma A \Delta s \sin\theta - \tau_0\,C\,\Delta s .
$$

Da $\Delta s \sin\theta = z_2 - z_1$, Factoring $\gamma A$ von den ersten drei Begriffen gibt
$$
\gamma A \left[ \left( z_1 + \frac{p_1}{\gamma} \right) - \left( z_2 + \frac{p_2}{\gamma} \right) \right] = \tau_0\,C\,\Delta s .
$$

Die beiden kinetischen Höhen sind gleich, so dass die Differenz zwischen den piezometrischen Höhen mit der Differenz der Gesamtenergiehöhen, d.h. dem Verlust $\Delta H = J \Delta s$, übereinstimmt. Die Ersetzung ergibt $\gamma A J \Delta s = \tau_0 C \Delta s$ und die Division durch $C \Delta s$ wird als $\tau_0 = \gamma \dfrac{A}{C} J = \gamma R J$ angesehen.
:::
::::

:::osservazione{#distribuzione-dello-sforzo titolo="Schubspannungsverteilung im Querschnitt"}
Die gleiche Argumentation, die auf den koaxialen Zylinder im Radius von $r$ im Strom angewendet wird, gibt den Wert der Tangentialkraft auf seiner Seitenoberfläche. Dieser Zylinder hat $\pi r^2$ Bereich und $2\pi r$, dann ist der hydraulische Radius $\dfrac{r}{2}$, und deshalb
$$
\tau(r) = \gamma\,\frac{r}{2}\,J = \tau_0\,\frac{2r}{D} .
$$
Die Spannung steigt linear von Null an der Mittellinie auf $\tau_0$ an der Wand. Diese Verteilung gilt sowohl für laminare als auch für turbulente Strömungen, da die Ableitung keine Annahme über die Beziehung zwischen Spannung und Geschwindigkeit machte.
:::

## Die Darcy-Weisbach-Gleichung

Die Verbindung $\tau_0 = \gamma R J$ reicht nicht aus, um den Fall zu berechnen, weil $\tau_0$ nicht bekannt ist. Labormessungen zeigen, dass die Wandschubspannung in den Leitungen proportional zur kinetischen Energie pro Volumeneinheit ist, und dies ist der Weg, der zur aktuellen Formel des Gebrauchs führt.

:::definizione{#indice-di-resistenza titolo="Rohrreibungszahl"}
Der **Darcy Reibfaktor** $\lambda$ ist der dimensionslose Koeffizient, der durch
$$
\tau_0 = \frac{\lambda}{8}\,\rho\,v^2 ,
$$
wobei $v$ die mittlere Geschwindigkeit über den Abschnitt ist. Der Faktor $\dfrac{1}{8}$ ist eine Konvention, die so gewählt wird, dass die Darcy-Weisbach-Gleichung keinen numerischen Präfaktor hat. Messungen zeigen, dass $\lambda$ von der Reynolds-Zahl und der relativen Rauheit der Wand abhängt.
:::

:::richiamo{#numero-di-reynolds titolo="Reynolds-Zahl"}
Für den Durchfluss in einem Rundrohr mit Durchmesser $D$ mit mittlerer Geschwindigkeit $v$ und flüssigkeitskinematischer Viskosität $\nu$,
$$
Re = \frac{v\,D}{\nu} .
$$
Die Strömung ist laminiert für $Re < 2000$, turbulent für $Re > 4000$; zwischen den beiden Werten befindet sich der Übergangsbereich. Es wird auf das Thema der Kinetik der Flüssigkeiten und der Kontinuitätsgleichung verwiesen.
:::

::::teorema{#darcy-weisbach titolo="Darcy-Weisbach-Gleichung"}
Betrachten Sie gleichmäßigen Durchfluss in einem vollen Rundrohr mit Durchmesser $D$ mit mittlerer Geschwindigkeit $v$ und Darcy Reibungsfaktor $\lambda$. Der Energiegradient ist
$$
J = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} ,
$$
und der Reibungshöhenverlust über eine Länge von $L$ ist
$$
\Delta H = \lambda\,\frac{L}{D}\,\frac{v^2}{2g} .
$$

Drei Faktoren bestimmen den Verlust: die relative Länge $\dfrac{L}{D}$, die Geschwindigkeitshöhe $\dfrac{v^2}{2g}$ und der Reibungsfaktor $\lambda$, der für die Strömungs- und Wandeigenschaften verantwortlich ist. Mit $D = 0{,}20\,\mathrm{m}$, $L = 800\,\mathrm{m}$, $v = 1{,}91\,\mathrm{m/s}$ und $\lambda = 0{,}0239$ erhalten wir $\Delta H = 0{,}0239 \cdot 4000 \cdot 0{,}186 = 17{,}8\,\mathrm{m}$.

:::dimostrazione
Die beiden Ausdrucksformen der Wandbeanspruchung sind gleich. Von der Ringkraft bis zur Wand hat man $\tau_0 = \gamma R J$ und für eine runde, volle Führung $R = \dfrac{D}{4}$, also $\tau_0 = \gamma \dfrac{D}{4} J$. Die Definition des Rohrreibungsbeiwert hat $\tau_0 = \dfrac{\lambda}{8}\rho v^2$. Indem ich
$$
\gamma\,\frac{D}{4}\,J = \frac{\lambda}{8}\,\rho\,v^2 .
$$
Es wird durch $\gamma \dfrac{D}{4}$ geteilt und $\gamma = \rho g$ verwendet:
$$
J = \frac{\lambda\,\rho\,v^2}{8}\cdot\frac{4}{\rho g D} = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} .
$$
Die Multiplikation um $L$ gibt dem Höhenverlust über eine Länge $L$ weil $\Delta H = J L$.
:::
::::

:::osservazione{#dipendenza-di-lambda titolo="Einflussgrößen der Rohrreibungszahl"}
Die systematischen Tests von Nikuradse an künstlich gewonnenen Rohren mit Sandkörnern an der Wand zeigten, dass $\lambda$ nur zwei addimensionale Gruppen funktionieren,
$$
\lambda = \lambda\!\left( Re,\ \frac{\varepsilon}{D} \right) ,
$$
wobei $\varepsilon$ die durchschnittliche Höhe der Wandbeugung ist. In der Laminar-Regime $\lambda$ hängt von der einzigen Anzahl von Reynolds; in turbulenten Regime hängt von beiden ab, und für ziemlich große Reynolds Zahlen hängt von der einzigen relativen Aushöhlung ab.
:::

## Laminare Strömung

Bei der Bewegung glätten die Kräfte und Geschwindigkeiten Newtons, sodass die Verteilung der Geschwindigkeit und der Rohrreibungsbeiwert theoretisch ohne experimentelle Koeffizienten ermittelt werden.

:::richiamo{#legge-di-newton titolo="Newton’sches Schubspannungsgesetz"}
Bei laminarem Fluss einer Newtonschen Flüssigkeit ist die Scherspannung zwischen benachbarten Schichten proportional zum Geschwindigkeitsgradienten, der dem Fluss normal ist:
$$
\tau = \mu\,\left|\frac{dv}{dr}\right| ,
$$
wobei $\mu = \rho\,\nu$ die dynamische Viskosität ist. Siehe das Kapitel über die Eigenschaften von Flüssigkeiten und die Statik von Flüssigkeiten.
:::

::::teorema{#hagen-poiseuille titolo="Geschwindigkeitsverteilung und Hagen-Poiseuille-Gesetz"}
Betrachten Sie den gleichmäßigen Laminarfluss in einem vollen Kreisrohr mit Radius $r_0 = \dfrac{D}{2}$ mit Energiegradient $J$ und flüssigkeitsdynamischer Viskosität $\mu$. In der Entfernung $r$ von der Mittellinie ist die Geschwindigkeit
$$
v(r) = \frac{\gamma\,J}{4\mu}\left( r_0^2 - r^2 \right) ,
$$
Das Profil ist daher parabolisch, mit maximaler Geschwindigkeit auf der Mittellinie und Nullgeschwindigkeit an der Wand. Die Durchflussrate und die mittlere Geschwindigkeit sind
$$
Q = \frac{\pi\,\gamma\,J\,D^4}{128\,\mu} ,
\qquad
v = \frac{\gamma\,J\,D^2}{32\,\mu} = \frac{v_{\max}}{2} .
$$

Die **Hagen-Poiseuille-Gesetz** sagt, dass bei der Laminierung der Durchfluss proportional zur Knappheit und vierten Leistung des Durchmessers ist, während bei turbulenten Drehzahl der Volumenstrom mit der Quadratwurzel des Knackens etwa wächst. Das Gesetz wird im Vergleich zum Fallen $J = \dfrac{32\,\nu\,v}{g\,D^2}$ und wird verwendet, um den Verlust eines Öls in einer Rohrleitung zu gewinnen.

::grafico{curve="2*(1-t^2),t,-1,1" linee="0,1 3.2,1;0,-1 3.2,-1" vettori="0,0,2,0,v max;0,0.5,1.5,0.5;0,-0.5,1.5,-0.5;0,0.85,0.555,0.85;0,-0.85,0.555,-0.85" unicolore=1 assi=0 uguale=1 xmin=-0.9 xmax=3.4 ymin=-1.5 ymax=1.5 etichette="2.4,1.15,parete;-0.85,0.95,r = r₀;-0.85,0,r = 0;-0.85,-1.05,r = r₀" titolo="Bei laminarer Strömung ist das Geschwindigkeitsprofil parabolisch mit $v_{\max}$ auf der Achse und Geschwindigkeit null an der Wand"}

:::dimostrazione
Die Idee ist, die Anstrengung auf zwei Arten zu schreiben, mit der Verteilung aus dem Gleichgewicht und dem Newton-Gesetz, und die sich daraus ergebende Differentialgleichung zu integrieren.

Aus der Querschnittsspannungsverteilung ergibt sich eine Scherspannung auf einem koaxialen Zylinder mit Radius $r$ von $\tau(r) = \dfrac{\gamma J r}{2}$. Die Geschwindigkeit nimmt mit $r$ zu, so dass $\dfrac{dv}{dr} \leq 0$ und Newtons Gesetz $\tau = -\mu\dfrac{dv}{dr}$ wird. die beiden Ausdrücke zu kreuzen,
$$
-\mu\,\frac{dv}{dr} = \frac{\gamma\,J\,r}{2}
\qquad\Longrightarrow\qquad
\frac{dv}{dr} = -\frac{\gamma\,J}{2\mu}\,r .
$$

Die Variablen trennen sich, also gibt die direkte Integration:
$$
v(r) = -\frac{\gamma\,J}{4\mu}\,r^2 + c .
$$
Der rutschfeste Zustand an der Wand gibt $v(r_0) = 0$, also $c = \dfrac{\gamma J r_0^2}{4\mu}$. Die Substitution ergibt das erforderliche parabolische Profil, mit seinem Wirbel auf der Mittellinie und $v_{\max} = \dfrac{\gamma J r_0^2}{4\mu}$.

Der Durchfluss wird durch die Integration der Geschwindigkeit auf dem Abschnitt, als Kreiskrone mit Radius $r$ und Dicke $dr$, mit Fläche $2\pi r\,dr$:
$$
Q = \int_0^{r_0} \frac{\gamma J}{4\mu}\left( r_0^2 - r^2 \right) 2\pi r\,dr
= \frac{\pi\gamma J}{2\mu}\left[ \frac{r_0^2 r^2}{2} - \frac{r^4}{4} \right]_0^{r_0}
= \frac{\pi\,\gamma\,J\,r_0^4}{8\mu} .
$$
Da $r_0 = \dfrac{D}{2}$ haben wir $r_0^4 = \dfrac{D^4}{16}$ und damit $Q = \dfrac{\pi \gamma J D^4}{128\mu}$. Die Teilung durch das Gebiet $\dfrac{\pi D^2}{4}$ ergibt $v = \dfrac{\gamma J D^2}{32\mu}$, die Hälfte von $v_{\max}$.
:::
::::

::::teorema{#lambda-laminare titolo="Rohrreibungszahl bei laminarer Strömung"}
Betrachten wir einen gleichmäßigen Laminarfluss in einem vollen Rundrohr. Dann gilt
$$
\lambda = \frac{64}{Re} .
$$
Bei der Laminierung der Widerstandszahl hängt die Anzahl der Reynolds allein und nicht die Aushöhlung der Wand ab, da die Aperitäten in die Flüssigkeit eingetaucht bleiben, die an der Wand anhaften. Für $Re = 1061$ ergibt $\lambda = 0{,}0603$, ein viel höherer Wert als der des turbulenten Regimes.

:::dimostrazione
Vergleichen Sie die beiden Ausdrücke für den Energiegradienten. Schreiben Sie das Hagen-Poiseuille-Gesetz in Bezug auf $J$ und verwenden $\mu = \rho\nu$ und $\gamma = \rho g$, um
$$
J = \frac{32\,\nu\,v}{g\,D^2} .
$$
Die Darcy-Weisbach-Gleichung gibt $J = \lambda\dfrac{1}{D}\dfrac{v^2}{2g}$ an. Die beiden Ausdrücke ausgleichen und für $\lambda$ Erträge lösen
$$
\lambda = \frac{2\,g\,D\,J}{v^2} = \frac{2\,g\,D}{v^2}\cdot\frac{32\,\nu\,v}{g\,D^2} = \frac{64\,\nu}{v\,D} = \frac{64}{Re} .
$$
:::
::::

## Turbulente Strömung, Rauheit, Colebrook-White-Gleichung und Moody-Diagramm

In der turbulenten Bewegung wird der Impuls durch das Mischen, so dass Newtons Gesetz nicht genug zu bestimmen, $\lambda$ und verwendet Formeln aus den Messungen.

:::definizione{#scabrezza titolo="Absolute und relative Rauheit"}
Die absolute **Aushöhlung**$\varepsilon$ ist die durchschnittliche Höhe der Lufttiefe der inneren Wand des Rohres, gemessen in Millimetern; die relative**Aushöhlung** ist das adimensionale Verhältnis $\dfrac{\varepsilon}{D}$. Die aktuellen Nutzungswerte, die aus Messungen an den in Betrieb befindlichen Rohrleitungen abgeleitet werden: Glas und Kunststoffe $0{,}002$–$0{,}02\,\mathrm{mm}$, Neustahl $0{,}05$–$0{,}10\,\mathrm{mm}$, neues Gusseisen $0{,}25$–$0{,}50\,\mathrm{mm}$, gekrümmtes Gusseisen $1$–$3\,\mathrm{mm}$, Beton $0{,}3$–$3\,\mathrm{mm}$. Eine Gusseisenleitung mit $\varepsilon = 0{,}4\,\mathrm{mm}$ und $D = 200\,\mathrm{mm}$ hat eine relative Aushöhlung $0{,}002$.
:::

:::osservazione{#colebrook-white titolo="Colebrook-White-Gleichung"}
Colebrook und White montierten Messungen an kommerziellen Rohren mit der Gleichung
$$
\frac{1}{\sqrt{\lambda}} = -2\,\log_{10}\!\left( \frac{2{,}51}{Re\,\sqrt{\lambda}} + \frac{\varepsilon}{3{,}71\,D} \right) ,
$$
Das ist für das gesamte turbulente Feld gültig, also für $Re > 4000$. Die Formel ist experimentell und nicht nachweisbar: Sie gibt die Messungen mit einer Abweichung von wenigen Prozentpunkten wieder.

Die unbekannte $\lambda$ erscheint den beiden Mitgliedern, so dass die Formel durch Versuche gelöst wird: man nimmt einen ersten Versuch, z. B. $\lambda = 0{,}025$, man berechnet das zweite Mitglied, man erhält den neuen Wert und wiederholt sich, bis zwei weitere Werte weniger als die gewählte Toleranz unterscheiden. Drei oder vier Iterationen reichen aus.
:::

:::osservazione{#tubi-lisci titolo="Hydraulisch glatte Rohre"}
Wenn die Rauheitselemente im Vergleich zur Dicke der an die Wand angrenzenden Flüssigkeitsschicht klein sind, wirkt sich die Rauheit nicht auf den Widerstand aus und das Rohr ist **hydraulisch glatt**. In diesem Bereich ist der zweite Begriff in der Colebrook-White Gleichung vernachlässigbar im Vergleich zu der ersten, was die Prandtl glatt-Rohr-Beziehung,
$$
\frac{1}{\sqrt{\lambda}} = 2\,\log_{10}\!\left( Re\,\sqrt{\lambda} \right) - 0{,}8 ,
$$
In dem $\lambda$ von der einzigen Reynolds-Nummer abhängt. Der Vergleich zwischen den beiden Kombinationen erfolgt mit den Zahlen des Problems: Wenn $\dfrac{\varepsilon}{3{,}71 D}$ weniger als ein Zehntel des Wertes von $\dfrac{2{,}51}{Re\sqrt{\lambda}}$ beträgt, verhält sich das Verhalten wie glatt.
:::

:::osservazione{#assolutamente-turbolento titolo="Vollständig turbulenter Strömungsbereich"}
Bei der Zunahme der Zahl der Reynolds wird der Begriff $\dfrac{2{,}51}{Re\sqrt{\lambda}}$ im Vergleich zu $\dfrac{\varepsilon}{3{,}71 D}$ zu vernachlässigen und die Formel von Colebrook-White reduziert sich auf das Gesetz von Prandtl-Nikuradse,
$$
\frac{1}{\sqrt{\lambda}} = 2\,\log_{10}\!\left( \frac{3{,}71\,D}{\varepsilon} \right) ,
$$
bei dem $\lambda$ von der relativen Aushöhlung allein abhängt. Dies ist der **Bereich der absolut turbulenten Bewegung**, in dem der Fall proportional zum Quadrat der Geschwindigkeit ist. Das Feld wird vom Wert der Gruppe $\dfrac{u_*\varepsilon}{\nu}$ mit $u_* = \sqrt{\dfrac{\tau_0}{\rho}} = v\sqrt{\dfrac{\lambda}{8}}$ erkannt: die Strömung ist absolut turbulent für $\dfrac{u_*\varepsilon}{\nu} > 70$, d.h. für ca. $Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D} > 200$. Die Wasserleitungen aus Gusseisen oder Beton, die mit Betriebsgeschwindigkeiten zurückgelegt wurden, fallen fast immer in diesen Bereich, was die Verwendung von Monomie-Formeln rechtfertigt.
:::

:::osservazione{#abaco-di-moody titolo="Ablesen des Moody-Diagramms"}
Der **abaco von Moody** ist das Diagramm, das $\lambda$ in Funktion von $Re$ mit der relativen Aushubstärke $\dfrac{\varepsilon}{D}$ als Parameter in logarithmischer Skala auf beiden Achsen zeigt. Hier sind drei Bereiche zu unterscheiden: die Gerade der Radbewegung $\lambda = \dfrac{64}{Re}$ bis $Re = 2000$; der Strahl der Kurven der turbulenten Übergangsbewegung, die von der Kurve der glatten Rohre ausgehen und sich bei dem Wachstum von $Re$; die horizontalen Geraden des absolut turbulenten Feldes, eine für jeden Wert der relativen Aushub.

Um es zu lesen, werden Sie $Re$ und $\dfrac{\varepsilon}{D}$ berechnen, mit $Re$ auf die Horizontalachse eingeben, bis zur relativen Aushöhlungskurve des Problems steigen und $\lambda$ auf die Vertikalachse lesen. Das Lesen gibt den gleichen Wert, den man durch die Lösung der Formel von Colebrook-White für Versuche, weil die Abakuskurven sind das Diagramm dieser Formel.

::grafico{f="1/(1.8*log(6.9/10^x)/log(10))^2;1/(1.8*log(6.9/10^x+0.00023573)/log(10))^2;1/(1.8*log(6.9/10^x+0.000018290)/log(10))^2" xmin=3 xmax=8 ymin=0 ymax=0.07 nomi=",λ" etichette="6.2,0.0265,ε/D = 0.002;6.2,0.0158,ε/D = 0.0002;6.2,0.0075,tubo liscio;6.9,0.0035,log₁₀ Re" titolo="Qualitativer Verlauf der Rohrreibungszahl $\lambda$ bei turbulenter Strömung in Abhängigkeit von $Re$ und der relativen Rauheit $\dfrac{\varepsilon}{D}$"}
:::

:::attenzione
Die völlig rauhe turbulente Beziehung gilt nur dort, wo $Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D} > 200$ hält.

Für eine Kunststoff-Vertrieb mit $D = 250\,\mathrm{mm}$, $\varepsilon = 0{,}02\,\mathrm{mm}$ und $Q = 90\,\mathrm{L/s}$ hat es $v = 1{,}83\,\mathrm{m/s}$, $Re = 4{,}58 \cdot 10^5$ und $\dfrac{\varepsilon}{D} = 8 \cdot 10^{-5}$; die Formel von Colebrook-White gibt $\lambda = 0{,}0144$, während das Prandtl-Nikuradse Gesetz würde geben $\lambda = 0{,}0115$, mit einem Fehler von $20\,\%$ auf den Verlust von Ladung. Die Kontrollgruppe beträgt $4{,}4$, viel weniger als $200$, also arbeitet das Verhalten im Übergangsbereich.
:::

## Potenzformeln für die Praxis

Im absolut turbulenten Feld $\lambda$ hängt nicht mehr von der Anzahl der Reynolds ab, so dass der Fall mit nur einem Wort ausgedrückt werden kann, schneller für die Projektberechnungen.

:::definizione{#chezy titolo="Chézy-Formel"}
Die **Chézy Gleichung** gibt die mittlere Geschwindigkeit des gleichmäßigen Durchflusses an, da
$$
v = \chi\,\sqrt{R\,J} ,
$$
wobei $R$ der hydraulische Radius ist und $\chi$ der Chézy-Koeffizient, der die Abmessungen von $\mathrm{m^{1/2}/s}$ hat und mit der Wand glatter wird. Da die Gleichung nicht den Durchmesser, sondern den hydraulischen Radius verwendet, gilt sie sowohl für Druckrohre als auch für offene Kanäle.
:::

:::definizione{#gauckler-strickler titolo="Gauckler-Strickler-Formel"}
Die **Gauckler-Strickler-Gleichung** gibt an, wie der Chézy-Koeffizient vom hydraulischen Radius abhängt:
$$
v = k_s\,R^{\frac{2}{3}}\,J^{\frac{1}{2}} ,
$$
wobei $k_s$ in $\mathrm{m^{1/3}/s}$ der Aushubfaktor ist, um so größer, je glatter die Wand ist. Die aktuellen Nutzungswerte aus Messungen an Leitungen und Kanälen: Kunststoffe $120$Stahl $100$–$110$, neues Gusseisen $90$–$100$, Roheisen seit Jahren im Betrieb $70$–$80$, glatter Beton $75$–$85$, Rohbeton $60$–$70$. Der Koeffizient $n$ von Manning, der in englischen Texten verwendet wird, ist der auf Gegenseitigkeit beruhende Wert von $k_s$.

Das Lösen für den Energiegradienten gibt die übliche Form
$$
J = \frac{v^2}{k_s^2\,R^{\frac{4}{3}}} ,
$$
die den Verlust direkt ohne Iteration abgibt. Für eine Betonleitung mit $D = 0{,}40\,\mathrm{m}$, $k_s = 80\,\mathrm{m^{1/3}/s}$ und $Q = 120\,\mathrm{L/s}$ ist $v = 0{,}955\,\mathrm{m/s}$, $R = 0{,}10\,\mathrm{m}$ und $J = 0{,}00307$ vorgesehen.
:::

:::osservazione{#legame-monomie-lambda titolo="Zusammenhang mit der Rohrreibungszahl"}
Die Gleichungen Power-law und Darcy-Weisbach beschreiben den gleichen Energiegradienten, so dass ihre Koeffizienten verwandt sind. Die Gleichung $v = \chi\sqrt{RJ}$ und $J = \lambda\dfrac{1}{4R}\dfrac{v^2}{2g}$, wobei letztere mit $D = 4R$ ausgedrückt wird, ergibt
$$
\chi = \sqrt{\frac{8g}{\lambda}} ,
\qquad
\chi = k_s\,R^{\frac{1}{6}} .
$$
Der Vergleich zeigt das Anwendungsgebiet der Monomieformeln: $\chi$ hängt von der einzigen Aushöhlung ab, also gelten die Formeln, wo $\lambda$ nicht von der Anzahl der Reynolds abhängt, d.h. im absolut turbulenten Feld. Im vorherigen Beispiel gibt $\lambda = 0{,}0264$ $\chi = 54{,}5\,\mathrm{m^{1/2}/s}$, und $k_s R^{\frac{1}{6}} = 80 \cdot 0{,}681 = 54{,}5\,\mathrm{m^{1/2}/s}$.
:::

## Örtliche Verluste

Wo der Durchfluss Richtung oder Querschnitt ändert, erzeugt die Trennung von der Wand Wirbel, die Energie über einen kurzen Abstand ableiten. Der resultierende Höhenverlust wird als Bruchteil der Geschwindigkeitshöhe ausgedrückt.

:::definizione{#perdita-localizzata titolo="Örtlicher Verlustbeiwert"}
Der **Minorverlust** wird durch eine Anbringung geschrieben
$$
\Delta H_{\mathrm{loc}} = \xi\,\frac{v^2}{2g} ,
$$
wobei $\xi$ ein dimensionsloser Koeffizient ist, der durch die Einbaugeometrie bestimmt wird, und $v$ die Geschwindigkeit in einem bestimmten Abschnitt, normalerweise stromabwärts vom Einbau. Der Wert $v$, auf den $\xi$ verweist, muss angegeben werden, da sich das Produkt $\xi\dfrac{v^2}{2g}$ ändert, wenn sich der Referenzabschnitt ändert.
:::

::::teorema{#borda titolo="Borda-Verlust bei plötzlicher Erweiterung"}
Sowohl eine horizontale Leitung, die von der Fläche $A_1$ auf die Fläche $A_2 > A_1$, die von der Durchflussrate $Q$ mit mittleren Geschwindigkeiten $v_1 = \dfrac{Q}{A_1}$ und $v_2 = \dfrac{Q}{A_2}$ gefahren wird. Angenommen, eine hydrostatische Druckverteilung am Eingang des vergrößerten Abschnitts, wobei der Wert $p_1$ über den gesamten Bereich $A_2$ wirkt. Der Höhenverlust ist dann
$$
\Delta H = \frac{(v_1 - v_2)^2}{2g} .
$$

Der **Borda-Verlust** ist im Vergleich zur Berggeschwindigkeit mit dem Koeffizient $\xi = \left( 1 - \dfrac{A_1}{A_2} \right)^2$ geschrieben. Für $A_2 \to \infty$, d.h. für eine Leitung, die in einen Tank stürzt, erhalten Sie $\xi = 1$: Die gesamte kinetische Höhe ist verloren.

::schema{nodi="A,0,2,-;B,4,2,-;C,10,2,-" condotte="A-B,1;B-C,2" tratteggi="4.2,0.9 4.2,3.1;8.6,0.9 8.6,3.1" pressioni="4.2 1,4.2 3,0.8,0.8,p_1;8.6 3,8.6 1,0.8,0.8,p_2" frecce="1.0,2,2.2,2,v_1;6.0,2,7.2,2,v_2" etichette="4.2,3.45,1;8.6,3.45,2;5.9,2.72,ricircolazione" riferimento=0 titolo="Bei plötzlicher Erweiterung reicht das Kontrollvolumen vom Querschnitt $1$ direkt hinter der Stufe bis zum Querschnitt $2$, wo sich die Strömung wieder an die Wand anlegt"}

:::dimostrazione
Die Idee ist, die globale Gleichung zu verwenden, um den Druckunterschied zu ermitteln, den die Reibung nicht von Bernoulli erreichen kann, und dann diesen Unterschied in die Lastbilanz zu bringen.

Als Kontrollvolumen wird der Leitungsabschnitt zwischen dem Abschnitt $1$, unmittelbar unterhalb der Stufe, und dem Abschnitt $2$ verwendet, der sich dort befindet, wo der Strom wieder an der Wand befestigt ist, und die Gesamtgleichung auf die in Richtung der Bewegung gerichtete Achse projiziert. Das Gewicht ist vertikal, also gibt es keine Komponente; die Seitenwand ist parallel zur Achse und der Abschnitt ist kurz, so dass die Schubspannung vernachlässigt wird. Die Drucke auf die beiden Abschnitte sind $p_1 A_2$ und $-p_2 A_2$ wert, da der Druck $p_1$ vermutlich über den gesamten Bereich $A_2$ wirkt. Man erhält
$$
\rho\,Q\,(v_2 - v_1) = p_1 A_2 - p_2 A_2 .
$$

$Q = A_2 v_2$ ersetzen und durch $A_2$ teilen, um:
$$
\rho\,v_2\,(v_2 - v_1) = p_1 - p_2
\qquad\Longrightarrow\qquad
\frac{p_1 - p_2}{\gamma} = \frac{v_2\,(v_2 - v_1)}{g} .
$$

Bernoullis Gleichung für den realen Fluss zwischen den gleichen beiden Abschnitten des horizontalen Rohrs gibt
$$
\Delta H = \frac{p_1 - p_2}{\gamma} + \frac{v_1^2 - v_2^2}{2g} .
$$

Ersetzen Sie den Druckunterschied gerade gefunden und setzen Sie die Begriffe über einen gemeinsamen Nenner:
$$
\Delta H = \frac{2\,v_2^2 - 2\,v_1 v_2 + v_1^2 - v_2^2}{2g} = \frac{v_1^2 - 2\,v_1 v_2 + v_2^2}{2g} = \frac{(v_1 - v_2)^2}{2g} .
$$

Das Ergebnis ist positiv für $v_1 \neq v_2$, wie es nach dem zweiten Gesetz der Thermodynamik erforderlich ist.
:::
::::

:::osservazione{#restringimento titolo="Plötzliche Verengung und Strahleinschnürung"}
Beim Übergang von einem großen zu einem kleinen Abschnitt füllt der Strom nicht sofort die Talleitung: er löst sich von der Ecke ab und zieht sich bis zu einem Abschnitt $c$ von Fläche $A_c = C_c A_2$, wobei $C_c \approx 0{,}6$-$0{,}65$ der Kontraktionskoeffizient ist. Der Abschnitt vor dem Vertrag ist eine Beschleunigung, bei der die Ablösung gering ist; der Verlust entsteht bei der nächsten Neuerweiterung, die eine plötzliche Erweiterung von Abschnitt $A_c$ auf Abschnitt $A_2$ darstellt. Durch die Anwendung des Verlusts von Borda zwischen diesen beiden Abschnitten, mit $v_c = \dfrac{v_2}{C_c}$, erhalten Sie
$$
\Delta H = \frac{(v_c - v_2)^2}{2g} = \left( \frac{1}{C_c} - 1 \right)^2 \frac{v_2^2}{2g} ,
$$
$\xi \approx 0{,}3$-$0{,}45$ bezogen auf die Unterwassergeschwindigkeit.

::schema{nodi="A,0,2,-;B,5,2,-;C,11,2,-" condotte="A-B,2;B-C,1" tratteggi="5,2.5 5.9,2.39 7.0,2.39 8.3,2.5;5,1.5 5.9,1.61 7.0,1.61 8.3,1.5" frecce="1.6,2,2.8,2,v_1;9.2,2,10.4,2,v_2" etichette="6.5,3.25,sezione contratta;6.45,1.15,c" riferimento=0 titolo="Bei plötzlicher Verengung zieht sich die Strömung bis zum Querschnitt $c$ zusammen. Der Verlust entsteht bei der anschließenden Wiederaufweitung"}
:::

:::osservazione{#imbocco-e-sbocco titolo="Einlauf und Auslauf"}
Die Einfahrt einer Leitung in einen Behälter ist eine scharfe Verengung von der Tankfläche auf die Leitungsfläche, und die Messungen geben $\xi = 0{,}5$ für die lebende Kantenspitze und $\xi \approx 0{,}05$ für die verstopfte Einfahrt, in die der Strom nicht abfällt. Der Absatz in einen Tank ist eine rauhe Erweiterung mit $A_2 \to \infty$, also $\xi = 1$ bezogen auf die Geschwindigkeit in der Leitung. Zwischen zwei Tanks in Höhen $z_m$ und $z_v$, die Anwendung des Bernoulli Theorem zwischen den beiden freien Wasserspiegeln gibt
$$
z_m - z_v = \left( \lambda\,\frac{L}{D} + \sum_i \xi_i \right)\frac{v^2}{2g} ,
$$
weil die Geschwindigkeit in jedem Reservoir Null ist und beide freie Oberflächen einen Null-Manometer-Druck haben.

::schema{nodi="A,1,5.2,-;B,1,1,-;C,10,1,-;D,10,3.2,-" condotte="A-B-C-D,0.4" acqua="-1.6,4.6 1.6,4.6 1.6,6.8 -1.6,6.8;8.6,2.8 11.8,2.8 11.8,4.4 8.6,4.4" pelo="-1.6,1.6,6.8,;8.6,11.8,4.4," solidi="-2.4,0.0 12.6,0.0 12.6,0.4 -2.4,0.4" linee="-1.6,7.2 -1.6,4.6 1.6,4.6 1.6,7.2;8.6,4.8 8.6,2.8 11.8,2.8 11.8,4.8" etichette="3.0,4.9,imbocco;2.1,1.5,curva;8.1,1.5,curva;5.2,1.5,saracinesca;7.2,3.3,sbocco" riferimento=0 titolo="Leitung zwischen zwei Behältern. Zu den Reibungsverlusten auf den geraden Abschnitten kommen Einzelverluste an Einlauf, beiden Krümmern, Schieber und Auslauf"}
:::

:::osservazione{#coefficienti-xi titolo="Gebräuchliche Verlustbeiwerte"}
Die Koeffizienten der Spezialteile werden aus Labormessungen abgeleitet und hängen von der Geometrie und der Verarbeitung ab; die Kataloge der Hersteller geben die Werte für die Handelsteile. Die aktuellen Nutzungswerte beziehen sich auf die Geschwindigkeit der Leitung:

- Einspeise mit einem Live-Heckpunkt $0{,}5$, Einspeise mit $0{,}05$, Einspeise mit $1{,}0$;
- Absatz in einen Tank $1{,}0$;
- Kurve bei $90^\circ$ mit großem Radius $0{,}15$-$0{,}25$, Kurve bei $90^\circ$ mit kleinem Radius $0{,}30$-$0{,}40$, Ellenbogen mit einem Radius von $1{,}1$;
- $0{,}1$-$0{,}2$, geöffnet in der Mitte $5$-$6$;
- Volle offenes Schmetterlingsventil $0{,}3$, Rückschlagventil $2$-$3$,
- T-Ableitung auf der Seite $1{,}0$.

Die Reglerin zeigt den Einstellsinn: Schließen erhöht $\xi$, so dass der Verlust, und der Volumenstrom verringert sich bei gleicher Belastung zur Verfügung.
:::

## Ersatzlänge und Anteil der Verluste

Um Reibung und kleinere Verluste zu vergleichen, drücken Sie sie in den gleichen Einheiten aus.

:::definizione{#lunghezza-equivalente titolo="Ersatzlänge"}
Die **gleichwertige Länge** eines Fittings ist die Länge eines geraden Rohres mit demselben Durchmesser, der den gleichen Höhenverlust verursacht. Einstellung $\xi\dfrac{v^2}{2g} = \lambda\dfrac{L_{\mathrm{eq}}}{D}\dfrac{v^2}{2g}$ gibt
$$
L_{\mathrm{eq}} = \xi\,\frac{D}{\lambda} .
$$
Wenn man die Längen aller Stücke in der geometrischen Länge zusammenfasst, erhält man eine gerade Leitung, die genauso viel wie die tatsächliche Anlage abnimmt, und die Berechnung erfolgt nur mit Darcy-Weisbachs Formel. Für $D = 0{,}20\,\mathrm{m}$, $\lambda = 0{,}022$ und eine Regal mit $\xi = 0{,}2$ ergibt $L_{\mathrm{eq}} = 1{,}82\,\mathrm{m}$, das heißt etwa $9$ Durchmesser.
:::

:::osservazione{#peso-delle-perdite titolo="Relative Anteile beider Verluste"}
Das Verhältnis zwischen den beiden Verlusten ist in der Form $\left( \lambda\dfrac{L}{D} + \sum_i \xi_i \right)\dfrac{v^2}{2g}$ zu sehen: der kontinuierliche Verlust wiegt wie $\lambda\dfrac{L}{D}$, der wie $\sum_i \xi_i$ lokalisiert, und der Vergleich hängt von dem einzigen Verhältnis $\dfrac{L}{D}$ ab.

Für eine Leitung mit $D = 0{,}15\,\mathrm{m}$, $\lambda = 0{,}024$ und $\sum \xi_i = 2{,}2$ beträgt die Zahl $\lambda\dfrac{L}{D} = 3{,}2$ für $L = 20\,\mathrm{m}$, so dass die lokalisierten Verluste $41\,\%$ der Gesamtzahl und $\lambda\dfrac{L}{D} = 80$ für $L = 500\,\mathrm{m}$ betragen, so dass sie auf $2{,}7\,\%$ sinken. In den Förderleitungen, die Tausende von Durchmessern umfassen, werden die lokalisierten Verluste vernachlässigt und von *langen Leitungen* gesprochen; in den Innenanlagen, in den Pumpstationen und in den Kraftwerken sind beide Verluste gleich und beide sind zu berechnen. Das Schema der langen Leitung wird in diesem Zusammenhang auf die langen Leitungen und Hebeanlagen behandelt.

::schema{nodi="A,0,1,-;B,13,1,-" condotte="A-B,0.5" energia="0,5.4 2,5.06 2,4.46 7,3.61 7,3.26 13,2.24" piezometrica="0,4.9 2,4.56 2,3.96 7,3.11 7,2.76 13,1.74" tratteggi="2,1.3 2,3.9;7,1.3 7,2.7" etichette="3.4,5.55,linea dei carichi totali;10.4,1.55,piezometrica;2.0,0.35,curva;7.0,0.35,saracinesca" riferimento=0 titolo="Bei konstantem Rohrdurchmesser erzeugen die Reibungsverluste geneigte Linienabschnitte und die Einzelverluste vertikale Sprünge"}
:::

:::esempio{titolo="Vergleich beider Verluste in einer kurzen Rohrleitung"}
Eine Leitung aus Gusseisen mit $D = 150\,\mathrm{mm}$, $60\,\mathrm{m}$, $Q = 30\,\mathrm{L/s}$ Länge und enthält einen lebendigen Kanteneinlass, zwei $90^\circ$ Kurven mit $\xi = 0{,}25$, eine offene Regale mit $\xi = 0{,}15$ und den Ausgang in einen Tank. Die Geschwindigkeit beträgt $v = \dfrac{0{,}030}{0{,}01767} = 1{,}70\,\mathrm{m/s}$ und die kinetische Höhe $\dfrac{v^2}{2g} = 0{,}147\,\mathrm{m}$.

Die Summe der Koeffizienten ist $\sum \xi_i = 0{,}5 + 0{,}25 + 0{,}25 + 0{,}15 + 1 = 2{,}15$, also $\Delta H_{\mathrm{loc}} = 2{,}15 \cdot 0{,}147 = 0{,}316\,\mathrm{m}$. Mit $\varepsilon = 0{,}1\,\mathrm{mm}$ haben wir $Re = 2{,}55 \cdot 10^5$ und $\lambda = 0{,}0193$, also $\Delta H_{\mathrm{cont}} = 0{,}0193 \cdot 400 \cdot 0{,}147 = 1{,}13\,\mathrm{m}$. Der Gesamtverlust beträgt $1{,}45\,\mathrm{m}$, und die lokalisierten Verluste machen $22\,\%$ aus: In einem Vierhundert-Zähler-Verlauf würde das Ergebnis um mehr als ein Fünftel verschoben.
:::
