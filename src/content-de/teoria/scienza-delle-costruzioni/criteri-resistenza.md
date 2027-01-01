---
titolo: "Festigkeitshypothesen für Spannungszustände"
sommario: "Vergleich der Festigkeitshypothesen nach Tresca, von Mises, Rankine und Coulomb–Mohr und Berechnung des Sicherheitsfaktors bei proportionaler Belastung."
---

## Vom Spannungstensor zu den Hauptspannungen

:::definizione{#tensioni-principali titolo="Hauptspannungen und Vorzeichenkonvention"}
Der Spannungszustand in einem Punkt wird durch den symmetrischen Tensor $\boldsymbol{\sigma}$ beschrieben. Die **Hauptspannungen** sind seine reellen Eigenwerte. Man ordnet sie gemäß $\sigma_1\geq\sigma_2\geq\sigma_3$. Zugspannungen sind positiv, Druckspannungen negativ. Für die Reihenfolge sind die vorzeichenbehafteten Werte maßgebend. Sind alle drei Spannungen negativ, so ist $\sigma_3$ die betragsmäßig größte Druckspannung.

Auf einem Gesicht, das zu einer Hauptrichtung normal ist, ist der Traktionsvektor parallel zur Normalität. Die Schubkomponente ist somit auf dieser Seite gleich Null. Die Hauptrichtungen beschreiben den gleichen Spannungszustand mit drei Werten unabhängig von den ursprünglichen Achsen. Die hier untersuchten isotropen Kriterien verwenden diese Werte, weil die limitierende Reaktion des Materials in alle Richtungen als gleich angenommen wird.

Bei der ebenen Spannung sind die einzigen Komponenten, die ungleich Null sein können, $\sigma_x$, $\sigma_y$, und $\tau_{xy}$. Die $z$ Richtung ist bereits principal, mit Hauptspannung Null. Das Zentrum $m$ und der Radius $R$ des in-plane Mohr Kreis geben die beiden anderen Hauptspannungen.
$$
m=\frac{\sigma_x+\sigma_y}{2},\qquad
R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}.
$$
Sie geben $m+R$ und $m-R$. Um ein dreidimensionales Kriterium anzuwenden, ordnen Sie diese beiden Werte zusammen mit Null an. Wenn beide in-plane Werte positiv sind, ist Null der kleinste. Wenn beide negativ sind, ist Null die größte. Wenn sie entgegengesetzte Vorzeichen haben, liegt Null zwischen ihnen.
:::

:::esempio{titolo="Ebener Spannungszustand mit drei verschiedenen Werten"}
Sia $\sigma_x=60\,\mathrm{MPa}$, $\sigma_y=20\,\mathrm{MPa}$ und $\tau_{xy}=15\,\mathrm{MPa}$. Das Zentrum ist $40\,\mathrm{MPa}$ und der Radius ist $25\,\mathrm{MPa}$, weil $\sqrt{20^2+15^2}=25$. Die Hauptspannungen in der Ebene sind $65\,\mathrm{MPa}$ und $15\,\mathrm{MPa}$. Das bestellte Dreifach ist daher $(65,15,0)\,\mathrm{MPa}$. Der größte Hauptspannungsunterschied ist $65\,\mathrm{MPa}$ und beinhaltet die außerplanmäßige Richtung.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.85,0,σ_x;-1,0,-1.85,0,;0,1,0,1.6,σ_y;0,-1,0,-1.6,;1.16,-0.55,1.16,0.55,τ_xy;-1.16,0.55,-1.16,-0.55,;-0.55,1.16,0.55,1.16,;0.55,-1.16,-0.55,-1.16," titolo="Normal- und Schubspannungskomponenten eines ebenen Spannungszustands"}
:::

:::osservazione{titolo="Orientierung der Hauptspannungsebenen"}
In der Ebene bildet die Normale zu einer Seite einen Winkel $\theta$ mit der $x$ Achse. Projektion des Traktionsvektors auf das Normale
$$
\sigma_n=\sigma_x\cos^2\theta+2\tau_{xy}\sin\theta\cos\theta+\sigma_y\sin^2\theta.
$$
Mit Hilfe der Doppel-Winkel-Identitäten wird der variable Begriff $\dfrac{\sigma_x-\sigma_y}{2}\cos(2\theta)+\tau_{xy}\sin(2\theta)$. Sein Maximum ist der Betrag des Vektors mit den Komponenten $\dfrac{\sigma_x-\sigma_y}{2}$ und $\tau_{xy}$. Dies gibt eine weitere Interpretation des Radius $R$. Im Beispiel, das Gesicht, auf dem $\sigma_n=65\,\mathrm{MPa}$ erfüllt $\cos(2\theta)=\dfrac{4}{5}$ und $\sin(2\theta)=\dfrac{3}{5}$. Seine normale Form ist etwa $18{,}4^\circ$ mit der Achse $x$. Die zweite in-plane Hauptrichtung ist senkrecht zur ersten, so dass die beiden Hauptwerte durch $90^\circ$ wechselt.
:::

