---
titolo: "Spannungen, Dehnungen und Hooke’sches Gesetz"
sommario: "Vom Spannungsvektor auf einer Fläche zum Spannungstensor, zum Mohrschen Spannungskreis und zu den Verzerrungen eines isotropen elastischen Festkörpers."
---

## Spannungsvektor und Cauchy’scher Spannungstensor

:::definizione{#vettore-tensione titolo="Spannungsvektor auf einer inneren Fläche"}
Über einen Balkenquerschnitt wird eine verteilte Kraft übertragen. Um die Verhältnisse in einem einzelnen Punkt zu beschreiben, betrachten wir einen kleinen Teil der Schnittfläche um diesen Punkt. Die Orientierung der Fläche wird durch den Einheitsnormalenvektor $\mathbf n$ festgelegt, der aus dem freigeschnittenen Teil herauszeigt. Ist $\Delta\mathbf F$ die Kontaktkraft, die der entfernte Teil auf das Flächenelement $\Delta A$ ausübt, so ist der **Spannungsvektor** definiert durch
$$
\mathbf t(\mathbf n)=\lim_{\Delta A\to0}\frac{\Delta\mathbf F}{\Delta A}.
$$
Die Grenze wird an einem regulären materiellen Punkt genommen. Die Projektion $\sigma_n=\mathbf n\cdot\mathbf t(\mathbf n)$ ist die Normalspannung. Das restliche Bauteil $\mathbf t(\mathbf n)-\sigma_n\mathbf n$ liegt in der Oberfläche und ist die Scherzug. Ein positiver Wert von $\sigma_n$ bedeutet Zug, da der Normalenvektor nach außen zeigt. Ein negativer Wert bedeutet Druck.

::struttura{poligoni="0,0 2.4,0 0,1.8" frecce="1.2,0.9,1.74,1.62,n;1.2,0.9,0.48,1.44,t;1.2,0.9,2.05,1.42,trazione" titolo="Normale, Tangente und Spannungsvektor an einem geneigten Schnitt"}

Die Anteile normaler und tangentieller Komponenten derselben Kraft hängen von der Ausrichtung des Gesichts ab. Wenn beispielsweise ein Zug auf einer Oberfläche $30\,\mathrm{MPa}$ Komponenten entlang der normalen und $40\,\mathrm{MPa}$ entlang der Tangente hat, ist sein Modul $50\,\mathrm{MPa}$. Ein Megapascal entspricht einem Newton pro Quadratmillimeter.
:::

::::teorema{#relazione-cauchy titolo="Cauchy’sche Beziehung"}
In einem klassischen Kontinuum mit Kontakt-Zugen wird jede Zug an einem regulären Punkt aus einem einzigen Tensor $\boldsymbol{\sigma}$ bis
$$
\mathbf t(\mathbf n)=\boldsymbol{\sigma}\mathbf n,\qquad
\boldsymbol{\sigma}=
\begin{pmatrix}
\sigma_x & \tau_{xy} & \tau_{xz}\\
\tau_{xy} & \sigma_y & \tau_{yz}\\
\tau_{xz} & \tau_{yz} & \sigma_z
\end{pmatrix}.
$$
Die drei Säulen sind die Traktionen auf Flächen, deren äußere Normale entlang der positiven Koordinatenachsen zeigen. Die Balance der Drehimpulse macht die Tensorsymmetrische in Abwesenheit von verteilten Paaren. Insbesondere die $y$ Zugkomponente auf der Strebfläche mit normalem $\mathbf e_x$ entspricht der $x$ Zugkomponente auf der Strebfläche mit normalem $\mathbf e_y$.

:::dimostrazione
Isolieren Sie ein Tetraeder mit einer geneigten Fläche $A$ und drei Koordinaten. Wenn die Richtungskosine $n_i$ positiv sind, haben die Koordinatenflächen Bereiche $An_i$ und normal $-\mathbf e_i$. Die Oberflächenkräfte skalieren mit dem Quadrat der Größe des Tetraeders, während die Körperkraft mit seinem Würfel skaliert. Die Verteilung der Gleichgewichtsgleichung durch $A$ und die Übernahme der Grenze ergibt $\mathbf t(\mathbf n)+\sum_i n_i\mathbf t(-\mathbf e_i)=0$. Da Traktionen auf gegenüberliegenden Flächen in entgegengesetzte Richtungen zeigen, $\mathbf t(\mathbf n)=\sum_i n_i\mathbf t(\mathbf e_i)$. Das gleiche Argument gilt für die anderen Oktanten mit den entsprechenden normalen Zeichen umgekehrt. Moment-Gleichgewicht eines kubischen Elements gibt Gleichheit der entsprechenden Paaren von Schubspannungen.
:::

Die Formel gibt die Spannungen auf einer Ebene mit einer bestimmten normalen von ihren kartesischen Komponenten, auch wenn die Ebene schräg zu allen drei Achsen ist.
::::

:::definizione{#tensione-piana titolo="Ebener Spannungszustand"}
In **Ebenenspannung** im Verhältnis zu $xy$, $\sigma_z=\tau_{xz}=\tau_{yz}=0$. Die dritte Säule des Tensors ist Null, so dass es keine Zug auf den Gesichtern senkrecht zu $z$ gibt. Dieses Modell beschreibt eine dünne Platte, die in ihrer Ebene mit kraftfreien breiten Flächen in Regionen außerhalb der Belastungspunkte belastet wird. Zwei Normalspannungen und eine Schubspannung bleiben in der Ebene.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.7,0,σ_x;-1,0,-1.7,0;0,1,0,1.7,σ_y;0,-1,0,-1.7;1.15,-0.6,1.15,0.6,τ_xy;-1.15,0.6,-1.15,-0.6;-0.6,1.15,0.6,1.15;0.6,-1.15,-0.6,-1.15" titolo="Seiten des ebenen Elements mit positiven Komponenten"}

Auf dem Gesicht mit normalem $+\mathbf e_x$, ein positives $\tau_{xy}$ Punkte in Richtung $+y$. Auf der Strebseite mit normalem $-\mathbf e_x$ wird dieselbe Komponente in Richtung $-y$ gezogen. Im Saint-Venant-Problem verbindet diese Interpretation die inneren Kräfte und Momente des Balkens mit den Traktionen auf seinem Querschnitt.
:::

:::esempio{titolo="Von der gleichmäßigen Spannung zur Querschnittsresultierenden"}
Ein prismatischer Stab von Fläche $A=300\,\mathrm{mm^2}$ wird von einer Normalkraft gezogen. In einem Abschnitt, in dem die Normalspannung gleich und gleich $\sigma_x=40\,\mathrm{MPa}$ ist, hat die Zugkraft auf der Strebfläche mit normalem $+\mathbf e_x$ die Stärke $40\,\mathrm{MPa}$ entlang $+x$. Sein integraler über diesem Gesicht reduziert auf das Produkt $N=\sigma_x A=12\,000\,\mathrm N$. Der Wert $40\,\mathrm{MPa}$ ist eine lokale Menge mit dem gleichen Wert an jedem Punkt dieses Abschnitts. Der Wert $12\,\mathrm{kN}$ bezieht sich auf den gesamten Abschnitt. Wenn die Belastung auf der Fläche variiert, integrieren Sie die lokale Zugkraft, um das Ergebnis zu erhalten und enthalten jeden Beitrag Moment Arm bei der Berechnung des resultierenden Moment.
:::

:::esempio{titolo="Probekörper für Zugversuche"}
Der zentrale Teil jedes Exemplars hat einen kleineren Querschnitt als die Griffenden. In der Länge der Messstreifen, weg von den Filets, bezieht ein uniaxiales Modell Kraft, durchschnittliche Spannung und axiale Belastung. Die Form des Exemplars zeigt, wo dieses Modell gilt.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/provini-trazione.webp" alt="Provini metallici allungati con estremità più larghe e tratto centrale ristretto" width="806" height="1024" loading="lazy" decoding="async"><figcaption>Provini per prove di trazione. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Proba_rozciagania_probki_1.jpg">Andrzej Otrębski</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Gleichgewicht im Kontinuum

::::teorema{#equilibrio-locale titolo="Lokale Gleichgewichtsbedingungen"}
Betrachten Sie Material in Ruhe mit einem differenzierbaren Cauchy Spannungszähne und Körperkraft $\mathbf b$, ausgedrückt als Kraft pro Volumeneinheit. Kräftegleichgewicht ist $\operatorname{div}\boldsymbol{\sigma}+\mathbf b=\mathbf0$. Für planare Felder unabhängig von $z$ sind die beiden Gleichungen
$$
\begin{cases}
\frac{\partial\sigma_x}{\partial x}+\frac{\partial\tau_{xy}}{\partial y}+b_x=0,\\[4pt]
\frac{\partial\tau_{xy}}{\partial x}+\frac{\partial\sigma_y}{\partial y}+b_y=0.
\end{cases}
$$
Auf einer Grenze mit vorgeschriebener äußerer Zug $\overline{\mathbf t}$, setzen $\boldsymbol{\sigma}\mathbf n=\overline{\mathbf t}$. Das sind zwei getrennte Kontrollen. Das lokale Gleichgewicht gilt an Innenpunkten, während die Randbedingung die Kraft pro Flächeneinheit auf der Oberfläche definiert.

::struttura{poligoni="0,0 3,0 3,2 0,2" frecce="0,0,3.9,0,x;0,0,0,2.7,y;1.45,1,2.1,1.5,b;3,0.72,3.8,1.12,t(n)" punti="1.45,1,P,pieno" riferimento=0 titolo="Volumenkraft in einem Punkt und Spannungsvektor am Rand"}

:::dimostrazione
Betrachten wir ein unendlich rechteckiges Element. Entlang $x$ tragen die beiden Gesichter senkrecht zu $x$ die Differenz zwischen ihren Werten von $\sigma_x$ mal der Gesichtsfläche bei. Die senkrechten bis $y$ verlaufenden Streben tragen durch den Unterschied in $\tau_{xy}$ bei. Die Körperkraft entlang $x$ hinzufügen, durch das Volumen teilen, und die Grenze nehmen. Die Differenzen durch die entsprechenden Längen zu dividieren, gibt die Ableitungen in der ersten Gleichung. Projektion entlang $y$ gibt die zweite.
:::
::::

:::esempio{titolo="Ortsabhängige Spannung"}
$\sigma_x=kx$ und $\tau_{xy}=0$ mit $\sigma_y$ Konstante. Die erste Gleichung ergibt $b_x=-k$, die zweite $b_y=0$. Wenn $k=3\,\mathrm{MPa/m}$, die Körperkraft entlang $x$ $-3\,\mathrm{MN/m^3}$ ist. Sein negatives Vorzeichen gleicht die resultierende Kraft von den Traktionen auf den beiden Seiten normal bis $x$ aus. Unter den gleichen Annahmen erfordert ein einheitliches Feld Nullkörperkraft, weil entgegengesetzte Traktionen gleiche Größenordnungen haben.
:::

:::osservazione{titolo="Freier Rand und belasteter Rand"}
Auf einem freien Teil der Grenze beträgt der vorgeschriebene Zugsvektor Null. Wenn die normale $+\mathbf e_x$ ist, erfordert dies $\sigma_x=\tau_{xy}=0$ dort. Der Wert $\sigma_y$ kann nicht Null bleiben, weil er eine Komponente der Zugkraft auf einer Fläche mit einem anderen Normal ist. Zum Beispiel ist im einheitlichen Feld $\sigma_x=\tau_{xy}=0$, $\sigma_y=20\,\mathrm{MPa}$ die vertikale Kante frei, während die horizontale Kante geladen wird. Dieses Feld erfüllt die lokalen Gleichgewichtsgleichungen in Abwesenheit von Körperkräften. Die Randbedingungen erkennen, welche Gesichter dieses Beispiel physisch realisieren können.
:::

## Verschiebungen, Verzerrungen und Verträglichkeit

:::definizione{#deformazioni titolo="Tensor der kleinen Verzerrungen"}
$\mathbf u$ sei das Verschiebungsfeld. Sein Gradient $\nabla\mathbf u$ beschreibt, wie sich die Verschiebung zwischen benachbarten Punkten verändert. Sein symmetrischer Teil ist der unendliche Dehnungsstumpf $\boldsymbol{\varepsilon}=\dfrac12(\nabla\mathbf u+(\nabla\mathbf u)^{\mathsf T})$. Sein skew-symmetrischer Teil beschreibt die unendliche Rotation. In der Ebene zum Beispiel,
$$
\varepsilon_x=\frac{\partial u_x}{\partial x},\qquad
\varepsilon_y=\frac{\partial u_y}{\partial y},\qquad
\gamma_{xy}=\frac{\partial u_x}{\partial y}+\frac{\partial u_y}{\partial x}
=2\varepsilon_{xy}.
$$
Die normale Dehnung $\varepsilon_x$ misst die relative Längenänderung eines Segments zunächst parallel zu $x$. Die technische Schubverzerrung $\gamma_{xy}$ misst die gezeichnete Abnahme des anfangs rechten Winkels zwischen den Segmenten, die entlang $+x$ und $+y$ gerichtet sind. Bei kleinen Verschiebungsgradienten werden die Terme quadratisch in den Gradienten vernachlässigt. Um zuerst zu bestellen, ist die relative Volumenänderung die Spur $\varepsilon_x+\varepsilon_y+\varepsilon_z$.

::struttura{poligoni="0,0 2,0 2,1.7 0,1.7" tratteggi="0,0 2.5,0 3.1,1.7 0.6,1.7 0,0" frecce="0,1.7,0.6,1.7,u_x;2,0,2.5,0" etichette="1.2,1.25,iniziale;2.95,1.98,deformato" titolo="Horizontale Verlängerung und Schubverzerrung eines Elements"}

Wenn $u_x=ay$ und $u_y=-ax$, sind die beiden Ableitungen in Querrichtung einander entgegengesetzt. Es wird $\gamma_{xy}=0$ erreicht und alle normalen Verformungen sind null. Das Feld stellt eine unendliche starre Drehung dar, so dass es die Ausrichtung der Segmente ändert, ohne dass sich ihre Länge oder der Winkel ändern.
:::

::::teorema{#compatibilita-piana titolo="Verträglichkeit ebener Verzerrungen"}
Wenn ein ausreichend glattes Dehnungsfeld aus einwertigen In-Plane-Verlagerungen abgeleitet wird, dann
$$
\frac{\partial^2\varepsilon_x}{\partial y^2}
+\frac{\partial^2\varepsilon_y}{\partial x^2}
=\frac{\partial^2\gamma_{xy}}{\partial x\partial y}.
$$
In einer einfach verbundenen planaren Domäne mit ausreichend glatten Feldern ist diese Identität auch ausreichend, um ein in-plane-Verschiebungsfeld zu existieren. Die Verschiebung ist bis zu einer planaren starren Körperbewegung einzigartig. Die Gleichung überprüft, ob die getrennt entlang der $x$, entlang der $y$ und in der Querkraft angegebenen Stämme eine einzige Konfiguration beschreiben können.

:::dimostrazione
Um die Notwendigkeit zu beweisen, ersetzen Sie die Ableitungen von $u_x,u_y$ in die Beziehung. Die erste Bezeichnung links ist $\partial_x\partial_y^2u_x$ und die zweite $\partial_y\partial_x^2u_y$. Die Unterscheidung $\gamma_{xy}$ gibt die gleichen Terme an, weil die gemischten Ableitungen pendeln. Um die Genügsamkeit zu beweisen, einführen $\omega=\dfrac12(\partial_xu_y-\partial_yu_x)$. Die Gleichungen $\partial_x\omega=\dfrac12\partial_x\gamma_{xy}-\partial_y\varepsilon_x$ und $\partial_y\omega=\partial_x\varepsilon_y-\dfrac12\partial_y\gamma_{xy}$ definieren ein Gradientenfeld genau, wenn die Identität gehalten wird. Die einfach verbundene Domäne gibt daher $\omega$ zu. Die Beziehungen $\partial_xu_x=\varepsilon_x$, $\partial_yu_x=\dfrac12\gamma_{xy}-\omega$, $\partial_xu_y=\dfrac12\gamma_{xy}+\omega$ und $\partial_yu_y=\varepsilon_y$ definieren zwei weitere Steigungsfelder. Die Integration gibt $u_x,u_y$.
:::

Für $\varepsilon_x=ay^2$, $\varepsilon_y=bx^2$ und $\gamma_{xy}=cxy$ wird der Zustand $2a+2b=c$. Wenn die Koeffizienten dieser Gleichheit nicht entsprechen, sind die vorgeschriebenen Stämme unvereinbar.
::::

:::esempio{titolo="Positive Schubverzerrung aus einer Verschiebung"}
$u_x=ay$ mit $a=3\cdot10^{-4}$ und $u_y=0$. Ein Segment, das zunächst parallel zu $x$ verläuft, bleibt horizontal, während ein Segment, das parallel zu $y$ verläuft, eine Komponente nach rechts erwirbt. Der Winkel zwischen ihnen nimmt daher ab. Die Berechnung ergibt $\varepsilon_x=\varepsilon_y=0$ und $\gamma_{xy}=3\cdot10^{-4}$. Die beiden Diagonalen eines zunächst quadratischen Elements geben unterschiedliche Werte. Das direkte Segment wie $(1,1)$ verlängert sich, während das direkte Segment wie $(-1,1)$ sich verkürzt. Dies ist eine Scherverzerrung, die Volumen auf erste Ordnung bewahrt. Eine Maßnahme in der einzigen Richtung $x$ wäre nichts, obwohl das Element seine Form geändert hat.
:::

## Spannungen auf einer geneigten Ebene

::::teorema{#trasformazione titolo="Spannungstransformation in der Ebene"}
$\theta$ sei der gegen den Uhrzeigersinn gerichtete Winkel von der $x$ Achse zur normalen $\mathbf n=(\cos\theta,\sin\theta)$. Erhalten Sie die positive Tangente $\mathbf m=(-\sin\theta,\cos\theta)$ durch Drehen des normalen gegen den Uhrzeigersinns durch $90^\circ$. Die Einstellung $p=\dfrac{\sigma_x+\sigma_y}{2}$ und $d=\dfrac{\sigma_x-\sigma_y}{2}$ gibt folgende Zugsvorsprünge an:
$$
\begin{aligned}
\sigma_n&=p+d\cos2\theta+\tau_{xy}\sin2\theta,\\[6pt]
\tau_{nt}&=-d\sin2\theta+\tau_{xy}\cos2\theta.
\end{aligned}
$$
Der Winkel wird auf die normale Fläche gemessen. Insbesondere hat eine horizontale Fläche eine vertikale Normalität und entspricht $\theta=90^\circ$, wenn die nach oben gerichtete Seite gewählt wird.

::struttura{poligoni="0,0 2.4,0 0,1.8" frecce="0,0,3,0,x;0,0,0,2.3,y;1.2,0.9,1.74,1.62,n;1.2,0.9,0.48,1.44,m" riferimento=0 titolo="Globale Achsen und orientierte Basis der geneigten Fläche"}

:::dimostrazione
Die Zugkraft ist nach Cauchys Formel das Produkt der ebenen Spannungsmatrix und $(\cos\theta,\sin\theta)^{\mathsf T}$. Das Skalarprodukt mit $\mathbf n$ ergibt $\sigma_x\cos^2\theta+\sigma_y\sin^2\theta+2\tau_{xy}\sin\theta\cos\theta$. Das Skalarprodukt mit $\mathbf m$ ergibt $(\sigma_y-\sigma_x)\sin\theta\cos\theta+\tau_{xy}(\cos^2\theta-\sin^2\theta)$. Die Substitution der Doppelwinkel-Identitäten ergibt die beiden Formeln.
:::
::::

:::esempio{titolo="Die um fünfundvierzig Grad geneigte Schnittfläche"}
In einem uniaxialen Test mit $\sigma_x=80\,\mathrm{MPa}$, $\sigma_y=0$, und $\tau_{xy}=0$ haben wir $p=d=40\,\mathrm{MPa}$. Für $\theta=45^\circ$ ist der Kosinus des doppelten Winkels Null und der Sinus eins, also $\sigma_n=40\,\mathrm{MPa}$ und $\tau_{nt}=-40\,\mathrm{MPa}$. Das Vorzeichen des zweiten Bauteils zeigt, dass die Querkraft gegen die Tangente $\mathbf m$ anhält. Auch die uniaxiale Belastung erzeugt somit Querkraftn auf geneigten Flächen.
:::

## Mohr’scher Kreis und Hauptrichtungen

::::teorema{#mohr titolo="Mohr’scher Kreis und Hauptspannungen"}
In der $(\sigma_n,\tau_{nt})$ Ebene zeichnet der Punkt, der das Gesicht darstellt, einen Kreis von Mitte $(p,0)$ und Radius $R=\sqrt{d^2+\tau_{xy}^2}$ nach. Die Schnitte mit der horizontalen Achse sind: **Hauptspannungen im Plan**
$$
\sigma_1=p+R,\qquad \sigma_2=p-R.
$$
Wenn $R>0$, die normale Richtung mit $\sigma_1$ verbunden folgt aus $\cos 2\theta_1=\dfrac dR$ und $\sin 2\theta_1=\dfrac{\tau_{xy}}R$. Zusammen bestimmen diese den Quadranten des Doppelwinkels. Die andere Hauptnormalität ist senkrecht zur ersten. Wenn $R=0$, jedes In-Plane Normal ist Haupt-und die Querkraft Zug verschwindet für alle $\theta$.

::grafico{curve="50+25*cos(t),25*sin(t),0,6.283185307" xmin=-10 xmax=90 ymin=-35 ymax=35 uguale=1 nomi="σ,τ" punti="50,0,pieno,C;65,20,pieno,X;35,-20,pieno,Y;75,0,pieno,σ₁;25,0,pieno,σ₂" segmenti="50,0,65,20;35,-20,50,0" legenda="(\sigma_n-50)^2+\tau_{nt}^2=25^2" titolo="Mohrscher Spannungskreis für 65 MPa, 35 MPa und 20 MPa"}

:::dimostrazione
Subtrahieren $p$ von der Normalspannung, das Drehmoment $(\sigma_n-p,\tau_{nt})$ wird aus $(d,\tau_{xy})$ durch Drehen von $-2\theta$. Sein Quadrat der Norm ist daher $d^2+\tau_{xy}^2$. Um die größere Hauptspannung zu erreichen, setzen Sie das Paar gleich $(R,0)$. Die normale Komponente ist $p+R$ und die Schubkomponente verschwindet. Die kleinere Hauptspannung ergibt ebenfalls $(-R,0)$.
:::

Die Hauptnormale sind auch Eigenvektoren des Tensors. In der Tat, in der Flugzeug-Problem $\tau_{nt}=0$ impliziert $\boldsymbol{\sigma}\mathbf n=\sigma_n\mathbf n$.
::::

:::osservazione{titolo="Maximale Schubspannung in der Ebene und im Raum"}
Die maximale Betrag der Schubspannung in der $xy$ Ebene beträgt $R$, da die größte absolute Koordinatenzahl auf dem Kreis $R$ beträgt. Das dreidimensionale Maximum nutzt die größte und kleinste der drei Hauptspannungen. Im ebenen Spannungszustand ist die Null-Hauptspannung mit der außerplanmäßigen Normalspannung anzugeben.

::grafico{curve="50+25*cos(t),25*sin(t),0,6.283185307;37.5+37.5*cos(t),37.5*sin(t),0,6.283185307" xmin=-10 xmax=90 ymin=-50 ymax=50 uguale=1 nomi="σ,τ" punti="0,0,pieno;25,0,pieno;75,0,pieno" legenda="\text{Ebenen zwischen den Achsen }1,2;\text{Ebenen zwischen den Achsen }1,3" titolo="In diesem ebenen Spannungszustand ist die räumliche maximale Schubspannung größer als die maximale Schubspannung in der Ebene"}

Wenn die Hauptspannungen in der Ebene $75\,\mathrm{MPa}$ und $25\,\mathrm{MPa}$ betragen, beträgt die maximale Schubspannung in der Ebene $25\,\mathrm{MPa}$. Im Raum sind es $75\,\mathrm{MPa}$ und Null, also ist die größte Querkraft $37{,}5\,\mathrm{MPa}$. Es wirkt auf Gesichter, deren Normale den Winkel zwischen den Hauptrichtungen, die diesen Extremen entsprechen, beeinflussen. Diese Unterscheidung ist wichtig, wenn ein Fehlerkriterium alle Richtungen berücksichtigt.
:::

:::osservazione{titolo="Invarianten bei Drehung"}
Die Summe der Normalspannungen auf zwei senkrechten Flächen ist die Spur der in-plane Matrix. In einer gedrehten Basis sind die Normale der beiden Flächen $\mathbf n$ und $\mathbf m$. Das Einfügen von $\theta$ und $\theta+90^\circ$ in die Transformationsformel löscht die Sinus- und Kosinus-Terme und lässt $\sigma_x+\sigma_y=2p$ zurück. Der Determinant $\sigma_x\sigma_y-\tau_{xy}^2$ ist ebenfalls invariant und entspricht $\sigma_1\sigma_2$. Bei $\sigma_x=65\,\mathrm{MPa}$, $\sigma_y=35\,\mathrm{MPa}$ und $\tau_{xy}=20\,\mathrm{MPa}$ ist die Spur $100\,\mathrm{MPa}$ und die Determinante $1\,875\,\mathrm{MPa^2}$. Das Hauptspannungpaar $(75,25)\,\mathrm{MPa}$ erfüllt beide Prüfungen.
:::

## Lineare Elastizität und ebener Spannungszustand

:::definizione{#hooke-tridimensionale titolo="Dreidimensionales Hooke’sches Gesetz"}
Für ein homogenes, isotropes, lineares elastisches Material bezieht sich **Young's modulus** $E$ auf die axiale Belastung und Dehnung in einem uniaxialen Test. Poisson's Verhältnis $\nu$ ist das Negativ des transversal-longitudinalen Dehnungsverhältnisses im gleichen Test. Das Widerstandsmoment ist $G=\dfrac{E}{2(1+\nu)}$. Für eine stabile elastische Reaktion werden $E>0$ und $-1<\nu<\dfrac12$ eingenommen. Die Überlagerung der normalen Beiträge und des Schergesetzes geben in der $x$ Richtung,
$$
\varepsilon_x=\frac{\sigma_x-\nu(\sigma_y+\sigma_z)}{E},
\qquad
\gamma_{xy}=\frac{\tau_{xy}}{G}.
$$
Die Verhältnisse für $y,z$ folgen durch Permutieren der Indizes. In einem uniaxialen Zugversuch mit $\nu>0$ ist die Querspannung negativ, so dass sich die Probe seitlich zusammenzieht. Die Überlagerung gilt, solange die Reaktion linear ist und die Stämme klein sind.

::struttura{poligoni="-2,-0.8 2,-0.8 2,0.8 -2,0.8" tratteggi="-2.4,-0.5 2.4,-0.5 2.4,0.5 -2.4,0.5 -2.4,-0.5" frecce="2.45,0,3.1,0,σ_x;-2.45,0,-3.1,0;0,0.8,0,0.52;0,-0.8,0,-0.52" titolo="Verlängerung und Querkontraktion einer Zugprobe"}
:::

::::teorema{#hooke-tensione-piana titolo="Hooke’sches Gesetz im ebenen Spannungszustand"}
Wenn $\sigma_z=\tau_{xz}=\tau_{yz}=0$ und die Annahmen der linearen isotropen Elastizität gelten, dann
$$
\begin{aligned}
\varepsilon_x&=\frac{\sigma_x-\nu\sigma_y}{E},\\[6pt]
\varepsilon_y&=\frac{\sigma_y-\nu\sigma_x}{E},\\[6pt]
\gamma_{xy}&=\frac{\tau_{xy}}{G},\\[6pt]
\varepsilon_z&=-\frac{\nu(\sigma_x+\sigma_y)}{E}.
\end{aligned}
$$
Traktionsfreie Flächen ermöglichen eine Veränderung der Dicke. Die in-plane Spannungen folgen aus den in-plane Stämmen durch die Lösung der beiden gekoppelten normalen Dehnungsgleichungen.

:::dimostrazione
Für die direkte Beziehung, setzen $\sigma_z$ auf Null in den drei normalen Dehnungsgleichungen von Hooke's Gesetz. Um die Relation umzukehren, fügen Sie die zweite Gleichung multipliziert mit $\nu$ auf die erste. Der Begriff enthält $\sigma_y$ storniert, so $\sigma_x=\dfrac{E}{1-\nu^2}(\varepsilon_x+\nu\varepsilon_y)$. Die Wechselbeziehungen $x$ und $y$ ergeben $\sigma_y=\dfrac{E}{1-\nu^2}(\varepsilon_y+\nu\varepsilon_x)$.
:::
::::

:::esempio{titolo="In zwei Richtungen gezogene dünne Platte"}
Mit $E=200\,000\,\mathrm{MPa}$, $\nu=0{,}25$, $\sigma_x=120\,\mathrm{MPa}$ und $\sigma_y=60\,\mathrm{MPa}$ ist die Verformung von $x$ $\dfrac{120-0{,}25\cdot60}{200\,000}=525\cdot10^{-6}$. Lange $y$ ist $150\cdot10^{-6}$ wert. Da die beiden in-plane Normalspannungen Zug sind, nimmt die Dicke ab und $\varepsilon_z=-225\cdot10^{-6}$. Die Zahl $525$ wird in Mikrostrang ausgedrückt. Ein Mikrozug entspricht einer dimensionslosen Belastung von $10^{-6}$.
:::

:::osservazione{titolo="Volumendehnung und Formänderungsenergie"}
Die Summe der drei normalen Hooke Gleichungen gibt $\operatorname{tr}\boldsymbol{\varepsilon}=\dfrac{1-2\nu}{E}\operatorname{tr}\boldsymbol{\sigma}$. Bei einem einheitlichen Druck von $p_{\mathrm h}$ ist die drei Normalspannungen $-p_{\mathrm h}$ wert, so dass die relative Volumenänderung $-\dfrac{p_{\mathrm h}}K$ beträgt, wobei $K=\dfrac{E}{3(1-2\nu)}$ das volumetrische Modul ist. Für eine lineare elastische Belastung aus einem anfänglichen Abgaszustand beträgt die gespeicherte Energiedichte $w=\dfrac12\boldsymbol{\sigma}:\boldsymbol{\varepsilon}$. Das Symbol für die doppelte Kontraktion gibt die Summe der Produkte der entsprechenden Komponenten an. Für das Drehmoment von Tangentialkomponenten $xy$ ist der Beitrag zur Kontraktion $2\tau_{xy}\varepsilon_{xy}=\tau_{xy}\gamma_{xy}$. Der einheitliche Druck gibt $w=\dfrac{p_{\mathrm h}^2}{2K}$. Diese Ausdrücke dienen im Kapitel über Energiemethoden, wo die Dichte auf dem Volumen der Struktur integriert wird.
:::

## Ebener Verzerrungszustand

::::teorema{#hooke-deformazione-piana titolo="Hooke’sches Gesetz im ebenen Verzerrungszustand"}
Wenn $\varepsilon_z=\gamma_{xz}=\gamma_{yz}=0$ und das Material isotrop und linear elastisch sind, dann
$$
\sigma_z=\nu(\sigma_x+\sigma_y),\qquad
\varepsilon_x=\frac{(1-\nu^2)\sigma_x-\nu(1+\nu)\sigma_y}{E}.
$$
Das Verhältnis entlang $y$ folgt durch Wechseln der Indizes. Dieses Modell kann das Innere eines langen prismatischen Körpers mit Geometrie und Ladeuniform entlang $z$ und Beschränkungen darstellen, die eine außerplanmäßige Normalspannung verhindern. Der Stress $\sigma_z$ ist die lokale Reaktion auf die verhaltene Verlängerung oder Kontraktion.

::struttura{poligoni="0,0 2.8,0 2.8,1.8 0,1.8" linee="2.8,0 3.6,0.65 3.6,2.45 0.8,2.45 0,1.8;2.8,1.8 3.6,2.45" frecce="2.8,1.8,4.1,2.86,z" etichette="1.25,0.95,ε_z = 0" titolo="Benachbarte Elemente eines Festkörpers mit verhinderter Dehnung in z-Richtung"}

:::dimostrazione
In Hookes Gesetz für $\varepsilon_z$ enthält der Zähler $\sigma_z-\nu(\sigma_x+\sigma_y)$. Da $\varepsilon_z=0$ verschwindet dieser Zähler. Die Substitution des resultierenden Wertes $\sigma_z$ in die Gleichung für $\varepsilon_x$ ergibt die beiden angegebenen Koeffizienten. Wenn die Stämme bekannt sind, ist die inverse dreidimensionale Beziehung $\boldsymbol{\sigma}=2G\boldsymbol{\varepsilon}+\lambda\operatorname{tr}(\boldsymbol{\varepsilon})\mathbf I$, wo $\mathbf I$ der Identitäts-Tensor und $\lambda=\dfrac{E\nu}{(1+\nu)(1-2\nu)}$ ist. Für $\varepsilon_z=0$ ergibt der volumetrische Begriff $\sigma_z=\lambda(\varepsilon_x+\varepsilon_y)$.
:::
::::

:::attenzione{titolo="Einfluss der Bedingung senkrecht zur Ebene auf das Ergebnis"}
Nehmen wir $\sigma_x=100\,\mathrm{MPa}$, $\sigma_y=0$, $E=200\,000\,\mathrm{MPa}$ und $\nu=0{,}25$. Unter ebener Spannung, $\varepsilon_x=500\cdot10^{-6}$ und die Dicke Verträge. Im Zustand der Verformung ist $\sigma_z=25\,\mathrm{MPa}$ und $\varepsilon_x=468{,}75\cdot10^{-6}$. Die gleichen in-plane Spannungen geben verschiedene Belastungen, weil die Beschränkung entlang $z$ unterscheidet.
:::

## Hauptdehnungen und Dehnungsmessstreifen-Rosette

:::definizione{#deformazioni-principali titolo="Normaldehnung in einer Richtung"}
Für einen Einheitsvektor $\mathbf n=(\cos\theta,\sin\theta)$ in der Ebene beträgt die normale Dehnung $\varepsilon_n=\mathbf n^{\mathsf T}\boldsymbol{\varepsilon}\mathbf n$. Erweiterung des Produkts
$$
\varepsilon_n=
\frac{\varepsilon_x+\varepsilon_y}{2}
+\frac{\varepsilon_x-\varepsilon_y}{2}\cos2\theta
+\frac{\gamma_{xy}}{2}\sin2\theta.
$$
Die in-plane Hauptstämme können daher mit Mohrs Kreis für den Stamm Tensor gefunden werden. Die Schubkoordinate ist die Hälfte der technischen Querkraft. Die wichtigsten Stämme sind die Extremwerte der relativen Längenänderung, da die Segmentrichtung variiert.
:::

::::teorema{#rosetta titolo="Rechteckrosette mit 0°, 45° und 90°"}
Ein Extensivgitter misst eine normale Verformung in Richtung des eigenen Gitters. $\varepsilon_0$, $\varepsilon_{45}$ und $\varepsilon_{90}$ werden Messwerte aus drei Rastern, die bei $0^\circ$, $45^\circ$ und $90^\circ$ gegen den Uhrzeigersinn von $x$ an derselben Stelle in einem lokal einheitlichen Zugfeld ausgerichtet sind. Es gilt
$$
\varepsilon_x=\varepsilon_0,\qquad
\varepsilon_y=\varepsilon_{90},\qquad
\gamma_{xy}=2\varepsilon_{45}-\varepsilon_0-\varepsilon_{90}.
$$

::struttura{poligoni="-0.2,-0.2 3.2,-0.2 3.2,2.8 -0.2,2.8" frecce="0,0,2.6,0,0°;0,0,1.75,1.75,45°;0,0,0,2.35,90°" titolo="Ausrichtungen der Messgitter einer Rechteckrosette"}

:::dimostrazione
Die bei $0^\circ$ gemessene Dehnung ist $\varepsilon_x$ und die bei $90^\circ$ gemessene Dehnung ist $\varepsilon_y$. Bei $45^\circ$ verschwindet der Kosinus des doppelten Winkels und der Sinus beträgt eins. Damit gilt $\varepsilon_{45}=\dfrac{\varepsilon_x+\varepsilon_y+\gamma_{xy}}2$. Auflösen nach $\gamma_{xy}$ ergibt die dritte Beziehung.
:::
::::

:::esempio{titolo="Von den drei Messwerten zur Schubspannung"}
Bei den Messwerten $420\cdot10^{-6}$, $300\cdot10^{-6}$ und $-180\cdot10^{-6}$ in der Reihenfolge des zunehmenden Winkels ergibt sich $\gamma_{xy}=(600-420+180)\cdot10^{-6}=360\cdot10^{-6}$. Wenn das Material isotrop und $G=80\,000\,\mathrm{MPa}$ lineare elastischen ist, ist die Tangentialspannung $G\gamma_{xy}=28{,}8\,\mathrm{MPa}$ wert. Die Bestimmung der Normalspannungen erfordert auch den außerplanmäßigen Zustand. Ein Oberflächengitter misst die Längenabweichung in der eigenen Richtung und lässt das gesamte Feld allein unbegrenzt.
:::

:::attenzione{titolo="Ausrichtung der Messgitter und Vorzeichen der Schubverzerrung"}
Wenn das geneigte Raster einen Winkel von $-45^\circ$ anstatt $+45^\circ$ bildet, ist der Sinus von zweimal diesem Winkel $-1$. Seine Lesung ist daher $\varepsilon_{-45}=\dfrac{\varepsilon_x+\varepsilon_y-\gamma_{xy}}2$. $\varepsilon_x=200\cdot10^{-6}$, $\varepsilon_y=0$ und $\gamma_{xy}=100\cdot10^{-6}$, die Werte bei $+45^\circ$ und $-45^\circ$ sind $150\cdot10^{-6}$ bzw. $50\cdot10^{-6}$. Die physikalische Ausrichtung des Rasters bestimmt, welche Beziehung zu dem Gitter gilt. Wird eine andere Winkelkonvention zur Messung verwendet, so sind die Winkel im gleichen Rahmen wie der Tensor anzugeben.
:::

## Von den Spannungen zum Festigkeitsnachweis

:::richiamo{#von-mises titolo="Festigkeitshypothese nach von Mises"}
Bei einem duktilen Material, das dem von-Mises-Kriterium entspricht, wird der Beginn der Ertragsentwicklung durch einen Vergleich einer Vergleichsspannung mit der Streckgrenze aus einem uniaxialen Zugversuch beurteilt. Im ebenen Spannungszustand ist die Vergleichsspannung
$$
\sigma_{\mathrm{eq}}=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}.
$$
In reinem Schub mit $|\tau_{xy}|=40\,\mathrm{MPa}$ ergibt dies $\sigma_{\mathrm{eq}}=40\sqrt3\,\mathrm{MPa}$. Kapitel [Resistenzkriterien](/de/scienza-delle-costruzioni/criteri-resistenza/teoria) entwickelt die dreidimensionale Formel und den Vergleich mit Tresca und den Kriterien für fragile Materialien.
:::

:::osservazione{titolo="Dieselbe dünne Platte, drei unterschiedliche Fragen"}
Bei den Traktionen können die lokalen Gleichgewichtsgleichungen und Randbedingungen verwendet werden, um zu prüfen, ob ein Feld im Gleichgewicht ist. Um die Spannungen auf einem geneigten Gesicht zu finden, wenden Sie den Tensor auf das Gesicht normal und lösen die resultierende Zugkraft. Ausgehend von Dehnungsmessungen rekonstruieren Sie zunächst den Dehnungszähner und verwenden dann das konstitutive Gesetz mit den entsprechenden außerplanmäßigen Bedingungen. Alle drei Operationen finden in der Balkenspannungsanalyse statt, wo die inneren Kraft- und Momentergebnisse, die lokalen Querschnittsspannungen und die elastische Reaktion des Materials unterschiedliche Rollen haben.
:::

:::esempio{titolo="Berechnung der Zugbeanspruchung im Querschnitt und an einer Schweißnaht"}
Betrachten Sie eine Platte mit $\sigma_x=60\,\mathrm{MPa}$ und alle anderen Spannungskomponenten Null. Ein orthogonaler Schnitt bei $x$ hat eine Normalspannung von $60\,\mathrm{MPa}$ und eine Tangentialspannung nichts. Ein Schweißen, das bei $45^\circ$ gegenüber $x$ geneigt ist, hat einen normalen Winkel von $-45^\circ$ mit derselben Achse. Mit der in diesem Kapitel definierten positiven Tangente entsprechen beide Projektionen $30\,\mathrm{MPa}$. Der Materialspannungs-Zensor ist in beiden Berechnungen gleich. Was sich ändert, ist die Oberfläche, auf der sie die Zugkraft bestimmt. Zur Prüfung der Schweißnaht verwenden Sie beide Projektionen auf der geneigten Seite als Oberflächenbelastung. Das Kapitel über Fehlerkriterien bewertet stattdessen das Material anhand der Tensorkomponenten und Hauptspannungen.
:::
