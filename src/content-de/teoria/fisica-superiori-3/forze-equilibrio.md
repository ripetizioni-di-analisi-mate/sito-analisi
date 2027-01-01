---
titolo: "Kräfte und Gleichgewicht"
sommario: "Zwangskräfte, Federn, Reibung, schiefe Ebenen, Seile und Drehmomente."
---

## Normalkraft und Seilkraft

:::definizione{#vincoli titolo="Von Bindungen ausgeübte Kräfte"}
Eine **Bindung** schränkt die Bewegungsmöglichkeiten eines Körpers ein. Beispiele sind der Boden unter einer Kiste oder ein Seil, an dem ein Kronleuchter hängt. Die Kraft, die durch diese Bindung auf den Körper wirkt, heißt **Zwangskraft**. Ihr Wert ist zunächst unbekannt. Wir bestimmen ihn mit dem zweiten Newtonschen Gesetz $\vec F_R=m\vec a$ (die resultierende Kraft ist gleich Masse mal Beschleunigung) und der Bedingung, die sich aus der Bindung ergibt, zum Beispiel „Die Kiste bleibt auf dem Boden“.

Eine flache Oberfläche übt eine **Normalkraft** $\vec N$ aus, eine Kraft senkrecht zur Oberfläche ("normal" in der Geometrie bedeutet senkrecht). Der kursive Buchstabe $N$ bezeichnet die Größe dieser Kraft, während der aufrechte $\mathrm N$ das Newton, die Krafteinheit ist. Bei Reibung übt die Oberfläche auch eine **tangential** Komponente aus, die parallel zur Oberfläche verläuft. Eine straffe Schnur übt eine Kraft aus, die **tension** $\vec T$ genannt wird, die entlang der Schnur gerichtet ist und auf ihr anderes Ende zeigt.

Wenn der Körper auf einer horizontalen Fläche nicht vertikal beschleunigt und nur das Gewicht $mg$ nach unten und die Normalkraft nach oben wirken, beträgt die Summe der vertikalen Komponenten $N-mg=0$, also $N=mg$. Zieht eine Saite auch mit vertikaler Komponente $T_y>0$ nach oben (das Subskript $y$ bezeichnet die Komponente entlang der vertikalen Achse), wird dieselbe Summe zu $N+T_y-mg=0$. $N=mg-T_y$ und die Normalkraft nimmt ab. Wenn stattdessen eine Hand drückt den Körper nach unten, seine Kraft erhöht das Gewicht und die Normalkraft erhöht. In jedem Fall folgt die Normalkraft aus der Summe der Bauteile senkrecht zur Oberfläche, und sie entspricht dem Gewicht nur im ersten Fall.

Eine Oberfläche ohne **Adhäsion** (kein Leim oder Saugnäpfe) kann den Körper schieben, kann ihn aber nicht ziehen, so dass seine Normalkraft immer $N\geq0$ genügt. Wenn die Summe der Kräfte $N<0$ ergibt, ist die Annahme, dass der Körper mit der Oberfläche in Kontakt bleibt, falsch. Bei **Trennung** verschwindet die Normalkraft und die nachfolgende Bewegung wird mit den übrigen Kräften allein untersucht.
:::

::grafico{assi=0 uguale=1 poligoni="-0.7,0 0.7,0 0.7,0.8 -0.7,0.8" segmenti="-2,0,2,0" vettori="0,0.4,0,-1.5,P;0,0.4,0,1.4,N;0,0.4,1.8,1.3,T" xmin=-2.2 xmax=2.2 ymin=-1.8 ymax=1.9 titolo="Die senkrechte Komponente der Zugkraft trägt zur Kräftebilanz in Normalenrichtung bei"}

:::osservazione{#confine-equilibrio titolo="Vor den Gleichungen die Systemgrenze festlegen"}
Das **System** ist die Gruppe der untersuchten Körper, und seine Grenze ist die geschlossene Linie, die sie vom Rest trennt. Die Kräfte zwischen den Körpern innerhalb der Grenze werden **intern** genannt, die von Körpern außerhalb der Grenze ausgeübt werden **extern**. Nur äußere Kräfte treten in das Gleichgewicht des Systems ein. Tatsächlich erscheint jede innere Kraft zusammen mit ihrem Gegenteil (Newtons drittes Gesetz), und die beiden stornieren in der Summe.

Angenommen, eine $50\,\mathrm N$ schwere Kiste hält eine Last von $20\,\mathrm N$, die auf ihrer Basis ruht, und beide ruhen auf einem horizontalen Boden. Um die Kraft des Bodens zu finden, werden Kiste und Last in der gleichen Grenze (linke Abbildung) eingeschlossen. Die Kontaktkräfte zwischen Kiste und Last sind intern. Zwei Gewichte nach unten und eine äußere Reaktion nach oben bleiben, so dass die Normalkraft des Bodens $(50+20)\,\mathrm N=70\,\mathrm N$ ist.

Um die Kraft zu finden, mit der die Last auf der Basis drückt, wird die Last isoliert (rechte Abbildung). Nun verläuft die Grenze zwischen Last und Basis, so dass die Normalkraft der Basis eine äußere Kraft ist. Für die isolierte Last gleicht die Normalkraft der Basis ihr Gewicht aus, so dass sie $20\,\mathrm N$ ist. Das Wissen *wo* der Boden auf den Kontakt auftrifft, erfordert auch die Position der Last. Diese Frage erfordert das **rigid Körper** Modell, einen erweiterten Körper, der sich nicht verformt und für den die Anwendungsorte der Kräfte Materie (gestudiert im letzten Abschnitt).
:::

::grafico{assi=0 uguale=1 linee="-3.25,0 3.25,0" poligoni="-2.55,0 -0.55,0 -0.55,0.6 -2.55,0.6;0.55,0 2.55,0 2.55,0.6 0.55,0.6;-1.98,0.6 -1.13,0.6 -1.13,1.24 -1.98,1.24;1.12,0.6 1.97,0.6 1.97,1.24 1.12,1.24" segmenti="-2.82,-0.15, -0.27,-0.15;-0.27,-0.15,-0.27,1.47;-0.27,1.47,-2.82,1.47;-2.82,1.47,-2.82,-0.15;0.97,0.53,2.12,0.53;2.12,0.53,2.12,1.39;2.12,1.39,0.97,1.39;0.97,1.39,0.97,0.53" etichette="-2.64,1.76,cassa e carico;0.88,1.76,solo carico" xmin=-3.35 xmax=3.35 ymin=-0.4 ymax=2.17 titolo="Links liegt der innere Kontakt innerhalb der Systemgrenze. Rechts trennt er das System vom Kistenboden."}

## Die Federkraft

:::teorema{#hooke titolo="Hookesches Gesetz"}
Eine **ideale Feder** ist eine Feder von vernachlässigbarer Masse, deren Kraft nur davon abhängt, wie stark sie verformt wird. Seine **natürliche Länge** $\ell_0$ (Kursivschrift) ist die Länge im Ruhezustand, wenn niemand sie zieht oder drückt. $x$ sei die Längenänderung von $\ell_0$, mit Zeichen: $x>0$, wenn die Feder verlängert wird, $x<0$, wenn sie komprimiert wird. Die Komponente der Federkraft auf dem beweglichen Ende ist
$$
F_e=-kx,\qquad k>0.
$$
Die Zahl $k$ ist die **Federkonstante** und sagt, wie viele Newtons für jeden Meter Deformation benötigt werden. Es wird in $\mathrm{N/m}$ gemessen, weil das Produkt $kx$ eine Kraft sein muss. Das Minuszeichen zeigt, dass die Kraft den Sinn gegenüber der Verformung hat. Eine verlängerte Feder zieht das Ende zurück ($F_e<0$) und eine komprimierte Feder drückt es heraus ($F_e>0$), so dass in beiden Fällen die Kraft das Ende in Richtung der natürlichen Länge zurückgibt. Aus diesem Grund wird sie auch als **Wiederherstellungstruppe** bezeichnet.

Hookes Gesetz ist ein **lineares** Modell, das heißt, die Kraft ist direkt proportional zur Verformung: $x$ verdoppelt die Kraft. Es hält innerhalb des **elastischen Bereichs** der Feder, das Intervall der Verformungen, aus dem die Feder, sobald sie freigesetzt, zurück zu seiner natürlichen Länge. Um es zu testen, wird die äußere Kraft, die die Feder in Ruhe hält, für mehrere Werte von $x$ gemessen. Diese Kraft gleicht $F_e$ aus, also ist sie gleich $+kx$. Die graphische Darstellung der angewandten Kraft gegen die Ausdehnung ist daher eine Gerade durch den Ursprung mit **slope** $+k$, wobei die Steigung die Zunahme der Kraft ist, geteilt durch die Zunahme in $x$. Die Grafik der Federkraft gegen $x$ hat die entgegengesetzte Steigung, $-k$.

Eine Masse $m$, die an einer idealen vertikalen Feder an der Ruhe hängt, spürt eine nach oben gerichtete Federkraft von $kx$ und ihr Gewicht $mg$ nach unten. Rest erfordert $kx=mg$, so dass die Erweiterung ist
$$
x=\frac{mg}{k}.
$$
Mit $m=0{,}40\,\mathrm{kg}$, $g=10\,\mathrm{m/s^2}$ und $k=100\,\mathrm{N/m}$ ist das Gewicht $0{,}40\cdot10\,\mathrm N=4\,\mathrm N$ wert, also $x=\dfrac{4}{100}\,\mathrm m=0{,}040\,\mathrm m$. Wenn Sie eine Masse von $0{,}20\,\mathrm{kg}$ hinzufügen, wird das Gewicht $6\,\mathrm N$ und die neue Dehnung ist $\dfrac{6}{100}\,\mathrm m=0{,}060\,\mathrm m$. Der Zweizentimeterunterschied beträgt $\dfrac{2\,\mathrm N}{100\,\mathrm{N/m}}$, also hängt er nur vom Zusatzgewicht ab, solange die Feder im linearen Bereich bleibt.

Zwei Federn sind **in Reihe**, wenn sie nacheinander verbunden sind, und in diesem Fall sendet jede die ganze Kraft und die Verlängerungen addieren. Sie sind **parallel**, wenn sie Seite an Seite mit ihren Enden verbunden sitzen, so haben sie die gleiche Ausdehnung und ihre Kräfte hinzufügen. Mit zwei Federn von $100\,\mathrm{N/m}$ und einer Kraft von $10\,\mathrm N$, in der Reihe die Gesamtdehnung ist $(0{,}10+0{,}10)\,\mathrm m=0{,}20\,\mathrm m$; parallel jeder Port $5\,\mathrm N$ und die Dehnung ist $0{,}05\,\mathrm m$. Die **äquivalente Konstante**, die Kraft geteilt durch die Gesamterweiterung, ist daher $50\,\mathrm{N/m}$ in Reihe und $200\,\mathrm{N/m}$ parallel.
:::

::grafico{f="100*x" punti="0.04,4,pieno;0.06,6,pieno" xmin=0 xmax=0.08 ymin=0 ymax=8.5 nomi="x (m),F (N)" titolo="Aus dem Graphen der angelegten Kraft ergibt sich k gleich 100 N/m"}

:::esempio{#calibrazione-molla titolo="Federkonstante und Ruhelänge bestimmen"}
Angenommen, die Gesamtlänge $\ell$ der Feder wird gemessen, ohne ihre natürliche Länge $\ell_0$ zu kennen. Die Verformung ist dann $\ell-\ell_0$ und die angewandte Kraft $F=k(\ell-\ell_0)$. Die Feder bis $14\,\mathrm{cm}$ zu halten, nimmt einen Zug von $4\,\mathrm N$, während bei $18\,\mathrm{cm}$ einen Zug von $12\,\mathrm N$ nimmt. Die Relation für die erste Messwert von der für die zweite zu subtrahieren eliminiert $\ell_0$:
$$
(12-4)\,\mathrm N=k(0{,}18\,\mathrm m-\ell_0)-k(0{,}14\,\mathrm m-\ell_0)=k\,(0{,}18-0{,}14)\,\mathrm m.
$$
Die Konstante ist also die Steigung
$$
k=\frac{12-4}{0{,}18-0{,}14}\,\mathrm{N/m}=\frac{8}{0{,}04}\,\mathrm{N/m}=200\,\mathrm{N/m}.
$$
Im ersten Maße ist die Verformung $\dfrac{4}{200}\,\mathrm m=0{,}02\,\mathrm m=2\,\mathrm{cm}$, also $\ell_0=(14-2)\,\mathrm{cm}=12\,\mathrm{cm}$. Auf dem Diagramm der Kraft gegen die Gesamtlänge durchquert die Gerade die horizontale Achse, wo $F=0$ genau bei $12\,\mathrm{cm}$ liegt. Dieser Punkt wird horizontal **Intercept** genannt.

Die Teilung der Kraft durch die Gesamtlänge einer einzigen Messung würde eine falsche Neigung geben, weil $0{,}14\,\mathrm m$ die Länge der Feder und nicht ihre Verformung ist.
:::

::grafico{curve="t,2*(t-12),12,21" punti="12,0,pieno;14,4,pieno;18,12,pieno" xmin=10 xmax=22 ymin=0 ymax=19 nomi="ℓ (cm),F (N)" titolo="Der Schnittpunkt mit der waagerechten Achse ergibt die Ruhelänge. Jeder weitere Zentimeter Dehnung erfordert 2 N mehr."}

## Haft- und Gleitreibung

:::teorema{#attrito titolo="Modell der trockenen Reibung"}
Die **strahlende Reibung** ist die Tangentialkraft, die eine Oberfläche auf einem ruhenden Körper ausübt, der rutscht oder auf sie rutscht. Dieses Modell wird auch als **Coulomb Modell** bezeichnet.

Die **Haftreibung** $f_s$ gegen die von anderen Kräften zu produzierende Strömung. Seine Größe nimmt, was für Ruhe nötig ist, von Null bis zum Maximum
$$
f_{s,\max}=\mu_sN.
$$
Der Buchstabe $\mu$ wird als "mu" bezeichnet. Der **Haftreibungskoeffizient** $\mu_s$ ist eine reine Zahl (keine Einheit), die von den beiden Materialien im Kontakt abhängt. Für einen stationären Körper wird zunächst die für das Gleichgewicht benötigte Reibung berechnet. Wenn die erforderliche Größe höchstens $\mu_sN$ beträgt, bleibt der Kontakt erhalten. Am Limit, genannt **Schwellenwert** des Gleitens, wird $f_s=\mu_sN$ erreicht.

Bei einer normalen $50\,\mathrm N$ und $\mu_s=0{,}40$ die Grenze ist $0{,}40\cdot50\,\mathrm N=20\,\mathrm N$. Ein horizontaler Zug von $12\,\mathrm N$ ist weniger als $20\,\mathrm N$, so dass er durch $12\,\mathrm N$ Haftreibung in der entgegengesetzten Richtung ausgeglichen wird. Die Zuweisung von $20\,\mathrm N$ Reibungen würde im Gegensatz zum anfänglichen Rest eine Beschleunigung von $(12-20)\,\mathrm N=-8\,\mathrm N$ ergeben, die dem Zug entgegensteht.

Wenn der Körper gleitet, wirkt **Gleitreibung** mit der Stärke $f_d=\mu_dN$ und Richtung gegenüber dem Gleiten relativ zur Oberfläche. Die reine Zahl $\mu_d$ ist der **Gleitreibungskoeffizient**. Im Diagramm, mit der gleichen Normalkraft von $50\,\mathrm N$, entspricht Haftreibung dem Zug bis zu $20\,\mathrm N$. Die Reibung beträgt $15\,\mathrm N$, also $\mu_d=\dfrac{15\,\mathrm N}{50\,\mathrm N}=0{,}30$. Wenn der Körper zur Ruhe verlangsamt, gilt von diesem Moment an der statische Fall wieder, so dass die Grenze $\mu_sN$ wieder überprüft wird, bevor die Berechnung fortgesetzt wird. Ein Parzelle, die auf einem Förderband aufgesetzt wird **belt**, die sich nach links im Verhältnis zum Gurt bewegt, so dass Reibung auf dem Parzelle rechts in die Richtung zeigt, in der sich das Parzelle relativ zum Boden bewegt.
:::

::grafico{curve="t,t,0,20;t,15,0,27" punti="12,12,pieno;20,20,pieno" xmin=0 xmax=27 ymin=0 ymax=22 nomi="F (N),f (N)" titolo="Die Haftreibungskraft wächst mit der Zugkraft bis 20 N. Beim Gleiten beträgt die Reibungskraft hier 15 N"}

:::esempio{#trazione-obliqua titolo="Wenn die Zugkraft auch die Haftreibungsgrenze ändert"}
Ein Gehäuse wiegt $60\,\mathrm N$ und ruht auf einer horizontalen Ebene mit $\mu_s=0{,}40$. Die Kraft $F$ zieht nach rechts und nach oben und bildet mit der Horizontalen einen Winkel $\alpha$ ("alpha"-Buchstabe") mit $\cos\alpha=0{,}80$ und $\sin\alpha=0{,}60$. Im rechten Dreieck mit $F$ als Hypotenuse ist die Horizontalkomponente die Seite neben $\alpha$, $F\cos\alpha$ und die Vertikalkomponente die gegenüberliegende Seite, $F\sin\alpha$. Ruhend:
- horizontaler Reibungsausgleich $F\cos\alpha$, so dass die erforderliche Reibung $F\cos\alpha$ beträgt;
- $N+F\sin\alpha-60\,\mathrm N=0$ vertikal, also $N=60\,\mathrm N-F\sin\alpha$ und die verfügbare Reibung ist $\mu_s(60\,\mathrm N-F\sin\alpha)$.

Mit $F$ wächst, die erforderliche Reibung steigt und die verfügbare Reibung sinkt. Am Schwellenwert sind die beiden Werte gleich:
$$
\begin{aligned}
F\cos\alpha&=\mu_s(60\,\mathrm N-F\sin\alpha),\\
0{,}80\,F&=0{,}40\cdot60\,\mathrm N-0{,}40\cdot0{,}60\,F,\\
(0{,}80+0{,}24)\,F&=24\,\mathrm N,\\
F&=\frac{24}{1{,}04}\,\mathrm N\simeq23{,}1\,\mathrm N.
\end{aligned}
$$
In der zweiten Zeile $\mu_s$ vervielfacht sich beide Terme, in der dritten werden die Terme, die $F$ enthalten, nach links verschoben. Bei diesem Wert ist der Normalwert $60\,\mathrm N-0{,}60\,F\simeq46{,}2\,\mathrm N$, immer noch positiv.

Mit einer horizontalen Zugkraft des gleichen Moduls, wäre die normale noch das Gewicht und die Ruhegrenze $0{,}40\cdot60\,\mathrm N=24\,\mathrm N$. Vor dem Ersatz von $f_d=\mu_dN$ wird festgestellt, ob die Kiste bereits rutscht oder ob die Nachfrage die statische Grenze überschreitet.
:::

::grafico{f="0.8*x;24-0.24*x" punti="23.076923,18.461538,pieno,A" etichette="26.7,27,richiesto;28.5,13.5,disponibile" xmin=0 xmax=41 ymin=0 ymax=33 nomi="F (N),f (N)" titolo="Im Punkt A erreicht die zum Halten des Ruhezustands nötige Reibungskraft ihren Grenzwert."}

:::osservazione{#attriti-piu-contatti titolo="Die Last auf verschiedene Kontaktstellen verteilen"}
Wenn die beiden Läufer eines Schlittens auf unterschiedlichen Materialien ruhen, hat jeder Läufer seine eigene Normalkraft und seinen eigenen Koeffizienten. Mit $N_A=30\,\mathrm N$, $N_B=50\,\mathrm N$, $\mu_{s,A}=0{,}30$ und $\mu_{s,B}=0{,}50$ gelten die beiden statischen Grenzen
$$
0{,}30\cdot30\,\mathrm N=9\,\mathrm N,\qquad 0{,}50\cdot50\,\mathrm N=25\,\mathrm N.
$$
Ihre Summe, $34\,\mathrm N$, ist eine obere Grenze auf der gesamten Reibung in die Richtung, in die man versucht, den Schlitten zu ziehen.

Diese Prüfung betrifft nur **Verschiebung**, die Bewegung, in der sich alle Teile des Schlittens auf die gleiche Weise bewegen, ohne sich zu drehen. Die Reibungskräfte auf den beiden Läufern wirken an verschiedenen Punkten, so dass sie auch Drehmomente erzeugen, die den Schlitten drehen, und Gleichgewicht kann auf die beiden Reibungswerte anders als ihre Maxima aufdrängen. Bevor man das Gesamtmaximum als erreichbar behandelt, prüft man daher, ob die Drehmomente auch stornieren können.
:::

## Schiefe Ebene

:::teorema{#piano-inclinato titolo="Zerlegung der Gewichtskraft"}
Eine **inclined Ebene** ist eine flache Fläche, die einen Winkel $\theta$ (Buchstabe "theta") mit der Horizontalen bildet. Eine Achse wird entlang der Ebene, positiv nach unten der Steigung, und eine senkrecht zur Ebene, positiv nach außen (**außen normal** Achse). Das Gewicht wird entlang dieser beiden Achsen gelöst:
- die Komponente (oder Projektion) entlang der Ebene $P_\parallel=mg\sin\theta$ beträgt und die Steigung nach unten zeigt;
- Die senkrechte Komponente schiebt den Körper in die Ebene und hat den Betrag $P_\perp=mg\cos\theta$.

Das Gewicht ist die Hypotenuse des rechten Dreiecks, das durch die beiden Komponenten gebildet wird. Der Winkel zwischen dem Gewicht und dem nach innen Normalen entspricht $\theta$, da das Gewicht senkrecht zur Horizontalen ist, ist die Normale senkrecht zur Ebene, und zwei Richtungen, die beide durch einen rechten Winkel gedreht werden, bilden den gleichen Winkel wie zuvor. Die senkrechte Komponente, die sich an $\theta$ anschließt, enthält daher den Cosin, und die Komponente entlang der Ebene, gegenüber $\theta$, enthält den Sinus.

Wenn keine anderen senkrechten Kräfte wirken und der Körper auf der Ebene bleibt, ist die Summe der senkrechten Komponenten $N-mg\cos\theta=0$, also $N=mg\cos\theta$. Ohne Reibung ist die einzige Kraft entlang der Ebene $mg\sin\theta$, also $ma=mg\sin\theta$ und die Beschleunigung nach unten der Steigung $g\sin\theta$, die gleiche für jede Masse. Wenn der Körper mit Gleitreibung nach unten gleitet, zeigt die Reibung $\mu_dN=\mu_dmg\cos\theta$ die Steigung an, also $ma=mg\sin\theta-\mu_dmg\cos\theta$. Teilung durch $m$
$$
a=g(\sin\theta-\mu_d\cos\theta).
$$
Wenn es stattdessen nach oben gleitet, zeigt die Reibung die Ebene und fügt sich in den Bestandteil des Gewichts, so mit bergab positive $a=g(\sin\theta+\mu_d\cos\theta)$.

Für einen Start von der Ruhe, Ruhe ist möglich, wenn das Gewicht der Komponente entlang der Ebene nicht die maximale Haftreibung, d.h. wenn $mg\sin\theta\leq\mu_smg\cos\theta$ überschreiten. Für $0\leq\theta<90^\circ$ ist das Produkt $mg\cos\theta$ positiv, so dass die Aufteilung durch sie entspricht $\tan\theta\leq\mu_s$, wo der **Tangente** $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ ist. Diese Prüfung erfolgt vor der Verwendung der kinetischen Formel. Wenn für einen Körper bereits nach unten gleiten die kinetische Formel ergibt ein negatives Ergebnis, die Beschleunigung zeigt die Steigung, so die bergab **Geschwindigkeit** (den Betrag der Geschwindigkeit) sinkt. Nach dem Stoppen wirkt die Gleitreibung nicht mehr, so dass man wieder in die statische Balance zurückkommt, die entscheidet, ob der Körper in Ruhe bleibt. Der Körper kehrt nicht automatisch um.
:::

:::esempio{#distacco-piano titolo="Projektion der Gewichtskraft und Normalkraft unterscheiden"}
Ein Schlitten mit $60\,\mathrm N$ Gewicht rutscht eine $60^\circ$ Rampe hinunter, während er in Kontakt bleibt. Eine zusätzliche Kraft $F$ ist senkrecht zur Oberfläche und zeigt nach außen. Das Gewicht hat normale Modul-Komponente $60\cos60^\circ\,\mathrm N=60\cdot0{,}5\,\mathrm N=30\,\mathrm N$ nach innen. Während die Beschränkung hält, ist die Beschleunigung senkrecht zur Ebene Null, so dass die Summe der senkrechten Komponenten $N+F-30\,\mathrm N=0$ und
$$
N=30\,\mathrm N-F.
$$
Für $F=18\,\mathrm N$ übt die Rampe noch $(30-18)\,\mathrm N=12\,\mathrm N$ aus. Die Trennung erfolgt am Limit $F=30\,\mathrm N$, wo die Normalkraft verschwindet. Bei einer größeren $F$ würde die Formel $N<0$ geben, einen Zug der Rampe nach innen, so dass die Kontaktannahme nicht mehr zufrieden ist. Die Gewichtsprojektion bleibt $30\,\mathrm N$ für jeden Wert von $F$, während sich die Normalkraft mit $F$ ändert.

Während des Kontakts ist die zusätzliche Kraft senkrecht zur Rampe und hat keine Projektion entlang. Wenn die Oberfläche rau ist, ändert $F$ noch die Tangentialkraft, weil sie die Normalkraft und damit die Reibung $\mu_dN$ verändert.
:::

::grafico{assi=0 uguale=1 linee="-1.0,-2.14705 1.49,2.16576" vettori="0,0,0,-2,P;0,0,-0.519615,0.3;0,0,-0.34641,0.2" segmenti="0,-2,-0.866025,-1.5;0,0,-0.866025,-1.5" punti="0,0,pieno" etichette="-.65,.39,F;-.30,.38,N" xmin=-1.76 xmax=1.72 ymin=-2.37 ymax=2.46 titolo="In Normalenrichtung gleicht die Summe aus F und N die nach innen gerichtete Gewichtskraftkomponente aus."}

## Kräftegleichgewicht am Massenpunkt

:::teorema{#equilibrio titolo="Verschwindende Resultierende"}
Ein **Materialpunkt** ist ein Körper, dessen Größe vernachlässigt wird, der durch einen einzigen Punkt dargestellt wird. Ein Teilchen ist in **translationales Gleichgewicht**, wenn die Summe der Kraftkomponenten Null entlang beider Achsen ist:
$$
\sum F_x=0,\qquad \sum F_y=0.
$$
Das Symbol $\sum$ (Hauptsigma) bezeichnet die Summe über alle Kräfte. Nach dem zweiten Gesetz bedeuten diese Bedingungen Nullbeschleunigung. **Statisches Gleichgewicht** erfordert zusätzlich, dass das Teilchen zunächst in Ruhe ist. Ein **Node**, in dem mehrere ideale Seile miteinander verbunden sind, ist wie ein materieller Punkt, und jedes Seil zieht den Knoten in seine eigene Richtung, nach außen des Knotens.

Ein Gewicht $P$ wird durch zwei symmetrische Saiten im Winkel $\theta$ über der Horizontalen unterstützt, mit der gleichen Spannung $T$. Jede Saite hat Horizontalkomponente $T\cos\theta$ und Vertikalkomponente $T\sin\theta$. Durch Symmetrie zeigen die horizontalen Komponenten in entgegengesetzte Richtungen und stornieren. Vertikal tragen die beiden Komponenten das Gewicht, so
$$
2T\sin\theta=P,\qquad T=\frac{P}{2\sin\theta}.
$$
Bei $\theta=30^\circ$ haben wir $\sin30^\circ=\dfrac12$, also $T=\dfrac{P}{2\cdot\frac12}=P$ und jede Spannung gleicht dem ganzen Gewicht. Da die Saiten fast horizontal werden, nähert sich der Sinus Null, so dass sehr große Spannungen für die gleiche vertikale Unterstützung benötigt werden.

Bei ungleichen Winkeln sind die Spannungen unterschiedlich und beide Gleichungen werden gelöst. Die Subskripte $L$ und $R$ bezeichnen die linken und rechten Saiten. Für $\theta_L=30^\circ$ und $\theta_R=60^\circ$ sind die Beziehungen
$$
\begin{aligned}
&\text{horizontal:}\quad T_L\cos30^\circ=T_R\cos60^\circ,\\
&\text{vertikal:}\quad T_L\sin30^\circ+T_R\sin60^\circ=P.
\end{aligned}
$$
Da $\cos30^\circ=\dfrac{\sqrt3}{2}$ und $\cos60^\circ=\dfrac12$, wird die erste $\dfrac{\sqrt3}{2}T_L=\dfrac12T_R$, also $T_R=\sqrt3\,T_L$. Die zweite, mit $\sin30^\circ=\dfrac12$ und $\sin60^\circ=\dfrac{\sqrt3}{2}$, gibt
$$
\frac12T_L+\sqrt3\,T_L\cdot\frac{\sqrt3}{2}=\frac12T_L+\frac32T_L=2T_L=P,
$$
$T_L=\dfrac P2$ und $T_R=\dfrac{\sqrt3}{2}P$. Die mehr fast vertikale Saite hält die größere Spannung in diesem Beispiel.
:::

::grafico{assi=0 uguale=1 vettori="0,0,-0.8660,0.5,T_L;0,0,0.8660,1.5,T_R;0,0,0,-2,P" xmin=-1.7 xmax=1.7 ymin=-2.2 ymax=1.9 titolo="Trotz unterschiedlicher Seilkräfte sind die Beträge der waagerechten Komponenten gleich"}

:::esempio{#portata-funi titolo="Welches Seil erreicht zuerst seine Belastungsgrenze?"}
Für den Knoten mit Neigungen von $30^\circ$ links und $60^\circ$ rechts, bei maximal zulässigen Spannungen sind $32\,\mathrm N$ für die linke Saite und $36\,\mathrm N$ für die rechte. Kraftbilanz ergibt $T_L=\dfrac P2$ und $T_R=\dfrac{\sqrt3}{2}P$. Jede Grenze gibt daher eine Bedingung für das Gewicht:
$$
\begin{aligned}
\frac P2\leq32\,\mathrm N\quad&\Longrightarrow\quad P\leq64\,\mathrm N,\\
\frac{\sqrt3}{2}P\leq36\,\mathrm N\quad&\Longrightarrow\quad P\leq\frac{72}{\sqrt3}\,\mathrm N\simeq41{,}6\,\mathrm N.
\end{aligned}
$$
Damit der Knoten innerhalb seiner Grenzen mit beiden Seilen im Gleichgewicht bleibt, gelten die beiden Bedingungen zusammen, so dass das zulässige Gewicht das niedrigste der beiden Höchstgewichte ist, $41{,}6\,\mathrm N$. In diesem Beispiel ist es die richtige Schnur, obwohl ihre Zuggrenze größer ist, die das zulässige Gewicht bestimmt, weil ihre Spannung mit dem Gewicht schneller wächst.
:::

## Drehmoment und Gleichgewicht ausgedehnter Körper

:::definizione{#momento-equilibrio titolo="Hebelarm einer Kraft"}
Ein Körper, der um einen festen Punkt, den **Pivot**, drehen kann, wird durch die aufgebrachten Kräfte rotiert. Die **Linie der Aktion** einer Kraft ist die Linie, auf der ihr Pfeil liegt. Der **Hebelarm** $b$ ist der senkrechte Abstand vom Drehpunkt zur Wirkungslinie der Kraft. In der Ebene hat der **Drehwinkel** der Kraft um den Drehpunkt eine Magnitude
$$
M=bF=rF|\sin\theta|,
$$
wobei $r$ der Abstand vom Pivot zum Applikationspunkt ist und $\theta$ der Winkel zwischen der Position (das Segment vom Pivot zum Applikationspunkt) und der Kraft. Die beiden Ausdrücke stimmen überein, denn im rechten Dreieck mit Hypotenuse $r$ ist der Hebelarm die Seite gegenüber $\theta$, also $b=r|\sin\theta|$. Der Drehmomentbereich wird in $\mathrm{N\cdot m}$ (Newtonmeter) gemessen. Der Drehmomentpunkt hat auch ein Zeichen, das die Drehrichtung anzeigt, und **Antiuhrzeigersinn**, gegenüber den Händen einer Uhr, wird normalerweise als positiv genommen.

Zwei gleiche Kräfte können unterschiedliche Drehmomente etwa gleichem Drehpunkt haben, da das Drehmoment von der Wirkungslinie abhängt. Wenn die Gerade durch den Drehpunkt geht, ist der Hebelarm gleich Null und das Drehmoment. Eine Kraft von $20\,\mathrm N$, die auf $0{,}40\,\mathrm m$ vom Drehpunkt mit einem Winkel von $30^\circ$ aufgebracht wird, hat Arm $0{,}40\cdot\sin30^\circ\,\mathrm m=0{,}20\,\mathrm m$ und Modulzeit $0{,}20\cdot20\,\mathrm{N\cdot m}=4\,\mathrm{N\cdot m}$. Wenn die Kraft senkrecht zum Strahl ist, ist der Arm $0{,}40\,\mathrm m$ und der Moment doppelt, $8\,\mathrm{N\cdot m}$.

Ein Strahl ist ein verlängerter Körper, der sich ebenso drehen kann wie übersetzen. Für einen freien Strahl in der Ebene muss das statische Gleichgewicht sowohl das resultierende als auch das Gesamtdrehmoment (die Summe der gezeichneten Drehmomente) verschwinden. Bei Null-Gesamtdrehmoment ist der Strahl im **rotationalen Gleichgewicht**. Ein **Paar** besteht aus zwei gleichnamigen und entgegengesetzten Kräften auf unterschiedlichen parallelen Geraden. Ein Paar gibt Null Ergebnis, aber seine beiden Drehmomente haben dasselbe Vorzeichen und hinzufügen.

Ein **Hebel** ist eine starre Stange, die sich um ein Gelenk dreht, auch **Fulcro** genannt. Der Drehpunkt wirkt auf den Hebel, meist unbekannt. Wenn Drehmomente über den Drehpunkt berechnet werden, hat diese Reaktion null Hebelarm und erscheint nicht in der Drehmomentgleichung. Die Kraftbilanz wird dann verwendet, um diese Reaktion zu berechnen. Ein **Gelenk** ist ein befestigter Drehpunkt, der den verbundenen Balken dreht, und seine Reaktion hat im Allgemeinen eine horizontale und eine Vertikalkomponente. Das Gewicht eines erweiterten Körpers wirkt in seinem **Schwerkraftzentrum**, der für einen **uniform** bar, mit seiner gleichmäßigen Masse über seine ganze Länge verteilt, der Mittelpunkt ist. Das Eigengewicht des Hebels kann ignoriert werden, wenn er im Vergleich zu den anderen Kräften vernachlässigbar ist, oder, für die Drehmomentgleichung um den Drehpunkt, wenn seine Wirkungslinie durch den Drehpunkt geht. Im zweiten Fall tritt das Gewicht noch in die Kraftbilanz und damit in die Drehreaktion ein.
:::

::grafico{assi=0 uguale=1 segmenti="0,0,4,0;0,0,1,-1.73205;1,-1.73205,4,0" vettori="4,0,5.73205,1,F" punti="0,0,pieno,O;1,-1.73205,pieno,H" xmin=-0.4 xmax=6.2 ymin=-2.1 ymax=1.5 titolo="Die Strecke OH steht senkrecht auf der Wirkungslinie und ist daher der Hebelarm"}

:::esempio{#momento-coordinate titolo="Drehmoment aus Komponenten mit Vorzeichen berechnen"}
Der **Referenzpunkt** ist der Punkt, über den Drehmomente berechnet werden (für einen Hebel ist es normalerweise der Drehpunkt). Mit dem Referenzpunkt am Ursprung, den nach rechts und oben gerichteten Achsen und dem Gegenuhrzeigersinn positiv, hat eine Kraft mit den Komponenten $(F_x;F_y)$, die an der Stelle $(x;y)$ aufgebracht wird, Drehmoment
$$
M_O=xF_y-yF_x.
$$
Das erste Produkt ist der Beitrag der vertikalen Komponente, deren Hebelarm die horizontale Distanz $x$ ist. Bei $x>0$ und $F_y>0$ ist die Rotation gegen den Uhrzeigersinn und der Beitrag positiv. Das zweite Produkt stammt aus der horizontalen Komponente, deren Hebelarm $y$ ist. Eine positive horizontale Kraft, die über dem Bezugspunkt angewendet wird, neigt dazu, im Uhrzeigersinn zu drehen, was das Minuszeichen ergibt.

Für $\vec r=(0{,}20;0{,}10)\,\mathrm m$, Position der Anwendungspunkt, und $\vec F=(-4;6)\,\mathrm N$ beide Beiträge sind positiv:
$$
M_O=\bigl(0{,}20\cdot6-0{,}10\cdot(-4)\bigr)\,\mathrm{N\cdot m}=(1{,}2+0{,}4)\,\mathrm{N\cdot m}=+1{,}6\,\mathrm{N\cdot m}.
$$
Das Zeichen einer Kraftkomponente zu ändern, wechselt das Vorzeichen des entsprechenden Beitrags.
:::

:::esempio{#coppia-forze titolo="Das Moment eines Kräftepaars bleibt beim Wechsel des Bezugspunkts gleich"}
Eine Kraft von $10\,\mathrm N$ nach unten wirkt in Absatz $O$ bei der Koordinierung $x=0$ und eine Kraft nach oben in Absatz $B$ bis $x=0{,}60\,\mathrm m$. Das Ergebnis ist $(-10+10)\,\mathrm N=0$.
- Wenn der Bezugspunkt $O$ ist, hat die Kraft bei $O$ einen verschwindenden Hebelarm. Es trägt nur Kraft in $B$, nach oben rechts des Pols, und das Drehmoment ist $+10\cdot0{,}60\,\mathrm{N\cdot m}=+6\,\mathrm{N\cdot m}$.
- Wenn der Pol der mittlere Punkt $C$ ist, hat jede Kraft einen Arm von $0{,}30\,\mathrm m$. Die Kraft in $O$ Spitze unten links von $C$ und in $B$ Spitze oben rechts von $C$, dann beide drehen gegen den Uhrzeigersinn und tragen $+10\cdot0{,}30\,\mathrm{N\cdot m}=+3\,\mathrm{N\cdot m}$. Die Summe bleibt $+6\,\mathrm{N\cdot m}$.

Verschieben des Referenzpunktes einen Abstand $d$ nach rechts, wird die Koordinaten jedes Punktes relativ zum neuen Referenzpunkt $x-d$. Jedes Drehmoment $xF_y$ wird somit $(x-d)F_y=xF_y-dF_y$ und das Gesamtdrehmoment ändert sich um $-d\sum F_y$. Die Änderung ist proportional zum Ergebnis und verschwindet, wenn das Ergebnis Null ist. Wenn stattdessen nur eine der beiden Kräfte gehalten wird, ist das Ergebnis nicht Null und die Änderung des Bezugspunkts ändert das Drehmoment.
:::

::grafico{assi=0 uguale=1 linee="-0.32,0 2.02,0" vettori="0,0,0,-0.9,F;1.8,0,1.8,0.9,F" punti="0,0,pieno;0.9,0,pieno;1.8,0,pieno" etichette="-.14,.24,O;.81,.27,C;1.68,-.27,B" xmin=-.55 xmax=2.34 ymin=-1.14 ymax=1.16 titolo="Die Kräfte sind entgegengesetzt gerichtet. Bezüglich C erzeugen beide ein Drehmoment gegen den Uhrzeigersinn."}

:::esempio{#appoggi-limite titolo="Prüfen, ob beide Auflager Kräfte aufnehmen können"}
Eine einheitliche Planke mit der Länge $3\,\mathrm m$ und dem Gewicht $60\,\mathrm N$ liegt auf Punkt A bei $x=0$ und auf Punkt B bei $x=2\,\mathrm m$. Eine **einfache Unterstützung** schiebt den Tisch nach oben, hält ihn aber nicht zurück, wie es die normale Oberfläche ist. Da die Tabelle einheitlich ist, wirkt ihr Gewicht im Mittelpunkt bei $x=1{,}5\,\mathrm m$. Eine zusätzliche Last $Q$ wird bei $x=3\,\mathrm m$ aufgetragen.

Drehmomente werden über die erste Stütze berechnet, da die Reaktion $N_A$ einen Drehmoment null-Arm hat. Entfernungen und Kräfte sind in Einheiten des Internationalen Systems (SI), dh Meter und neut ausgedrückt. $N_B$ nach oben bei $2\,\mathrm m$ gibt $+2N_B$, Gewicht bei $1{,}5\,\mathrm m$ gibt $-60\cdot1{,}5$ und $Q$ zu $3\,\mathrm m$ gibt $-3Q$. Das Gesamtdrehmoment ist Null, also
$$
2N_B=60\cdot1{,}5+3Q,\qquad N_B=\frac{90+3Q}{2}.
$$
Die vertikale Balance ergibt $N_A+N_B-60\,\mathrm N-Q=0$, also $N_A=60\,\mathrm N+Q-N_B$.

| Spitzenlast (N) | Reaktion A (N) | Reaktion B (N) |
| ---: | ---: | ---: |
| 0 | 15 | 45 |
| 20 | 5 | 75 |
| 30 | 0 | 90 |

Die zusätzlichen Lastentladungen unterstützen A (sie reduziert $N_A$), obwohl das Gesamtgewicht steigt. Der Grund ist, dass $Q$ liegt jenseits B und neigt dazu, die Planke um B drehen, das Ende bei A heben. Für $Q>30\,\mathrm N$ würden die beiden Gleichungen $N_A<0$ eine Abwärtskraft geben, die eine einfache Stütze nicht liefern kann. So öffnet sich der Kontakt bei A und die Planke kann sich etwa B drehen.
:::

::grafico{assi=0 uguale=1 linee="-0.16,0 3.26,0" poligoni="-0.18,-.32 0,0 .18,-.32;1.82,-.32 2,0 2.18,-.32" vettori="0,0,0,.32,N_A;2,0,2,1.92,N_B;1.5,0,1.5,-1.92,P;3,0,3,-.32,Q" punti="0,0,pieno;1.5,0,pieno;2,0,pieno;3,0,pieno" etichette="-.13,-.53,A;1.88,-.53,B" xmin=-.58 xmax=3.56 ymin=-2.26 ymax=2.24 titolo="Für Q = 10 N übt A eine Kraft von 10 N und B eine Kraft von 60 N aus. Die Gewichtskraft des Bretts greift in seiner Mitte an."}