:::attenzione{titolo="Ebener Spannungszustand und ebener Verzerrungszustand"}
Unter ebener Spannungszustand ist die außerplanmäßige Hauptspannung Null. Wird die Verschiebung entlang $z$ zurückgehalten, kann stattdessen ein Modell der Flugzeugstraffung gelten. $\varepsilon_z=0$ bedeutet $\sigma_z=\nu(\sigma_x+\sigma_y)$, wobei $\nu$ Poissons Verhältnis ist. Wenn $\sigma_x=90\,\mathrm{MPa}$, $\sigma_y=30\,\mathrm{MPa}$ und $\nu=0{,}25$ gewonnen werden, wird $\sigma_z=30\,\mathrm{MPa}$. In Abwesenheit der Querkraft ist das Dreifache daher $(90,30,30)\,\mathrm{MPa}$. Die von Mises Vergleichsspannung ist $60\,\mathrm{MPa}$. Die Ersetzung von Null willkürlich für die dritte Belastung würde stattdessen geben $30\sqrt7\,\mathrm{MPa}$. Bevor Sie das Kriterium anwenden, identifizieren Sie die Menge, die im Modell verschwindet.
:::

:::esempio{titolo="Stahlprobe nach dem Zugversuch"}
Die lokalisierte Verringerung des Durchmessers in der Bruchzone wird als Striktion bezeichnet. Bei der Prüfung kann zwischen dem Beginn der plastischen Verformung und dem endgültigen Zerfall unterschieden werden. Die Kriterien von Tresca und von Mises, die im Kapitel behandelt werden, verwenden als Schwelle die Dehnung, die aus der Prüfung vor der Streifenung zu lesen ist.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/strizione-provino.webp" alt="Provino cilindrico d’acciaio con riduzione localizzata della sezione nella zona di rottura" width="1280" height="1004" loading="lazy" decoding="async"><figcaption>Provino d’acciaio dopo la prova di trazione. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Proba_rozciagania_stal_probka_2.jpg">Andrzej Otrębski</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Die drei Mohr’schen Kreise

