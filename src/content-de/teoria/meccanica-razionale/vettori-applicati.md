---
titolo: "Gebundene Vektoren, Momente und Kräftesysteme"
sommario: "Moment eines gebundenen Vektors bezüglich eines Punkts und einer Achse, skalare Invariante, Reduktion auf die Zentralachse, Satz von Varignon, Mittelpunkt paralleler Vektoren und Streckenlasten auf einem Stab."
---

## Gebundene Vektoren und Moment bezüglich eines Bezugspunkts

:::definizione{#vettore-applicato titolo="Gebundener Vektor und Wirkungslinie"}
Eine Kraft ist durch ihren Betrag, ihre Richtung, ihren Richtungssinn und den Punkt am Körper bestimmt, an dem sie angreift. Man stellt sie daher als Paar $(P, \vec{v})$ aus einem Punkt $P$ des Raums und einem Vektor $\vec{v}$ dar. Ein solches Paar heißt **gebundener Vektor**, der Punkt $P$ heißt **Angriffspunkt**. Die **Wirkungslinie** von $(P, \vec{v})$ ist für $\vec{v} \neq \vec{0}$ die Gerade durch $P$, die parallel zu $\vec{v}$ verläuft.

Der feste Rahmen ist $(O; x, y, z)$ mit Einheitsvektoren $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$; die Position eines Punktes $P$ wird als Differenz der Punkte $P - O$ geschrieben. Wenn das Problem planar ist, arbeitet man in der Ebene $Oxy$, mit $x$ horizontal nach rechts, $y$ vertikal nach oben und $z$ kommen aus der Seite. Ein **Angewandtes Vektorsystem** ist eine fertige Einheit $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$. Kräfte, Bindungen und die elementare Momenta der Punkte eines Körpers sind alle Systeme der angewandten Vektoren, daher werden die Ergebnisse dieses Kapitels in der gesamten analytischen Mechanik verwendet, von der Statik der Systeme bis zu den Grundgleichungen der Dynamik.
:::

:::richiamo{titolo="Kreuzprodukt und Spatprodukt"}
Das Kreuzprodukt $\vec{u} \wedge \vec{w}$ von zwei Vektoren, die den Winkel $\varphi$ bilden, ist orthogonal zu beiden, hat den Betrag $|\vec{u}|\,|\vec{w}|\sin\varphi$ und die Orientierung durch die rechte Regel gegeben; es verschwindet, wenn und nur, wenn die beiden Vektoren parallel sind, erfüllt es $\vec{w} \wedge \vec{u} = -\,\vec{u} \wedge \vec{w}$ und es ist distributiv in Bezug auf die Addition. Das skalare Dreifachprodukt $\vec{u} \wedge \vec{w} \cdot \vec{t}$ verschwindet, wenn und nur, wenn die drei Vektoren koplanar sind, und insbesondere, wenn zwei von ihnen parallel sind. Die Vektor-Dreifach-Produkt-Identität hält auch,
$$
\vec{u} \wedge (\vec{w} \wedge \vec{t}) = (\vec{u} \cdot \vec{t})\,\vec{w} - (\vec{u} \cdot \vec{w})\,\vec{t} .
$$
Siehe das Thema Vektoren im Raum in Linear Algebra.
:::

:::definizione{#momento-polare titolo="Moment bezüglich eines Punkts"}
Das Moment misst die Tendenz eines angewandten Vektors, eine Rotation um einen Punkt zu erzeugen. $(P, \vec{v})$ sei ein angewandter Vektor und $O$ sei ein Punkt, genannt **pole**. Der **torque** von $(P, \vec{v})$ ist etwa $O$ der Vektor
$$
\vec{M}_O = (P - O) \wedge \vec{v} .
$$
Bei einer Kraft, die in $\mathrm{N}$ und $\mathrm{m}$ gemessen wird, wird das Moment in $\mathrm{N\,m}$ gemessen. In der Ebene $Oxy$ ist das Moment parallel zu $\hat{k}$, wodurch es auf die Zahl $M_O$ reduziert, die durch $\vec{M}_O = M_O\,\hat{k}$ definiert ist, und aus dem Kreuzprodukt in Komponenten erhält man
$$
M_O = (x_P - x_O)\,v_y - (y_P - y_O)\,v_x .
$$
Die Zahl $M_O$ ist positiv, wenn der Vektor eine Gegendrehung gegen den Uhrzeigersinn um $O$ erzeugt. Für $P - O = a\,(2\hat{\imath} + \hat{\jmath})$ und $\vec{v} = v\,(\hat{\imath} - \hat{\jmath})$ erhält man $M_O = a v\,[2 \cdot (-1) - 1 \cdot 1] = -3\,a v$, daher neigt die Rotation im Uhrzeigersinn.
:::

::::teorema{#momento-e-braccio titolo="Moment und Hebelarm"}
$(P, \vec{v})$ sei ein angewandter Vektor mit $\vec{v} \neq \vec{0}$ und $b$ sei der Abstand des Pols $O$ zur Wirkungslinie, genannt **arm**. Dann gilt
$$
|\vec{M}_O| = |\vec{v}|\,b ,
$$
und der Moment bleibt gleich, wenn der Angriffspunkt an einen anderen Punkt der Wirkungslinie verschoben wird. Insbesondere $\vec{M}_O = \vec{0}$, wenn und nur, wenn die Wirkungslinie $O$ durchläuft. Das Theorem dient dazu, den Moment ohne Komponenten zu berechnen, indem der Arm auf der Zeichnung gemessen wird, und die Vektoren, deren Moment um den gewählten Pol verschwindet, sofort zu erkennen. Für den angewandten Vektor der Definition des Moments hat man $|\vec{v}| = v\sqrt{2}$, daher
$$
b = \frac{3\,a v}{v\sqrt{2}} = \frac{3\sqrt{2}}{2}\,a .
$$

::struttura{nodi="O,0,0;P,4,2;H,3,3" forze="5.2 0.8,1.2,-1.2,v" tratteggi="2.5,3.5 5.5,0.5;0,0 3,3" etichette="1.2,1.85,b" punti="0,0;4,2;3,3" titolo="Der Hebelarm $b$ ist der Abstand des Bezugspunkts $O$ von der Wirkungslinie von $\vec{v}$, gemessen entlang der Senkrechten $OH$"}

:::dimostrazione
$H$ sei der Fuß des senkrechten von $O$ auf die Wirkungslinie gezogenen, so dass $|H - O| = b$. Der Vektor $P - H$ ist parallel zu $\vec{v}$, also $(P - H) \wedge \vec{v} = \vec{0}$ und durch die Verteilungseigenschaft
$$
\vec{M}_O = \big[ (H - O) + (P - H) \big] \wedge \vec{v} = (H - O) \wedge \vec{v} .
$$
Die Vektoren $H - O$ und $\vec{v}$ sind orthogonal, daher entspricht die Größe ihres Kreuzprodukts $b\,|\vec{v}|$. Der letzte Ausdruck hängt vom Angriffspunkt nur durch die Wirkungslinie ab, die $H$ bestimmt; daher geben alle Punkte der Wirkungslinie denselben Moment an. Schließlich verschwindet seit $|\vec{v}| \neq 0$ das Produkt $b\,|\vec{v}|$, wenn und nur wenn $b = 0$, d.h. wenn $O$ zur Wirkungslinie gehört.
:::
::::

## Moment bezüglich einer Achse

:::definizione{#momento-assiale titolo="Achsmoment"}
Bei Problemen mit einer festen Drehachse ist nur der Bestandteil des Moments entlang dieser Achse von Interesse. $r$ eine orientierte Linie sein, $\hat{u}$ sein und $A$ einen Punkt von $r$ sein lassen. Der **axiale Moment** des angewandten Vektors $(P, \vec{v})$ ist ungefähr $r$ die Zahl
$$
M_r = \hat{u} \cdot \vec{M}_A = \hat{u} \cdot (P - A) \wedge \vec{v} ,
$$
Das ist die Komponente entlang $\hat{u}$ des Moments, berechnet um einen Punkt der Achse. Das axiale Moment um die $z$ Achse fällt daher mit dem dritten Bauteil von $\vec{M}_O$ zusammen. Für $P - O = a\,(\hat{\imath} + \hat{\jmath})$ und $\vec{v} = F\,(2\hat{\imath} - \hat{\jmath} + 2\hat{k})$ erhält man $\vec{M}_O = a F\,(2\hat{\imath} - 2\hat{\jmath} - 3\hat{k})$, also $M_z = -3\,a F$. Das axiale Moment ist die in der Bewegungsgleichung eines starren Körpers mit einer festen Achse erscheinende Menge, die im Thema der starren Körperdynamik behandelt wird.

::struttura{frecce="0,0,-1.0,-0.72,x;0,0,2,0,y;0,0,0,2,z" punti="-0.7,-0.504,P" tratteggi="0,0 -0.7,-0.504" forze="0.5 -0.504,1.2,0,v" reazioni="0 1.8,0,1.2,M_O" etichette="0.14,-0.32,O" riferimento=0 titolo="Der Vektor $\vec{v} = v\,\hat{\jmath}$ mit Angriffspunkt $P - O = a\,\hat{\imath}$ hat das Moment $\vec{M}_O = a v\,\hat{k}$ und damit das Achsmoment $M_z = a v$"}

:::

::::teorema{#momento-assiale-indipendente titolo="Unabhängigkeit des Achsmoments von der Wahl des Achsenpunkts"}
Das axiale Moment $M_r$ hängt nicht von dem Punkt $A$ ab, der von der Achse $r$ gewählt wird. Die Definition ist daher gut gestellt, und in Berechnungen nimmt man als Pol den Punkt der Achse, der die Berechnung so kurz wie möglich macht, zum Beispiel den Fuß des senkrechten aus $P$ gezogenen.

:::dimostrazione
$A$ und $A'$ sollen zwei Punkte von $r$ sein. Aus der Zersetzung $P - A' = (P - A) + (A - A')$ und aus der Vertriebseigenschaft des kreuzseitigen Erzeugnisses ergibt sich, daß
$$
\vec{M}_{A'} = \vec{M}_A + (A - A') \wedge \vec{v} ,
$$
und das skalare Produkt mit $\hat{u}$ erhält man
$$
\hat{u} \cdot \vec{M}_{A'} = \hat{u} \cdot \vec{M}_A + \hat{u} \wedge (A - A') \cdot \vec{v} .
$$
Der Vektor $A - A'$ ist parallel zu $\hat{u}$, da $A$ und $A'$ beide zu $r$ gehören; daher verschwindet das skalare Dreifachprodukt auf der rechten Seite und die beiden axialen Momente stimmen überein.
:::
::::

:::attenzione
Ein Null-Axialmoment gibt keine Informationen über den Moment in Bezug auf die Punkte der Achse. Für den angewandten Vektor $(P, \vec{v})$ mit $P - O = a\,(\hat{\imath} + \hat{\jmath} + \hat{k})$ und $\vec{v} = F\,(\hat{\imath} - \hat{\jmath})$ erhält man $\vec{M}_O = a F\,(\hat{\imath} + \hat{\jmath} - 2\hat{k})$, was sich vom Nullvektor unterscheidet, während das axiale Moment um die Linie durch $O$ mit Unitvektor $\hat{u} = \dfrac{\hat{\imath} + \hat{\jmath} + \hat{k}}{\sqrt{3}}$ gleich ist
$$
M_r = \frac{a F\,(1 + 1 - 2)}{\sqrt{3}} = 0 .
$$
Das axiale Moment verschwindet, weil die Wirkungslinie und die Achse koplanar sind, da $P$ zur Achse gehört.
:::

## Resultierende, resultierendes Moment und skalare Invariante

:::definizione{#risultante-momento-risultante titolo="Resultierende und resultierendes Moment"}
In Anbetracht des Systems der angewandten Vektoren $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$ ist das **resultante**die Summe der Vektoren und das**resultante Moment** um den Pol $O$ die Summe der Momente:
$$
\vec{R} = \sum_{i=1}^{n} \vec{v}_i ,
\qquad
\vec{M}_O = \sum_{i=1}^{n} (P_i - O) \wedge \vec{v}_i .
$$
Das Ergebnis ist ein freier Vektor, weil er nur von den Vektoren $\vec{v}_i$ und nicht von den Angriffspunkten abhängt; der resultierende Moment hingegen hängt vom Pol ab. Diese beiden Größen sind die einzigen, die in den Gleichgewichtsbedingungen der Statik und der Dynamik erscheinen, daher zwei Systeme mit den gleichen $\vec{R}$ und $\vec{M}_O$ die gleichen Auswirkungen auf einen starren Körper.
:::

::::teorema{#cambiamento-di-polo titolo="Formel für den Wechsel des Bezugspunkts"}
Für jedes Paar Pol $O$ und $O'$ hat man
$$
\vec{M}_{O'} = \vec{M}_O + (O - O') \wedge \vec{R} .
$$
Einmal $\vec{R}$ und der Moment um einen Pol bekannt sind, der Moment um jeden anderen Pol wird daher mit einem einzigen Kreuzprodukt erhalten, ohne die Summe über alle Vektoren des Systems zu wiederholen. Wenn $\vec{R} = \vec{0}$, der resultierende Moment ist der gleiche für alle Pole.

:::dimostrazione
Für jeden Index $i$ hat man $P_i - O' = (P_i - O) + (O - O')$. Aus der Vertriebseigenschaft des kreuzseitigen Erzeugnisses ergibt sich, dass
$$
\begin{aligned}
\vec{M}_{O'} &= \sum_{i=1}^{n} \big[ (P_i - O) + (O - O') \big] \wedge \vec{v}_i \\[6pt]
&= \sum_{i=1}^{n} (P_i - O) \wedge \vec{v}_i + (O - O') \wedge \sum_{i=1}^{n} \vec{v}_i \\[6pt]
&= \vec{M}_O + (O - O') \wedge \vec{R} .
\end{aligned}
$$
:::
::::

::::teorema{#invariante-scalare titolo="Skalare Invariante"}
Die Zahl
$$
I = \vec{R} \cdot \vec{M}_O
$$
nicht vom Pol $O$ abhängt und es heißt **invariant skalieren** des Systems oder unveränderte Trinom. Die Invariante dient dazu, sofort zu erkennen, ob ein System auf einen einzelnen angewandten Vektor reduziert werden kann, da die Reduktion möglich ist, wenn $\vec{R} \neq \vec{0}$, wenn und nur wenn $I = 0$.

:::dimostrazione
Aus der Änderung der Polformel folgt, dass
$$
\vec{R} \cdot \vec{M}_{O'} = \vec{R} \cdot \vec{M}_O + \vec{R} \cdot (O - O') \wedge \vec{R} .
$$
Das skalare Dreifachprodukt auf der rechten Seite enthält den Vektor $\vec{R}$ zweimal, daher verschwindet es; daher $\vec{R} \cdot \vec{M}_{O'} = \vec{R} \cdot \vec{M}_O$.
:::
::::

:::osservazione{#invariante-sistemi-piani titolo="Ebene Systeme und Systeme paralleler Vektoren"}
Wenn alle Punkte $P_i$ zur Ebene $Oxy$ gehören und alle Vektoren $\vec{v}_i$ parallel zu dieser Ebene sind, dann ist $\vec{R}$ parallel zur Ebene und $\vec{M}_O$ parallel zu $\hat{k}$, also $I = 0$. Das gleiche gilt für ein Vektorsystem, das alle parallel zu einem $\hat{u}$-Vers verläuft: Das Ergebnis ist parallel zu $\hat{u}$ und jedes Mal $(P_i - O) \wedge \vec{v}_i$ ist orthogonal bei $\hat{u}$, also ist es auch $\vec{M}_O$ und das Produkt ist $\vec{R} \cdot \vec{M}_O$ null. In beiden Fällen, wenn $\vec{R} \neq \vec{0}$, ist das System gleich einem einzelnen angewandten Vektor.
:::

## Kräftepaare

:::definizione{#coppia titolo="Paar gebundener Vektoren"}
Ein **Paar**ist ein System, das aus zwei Vektoren besteht, die $(A, \vec{v})$ und $(B, -\vec{v})$ mit $\vec{v} \neq \vec{0}$ und parallelen und getrennten Wirkrechten einsetzen; der Abstand $d$ zwischen den beiden Geraden ist der**Arm des Drehmoments**. Das Ergebnis eines Paares verschwindet, daher neigt ein Paar dazu, eine Rotation zu produzieren, ohne eine Verschiebung zu produzieren. In einem Bauwerk oder in einem mechanischen System wird allein in seinem Moment $\mathcal{M}$ ein aufgetragenes konzentriertes Paar angezeigt.
:::

::::teorema{#momento-di-una-coppia titolo="Moment eines Kräftepaars"}
Der Moment eines Paares ist bei jedem Bezugspunkt gleich und wird von
$$
\vec{M} = (A - B) \wedge \vec{v} ,
$$
mit dem Betrag $|\vec{v}|\,d$ und der Richtung orthogonal zur Ebene der beiden Wirkungslinien. Ein Paar wird dann von seiner Zeit an vollständig identifiziert, und zwei Paare mit der gleichen Zeit sind gleich, unabhängig von den Armen und Intensitäten. In einer Zeichnung wird ein Paar durch einen gebogenen Pfeil dargestellt, positiv gegen den Uhrzeigersinn, wenn der Moment parallel zu $\hat{k}$ ist und die gleiche Ausrichtung hat.

::struttura{nodi="A,0,0;B,2,0" forze="A,0,-1,v;B,0,1,v" coppie="1 0.6,1,ℳ" quote="A,B,d,1.4" tratteggi="0,-1.2 0,1.4;2,-1.2 2,1.4" punti="0,0;2,0" titolo="Kräftepaar mit Hebelarm $d$. Die Resultierende ist null und das Moment beträgt bezüglich jedes Punkts $|\vec{v}|\,d$"}

:::dimostrazione
Das Ergebnis des Paares ist $\vec{v} - \vec{v} = \vec{0}$, daher durch die Änderung der Polformel ist der resultierende Moment für jeden Pol gleich. Es wird dann etwa $B$ berechnet: der Vektor, der bei $B$ angewendet wird, hat Nullmoment ungefähr $B$, während $(A, \vec{v})$ Moment $(A - B) \wedge \vec{v}$ hat. Durch den Satz auf dem Moment und dem Arm ist die Größe dieses Moments das Produkt von $|\vec{v}|$ durch den Abstand von $B$ von der Wirkungslinie von $(A, \vec{v})$, das ist $|\vec{v}|\,d$. Die Richtung ist orthogonal bis $A - B$ und $\vec{v}$, also zur Ebene, die die beiden Wirkungslinien enthält.
:::
::::

## Äquivalente Systeme, Versetzung und Reduktion

:::definizione{#sistemi-equivalenti titolo="Äquivalente Systeme"}
Zwei Systeme von angewandten Vektoren sind **äquivalent**, wenn sie das gleiche Ergebnis und das gleiche Ergebnis Moment um einen Pol $O$ haben:
$$
\begin{cases}
\vec{R}' = \vec{R} \\[4pt]
\vec{M}'_O = \vec{M}_O
\end{cases}
$$
Ein System, das dem leeren System entspricht, das heißt mit $\vec{R} = \vec{0}$ und $\vec{M}_O = \vec{0}$, wird als **ausgewogen** bezeichnet. Da die Grundgleichungen die Kräfte nur durch $\vec{R}$ und $\vec{M}_O$ enthalten, erzeugen zwei gleichwertige Systeme auf demselben starren Körper die gleichen Zwangskräfte und die gleiche Bewegung; ein kompliziertes System kann daher durch ein einfacheres gleichwertiges System ersetzt werden.
:::

:::teorema{#equivalenza-ogni-polo titolo="Äquivalenz bezüglich jedes Bezugspunkts"}
Wenn zwei Systeme den gleichen resultierenden und den gleichen resultierenden Moment um einen Pol $O$ haben, dann haben sie den gleichen resultierenden Moment um jeden anderen Pol $O'$. Die Gleichwertigkeit kann daher mit dem bequemsten Pol, z.B. am Angriffspunkt eines der Vektoren, überprüft werden. Das Ergebnis folgt, indem die Änderung der Polformel auf die beiden Systeme angewendet und die Gleichen $\vec{R}' = \vec{R}$ und $\vec{M}'_O = \vec{M}_O$ ersetzt wird.
:::

::::teorema{#trasporto titolo="Verschieben und Versetzen eines gebundenen Vektors"}
$(P, \vec{v})$ sei ein angewandter Vektor.

- Schieben: Für jeden Punkt $P'$ der Wirkungslinie entspricht das System, das durch $(P', \vec{v})$ gebildet wird, dem durch $(P, \vec{v})$ gebildeten System.
- Übertragung: Für jeden Punkt $Q$ entspricht das System, das durch $(P, \vec{v})$ gebildet wird, dem System, das durch $(Q, \vec{v})$ und durch das Paar von Momenten gebildet wird
$$
\mathcal{\vec{M}}_t = (P - Q) \wedge \vec{v} ,
$$
Das ist der Moment von $(P, \vec{v})$ über die Ankunftspunkt $Q$.

Die Übertragung dient dazu, alle Vektoren eines Systems an einen für allemal gewählten Punkt zu bringen und so ein gleichwertiges System zu erhalten, das aus einem einzigen angewandten Vektor und einem einzelnen Paar besteht.

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="P,0,-1.2,v" quote="Q,P,ℓ" titolo="Der Vektor $\vec{v}$ mit Angriffspunkt $P$"}

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="Q,0,-1.2,v" coppie="Q,-1,ℳ_t" quote="Q,P,ℓ" titolo="Das äquivalente System in $Q$ besteht aus demselben Vektor und einem Kräftepaar mit Versetzungsmoment $-\ell\,|\vec{v}|\,\hat{k}$"}

:::dimostrazione
In beiden Fällen beträgt das Ergebnis $\vec{v}$. Im Schieben bleibt der Moment etwa jeder Pol gleich, durch das Theorem im Moment und den Arm. Bei der Übertragung werden die Momente etwa $Q$ verglichen: das Anfangssystem hat Moment $(P - Q) \wedge \vec{v}$, während im Endsystem der bei $Q$ angewandte Vektor Nullmoment etwa $Q$ hat und das Paar Moment $\mathcal{\vec{M}}_t = (P - Q) \wedge \vec{v}$ hat, ungefähr jeden Pol. Die beiden Systeme haben somit das gleiche Ergebnis und sind zum gleichen Zeitpunkt wie $Q$, also gleichwertig.
:::
::::

::::teorema{#riduzione titolo="Reduktion eines Systems gebundener Vektoren"}
Jedes System von angewandten Vektoren mit dem Ergebnis $\vec{R}$ und dem resultierenden Moment $\vec{M}_O$ entspricht dem System, das durch den einzelnen angewandten Vektor $(O, \vec{R})$ und durch ein paar Moment $\vec{M}_O$ gebildet wird. Vier Fälle treten auf.

- $\vec{R} = \vec{0}$ und $\vec{M}_O = \vec{0}$: Das System ist ausgewogen.
- $\vec{R} = \vec{0}$ und $\vec{M}_O \neq \vec{0}$: Das System entspricht ein paar Momenten $\vec{M}_O$.
- $\vec{R} \neq \vec{0}$ und $I = 0$: Das System entspricht einem einzelnen angewandten Vektor, mit Vektor $\vec{R}$, der an einem Punkt der Zentralachse angewendet wird.
- $\vec{R} \neq \vec{0}$ und $I \neq 0$: Das System entspricht einem angewandten Vektor mit Vektor $\vec{R}$ und einem Paar, dessen Moment parallel zu $\vec{R}$ ist.

:::dimostrazione
Jeder Vektor $(P_i, \vec{v}_i)$ wird auf $O$ übertragen. Durch den Satz auf Transfer erhält man das System, das durch die Vektoren $(O, \vec{v}_i)$ und durch die Paare des Moments $(P_i - O) \wedge \vec{v}_i$ gebildet wird. Die Vektoren, die zu demselben Punkt $O$ angewendet werden, addieren sich zu $(O, \vec{R})$ und die Paare addieren sich zu einem paar Moment $\vec{M}_O$, da das Ergebnis und das Ergebnis additive Momente sind. Die ersten beiden Fälle folgen den Definitionen des ausgewogenen Systems und des Paars. Die beiden anderen folgen aus den Eigenschaften der Mittelachse.
:::
::::

## Zentralachse

:::definizione{#asse-centrale titolo="Zentralachse"}
Betrachten Sie ein System von angewandten Vektoren mit $\vec{R} \neq \vec{0}$. Die **zentrale Achse** ist die Menge der Punkte $Q$, über die das resultierende Moment parallel zum Ergebnis ist:
$$
\vec{M}_Q \wedge \vec{R} = \vec{0} .
$$
Die zentrale Achse bestimmt die Pole, über die die Reduktion des Systems die einfachste ist, und im Fall $I = 0$ ist sie die Wirkungslinie des einzelnen Vektors, der dem System entspricht.
:::

::::teorema{#equazione-asse-centrale titolo="Gleichung der Zentralachse und minimales Moment"}
Betrachten Sie ein System mit der Resultierenden $\vec{R} \neq \vec{0}$ und dem resultierenden Moment $\vec{M}_O$ und der Invarianten $I$. Die mittlere Achse ist die Linie parallel zu $\vec{R}$ der Gleichung
$$
Q - O = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2} + \lambda\,\vec{R} ,
\qquad \lambda \in \mathbb{R} ,
$$
und für jeden Punkt $Q$ der Mittelachse hat man
$$
\vec{M}_Q = \frac{I}{|\vec{R}|^2}\,\vec{R} ,
\qquad
|\vec{M}_Q| = \frac{|I|}{|\vec{R}|} .
$$
Das resultierende Moment um die Punkte der Zentralachse hat eine minimale Größe zwischen allen Polen. Insbesondere wenn $I = 0$ das Moment um die Punkte der Zentralachse verschwindet, ist das System dem einzelnen angewandten Vektor $(Q, \vec{R})$ mit $Q$ auf der Zentralachse gleichgestellt.

:::dimostrazione
Es stellt sich $\vec{r} = Q - O$. Durch die Änderung der Polformel hat man $\vec{M}_Q = \vec{M}_O + \vec{R} \wedge \vec{r}$. Auswahl
$$
\vec{r} = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2}
$$
und die Anwendung der Vektor-Dreifach-Produktidentität erhält man
$$
\vec{R} \wedge \vec{r} = \frac{\vec{R} \wedge (\vec{R} \wedge \vec{M}_O)}{|\vec{R}|^2} = \frac{(\vec{R} \cdot \vec{M}_O)\,\vec{R} - |\vec{R}|^2\,\vec{M}_O}{|\vec{R}|^2} = \frac{I}{|\vec{R}|^2}\,\vec{R} - \vec{M}_O ,
$$
$\vec{M}_Q = \dfrac{I}{|\vec{R}|^2}\,\vec{R}$, was parallel zu $\vec{R}$ liegt. Wenn man $\vec{r}$ einen Vektor $\lambda\,\vec{R}$ hinzufügt, ändert sich $\vec{M}_Q$ nicht mehr, da $\vec{R} \wedge \lambda\,\vec{R} = \vec{0}$; daher gehören alle Punkte der angegebenen Linie zur Zentralachse. Wenn $\vec{M}_{Q'}$ dagegen parallel zu $\vec{R}$ ist, ergibt sich aus der Invarianz von $I$, dass $\vec{M}_{Q'} = \dfrac{I}{|\vec{R}|^2}\,\vec{R} = \vec{M}_Q$, also $\vec{R} \wedge (Q - Q') = \vec{0}$ und $Q'$ auf der Linie durch $Q$ parallel zu $\vec{R}$ liegt. Was die Minimalität betrifft, so nimm einen beliebigen Pol $Q'$ und schreibe $\vec{M}_{Q'} = \vec{M}_Q + \vec{R} \wedge (Q - Q')$: der zweite Summand ist orthogonal bis $\vec{R}$ und der erste parallel zu $\vec{R}$, daher
$$
|\vec{M}_{Q'}|^2 = |\vec{M}_Q|^2 + |\vec{R} \wedge (Q - Q')|^2 \geq |\vec{M}_Q|^2 .
$$
:::
::::

:::esempio{titolo="Zwei windschiefe Vektoren"}
$(P_1, \vec{v}_1)$ mit $P_1 = O$ und $\vec{v}_1 = v\,\hat{\imath}$ und $(P_2, \vec{v}_2)$ mit $P_2 - O = h\,\hat{k}$ und $\vec{v}_2 = v\,\hat{\jmath}$. Die beiden Wirkungslinien sind schräg. Man erhält
$$
\vec{R} = v\,(\hat{\imath} + \hat{\jmath}) ,
\qquad
\vec{M}_O = h\,\hat{k} \wedge v\,\hat{\jmath} = -\,h v\,\hat{\imath} ,
\qquad
I = -\,h v^2 \neq 0 ,
$$
Das System entspricht daher nicht einem einzigen angewandten Vektor. Die zentrale Achse durchquert den Punkt
$$
Q - O = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2} = \frac{v\,(\hat{\imath} + \hat{\jmath}) \wedge (-\,h v\,\hat{\imath})}{2 v^2} = \frac{h}{2}\,\hat{k}
$$
und ist parallel zu $\hat{\imath} + \hat{\jmath}$; der Mindestmoment gleich
$$
\vec{M}_Q = \frac{I}{|\vec{R}|^2}\,\vec{R} = -\,\frac{h v}{2}\,(\hat{\imath} + \hat{\jmath}) ,
\qquad
|\vec{M}_Q| = \frac{\sqrt{2}}{2}\,h v .
$$

::struttura{frecce="0,0,-1,-0.72,x;0,0,2,0,y;0,0,0,2,z" forze="-0.6 -0.432,-0.6,-0.432,v_1;1.2 1.6,1.2,0,v_2" tratteggi="-0.8,1.376 1.2,-0.064" punti="0,0;0,1.6;0,0.8,Q,centro" etichette="0.16,-0.32,O;0.18,1.42,P_2;0.95,-0.5,asse centrale" riferimento=0 titolo="Die beiden windschiefen Vektoren und die zu $\vec{R}$ parallele Zentralachse durch $Q$ mit $Q - O = \dfrac{h}{2}\,\hat{k}$"}

:::

## Vektoren mit gemeinsamem Schnittpunkt und ebene Systeme

::::teorema{#teorema-di-varignon titolo="Satz von Varignon"}
$(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$ werden Vektoren angewandt, deren Wirkungslinien alle durch ein und denselben Punkt $K$ verlaufen und $\vec{R} \neq \vec{0}$ ihre Folge sein lassen. Dann für jeden Bezugspunkt $O$,
$$
\vec{M}_O = (K - O) \wedge \vec{R} ,
$$
das ist das resultierende Moment fällt mit dem Moment des resultierenden bei $K$ angewendeten zusammen, und das System entspricht dem einzelnen angewandten Vektor $(K, \vec{R})$. Daraus folgt, dass $I = 0$, und die Mittelachse ist die Linie durch $K$ parallel zu $\vec{R}$. Der bei weitem am häufigsten verwendete Fall ist der eines einzelnen Vektors, der in seine Komponenten zerlegt wird, der am gleichen Punkt angewendet wird, und dann ist der Moment des Vektors die Summe der Momente der Komponenten, die jeweils mit einem eigenen Arm berechnet werden.

:::dimostrazione
Durch Schieben wird jeder Vektor $(P_i, \vec{v}_i)$ auf den Punkt $K$ seiner eigenen Wirkungslinie gebracht, ohne dass sich der Moment ändert, also $(P_i - O) \wedge \vec{v}_i = (K - O) \wedge \vec{v}_i$. Zusammenfassung über $i$ und mit dem Vertriebsobjekt erhält man
$$
\vec{M}_O = \sum_{i=1}^{n} (K - O) \wedge \vec{v}_i = (K - O) \wedge \vec{R} .
$$
Der Moment um $K$ ist also Null und das System entspricht $(K, \vec{R})$. Schließlich $I = \vec{R} \cdot (K - O) \wedge \vec{R} = 0$, weil das skalare Dreifachprodukt $\vec{R}$ zweimal enthält.
:::
::::

:::teorema{#retta-d-azione-risultante titolo="Wirkungslinie der Resultierenden eines ebenen Systems"}
Betrachten Sie ein planares System, mit allen Punkten und allen Vektoren in der Ebene $Oxy$, und lassen Sie $\vec{R} = (R_x, R_y) \neq \vec{0}$. Da $I = 0$ entspricht das System dem einzelnen Vektor $\vec{R}$, der an einem beliebigen Punkt der Linie angewendet wird
$$
x\,R_y - y\,R_x = M_O ,
$$
e **Wirkungslinie der Resultierenden**, das parallel zu $\vec{R}$ und ist weit $\dfrac{|M_O|}{|\vec{R}|}$ von $O$. Die Gleichung wird dadurch erreicht, dass der Zeitpunkt der $\vec{R}$ angewendet in $(x, y)$ zu $O$ value $M_O$. Für vertikale Lasten, mit $R_x = 0$ und $R_y \neq 0$, ist die Wirkungslinie die vertikale Linie der Abscissa $x = \dfrac{M_O}{R_y}$.
:::

:::esempio{titolo="Drei Vektoren auf einer Platte"}
Auf einer rechteckigen Platte akt $\vec{v}_1 = F\,\hat{\imath}$ bei $O$, $\vec{v}_2 = -2F\,\hat{\jmath}$ bei den Koordinaten $(2a, 0)$ und $\vec{v}_3 = F\,(-\hat{\imath} + \hat{\jmath})$ bei den Koordinaten $(2a, a)$. Man erhält
$$
\vec{R} = -F\,\hat{\jmath} ,
\qquad
M_O = 2a \cdot (-2F) + \big[ 2a \cdot F - a \cdot (-F) \big] = -\,a F ,
$$
Die Wirkungslinie des Ergebnismittels hat also die Gleichung $-x F = -\,a F$, das ist $x = a$. Das System entspricht dem einzelnen Vektor $-F\,\hat{\jmath}$, der an einem Punkt der vertikalen Linie von Abscissa $a$ angewendet wird und ungefähr diesen Punkt verschwindet der resultierende Moment.

::struttura{poligoni="0,0 2,0 2,1 0,1" nodi="O,0,0;B,2,0;C,2,1" forze="O,1.1,0,v_1;B,0,-1.1,v_2;C,-0.78,0.78,v_3" reazioni="1 -1.5,0,-1,R" tratteggi="1,-1.7 1,1.5" punti="1,0" quote="O,B,2a,-2" titolo="Drei Vektoren und ihre farblich abgesetzte Resultierende auf der Wirkungslinie mit Abszisse $x = a$"}

:::

## Systeme paralleler Vektoren und ihr Zentrum

::::teorema{#centro-vettori-paralleli titolo="Zentrum eines Systems paralleler Vektoren"}
$\vec{v}_i = c_i\,\hat{u}$ werden Vektoren parallel zum Einheitsvektor $\hat{u}$, die an den Punkten $P_i$ angewendet werden, wobei jeder $c_i$ eine signierte Zahl ist. Wenn $\displaystyle\sum_i c_i \neq 0$, das System entspricht dem einzelnen Vektor $\vec{R} = \Big( \sum_i c_i \Big)\,\hat{u}$ angewendet in der **Mitte des Systems**, der Punkt $C$ definiert durch
$$
C - O = \frac{\displaystyle\sum_{i=1}^{n} c_i\,(P_i - O)}{\displaystyle\sum_{i=1}^{n} c_i} .
$$
Der Punkt $C$ hängt von den Koeffizienten $c_i$ und den Angriffspunkten ab und hängt nicht vom Einheitsvektor $\hat{u}$ ab: Wenn alle Vektoren um denselben Winkel um ihre jeweiligen Angriffspunkte rotieren, dreht sich die Wirkungslinie des resultierenden Vektors um $C$. Mit der gleichen Berechnung, die auf die Gewichte der Teile eines Körpers angewendet wird, erhält man der Schwerpunkt, behandelt im Thema Massegeometrie.

::struttura{tratteggi="0,0 4,0 4,2 0,2 0,0" punti="0,0;4,0;4,2;0,2;2,1.4,C,centro" forze="0 0.6,0,0.6,;4 1.2,0,1.2,;4 3.8,0,1.8,;0 4.4,0,2.4," reazioni="2 3.6,0,2.2," quote="0 0,4 0,4a;4 0,4 2,2a,1.4" etichette="0.2,0.62,F;4.2,1.22,2F;4.2,3.82,3F;0.2,4.42,4F;2.2,3.5,R;-0.45,-0.3,P_1;4.2,-0.3,P_2;4.2,1.7,P_3;-0.45,1.7,P_4" titolo="Vier parallele Vektoren mit Koeffizienten $F$, $2F$, $3F$ und $4F$ und ihre Resultierende im Mittelpunkt $C$ mit Koordinaten $\left( 2a, \dfrac{7a}{5} \right)$"}

:::dimostrazione
Das Ergebnis ist $\sum_i c_i\,\hat{u}$. Setze $c = \sum_i c_i$ und zeichne durch $C$ den in der Anweisung definierten Punkt an, so dass $\sum_i c_i\,(P_i - O) = c\,(C - O)$. Durch die Verteilungseigenschaft des cross product ist der resultierende Moment ungefähr $O$
$$
\begin{aligned}
\vec{M}_O &= \sum_{i=1}^{n} (P_i - O) \wedge c_i\,\hat{u} = \Big[ \sum_{i=1}^{n} c_i\,(P_i - O) \Big] \wedge \hat{u} \\[6pt]
&= c\,(C - O) \wedge \hat{u} = (C - O) \wedge c\,\hat{u} = (C - O) \wedge \vec{R} .
\end{aligned}
$$
Der Vektor $\vec{R}$, der bei $C$ angewendet wird, hat daher den gleichen Moment wie das System etwa $O$, neben dem gleichen Ergebnis, also sind die beiden Systeme gleichwertig. Der Punkt $C$ ist definiert, ohne dass $\hat{u}$ eintritt, daher hängt er nicht von der gemeinsamen Richtung der Vektoren ab.
:::
::::

:::osservazione{#proprieta-del-centro titolo="Eigenschaften des Zentrums"}
Drei Eigenschaften, die in allen Berechnungen verwendet werden, folgen der Formel für das Zentrum.

- Zusätzlichkeit: Wenn das System in zwei Gruppen aufgeteilt wird, mit den Gesamtkoeffizienten $c'$ und $c''$ und den Zentren $C'$ und $C''$, dann ist das Zentrum des kompletten Systems das Zentrum der beiden Vektoren $c'\,\hat{u}$ bei $C'$ und $c''\,\hat{u}$ bei $C''$.
- Symmetrie: Wenn die Punkte und die Koeffizienten symmetrisch sind, was eine Ebene oder eine Linie betrifft, gehört die Mitte zu dieser Ebene oder zu dieser Linie.
- Zugehörigkeit: Wenn alle Koeffizienten positiv sind, gehört $C$ zur kleinsten konvexen Menge, das die Punkte $P_i$ enthält; mit einem negativen Koeffizienten kann das Zentrum außerhalb dieser Menge fallen. Für $c_1 = F$ bei $O$, $c_2 = -2F$ bei $P_2 - O = a\,\hat{\imath}$ und $c_3 = \dfrac{3}{2}\,F$ bei $P_3 - O = 3a\,\hat{\imath}$ beträgt der Gesamtkoeffizient $\dfrac{F}{2}$ und das Zentrum ist der Punkt der Abszisse $5a$, außerhalb des Segments, das die drei Angriffspunkte enthält.
:::

## Streckenlasten auf einem Stab

:::richiamo{titolo="Bestimmtes Integral"}
Für eine Funktion $f$ kontinuierlich auf $[a, b]$ ist das integrale $\displaystyle\int_a^b f(s)\,ds$ die Grenze der Summen $\sum_k f(s_k)\,\Delta s_k$, da die maximale Breite der Intervalle $\Delta s_k$ auf Null neigt, und wenn $F$ ein primitives von $f$ ist, hat man $\displaystyle\int_a^b f(s)\,ds = F(b) - F(a)$. Siehe auch das Argument zur vollständigen Berechnung der Analyse 1.
:::

:::definizione{#carico-distribuito titolo="Streckenlast auf einem Stab"}
Eine **verteilte Last** ist eine Kraft, die kontinuierlich entlang einem Stab verteilt wird. $s$ sei die von einem Ende des Stabes gemessene Koordinateneinheit und $\hat{u}$ sei die gemeinsame Richtung der Elementarkräfte. Die **Intensität** der Last ist die Funktion $q(s)$, Kraft pro Stücklänge gemessen in $\mathrm{N/m}$, so dass auf dem Segment der Länge $ds$ die Kraft $q(s)\,\hat{u}\,ds$ wirkt. Das Eigengewicht eines homogenen Stabes mit linearer Dichte $\lambda$ ist eine gleichmäßige Kraft von $q = \lambda\,g$ nach unten gerichtet. Eine verteilte Ladung ist ein System von unendlichen parallel angewendeten Vektoren, so dass sein Zentrum als das eines Systems von parallelen Vektoren berechnet wird, wobei die Vollkorn statt der Summen.
:::

::::teorema{#risultante-carico-distribuito titolo="Resultierende einer Streckenlast"}
$q$ auf dem Segment $0 \leq s \leq \ell$ eines geraden Stabes kontinuierlich oder stückweise kontinuierlich sein, und lassen
$$
R = \int_0^\ell q(s)\,ds \neq 0 .
$$
Dann entspricht die Last der einzigen Kraft $R\,\hat{u}$, die am Punkt der Abszisse aufgebracht wird
$$
s_C = \frac{1}{R}\int_0^\ell s\,q(s)\,ds .
$$
Mit dieser Reduktion verteilt Lasten in die Gleichgewichtsgleichungen und die Grundgleichungen als konzentrierte Kräfte. Wenn stattdessen $R = 0$ die Last entspricht einem Paar, Moment $\displaystyle - \hat{k}\int_0^\ell s\,q(s)\,ds$ für eine Last, die entlang $-\hat{\jmath}$ auf einem Stab parallel zu $\hat{\imath}$ gerichtet ist.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0,1.2,q_0" reazioni="4 1.35,0,-1.3,R" quote="A,4 0,s_C,0.9" riferimento=0 titolo="Bei einer Dreieckslast der Intensität $q(s) = q_0\,\dfrac{s}{\ell}$ beträgt die Resultierende $\dfrac{q_0\,\ell}{2}$ und verläuft durch den Punkt mit Abszisse $\dfrac{2\ell}{3}$"}

:::dimostrazione
Das Intervall $[0, \ell]$ wird in Intervalle der Breite $\Delta s_k$ unterteilt und die Belastung jedes Intervalls wird durch die Kraft $q(s_k)\,\hat{u}\,\Delta s_k$ an einem ihrer Punkte, der Abszisse $s_k$, ersetzt. Es wird ein System paralleler Vektoren entwickelt, so dass das Theorem auf der Mitte der parallelen Vektoren das Ergebnis $\big( \sum_k q(s_k)\,\Delta s_k \big)\,\hat{u}$ wert ist und am Abszissepunkt angewendet wird
$$
\frac{\sum_k s_k\,q(s_k)\,\Delta s_k}{\sum_k q(s_k)\,\Delta s_k} .
$$
Da die maximale Breite der Intervalle neigt zu Null die beiden Summen neigen zu den Integralen der Aussage, daher sind die resultierenden und seine Abszisse die angezeigten. Wenn $R = 0$ das Ergebnis verschwindet, ist das System durch den Reduktionssatz gleichgesetzt mit einem paar Moment $\vec{M}_O = \displaystyle\int_0^\ell s\,\hat{\imath} \wedge \big( -q(s)\,\hat{\jmath} \big)\,ds$, das ist der angezeigte Moment.
:::
::::

:::esempio{titolo="Wichtige Lastfälle"}
Auf dem Segment $0 \leq s \leq \ell$ werden folgende Werte ermittelt.

- Gleichmäßige Last $q(s) = q_0$: $R = q_0\,\ell$ und $s_C = \dfrac{\ell}{2}$.
- Dreieckslast $q(s) = q_0\,\dfrac{s}{\ell}$: $R = \dfrac{q_0\,\ell}{2}$ und $s_C = \dfrac{2\ell}{3}$.
- Parabollast $q(s) = q_0\,\Big( 1 - \dfrac{s^2}{\ell^2} \Big)$: $R = \dfrac{2\,q_0\,\ell}{3}$ und $s_C = \dfrac{3\ell}{8}$.

Für die parabolische Belastung zum Beispiel,
$$
R = q_0 \int_0^\ell \Big( 1 - \frac{s^2}{\ell^2} \Big)\,ds = q_0\,\Big( \ell - \frac{\ell}{3} \Big) = \frac{2\,q_0\,\ell}{3} ,
\qquad
\int_0^\ell s\,q(s)\,ds = q_0\,\Big( \frac{\ell^2}{2} - \frac{\ell^2}{4} \Big) = \frac{q_0\,\ell^2}{4} ,
$$
und das zweite Ergebnis durch das erste zu teilen findet $s_C = \dfrac{3\ell}{8}$.
:::

## Kräftesysteme im Gleichgewicht

:::definizione{#sistema-equilibrato titolo="System im Gleichgewicht"}
Ein System von angewendeten Vektoren ist **ausgewogen**, wenn
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
für einen Pol $O$ und damit für die Formel der Poländerung, für jeden Pol. Im Raum sind die beiden Vektorbedingungen sechs skalare Gleichungen, in der Ebene drei. Ein anfangs in Ruhe befindlicher starrer Körper bleibt im Gleichgewicht, wenn und nur wenn das System aller Kräfte, die darauf wirken, einschließlich der Lagerreaktionen, ausgewogen ist; es ist der Inhalt der Grundgleichungen der statischen, im Thema der Systemstatischen behandelt.
:::

:::teorema{#due-vettori-equilibrati titolo="Systeme aus zwei und drei Vektoren im Gleichgewicht"}
Zwei nicht Null angewandte Vektoren bilden ein ausgewogenes System, wenn und nur, wenn sie entgegengesetzt sind und dieselbe Wirkungslinie haben. Drei nicht Null, nicht parallel angewandte Vektoren bilden nur dann ein ausgewogenes System, wenn die drei Wirkungslinien koplan sind und ein und denselben Punkt durchlaufen. Die erste Aussage folgt aus der Bedingung $\vec{R} = \vec{0}$, die die beiden Vektoren gegenüberstellt, und aus dem Satz auf den Moment eines Paares, die für verschiedene Wirkungslinien würde einen nicht Null-Moment geben. Die zweite wird durch die Wahl als Pol der Punkt $K$, an dem zwei der Linien der Aktion entsprechen: die beiden entsprechenden Vektoren haben Nullmoment um $K$, daher hat der dritte Moment Nullmoment sowie und seine Wirkungslinie geht durch $K$.
:::

:::osservazione{#equilibratura-con-un-vettore titolo="Ein System ins Gleichgewicht bringen"}
Um ein System mit dem Ergebnis $\vec{R}$ und dem Moment $\vec{M}_O$ auszugleichen, muss man ein System mit dem Ergebnis $-\vec{R}$ und dem Moment $-\vec{M}_O$ hinzufügen, zum Beispiel den angewendeten Vektor $(O, -\vec{R})$ zusammen mit dem Paar Moment $-\vec{M}_O$. Ein einziger angewendeter Vektor $(Q, -\vec{R})$ genügt, wenn und nur wenn $\vec{M}_O = (Q - O) \wedge \vec{R}$, und diese Bedingung erfordert $\vec{M}_O$ orthogonal bei $\vec{R}$, das heißt $I = 0$; in diesem Fall $Q$ ist ein Punkt der Mittelachse. Ein System mit $I \neq 0$ ist daher mit einem angewendeten Vektor und einem Drehmoment ausbalanciert, und das Mindestmoment ist das Momentpaar $-\dfrac{I}{|\vec{R}|^2}\,\vec{R}$, das einem Vektor an einem Punkt der Mittelachse hinzugefügt wird.
:::
