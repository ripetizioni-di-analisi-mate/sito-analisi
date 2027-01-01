---
titolo: "Elektrischer Fluss und Gauß’sches Gesetz"
sommario: "Flächen orientieren, elektrische Flüsse addieren und Symmetrien zur Berechnung des elektrischen Feldes nutzen."
---

## Orientierte Fläche und Normalkomponente

:::definizione{#superficie-orientata titolo="Orientierte Fläche"}
Für eine ebene Fläche mit dem Flächeninhalt $A$ gibt es zwei mögliche Einheitsnormalenvektoren. Beide stehen senkrecht auf der Ebene und zeigen in entgegengesetzte Richtungen. Wählt man den Einheitsvektor $\hat n$, so lautet der Flächenvektor $\vec A=A\hat n$. Bei einer Umkehr der Orientierung wird $\vec A$ durch $-\vec A$ ersetzt.

Eine geschlossene Oberfläche begrenzt ein Volumen, so dass wir an jedem Punkt die **auswärts** Normale wählen. Die Einheit normalisiert sich zu den gegenüberliegenden Seitenflächen eines Würfelpunktes in entgegengesetzte Richtungen. Auf einer Kugel, die sich am Ursprung befindet, ist die Einheit normal an einem Punkt der radiale Einheitsvektor $\hat r$, der vom Zentrum auf diesen Punkt zeigt. Auf einer gekrümmten Fläche ist die Normale senkrecht zur Tangente an der betreffenden Stelle.
:::

:::esempio{titolo="Normalkomponente auf einer Seitenfläche"}
Ein elektrisches Feld $\vec E$ macht einen Winkel $\theta$ mit $\hat n$. Die signierte normale Komponente ist $E_n=\vec E\cdot\hat n=E\cos\theta$, wobei $E$ seine Größe ist. Wenn das Feld die Seitenfläche nach außen durchquert, $E_n>0$. Wenn es in die Richtung gegenüber $\hat n$, $E_n<0$ überquert. Ein Feld parallel zur Stirnfläche hat $E_n=0$.

::grafico{assi=0 uguale=1 linee="-2.1,0 2.6,0" vettori="0,0,0,2,n;0,0,2.08,1.2,E" etichette="0.47,0.79,60°;0.76,-0.35,piano" xmin=-2.7 xmax=3 ymin=-0.75 ymax=2.25 titolo="Schnitt durch die ebene Fläche. Das Feld bildet mit der Normalen einen Winkel von $60^\circ$ und mit der Ebene einen Winkel von $30^\circ$."}

:::

## Elektrischer Fluss durch eine Fläche

:::definizione{#flusso titolo="Elektrischer Fluss"}
Wenn $\vec E$ über einer ebenen Fläche gleichförmig ist, ist der **flux** der normale Bestandteil mal die Fläche,
$$
\Phi_E=\vec E\cdot\vec A=EA\cos\theta.
$$
Die Einheit ist $\mathrm{N\,m^2/C}$. Das Umdrehen der Normale ändert den Winkel auf $180^\circ-\theta$, so dass der Kosinus das Vorzeichen ändert und der Fluss $-\Phi_E$ wird. Das Feld im Raum bleibt das gleiche.
:::

:::esempio{titolo="Winkel relativ zur Ebene gegeben"}
Ein Feld vom Betrag $200\,\mathrm{N/C}$ Form $30^\circ$ mit einer Fläche von $0{,}030\,\mathrm{m^2}$. Die Normale wird auf der Seite gewählt, auf die das Feld zeigt. Der Winkel zur Normalen ist $60^\circ$. Da $\cos60^\circ=\dfrac12$, hat es
$$
\Phi_E=200\cdot0{,}030\cdot\frac12\,\mathrm{N\,m^2/C}
=3\,\mathrm{N\,m^2/C}.
$$
Bei der gegenüberliegenden Normale ist der Winkel $120^\circ$ und der Fluss $-3\,\mathrm{N\,m^2/C}$.
:::

:::osservazione
Auf einer gekrümmten Fläche oder in einem variierenden Feld nehmen Sie die Flächenelemente klein genug, damit sowohl das Feld als auch das Normale auf jedem Element als konstant gelten. Ein orientiertes Element der Fläche $\Delta A$ trägt $\vec E\cdot\hat n\,\Delta A$ bei. Die Aufnahme der unterzeichneten Beiträge und die Überschreitung der Grenze ergibt $\Phi_E=\int_S\vec E\cdot\hat n\,\mathrm{d}A$.
:::

## Gaußsches Gesetz

:::teorema{#gauss titolo="Gesamtfluss und eingeschlossene Ladung"}
Bei einer geschlossenen Oberfläche mit nach außen gerichteten Normalen ist der gesamte elektrische Fluss
$$
\Phi_{E,\mathrm{chiusa}}=\frac{Q_{\mathrm{int}}}{\varepsilon_0},
\qquad
\varepsilon_0=8{,}85\cdot10^{-12}\,\mathrm{C^2/(N\,m^2)}.
$$
$Q_{\mathrm{int}}$ ist die **algebraische Summe** der eingeschlossenen Ladungen. Durch eine leichte Verschiebung der Gaußfläche lässt sich vermeiden, dass eine Ladung genau auf der Fläche liegt. Eine äußere Ladung verändert das Feld lokal, ihr Beitrag zum Nettofluss ist jedoch null.
:::

:::esempio{titolo="Nettoladung mit Vorzeichen"}
Eine geschlossene Oberfläche umschließt Ladungen von $+4\,\mathrm{nC}$ und $-6\,\mathrm{nC}$. Ihre Summe ist $-2\,\mathrm{nC}$. Da $1\,\mathrm{nC}=10^{-9}\,\mathrm{C}$ ist der Gesamtstrom
$$
\Phi_{E,\mathrm{chiusa}}=
\frac{-2\cdot10^{-9}}{8{,}85\cdot10^{-12}}\,\mathrm{N\,m^2/C}
\simeq -226\,\mathrm{N\,m^2/C}.
$$
Der negative Fluss bedeutet, dass die nach innen gerichteten Beiträge die Summe über die gesamte Oberfläche dominieren. Das Feld kann in einzelnen Regionen noch nach außen zeigen.
:::

:::attenzione
Ein Würfel in einem homogenen Feld kann einen Nettofluss von **null mit einem nicht-null Feld** haben. Angenommen, das Feld der Magnitude $E$ ist parallel zu einer Kante. Sie verlässt eine Seite des Gebietes $A$ und tritt durch die gegenüberliegende ein, mit Beiträgen $+EA$ und $-EA$. Es ist Tangente auf die restlichen vier Seitenflächen. Die Summe ist Null, was mit dem Fehlen von eingeschlossene Nettoladung.

::grafico{assi=0 uguale=1 linee="-1.6,-1.35 1.6,-1.35 1.6,1.35 -1.6,1.35 -1.6,-1.35" vettori="-2.65,0.57,2.65,0.57,E;-1.63,0,-2.45,0,n₁;1.63,0,2.45,0,n₂" etichette="-2.45,-0.85,−EA;1.88,-0.85,+EA" xmin=-3.2 xmax=3.2 ymin=-1.72 ymax=1.72 titolo="Schnitt durch den Würfel. Die beiden vom Feld durchsetzten Flächen haben entgegengesetzte Normalen. Ihre Flüsse heben sich auf."}

:::

:::richiamo{titolo="Feld einer Punktladung"}
**Ipotesis:** Eine Punktladung $Q$ ist im Vakuum stecken geblieben und $r$ ist der Abstand zum betreffenden Punkt.

**Fazit:** Das Feld ist radial und seine radiale Komponente ist $E_r=\dfrac{Q}{4\pi\varepsilon_0r^2}$.
:::

::::teorema{#gauss-puntiforme titolo="Fluss einer Punktladung durch eine Kugelfläche"}
Eine Punktladung $Q$ sitzt im Zentrum einer Kugel mit Radius $r$. Der Fluss des elektrischen Feldes durch die Kugel, mit äußeren Normalen, ist
$$
\Phi_E=\frac{Q}{\varepsilon_0}
$$
für jeden Wert von $r$. Dies ist der Sonderfall des Gauss'schen Gesetzes, der direkt aus dem Coulombschen Gesetz folgt. Der Fluss ist unabhängig vom Radius, da das Feld als $\dfrac{1}{r^2}$ abnimmt, während die Fläche der Kugel $r^2$ beträgt.

:::dimostrazione
An jedem Punkt der Kugel ist das Feld radial und das äußere Normal ist $\hat r$, also $\vec E\cdot\hat n=E_r$. Durch Coulombs Gesetz $E_r$ hängt nur von $r$ ab, so dass es den gleichen Wert an allen Punkten der Kugel hat. Der Fluss ist das Produkt von $E_r$ und die Fläche $4\pi r^2$,
$$
\begin{aligned}
\Phi_E&=E_r\cdot4\pi r^2\\[6pt]
&=\frac{Q}{4\pi\varepsilon_0r^2}\cdot4\pi r^2\\[6pt]
&=\frac{Q}{\varepsilon_0}.
\end{aligned}
$$
Der Radius löscht, so dass das Ergebnis für jede Kugel zentriert auf die Ladung hält. Wenn $Q<0$ das Feld nach innen zeigt, $E_r<0$, und der Fluss ist negativ.
:::
::::

:::esempio{titolo="Gleicher Fluss durch verschiedene Kugelflächen"}
Eine Ladung $Q=+2\,\mathrm{nC}$ steht im Mittelpunkt von zwei Kugeln, $0{,}10\,\mathrm{m}$ und $0{,}50\,\mathrm{m}$. Auf dem ersten Feld ist das Feld $1{,}80\cdot10^{3}\,\mathrm{N/C}$ wert und der Bereich ist $0{,}126\,\mathrm{m^2}$. Auf dem zweiten Feld ist das Feld $71{,}9\,\mathrm{N/C}$ und die Fläche ist $3{,}14\,\mathrm{m^2}$. In beiden Fällen ist das Produkt $226\,\mathrm{N\,m^2/C}$, das heißt $\dfrac{Q}{\varepsilon_0}$.

::grafico{assi=0 uguale=1 unicolore=1 curve="1.6*cos(t),1.6*sin(t),0,6.28318530718" punti="0,0,pieno,Q" vettori="1.60,0.00,2.50,0.00;1.13,1.13,1.77,1.77;0.00,1.60,0.00,2.50;-1.13,1.13,-1.77,1.77;-1.60,0.00,-2.50,0.00;-1.13,-1.13,-1.77,-1.77;-0.00,-1.60,-0.00,-2.50;1.13,-1.13,1.77,-1.77" xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Ladung $+Q$ im Mittelpunkt einer Gaußschen Kugel. In jedem Punkt der Oberfläche verläuft das Feld parallel zur äußeren Normalen."}

:::

:::attenzione
Der Wert $\dfrac{Q}{\varepsilon_0}$ bezieht sich auf den Fluss durch eine *geschlossene* Oberfläche und hält nicht für eine offene Fläche. Wenn die Ladung $+2\,\mathrm{nC}$ sich im Zentrum einer Kugel befindet, nimmt eine halbkugelige Kappe die Hälfte des Bereichs ein. Das Feld hat die gleiche Größe und den gleichen Winkel mit dem Normalen an jedem Punkt, so dass die Kappe die Hälfte des Flusses, das heißt, $113\,\mathrm{N\,m^2/C}$ und nicht $226\,\mathrm{N\,m^2/C}$ empfängt.
:::

## Kugelsymmetrie

::::teorema{#sfera titolo="Feld einer kugelsymmetrischen Verteilung"}
Für eine sphärisch symmetrische Ladungsverteilung ist das Feld radial. Seine signierte radiale Komponente $E_r=\vec E\cdot\hat r$ hat den gleichen Wert an allen Punkten im gleichen Abstand $r>0$ vom Zentrum. Eine kugelförmige Gaußoberfläche, die dort zentriert ist, gibt
$$
E_r=\frac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}.
$$
Außerhalb der Verteilung, $Q_{\mathrm{int}}(r)=Q$, die Gesamtladung. Das Außenfeld entspricht somit der einer Punktladung $Q$ in der Mitte. Das Feld zeigt nach außen, wenn $E_r>0$ und nach innen, wenn $E_r<0$. Der Betrag beträgt $E=|E_r|$.

:::dimostrazione
Die Rotationssymmetrie über die radiale Richtung schließt tangentiale Komponenten aus. Eine Rotation um die Mitte kann auch jeden Punkt auf der Oberfläche zu jedem anderen Punkt tragen. Die radiale Komponente hat also den gleichen Wert über die gesamte Kugel. Da die äußere Normalen $\hat r$ ist, beträgt der Gesamtstrom $E_r$ mal die Fläche $4\pi r^2$. Gauß's Gesetz gibt $4\pi r^2E_r=\dfrac{Q_{\mathrm{int}}(r)}{\varepsilon_0}$.
:::
::::

:::esempio{titolo="Zum Mittelpunkt gerichtetes Außenfeld"}
Eine kugelförmige Gesamtladungsverteilung von $-1\,\mathrm{nC}$ ist im Umkreis von $0{,}10\,\mathrm{m}$ vollständig enthalten. Die ganze Ladung ist $r=0{,}20\,\mathrm{m}$ entfernt. Man erhält
$$
E_r=\frac{-10^{-9}}{4\pi\cdot8{,}85\cdot10^{-12}\cdot(0{,}20)^2}\,\mathrm{N/C}
\simeq-225\,\mathrm{N/C}.
$$
Das Vorzeichen gibt die Richtung in Richtung Zentrum an. Die Verdoppelung der Distanz lässt dieselbe Ladung innerhalb der Gaußschen Kugel. Die Fläche vervierfacht sich, so dass die Feldstärke ein Viertel so groß wird und der Gesamtfluss gleich bleibt.
:::

:::teorema{#sfera-uniforme titolo="Innenfeld einer geladenen isolierenden Kugel"}
$R$ sei der Radius einer Isolierkugel mit Gesamtladung $Q$, verteilt bei gleichmäßiger Volumendichte. Die innere Kugel des Radius $r<R$ umschließt einen Bruchteil der Ladung, der seinem Bruchteil des Gesamtvolumens entspricht,
$$
Q_{\mathrm{int}}(r)
=Q\frac{\frac43\pi r^3}{\frac43\pi R^3}
=Q\left(\frac{r}{R}\right)^3.
$$
Die Substitution in Gauß's Gesetz gibt $E_r=\dfrac{Qr}{4\pi\varepsilon_0R^3}$. Im Zentrum ist das Feld durch Symmetrie gleich Null, und die Größe steigt linear bis zu $r=R$. Der Innenwert nähert sich dem Außenwert als $r\to R$, da dieses Modell eine Volumendichte ohne separate Oberflächenladung aufweist.

::grafico{f="x<=1?x:1/(x^2)" xmin=0 xmax=3 ymin=0 ymax=1.25 punti="1,1,pieno;0.5,0.5,pieno;2,0.25,pieno" nomi="r/R,E/Eₛ" legenda="\dfrac{E}{E_s}" titolo="Normierter Feldstärkebetrag der isolierenden Kugel mit dem Oberflächenwert $E_s$. Bei $r=\dfrac R2$ gilt $E=\dfrac{E_s}2$ und bei $r=2R$ gilt $E=\dfrac{E_s}4$."}

:::

:::attenzione
Innerhalb einer geladenen Isolierkugel gilt die Formel für das Außenfeld mit der Gesamtladung nicht. Für $R=0{,}10\,\mathrm{m}$ und $Q=1{,}5\,\mathrm{nC}$, a $r=0{,}040\,\mathrm{m}$ Formel $\dfrac{Q}{4\pi\varepsilon_0r^2}$ Ja $8{,}43\cdot10^{3}\,\mathrm{N/C}$. Die Gaußische Kugel dieses Radius umfaßt nur den Bruch $\left(\dfrac{r}{R}\right)^3=0{,}064$ der Ladung, so dass das Feld $540\,\mathrm{N/C}$ ungefähr $16$ Mal weniger wert ist.
:::

:::richiamo{titolo="Feld einer kugelsymmetrischen Verteilung"}
**Ipotose:** Die Ladungsverteilung ist sphärologisch symmetrisch und $Q_{\mathrm{int}}(r)$ ist die Ladung in der Kugel des Radius $r$ eingeschlossen.

**Texte:** $E_r=\dfrac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}$.
:::

::::teorema{#guscio titolo="Feld einer Kugelschale"}
Eine dünne kugelförmige Schale mit Radius $R$ trägt die Ladung $Q$ mit gleichmäßiger Oberflächendichte $\sigma_q=\dfrac{Q}{4\pi R^2}$. Das Feld ist innen Null und außen fällt mit dem einer Punktladung $Q$ in der Mitte zusammen,
$$
E_r=
\begin{cases}
0 & \text{falls } r<R,\\[6pt]
\dfrac{Q}{4\pi\varepsilon_0r^2} & \text{falls } r>R.
\end{cases}
$$
Es wird für Hohlkörper verwendet, die auf der Oberfläche geladen werden, und für leitende Kugeln.

:::dimostrazione
Die Verteilung hat kugelförmige Symmetrie, also $E_r=\dfrac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}$ hält. Die ganze Ladung liegt auf der Schale. Eine Gaußische Kugel mit $r<R$ steht in der Schale und schließt keine Ladung ein, also $Q_{\mathrm{int}}=0$ und $E_r=0$. Eine Gaußische Kugel mit $r>R$ enthält die gesamte Schale, dann $Q_{\mathrm{int}}=Q$ und Sie erhalten die Formel des Feldes einer Punktladung.
:::
::::

:::esempio{titolo="Geladene Kugelschale"}
Eine Schale mit Radius $R=0{,}10\,\mathrm{m}$ Tür $Q=+4\,\mathrm{nC}$. Die Oberflächendichte beträgt $\sigma_q=\dfrac{Q}{4\pi R^2}=3{,}18\cdot10^{-8}\,\mathrm{C/m^2}$. In der Schale ist das Feld Null. Etwas außerhalb ist es $3{,}60\cdot10^{3}\,\mathrm{N/C}$ und $r=0{,}20\,\mathrm{m}$ beträgt $899\,\mathrm{N/C}$, ein Viertel des vorherigen Wertes.

::grafico{f="x<1?0:1/(x^2)" xmin=0 xmax=3 ymin=0 ymax=1.25 punti="1,1,pieno;1,0,vuoto;2,0.25,pieno" nomi="r/R,E/Eₛ" legenda="\dfrac{E}{E_s}" titolo="Normierter Feldstärkebetrag einer Kugelschale mit dem Wert $E_s$ unmittelbar außerhalb. Im Inneren gilt $E=0$."}

:::

:::osservazione
Auf der Schale wird den Betrag der Feldstärke von Null auf $\dfrac{Q}{4\pi\varepsilon_0R^2}=\dfrac{\sigma_q}{\varepsilon_0}$, das in dem Beispiel $3{,}60\cdot10^{3}\,\mathrm{N/C}$ wert ist, gewechselt. Der Sprung entspricht dem Verhältnis der Oberflächendichte zu $\varepsilon_0$, dem gleichen Wert wie das Feld außerhalb eines Leiters.
:::

## Zylindersymmetrie und unendlich langer Draht

::::teorema{#filo titolo="Feld eines unendlich langen geraden Drahtes"}
Ein unendlicher Draht mit gleichmäßiger Lineardichte $\lambda_q$ trägt $\lambda_q L$ Ladung auf einem Segment der Länge $L$. In einem Abstand von $r$ von der Achse ist das Feld in der Ebene senkrecht zum Draht radial, und seine äußere Komponente ist
$$
E_r=\frac{\lambda_q}{2\pi\varepsilon_0r}.
$$
Das Feld zeigt auf den Draht, wenn $\lambda_q<0$. Das Modell beschreibt den zentralen Teil eines endlichen Drahtes, wenn der Beobachtungspunkt der Achse viel näher als zu jedem Ende ist.

:::dimostrazione
Verschiebungen entlang des Drahtes und Rotationen um ihn machen jeden Punkt auf der gebogenen Seite eines koaxialen Zylinders Äquivalent. Die Reflexion in der Ebene senkrecht zum Draht durch den Punkt schließt eine axiale Komponente aus. Die Reflexion in der Ebene, die sowohl den Draht als auch den Punkt enthält, schließt eine tangentiale Komponente um die Achse aus. Das Feld ist normal für die gebogene Seite und Tangente zu den Endkappen. Also gilt
$$
\begin{aligned}
\Phi_{\mathrm{basi}} &=0,\\[6pt]
\Phi_{\mathrm{mantello}}&=E_r\,2\pi rL
=\frac{\lambda_qL}{\varepsilon_0}.
\end{aligned}
$$
Der Faktor $L$ storniert. Das Feld hängt vom radialen Abstand ab, während die Zylinderlänge eine Berechnungswahl ist.
:::
::::

:::esempio{titolo="Beiträge von Mantel- und Grundflächen"}
Für einen Draht mit $\lambda_q=1\,\mathrm{nC/m}$ und $r=0{,}10\,\mathrm{m}$ wird $E\simeq180\,\mathrm{N/C}$. Die Verdoppelung $r$ bei gleichen $L$ hinterlässt die gleiche beiliegende Ladung und verdoppelt die Fläche der gebogenen Seite. Das Feld fällt um die Hälfte auf etwa $90\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 linee="-2.4,-1.12 2.4,-1.12 2.4,1.12 -2.4,1.12 -2.4,-1.12" segmenti="-3.12,0,3.12,0;0,-1.12,0,0;-2.4,-1.46,2.4,-1.46" vettori="-1.5,1.13,-1.5,1.71,E;1.2,-1.13,1.2,-1.72,E;0.85,0.24,0.85,0.84,E" etichette="-0.32,-0.59,r;-0.04,-1.6,L;2.58,-0.13,filo" xmin=-3.5 xmax=3.75 ymin=-1.95 ymax=1.95 titolo="Achsenschnitt des Gaußschen Zylinders. Das Feld durchsetzt den Mantel und verläuft tangential zu den beiden Stirnflächen."}

:::

:::esempio{titolo="Konstanter Fluss bei veränderlichem Radius"}
Ein Draht mit $\lambda_q=2{,}0\,\mathrm{nC/m}$ durchquert zwei lange Koaxialzylinder $0{,}50\,\mathrm{m}$, $0{,}20\,\mathrm{m}$ und $0{,}40\,\mathrm{m}$ Strahlen. Jeder enthält $1{,}0\,\mathrm{nC}$, also ist der Fluss der gleiche,
$$
\Phi_E=\frac{10^{-9}}{8{,}85\cdot10^{-12}}\,\mathrm{N\,m^2/C}\simeq113\,\mathrm{N\,m^2/C}.
$$
Die Bereiche der Umhänge sind $0{,}628\,\mathrm{m^2}$ und $1{,}26\,\mathrm{m^2}$, also ist das Feld $180\,\mathrm{N/C}$ auf der ersten und $90\,\mathrm{N/C}$ auf der zweiten.
:::

:::osservazione
Das Feld des Drahtes sinkt mit $\dfrac{1}{r}$. Die einer Punktladung oder einer sphärischen Verteilung sinkt mit $\dfrac{1}{r^2}$. Wenn die beiden Größen bei $r=r_0$, bei $r=2r_0$ übereinstimmen, gibt der Draht die Hälfte des Anfangswertes und die Kugel ein Viertel an.

::grafico{f="1/x;1/(x^2)" xmin=0.2 xmax=3 ymin=0 ymax=3 punti="1,1,pieno;2,0.5,pieno;2,0.25,pieno" nomi="r/r₀,E/E₀" legenda="\dfrac{1}{r};\dfrac{1}{r^2}" titolo="Beträge, normiert auf den Wert $E_0$ bei $r=r_0$. Die langsamer fallende Kurve gehört zum Draht, $\dfrac{1}{r}$."}

:::

## Geladene Ebene und zwei Kondensatorplatten

::::teorema{#piano titolo="Feld einer gleichmäßig geladenen unendlich ausgedehnten Ebene"}
Für eine unbestimmte Ebene der gleichmäßigen Oberflächendichte $\sigma_q$ ist das Feld senkrecht zur Ebene und hat das gleiche Modul auf beiden Seiten. Das Formular ist
$$
E=\frac{|\sigma_q|}{2\varepsilon_0}.
$$
Mit $\sigma_q>0$ zeigen die Felder weg vom Flugzeug. Mit $\sigma_q<0$ zeigen sie darauf hin. Die Größe dieses Modells ist unabhängig von der Entfernung von der Ebene.

:::dimostrazione
Verwenden Sie eine kurze zylindrische Gaußsche Oberfläche, die die Ebene durchquert. Die gleichen Endkappen haben eine Fläche von $A$ und sind parallel zur Ebene. Das Feld ist tangent auf der gebogenen Seite, so dass die gebogene Seite trägt keinen Fluss. Für positive Ladung, Fluss Blätter durch beide Kappen und die Summe ist $2EA$. Die beiliegende Ladung beträgt $\sigma_qA$, also $2EA=\dfrac{\sigma_q A}{\varepsilon_0}$. Bei negativer Ladung haben beide Kappen einen Fluss nach innen, und die Feldstärke verwendet $|\sigma_q|$.
:::
::::

:::esempio{titolo="Oberfläche eines kurzen Zylinders"}
Der Plan hat $\sigma_q=8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$. Die Formel gibt $E=500\,\mathrm{N/C}$ auf jeder Seite. Mit Flächenbasis $0{,}10\,\mathrm{m^2}$ ist der aus jeder Basis abgeleitete Fluss $50\,\mathrm{N\,m^2/C}$ und der geschlossene Fluss $100\,\mathrm{N\,m^2/C}$.

::grafico{assi=0 uguale=1 linee="-2.55,0 2.55,0;-1.15,-0.65 1.15,-0.65 1.15,0.65 -1.15,0.65 -1.15,-0.65" vettori="-0.42,0.68,-0.42,1.48,E;0.42,-0.68,0.42,-1.48,E" etichette="-1.99,0.18,+σ;0.34,0.78,A;-0.5,-0.82,A" xmin=-2.85 xmax=2.85 ymin=-1.65 ymax=1.65 titolo="Die geladene Ebene schneidet den Gaußschen Zylinder. Beide Stirnflächen liefern denselben nach außen gerichteten Fluss."}

:::

:::teorema{#due-piani titolo="Feld zwischen entgegengesetzt geladenen Platten"}
Zwei unendliche parallele Ebenen von Dichten $+\sigma_q$ und $-\sigma_q$, mit $\sigma_q>0$, erzeugen ein Nullfeld außen und ein homogenes Feld innen durch Überlagerung. Zwischen den Ebenen weist jeder Beitrag von der positiven Ebene zur negativen Ebene auf und hat die Magnitude $\dfrac{\sigma_q}{2\varepsilon_0}$. Daher gilt
$$
E_{\mathrm{int}}=\frac{\sigma_q}{\varepsilon_0}.
$$
In den Regionen außerhalb sind die beiden Größen gleich und ihre Richtungen sind entgegengesetzt. Für endliche Platten ist das Ergebnis eine gute Annäherung in der zentralen Region, wenn ihre Trennung viel kleiner ist als ihre Quermaße.
:::

:::esempio{titolo="Feld entlang der Senkrechten zu den Platten"}
Zwei Kondensatorplatten mit einer Dichte von $+8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$ und $-8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$ sind $2\,\mathrm{cm}$ entfernt. Zwischen den Platten trägt jede Ebene $500\,\mathrm{N/C}$ in die gleiche Richtung bei, also $E_{\mathrm{int}}=\dfrac{\sigma_q}{\varepsilon_0}=1000\,\mathrm{N/C}$. Draußen haben die beiden Beiträge von $500\,\mathrm{N/C}$ entgegengesetzte Richtungen und das Feld ist Null.

::grafico{f="abs(x)<=1?1000:0" xmin=-3 xmax=3 ymin=0 ymax=1500 punti="0,1000,pieno" segmenti="-1,0,-1,1400;1,0,1,1400" etichette="-1.0,1450,+σ;1.0,1450,−σ" nomi="x,E" legenda="E" titolo="Feldstärkebetrag in $\mathrm{N/C}$ entlang der $x$-Achse (in $\mathrm{cm}$) senkrecht zu den Platten bei $x=-1\,\mathrm{cm}$ ($+\sigma_q$) und $x=1\,\mathrm{cm}$ ($-\sigma_q$)."}

:::

:::attenzione
Wenn die beiden Platten die gleiche Dichte $+\sigma_q$ haben, ergibt die Überlagerung das entgegengesetzte Ergebnis: zwischen den Ebenen haben die beiden Felder entgegengesetzte Richtungen und stornieren, außerhalb haben sie die gleiche Richtung und fügen hinzu. Mit $\sigma_q=8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$ ist das Feld zwischen den Stockwerken null und aus ist $1000\,\mathrm{N/C}$ von beiden Seiten wert.
:::

## Leiter im elektrostatischen Gleichgewicht

:::teorema{#conduttore titolo="Feld im Metall und unmittelbar außerhalb"}
Das elektrische Feld im Material eines Leiters im elektrostatischen Gleichgewicht ist Null. Ein internes Feld würde eine Kraft auf die mobilen Ladungen ausüben und sie in Bewegung setzen. Eine voll in Metall eingetauchte Gaußoberfläche hat somit keinen Fluss. Jede überschüssige Ladung liegt auf den Oberflächen.

Unmittelbar außerhalb des Metalls steht das elektrische Feld senkrecht auf der Oberfläche. Eine tangentiale Komponente würde Ladungen entlang der Oberfläche bewegen. Betrachtet man eine kleine zylindrische Gaußfläche, die die Grenzfläche schneidet, so ist der Fluss durch die innere Grundfläche null. Geht die Höhe des Zylinders gegen null, wird der Beitrag der Mantelfläche vernachlässigbar. Bezeichnen $\sigma_q$ die lokale Flächenladungsdichte und $A$ den Flächeninhalt der äußeren Grundfläche, so gilt
$$
E_{n,\mathrm{est}}A=\frac{\sigma_q A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_{n,\mathrm{est}}=\frac{\sigma_q}{\varepsilon_0}.
$$
Für eine isolierte geladene leitende Kugel geht die Feldstärke von Null gerade innen bis $\dfrac{|Q|}{4\pi\varepsilon_0R^2}$ gerade außen. Hier liegt die Ladung auf der Oberfläche und die beiden einseitigen Grenzen unterscheiden sich.
:::

:::esempio{titolo="Induzierte Ladung an der Wand eines Hohlraums"}
Ein geschlossener Hohlraum im Inneren eines Leiters enthält eine Punktladung $+3\,\mathrm{nC}$. Eine geschlossene Oberfläche, die im Metall um den Hohlraum gezogen wird, hat Nullstrom, weil sie dort liegt, wo $\vec E=0$ liegt. Die Punktladung und die Ladung, die an der Innenwand induziert wird, müssen daher auf Null summieren. Die Innenwand trägt insgesamt $-3\,\mathrm{nC}$. War der Leiter neutral, liegt insgesamt $+3\,\mathrm{nC}$ auf seiner Außenfläche.

Ohne Ladung in der Kavität ist die gesamte Innenwand gleich groß. Die elektrostatische Lösung mit dieser Grenze hat konstantes Potential in der gesamten Kavität, so dass ihr elektrisches Feld Null ist.
:::

:::esempio{titolo="Feld unmittelbar außerhalb eines Leiters"}
Ein Leiter hat an einem Punkt der Oberfläche die Dichte $\sigma_q=8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$. Nur außerhalb ist das Feld senkrecht zur Oberfläche und gleich $\dfrac{\sigma_q}{\varepsilon_0}=1000\,\mathrm{N/C}$. Eine unendliche Isolierebene mit gleicher Dichte erzeugt $\dfrac{\sigma_q}{2\varepsilon_0}=500\,\mathrm{N/C}$ auf jeder Seite.
:::

:::osservazione
Der doppelte Wert gegenüber der Isolierebene wird durch Überlagerung erklärt. Die Ladung in der Nähe des Punktes erzeugt $\dfrac{\sigma_q}{2\varepsilon_0}$ außen außerhalb des Metalls und $\dfrac{\sigma_q}{2\varepsilon_0}$ innen innen. Alle anderen Ladungen produzieren $\dfrac{\sigma_q}{2\varepsilon_0}$ nach außen und innen. In den beiden Beiträgen absagen, außerhalb sie hinzufügen.
:::

:::esempio{titolo="Leitende Schale mit einer Ladung im Hohlraum"}
Eine neutrale Leithülle mit innerem Radius von $0{,}10\,\mathrm{m}$ und äußerem Radius von $0{,}15\,\mathrm{m}$, hat in der Mitte der Höhle eine Ladung von $+3\,\mathrm{nC}$. Die Innenwand trägt $-3\,\mathrm{nC}$ und die Außenfläche $+3\,\mathrm{nC}$. Aus der Schale hat die Verteilung sphärische Symmetrie und eine Gaußische Kugel im Radius $0{,}30\,\mathrm{m}$ schließt die Nettoladung $(+3-3+3)\,\mathrm{nC}=+3\,\mathrm{nC}$ ein. Das Feld ist
$$
E=\frac{3\cdot10^{-9}}{4\pi\cdot8{,}85\cdot10^{-12}\cdot(0{,}30)^2}\,\mathrm{N/C}\simeq300\,\mathrm{N/C}.
$$
In Metall, zwischen $0{,}10\,\mathrm{m}$ und $0{,}15\,\mathrm{m}$, ist das Feld null.
:::

## Wann lässt sich aus dem Fluss das Feld bestimmen?

:::osservazione{#uso-simmetria titolo="Wahl der Gauß-Fläche"}
Gaußs' Gesetz gilt für jede geschlossene Fläche. Um das Feld in der Gleichung zu isolieren, muss die Symmetrie der Ladungsverteilung den normalen Bestandteil an Teilen der Oberfläche bestimmen. Auf einer konzentrischen Kugel $E_r$ ist konstant. Auf einem Zylinder um den Draht ist er auf der gebogenen Seite konstant und auf den Kappen Null. Für eine Pillenbox, die eine geladene Ebene überquert, ist die normale Komponente konstant auf den Kappen und Null auf der gebogenen Seite.

Eine Punktladung vom Zentrum einer Gaußschen Kugel in einen anderen Punkt innerhalb zu verschieben, lässt die beiliegende Ladung unverändert. Das Feld, das der Ladung näher kommt, wird stärker, und die Richtungen sind nicht mehr alle radial relativ zum Zentrum der Kugel. Die Verteilung des Gesamtstroms nach dem Gebiet gibt die durchschnittliche normale Komponente, während die Suche nach dem Feld an einem einzelnen Punkt erfordert Coulombs Gesetz.
:::

:::esempio{titolo="Verschwindender Fluss bei einem Feld ungleich null"}
Zwei Ladungen $+2\,\mathrm{nC}$ und $-2\,\mathrm{nC}$ nicht weit $0{,}10\,\mathrm{m}$ Und beide sind von einer Kugel umgeben. Die Nettoladung ist Null, also ist der Gesamtfluss Null. In der Mitte zwischen den Ladungen ist das Feld nicht Null. Jede Ladung ist abbiegen $0{,}050\,\mathrm{m}$ und die beiden Beiträge haben die gleiche Richtung, von der positiven zu der negativen, also
$$
E=2\cdot\frac{2\cdot10^{-9}}{4\pi\cdot8{,}85\cdot10^{-12}\cdot(0{,}050)^2}\,\mathrm{N/C}\simeq1{,}4\cdot10^{4}\,\mathrm{N/C}.
$$
Gauß' Gesetz erlaubt uns nicht, dieses Feld zu finden, weil die Verteilung keine Symmetrie hat, die die normale Komponente auf einer Oberfläche konstant macht.
:::