:::definizione{#cerchi-mohr-tridimensionali titolo="Kreise für die Hauptspannungspaare"}
In der Mohr-Ebene, plot Normalspannung $\sigma_n$ auf der horizontalen Achse und Schubspannung $\tau$ auf der vertikalen Achse. Jedes Paar Hauptspannungen $\sigma_i,\sigma_j$ definiert einen Kreis von Mitte $c_{ij}=\dfrac{\sigma_i+\sigma_j}{2}$ und Radius $r_{ij}=\dfrac{|\sigma_i-\sigma_j|}{2}$. Die horizontalen Abschnitte sind die beiden Hauptwerte. Für ein bestelltes Dreifach hat der Kreis für das Paar $(1,3)$ den größten Durchmesser, weil $\sigma_1-\sigma_3$ die beiden anderen Intervalle enthält.

Der Kreis für das Paar $(1,3)$ beschreibt Spannungen auf Flächen, deren Normale in der Ebene der Hauptrichtungen $1$ und $3$ liegen. Auf anderen Ebenen kann das Paar $(\sigma_n,|\tau|)$ auch Punkte innerhalb der Region einnehmen, die von den drei Kreisen begrenzt wird. Die maximale dreidimensionale Schubspannung ist immer der Radius des äußeren Kreises. Es tritt auf einer Fläche auf, dessen normales Biektionen den Winkel zwischen den beiden extremen Hauptrichtungen.
:::

:::esempio{titolo="Äußerer Kreis und maximale Schubspannung"}
Für die Dreifach $(90,30,-30)\,\mathrm{MPa}$ sind die drei Durchmesser $60\,\mathrm{MPa}$, $60\,\mathrm{MPa}$ und $120\,\mathrm{MPa}$. Die Mitte des äußeren Kreises ist bei $30\,\mathrm{MPa}$. Sein höchster Punkt ergibt daher $\sigma_n=30\,\mathrm{MPa}$ und $\tau=60\,\mathrm{MPa}$. Die beiden Spannungen wirken auf dieselbe Fläche, dessen Normal zwischen den beiden extremen Hauptrichtungen $45^\circ$ liegt.

::grafico{curve="30+60*cos(t),60*sin(t),0,6.2831853;60+30*cos(t),30*sin(t),0,6.2831853;30*cos(t),30*sin(t),0,6.2831853" xmin=-48 xmax=112 ymin=-72 ymax=72 uguale=1 nomi="σ,τ" legenda="(1,3);(1,2);(2,3)" punti="30,60,pieno,P" titolo="Drei Mohrsche Kreise für die Spannungen 90, 30 und −30 MPa"}
:::

:::attenzione{titolo="Maximale Schubspannung in der Ebene und im Raum"}
Die maximale Schubspannung bei Normalflächen in der $xy$ Ebene kann sich von der maximalen Schubspannung bei allen Flächen unterscheiden. Für den Dreifach $(65,15,0)\,\mathrm{MPa}$ sind die In-Plane-Werte $65\,\mathrm{MPa}$ und $15\,\mathrm{MPa}$. Der Kreis für dieses in-plane Paar hat Radius $25\,\mathrm{MPa}$. Der äußere Kreis hat $65\,\mathrm{MPa}$ und $0$ Extreme, also ist sein Radius $32{,}5\,\mathrm{MPa}$. Der zweite Wert wird mit einer Normale in der Ebene der ersten Hauptrichtung und der $z$ Richtung erreicht. Die dreidimensionale maximale Schubspannung zu finden erfordert daher auch die außerplanmäßige Hauptspannung.
:::

## Die Festigkeitshypothese nach Tresca

::::teorema{#criterio-tresca titolo="Fließbedingung nach Tresca"}
Das Kriterium **Tresca** geht davon aus, dass ein isotropes duktiles Material zu ergiebigen beginnt, wenn die maximale Schubspannung ihren Wert bei der Ausbeute in uniaxialer Spannung erreicht. Wenn $f_y$ die Streckgrenze in diesem Test ist, beträgt die begrenzende Schubspannung $\dfrac{f_y}{2}$. Definieren Sie die Vergleichsspannung als
$$
\sigma_{\mathrm{eq,T}}=2\tau_{\max}=\sigma_1-\sigma_3.
$$
Der Schwellenwert des Kriteriums ist $\sigma_{\mathrm{eq,T}}=f_y$. Die Auslastungsrate ist $\eta_T=\dfrac{\sigma_{\mathrm{eq,T}}}{f_y}$.

:::dimostrazione
Die Einheit, die sich in einem Streb befindet, hat hauptsächlich Komponenten $n_i$. Die Einstellung $w_i=n_i^2$ ergibt $\sum_iw_i=1$. Die Normalspannung ist $m_n=\sum_iw_i\sigma_i$ und die quadratische Querkraft Zugkraft ist $\sum_iw_i\sigma_i^2-m_n^2$. Für jeden $\sigma_i$ im Intervall $[\sigma_3,\sigma_1]$ haben wir $(\sigma_1-\sigma_i)(\sigma_i-\sigma_3)\geq0$. Erweiterung, Multiplikation mit $w_i$, und Summierung ergibt
$$
\sum_iw_i\sigma_i^2\leq(\sigma_1+\sigma_3)m_n-\sigma_1\sigma_3.
$$
Daraus folgt, dass $\tau^2\leq(\sigma_1-m_n)(m_n-\sigma_3)$. Das Produkt hat maximal $\dfrac{(\sigma_1-\sigma_3)^2}{4}$, wenn $m_n=\dfrac{\sigma_1+\sigma_3}{2}$. Die Wahl $w_1=w_3=\dfrac{1}{2}$ und $w_2=0$ erreicht die Gleichheit. Bei der Ausbeute in der uniaxialen Spannung ist das Dreifach $(f_y,0,0)$, also die maximale Schubspannung $\dfrac{f_y}{2}$.
:::
::::

:::esempio{titolo="Reiner Schub nach Tresca"}
Bei reinem Schub der Stärke $t$ sind die Hauptspannungen $t$, $0$ und $-t$. Der äußere Kreis ist am Ursprung zentriert und hat einen Radius $t$. Folglich $\sigma_{\mathrm{eq,T}}=2t$. Wenn $f_y=240\,\mathrm{MPa}$ erreicht ist, wird die Schwelle bei $t=120\,\mathrm{MPa}$ erreicht. Reine Querkraft zeigt, warum eine Schubspannung nicht direkt mit der uniaxialen Zugfestigkeit verglichen werden kann.

::grafico{curve="120*cos(t),120*sin(t),0,6.2831853" xmin=-140 xmax=140 ymin=-136 ymax=136 uguale=1 nomi="σ,τ" legenda="\tau_{\max}=120" punti="0,120,pieno,P" titolo="Äußerer Spannungskreis an der Tresca-Grenze bei reinem Schub"}
:::

:::esempio{titolo="Ausschließlich Druckhauptspannungen"}
Ein bestelltes Dreifach kann vollständig aus negativen Werten bestehen. Für $(-30,-50,-110)\,\mathrm{MPa}$ ist der größte Wert $-30\,\mathrm{MPa}$ und der kleinste $-110\,\mathrm{MPa}$. Ihr Unterschied ist $80\,\mathrm{MPa}$, also ist die Tresca-Vergleichsspannung $80\,\mathrm{MPa}$. Bei einer Grenze von $f_y=200\,\mathrm{MPa}$ beträgt die Auslastung $\dfrac{2}{5}$. Obwohl die mittlere Spannung kompressiv ist, erzeugt der Unterschied zwischen den Extremen Querkraftn auf geneigten Ebenen. Die Ordnung der Extreme nach Größe würde die Verbindung zwischen dem Durchmesser des Kreises und der algebraischen Spannungsdifferenz verlieren.
:::

## Die Festigkeitshypothese nach von Mises

::::teorema{#criterio-von-mises titolo="Fließbedingung nach von Mises"}
Das Kriterium **von Mises** geht davon aus, dass die Ertragsentwicklung durch den deviatorischen Spannungszähner bestimmt wird, der durch Subtraktion der mittleren Belastung von jeder Hauptspannung erzielt wird. Die von Mises Vergleichsspannung ist
$$
\sigma_{\mathrm{eq,V}}=
\sqrt{\frac{
(\sigma_1-\sigma_2)^2+
(\sigma_2-\sigma_3)^2+
(\sigma_3-\sigma_1)^2}{2}}.
$$
Die Schwelle beträgt $\sigma_{\mathrm{eq,V}}=f_y$. Die Auslastungsrate ist $\eta_V=\dfrac{\sigma_{\mathrm{eq,V}}}{f_y}$.

:::dimostrazione
$\bar\sigma=\dfrac{\sigma_1+\sigma_2+\sigma_3}{3}$ soll die mittlere Spannung bezeichnen. Der Deviator ist $\boldsymbol{s}=\boldsymbol{\sigma}-\bar\sigma\boldsymbol I$, wo $\boldsymbol I$ der Identitäts-Tensor ist. Der zweite invariante Diviator ist als $J_2=\dfrac{\operatorname{tr}(\boldsymbol{s}^2)}{2}$ definiert. In den Hauptkoordinaten ist die Spur des Quadrat-Abweichers die Summe der Quadrate von $\sigma_i-\bar\sigma$. In der uniaxialen Spannung der Magnitude $f_y$ sind diese Unterschiede $\dfrac{2f_y}{3}$, $-\dfrac{f_y}{3}$ und $-\dfrac{f_y}{3}$, also $J_2=\dfrac{f_y^2}{3}$. $\sqrt{3J_2}$ ist somit die Vergleichsspannung, die mit dem uniaxialen Test normalisiert wird. Die Erweiterung der quadratischen Unterschiede vom Mittelwert ergibt die Formel in Bezug auf die wichtigsten Stressunterschiede.
:::
::::

:::esempio{titolo="Zug und Schub im selben Punkt"}
Unter ebener Spannung kann die Formel direkt in die ursprünglichen Spannungskomponenten geschrieben werden.
$$
\sigma_{\mathrm{eq,V}}
=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}.
$$
Um diese Formel zu erhalten, ersetzen Sie die Spur des Tensors $\sigma_x+\sigma_y$ und die Spur seines Quadrats $\sigma_x^2+\sigma_y^2+2\tau_{xy}^2$ in die invariante Form. Mit $\sigma_x=80\,\mathrm{MPa}$, $\sigma_y=0$ und $\tau_{xy}=40\,\mathrm{MPa}$ erhalten Sie $\sigma_{\mathrm{eq,V}}=\sqrt{80^2+3\cdot40^2}\,\mathrm{MPa}=40\sqrt7\,\mathrm{MPa}$. Querkraft trägt auch bei, wenn die Normalspannung entlang $y$ Null ist.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.8,0,σ_x;-1,0,-1.8,0,;1.16,-0.55,1.16,0.55,τ_xy;-1.16,0.55,-1.16,-0.55,;-0.55,1.16,0.55,1.16,;0.55,-1.16,-0.55,-1.16," titolo="Zug in x-Richtung mit positivem Schub"}
:::

:::osservazione{titolo="Gestaltänderungsenergie"}
Für ein isotropes, linear elastisches Material beträgt die Abweichungs-Dämme $\boldsymbol e=\dfrac{\boldsymbol s}{2G}$, wobei $G$ der Schubmodul ist. Die elastische Verzerrungsenergie pro Volumeneinheit ist $\dfrac12\boldsymbol{s}:\boldsymbol e$. Das Symbol $:$ bezeichnet die Summe der Produkte der entsprechenden Komponenten der beiden Tensoren. Da $\boldsymbol s$ symmetrisch, $\boldsymbol s:\boldsymbol s=\operatorname{tr}(\boldsymbol s^2)$. Die Verzerrungsenergie ist daher $\dfrac{J_2}{2G}$. Nach der Kalibrierung an den uniaxialen Test entspricht der von Mises-Schwellenwert der Verschreibung einer begrenzenden Verzerrungsenergie. Eine Änderung der hydrostatischen Spannung verändert den volumetrischen Beitrag und lässt die Verzerrungsenergie unverändert.
:::

## Hydrostatischer Anteil und Vergleich der Hypothesen für duktile Werkstoffe

:::definizione{#parte-deviatorica titolo="Hydrostatischer und deviatorischer Anteil"}
Eine gleiche Spannung in den drei Richtungen wird als **hydrostatische** bezeichnet. Die Zugabe des gleichen Wertes $h$ zu jeder Hauptspannung lässt jeden Unterschied $\sigma_i-\sigma_j$ unverändert. Die Mohr Kreisradien und die Gleichspannungen von Tresca und von Mises bleiben daher unverändert. Die mittlere Belastung und die Normalspannungen auf einzelnen Ebenen ändern sich.

Zum Beispiel, vorbei an $(90,30,-30)\,\mathrm{MPa}$ zu $(120,60,0)\,\mathrm{MPa}$ hinzufügen $30\,\mathrm{MPa}$ Alle Richtungen. Die Mitte des äußeren Kreises wird von $30\,\mathrm{MPa}$ auf $60\,\mathrm{MPa}$, während der Radius $60\,\mathrm{MPa}$ bleibt. Die Zeichnung zeigt die horizontale Translation, die die maximale Höhe, die von beiden Kreisen erreicht wird, unverändert lässt.

::grafico{curve="30+60*cos(t),60*sin(t),0,6.2831853;60+60*cos(t),60*sin(t),0,6.2831853" xmin=-42 xmax=130 ymin=-70 ymax=70 uguale=1 nomi="σ,τ" legenda="\mathrm{stato\ iniziale};\mathrm{incremento\ idrostatico}" titolo="Die Kreise verschieben sich um 30 MPa bei unverändertem Radius"}
:::

::::teorema{#confronto-criteri titolo="Intervall zwischen den Vergleichsspannungen nach Tresca und von Mises"}
Für jedes bestellte Dreifach der Hauptspannungen,
$$
\frac{\sqrt3}{2}\sigma_{\mathrm{eq,T}}
\leq\sigma_{\mathrm{eq,V}}
\leq\sigma_{\mathrm{eq,T}}.
$$
Tresca erreicht somit bei gleicher Einachsigkeit den Schwellenwert für einen Lastmultiplikator, der kleiner oder gleich dem von Mises ist.

:::dimostrazione
Set $a=\sigma_1-\sigma_2$ und $b=\sigma_2-\sigma_3$. Beide sind nicht negativ. Die Substitution ergibt $\sigma_{\mathrm{eq,T}}=a+b$ und $\sigma_{\mathrm{eq,V}}^2=a^2+ab+b^2=(a+b)^2-ab$. Da $ab\geq0$ folgt die obere Grenze. Auch $4ab\leq(a+b)^2$, weil $(a-b)^2\geq0$. Die Ersetzung dieser Bindung auf das Produkt gibt die untere Grenze. Die obere Grenze wird erreicht, wenn zwei Hauptspannungen zusammenfallen. Die untere Grenze wird erreicht, wenn die mittlere Spannung der beiden anderen ist.
:::
::::

:::osservazione{titolo="Grenzkurven im ebenen Spannungszustand"}
Für die Hauptspannungen $\sigma_A$ und $\sigma_B$ in der Ebene verwenden Sie die dimensionslosen Koordinaten $x=\dfrac{\sigma_A}{f_y}$ und $y=\dfrac{\sigma_B}{f_y}$. Die dritte Hauptspannung ist Null. Tresca benötigt $|x|\leq1$, $|y|\leq1$ und $|x-y|\leq1$ gleichzeitig, so dass seine Domäne sechseckig ist. Die Grenze von Mises ist die Ellipse $x^2-xy+y^2=1$. in reinem Schub $y=-x$. Die Tresca-Schwelle beträgt daher $|x|=\dfrac{1}{2}$, die von Mises $|x|=\dfrac{1}{\sqrt3}$.

::grafico{curve="cos(t)+sin(t)/sqrt(3),cos(t)-sin(t)/sqrt(3),0,6.2831853" linee="-1,-1 0,-1 1,0 1,1 0,1 -1,0 -1,-1" xmin=-1.4 xmax=1.4 ymin=-1.4 ymax=1.4 uguale=1 legenda="\mathrm{von\ Mises}" titolo="Normierte Achsen, von-Mises-Ellipse und Tresca-Sechseck"}
:::

:::esempio{titolo="Vergleich bei reinem Schub"}
Betrachten Sie einen Zustand der reinen Schub mit $t=130\,\mathrm{MPa}$ und $f_y=240\,\mathrm{MPa}$. Tresca gibt $2t=260\,\mathrm{MPa}$, so dass seine Ausnutzung über ein. Von Mises gibt $\sqrt3\,t\simeq225{,}17\,\mathrm{MPa}$ und sein Index bleibt unter einem. Der Unterschied ist mit der Ungleichung zwischen den entsprechenden Belastungen vereinbar. Beide Kriterien stimmen in der uniaxialen Prüfung für die Kalibrierung von $f_y$ überein. Bei reinem Schub entspricht die mittlere Hauptspannung dem Mittel der Extreme, so dass das Verhältnis $\dfrac{\sigma_{\mathrm{eq,V}}}{\sigma_{\mathrm{eq,T}}}$ seine untere Grenze $\dfrac{\sqrt3}{2}$ erreicht. Die Modellwahl kann sich daher auf die Beurteilung von Zwischenzuständen in der Nähe des Ertrags auswirken.
:::

## Die Festigkeitshypothese nach Rankine

:::definizione{#criterio-rankine titolo="Größte Normalspannung nach Rankine"}
Das **Rankine-Kriterium** vergleicht die größte positive Hauptspannung und die Größenordnung der kompressivsten Hauptspannung mit zwei unterschiedlichen uniaxialen Stärken. $f_t>0$ sei die Zugfestigkeit und $f_c>0$ die Stärke der Druckfestigkeit. Die signierte Druckausfallspannung ist daher $-f_c$. Die Ausnutzung ist
$$
\eta_R=\max\left(\frac{\sigma_1}{f_t},-\frac{\sigma_3}{f_c},0\right).
$$
Die Schwelle beträgt $\eta_R=1$. Wenn das Verhältnis unter einem liegt, liegt der Zustand innerhalb des Parameterbereichs. Dieser Vergleich verwendet die wichtigsten Werte. Bei der Querkraft kann sich eine Zughauptspannung entwickeln, auch wenn alle ursprünglichen normalen Komponenten kompressiv sind.

Unter ebener Spannung muss die Domäne beide in-plane Hauptspannungen im Intervall $[-f_c,f_t]$ liegen. Es ist also ein Quadrat in der Hauptspannungsebene, verschoben, wenn die Zug- und Druckgrenzen unterschiedliche Größen haben. Die rechte Kante stellt die horizontale Achse Spannung bis zur Zuggrenze dar. Die untere Kante stellt die vertikale Achse Spannung bis zur Druckgrenze dar.

::grafico{linee="-120,-120 40,-120 40,40 -120,40 -120,-120" punti="24,-48,pieno,E;-15,-72,pieno,F" xmin=-140 xmax=60 ymin=-140 ymax=60 uguale=1 nomi="a,b" titolo="Rankine-Bereich mit a = σ_A und b = σ_B in MPa"}
:::

:::esempio{titolo="Welcher Extremwert ist maßgebend?"}
Für den Dreifach $(24,0,-48)\,\mathrm{MPa}$ und die Grenzwerte $f_t=40\,\mathrm{MPa}$ und $f_c=120\,\mathrm{MPa}$ beträgt das Zugverhältnis $\dfrac{3}{5}$ und das Druckverhältnis $\dfrac{2}{5}$. Die erste ist größer, so dass die Auslastungsquote $\dfrac{3}{5}$ ist. Die Druckspannung ist größer als die Zugspannung, aber ihre Festigkeitsgrenze ist dreimal größer. Das Kriterium vergleicht daher die Verhältniszahlen zu der Grenze, die für jedes Zeichen geeignet ist.
:::

:::esempio{titolo="Normale Druckspannung und Hauptzugspannung"}
$\sigma_x=\sigma_y=-10\,\mathrm{MPa}$ und $\tau_{xy}=35\,\mathrm{MPa}$. Der Kreis Mohrs ist $-10\,\mathrm{MPa}$ und sein Radius $35\,\mathrm{MPa}$. Das bestellte Dreifach ist daher $(25,0,-45)\,\mathrm{MPa}$. Mit $f_t=30\,\mathrm{MPa}$ und $f_c=150\,\mathrm{MPa}$ beträgt das Zugverhältnis $\dfrac{5}{6}$ und das Druckverhältnis $\dfrac{3}{10}$. Der Ausnutzungsgrad nach Rankine ist $\dfrac{5}{6}$. Die Zugspannung, die durch Querkraftn erzeugt wird, ist regelbar, obwohl die beiden Normalspannungen in den ursprünglichen Achsen kompressiv waren. Bei einer Überprüfung mit Rankine muss der Zensor diagonalisiert oder die beiden Enden des Kreises herausgezogen werden.
:::

## Die Festigkeitshypothese nach Coulomb–Mohr

::::teorema{#criterio-coulomb-mohr titolo="Grenzkurve nach Coulomb–Mohr für spröde Werkstoffe"}
In der hier verwendeten Form vereint das Kriterium **Coulomb-Mohr** die beiden uniaxialen Stärken $f_t$ und $f_c$. Für einen vollständig Zugzustand beträgt das Ausnutzungsgrad $\dfrac{\sigma_1}{f_t}$. Für einen vollständig kompressiven Zustand ist es $-\dfrac{\sigma_3}{f_c}$. Für einen Mischzustand mit $\sigma_1>0>\sigma_3$ ist es
$$
\eta_{CM}=\frac{\sigma_1}{f_t}-\frac{\sigma_3}{f_c}.
$$
Der Grenzwert ist $\eta_{CM}=1$. Die Formeln stimmen überein, wo entweder extreme Hauptlast Null ist. In der gemischten Regelung ist das Verhältnis die Summe aus zwei positiven Beiträgen und ist daher größer oder gleich dem größeren Beitrag, den Rankine verwendet.

:::dimostrazione
Betrachten Sie in Mohrs Ebene die Begrenzungskreise aus den uniaxialen Tests. Für Spannung sind Mitte und Radius $\dfrac{f_t}{2}$. Für die Druck ist das Zentrum $-\dfrac{f_c}{2}$ und der Radius $\dfrac{f_c}{2}$. Schreiben Sie die obere gemeinsame Tangente als $\tau=m\sigma+b$, mit $b>0$ und setzen Sie $d=\sqrt{1+m^2}$. Der Abstand von jedem Zentrum zum Tangenten entspricht dem Radius dieses Kreises. Wir bekommen daher
$$
b+m\frac{f_t}{2}=d\frac{f_t}{2},\qquad
b-m\frac{f_c}{2}=d\frac{f_c}{2}.
$$
Diese Bedingungen geben $\dfrac{m}{d}=\dfrac{f_t-f_c}{f_t+f_c}$ und $\dfrac{b}{d}=\dfrac{f_tf_c}{f_t+f_c}$. Für einen gemischten Spannungszustand hat der äußere Kreis Mitte $\dfrac{\sigma_1+\sigma_3}{2}$ und Radius $\dfrac{\sigma_1-\sigma_3}{2}$. Die Ausweichung des Radius bis zum Abstand vom gemeinsamen Tangenten und Ersatz $\dfrac{m}{d}$ und $\dfrac{b}{d}$ ergibt $\sigma_1 f_c-\sigma_3 f_t=f_tf_c$. Die durch $f_tf_c$ geteilte Beziehung gibt die Grenze.
:::
::::

:::esempio{titolo="Gemeinsame Tangente und gemischter Ast"}
Bei $f_t=40\,\mathrm{MPa}$ und $f_c=120\,\mathrm{MPa}$ ist die obere Tangente $\tau=\dfrac{60-\sigma_n}{\sqrt3}$, wenn beide Koordinaten in Megapascals ausgedrückt werden. Der Druckskreis ist bei $-60\,\mathrm{MPa}$ zentriert und der Spannungskreis bei $20\,\mathrm{MPa}$ zentriert. Die Tangente berührt sie in Entfernungen von ihren Zentren gleich ihren jeweiligen Radien, $60\,\mathrm{MPa}$ und $20\,\mathrm{MPa}$.

::grafico{f="(60-x)/sqrt(3)" curve="-60+60*cos(t),60*sin(t),0,6.2831853;20+20*cos(t),20*sin(t),0,6.2831853" xmin=-132 xmax=54 ymin=-66 ymax=88 uguale=1 nomi="σ,τ" legenda="\mathrm{tangente};\mathrm{compressione};\mathrm{trazione}" titolo="Kreise für einachsige Spannungszustände und gemeinsame obere Tangente"}

Bei $(24,0,-48)\,\mathrm{MPa}$ liegt die Auslastungsrate bei $\dfrac{3}{5}+\dfrac{2}{5}=1$. Rankine gibt $\dfrac{3}{5}$ für denselben Zustand. Der Mischzweig von Coulomb-Mohr vereint die beiden Enden, während das größere Verhältnis im Rankine herrscht. In der Hauptspannungsebene ist die gemischte Grenze das Segment von $(0,-120)$ bis $(40,0)$ oder seine Reflexion über den Winkel-Bisektor, wenn die in-plane Richtungen ausgetauscht werden.

::grafico{linee="-120,-120 0,-120 40,0 40,40 0,40 -120,0 -120,-120" punti="24,-48,pieno,E" xmin=-140 xmax=60 ymin=-140 ymax=60 uguale=1 nomi="a,b" titolo="Coulomb–Mohr-Bereich mit a = σ_A und b = σ_B in MPa"}
:::

:::osservazione{titolo="Vergleich bei reinem Schub und asymmetrischen Grenzwerten"}
Die Hauptspannungen in der reinen Schub sind $(t,0,-t)$ mit $t\geq0$. Coulomb-Mohr gibt $\eta_{CM}=t\left(\dfrac{1}{f_t}+\dfrac{1}{f_c}\right)$. Die begrenzende Schubspannung ist daher $\dfrac{f_tf_c}{f_t+f_c}$. Mit $f_t=40\,\mathrm{MPa}$ und $f_c=120\,\mathrm{MPa}$ ist es $30\,\mathrm{MPa}$. Rankine gibt $\min(f_t,f_c)=40\,\mathrm{MPa}$, weil es die beiden Enden getrennt vergleicht. Wenn verfügbar, bietet eine Scherprüfung eine Prüfung, die sich von den uniaxialen Tests unterscheidet. Der Mischzweig Coulomb-Mohr ist eine aus diesen beiden ursprünglichen Grenzen bestehende Idealisierung.
:::

## Sicherheitsfaktor und Grenzen des Vergleichs

::::teorema{#fattore-sicurezza titolo="Grenzlastfaktor bei proportionaler Belastung"}
Ein Lastpfad ist **proportional**, wenn der aktuelle Zensor $\boldsymbol{\sigma}_0$ vollständig mit einer positiven Zahl $\lambda$ multipliziert wird. Seine Hauptrichtungen bleiben die gleichen und die Hauptspannungen werden $\lambda\sigma_i$. Wenn das Kriterium im Anfangszustand ein Ausnutzungsgrad $\eta_0>0$ ergibt, ist der Lastmultiplikator am Limit
$$
n=\frac{1}{\eta_0}.
$$
Ein Wert von $n>1$ bedeutet, dass der Grenzwert durch Erhöhung der Belastung erreicht wird. Ein Wert von $n=1$ bedeutet, dass der Ausgangszustand auf dem Grenzwert liegt. Ein Wert von $n<1$ bedeutet, dass der Schwellenwert erreicht wird, indem der Multiplikator im Vergleich zum gegebenen Zustand verringert wird.

:::dimostrazione
Für $\lambda>0$ behalten die Hauptspannungen ihre Ordnung. Jeder Stress hält auch sein Zeichen, so dass der gleiche Zweig entlang des gesamten Pfades gilt. Die Gleichspannungen von Tresca und von Mises sowie die Rankine- und Coulomb-Mohr-Ausnutzungsgradse sind für positive Multiplikatoren homogen. Daher $\eta(\lambda\boldsymbol{\sigma}_0)=\lambda\eta_0$. An der Schwelle ist das Verhältnis eins, also $\lambda=\dfrac{1}{\eta_0}$.
:::
::::

:::esempio{titolo="Schnittpunkt eines Strahls mit der Grenzkurve"}
Nach dem Tresca-Kriterium ergibt sich für die normierten Hauptspannungen $0{,}6$ und $-0{,}2$ in der Ebene der Index $0{,}8$, weil der Abstand zwischen dem positiven und dem negativen Extremwert $0{,}8$ beträgt. Der Faktor ist $1{,}25$. Multipliziert man beide Koordinaten damit, erhält man $(0{,}75,-0{,}25)$. Ihre Differenz ist eins, also liegt der Punkt auf dem Rand des zulässigen Bereichs.

::grafico{linee="-1,-1 0,-1 1,0 1,1 0,1 -1,0 -1,-1;0,0 1.1,-0.3666667" punti="0.6,-0.2,pieno,P;0.75,-0.25,pieno,L" xmin=-1.25 xmax=1.25 ymin=-1.25 ymax=1.25 uguale=1 titolo="P ist der Anfangszustand und L der Grenzpunkt auf dem Lastpfad"}
:::

:::attenzione{titolo="Unabhängige Lasten und Anwendungsbedingungen"}
Bleibt ein Teil der Last fest, so folgt der Zensor einer Strecke des Typs $\boldsymbol{\sigma}_{\mathrm{fisso}}+\lambda\boldsymbol{\sigma}_{\mathrm{variabile}}$. Die Hauptspannungen können die Reihenfolge ändern und ihre Richtungen können sich drehen. Im Allgemeinen ergibt sich dann durch die gegenseitige Nutzung der Ausgangsauslastung kein begrenzter Multiplikator. Zum Beispiel bei einaxialer Zugkraft mit einer festen Spannung von $60\,\mathrm{MPa}$ und einer Variable von $40\,\mathrm{MPa}$, eine Grenze von $200\,\mathrm{MPa}$ erreicht $60+40\lambda=200$, dann $\lambda=3{,}5$. Die Skalierung der beiden Stressbeiträge würde stattdessen $n=2$ geben.

Tresca und von Mises beschreiben die anfängliche Ausbeute in duktilen Materialien unter den Annahmen der Modelle. Rankine und Coulomb-Mohr beschreiben idealisierte Grenzwerte für spröde Materialien. Diese Formeln verwenden den lokalen Spannungszustand und die Stärken, die durch das Problem geliefert werden. Müdigkeit, Rissausbreitung, Instabilität der Stäbe und Design-Checks erfordern eigene Daten und Modelle. Für die rein hydrostatische Belastung geben Tresca und von Mises in diesen Modellen keine Ausnutzung und keine endliche Schwelle entlang des Ladestrahls.
:::

:::osservazione{titolo="Vergleich zweier Punkte desselben Querschnitts"}
Jedes Kriterium punktweise anwenden. In einem Abschnitt unter Biegen und Querkraftn, eine extreme Faser kann eine hohe Normalspannung und Null Querkraft, während ein Innenpunkt kann eine niedrigere Normalspannung und erhebliche Querkraft. So ergibt z.B. eine Normalspannung von $80\,\mathrm{MPa}$ mit Nullschere eine von Mises Vergleichsspannung von $80\,\mathrm{MPa}$. Bei normaler Spannung wird nichts und Schnitt von $50\,\mathrm{MPa}$ statt $50\sqrt3\,\mathrm{MPa}$, ca. $86{,}6\,\mathrm{MPa}$ erreicht. Für dasselbe Material ist der zweite Zustand daher näher an der Herausgabe durch das von-Mises-Kriterium. Dieser Vergleich hält die an jedem Punkt wirkenden Komponenten zusammen.
:::
