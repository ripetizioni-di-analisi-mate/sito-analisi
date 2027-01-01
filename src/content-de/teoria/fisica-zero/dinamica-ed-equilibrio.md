---
titolo: "Bewegungsgesetze und Gleichgewicht"
sommario: "Wie Kräfte die Beschleunigung bestimmen, wann ein Körper im Gleichgewicht bleibt und wie sich Reaktionskräfte, Seilkräfte und Reibungskräfte mit den Newtonschen Gesetzen berechnen lassen."
---

## Der betrachtete Körper und die äußeren Kräfte

:::definizione{#punto-materiale titolo="Das Modell des Massenpunkts"}
Spielen Form und Drehung eines Körpers für die Untersuchung seiner Bewegung kaum eine Rolle, kann man seine räumliche Ausdehnung vernachlässigen. Man stellt ihn dann als **Massenpunkt** dar, der die Masse des Körpers besitzt.

Wir können einen Wagen beschreiben, der sich auf einer geraden Spur durch die Position seines Zentrums bewegt. Dieses Modell ermöglicht es uns, die Beschleunigung des Wagens zu berechnen, ohne zu bedenken, wie die Räder drehen. Um zu untersuchen, ob der Wagen umkippt, müssen wir aber auch seine Dimensionen und die Punkte, an denen die Kräfte wirken, berücksichtigen.

Die **Außenkräfte** sind die Kräfte, die auf den Körper ausgeübt werden, der von den anderen Körpern untersucht wird. Auf einem Buch auf einem Tisch stehen die Kraft der Erde und die Kraft der Unterstützung, die der Tisch ausübt. Die Liste hängt daher davon ab, welche Leiche Sie studieren.
:::

:::definizione{#risultante titolo="Resultierende der Kräfte"}
Die auf einen Körper wirkende **net-Kraft** $\vec R$ ist die Vektorsumme aller auf ihn angewendeten Kräfte. Für zwei Kräfte schreiben wir
$$
\vec R=\vec F_1+\vec F_2.
$$
Entlang einer Achse fügen wir die Komponenten mit ihren Vorzeichen hinzu. Wenn eine Kraft $8\,\mathrm{N}$ nach rechts und eine andere $3\,\mathrm{N}$ nach links ist, dann nach rechts, da positiv $R_x=8-3=5\,\mathrm{N}$ ergibt. Die resultierende Kraft weist daher nach rechts.

Die Zeichnung der Kräfte, die auf den untersuchten Körper wirken, wird als **Kraftdiagramm** bezeichnet. Jeder Pfeil zeigt eine Wirkung auf den Körper an; der Pfeil des Ergebniss stellt ihre Summe und keine weitere Interaktion dar.

::grafico{assi=0 uguale=1 poligoni="-0.5,-0.4 0.5,-0.4 0.5,0.4 -0.5,0.4" vettori="0,0,4,0,F₁ = 8 N;0,0,-1.5,0,F₂ = 3 N" xmin=-2.5 xmax=5 ymin=-1.5 ymax=1.5 titolo="Auf den Körper wirken zwei entgegengesetzte Kräfte. Die Resultierende hat den Betrag $5\,\mathrm{N}$ und zeigt nach rechts. Eine Zeichnungseinheit entspricht $2\,\mathrm{N}$"}
:::

## Das erste newtonsche Gesetz

:::definizione{#riferimento-inerziale titolo="Inertialsystem"}
Ein **inertialer Bezugssystem** ist ein Rahmen, in dem ein Körper eine konstante Geschwindigkeit behält, wenn die resultierende Kraft darauf Null ist. Der Körper kann daher in Ruhe bleiben oder sich ohne Änderung der Geschwindigkeit auf einer geraden Linie bewegen.

Bei kurzfristigen Bewegungen und begrenzten Entfernungen, die hier betrachtet werden, wird der gesamtschuldnerische Bezug mit dem Boden als Trägheit behandelt. Auch ein Verweis, der sich mit konstanter Geschwindigkeit bewegt, ohne sich zu drehen, ist Inertialsystem. Ein Bus, der bremst, ist ein schneller Bezug, und die Gesetze über den Boden werden nicht ohne weitere Bedingungen auf ihn übertragen.
:::

:::teorema{#primo-principio titolo="Erstes newtonsches Gesetz"}
Es gibt Inertialrahmen. In einem Trägheits-Rahmen bleibt die Geschwindigkeit konstant, wenn die resultierende Kraft auf einem Körper gleich Null ist. Diese Aussage ist das **Gesetz der Trägheit**, ein empirisches Gesetz der Mechanik.

Zum Beispiel bewegt sich ein Wagen, der sich bei $2\,\mathrm{m/s}$ auf einer horizontalen Spur bewegt, weiter bei $2\,\mathrm{m/s}$, wenn die resultierende Kraft auf ihr Null ist. Im gleichen Intervall bleibt ein Wagen zunächst in Ruhe, ebenfalls mit Null-resultierende Kraft, in Ruhe. Der Unterschied zwischen den beiden Bewegungen hängt von der Anfangsgeschwindigkeit ab.

Ein Objekt, das über einen Boden gleitet, verlangsamt sich normalerweise, weil der Boden und die Luft Widerstandskraft ausüben. Die Geschwindigkeitsverringerung deutet daher auf eine resultierende Kraft gegenüber der Bewegung hin.
:::

## Das zweite newtonsche Gesetz

:::teorema{#secondo-principio titolo="Resultierende Kraft und Beschleunigung"}
In einem Inertialsystem entspricht die resultierende Kraft auf einem Körper mit konstanter Masse $m$ seiner Masse mal seiner Beschleunigung,
$$
\vec R=m\vec a.
$$
Das ist **Newtons zweites Gesetz der Bewegung**, ein empirisches Gesetz. Die Beschleunigung zeigt in die gleiche Richtung wie die resultierende Kraft, weil die Masse positiv ist. Entlang einer Achse wird das Verhältnis $R_x=ma_x$.

Die Masse misst, wie viel die Geschwindigkeit unter der Einwirkung einer zugewiesenen Kraft verändert. Mit demselben Ergebnis erzeugt eine größere Masse eine geringere Beschleunigung. Tatsächlich
$$
a_x=\frac{R_x}{m}.
$$
Bei einer horizontalen resultierende Kraft von $12\,\mathrm{N}$ hat eine Masse von $3\,\mathrm{kg}$ eine Beschleunigung von $4\,\mathrm{m/s^2}$, bei einer Masse von $6\,\mathrm{kg}$ eine Beschleunigung von $2\,\mathrm{m/s^2}$. Die Krafteinheit erfüllt die Beziehung $1\,\mathrm{N}=1\,\mathrm{kg\cdot m/s^2}$.
:::

:::esempio{titolo="Zwei entgegengesetzte Kräfte auf einen Wagen"}
Ein Wagen der Masse $2\,\mathrm{kg}$ erlebt eine Kraft von $10\,\mathrm{N}$ nach rechts und eine Kraft von $4\,\mathrm{N}$ nach links. Die Spur ist horizontal und die vertikale Kräfte Gleichgewicht. Rechtschaffen als positiv gibt
$$
\begin{aligned}
R_x&=10\,\mathrm{N}-4\,\mathrm{N}=6\,\mathrm{N},\\[6pt]
a_x&=\frac{6\,\mathrm{N}}{2\,\mathrm{kg}}=3\,\mathrm{m/s^2}.
\end{aligned}
$$
Wenn der Wagen von der Ruhe beginnt und die Kräfte konstant bleiben für $2\,\mathrm{s}$, ergibt die Gleichung $v=v_0+at$ $v=6\,\mathrm{m/s}$. So verwenden wir Dynamik, um die Beschleunigung und die Gleichung für Bewegung mit konstanter Beschleunigung zu finden, um die Geschwindigkeit zu finden.
:::


:::osservazione{titolo="Von der physikalischen Situation zur Bewegungsgleichung"}
Um die Gleichung eines Körpers zu schreiben, werden zuerst die Objekte identifiziert, mit denen er interagiert. Die Erde übt das Gewicht aus, eine Auflage kann eine Normalkraft und Reibung ausüben, ein angespannter Faden übt eine Spannung aus. Jede Kraft im Diagramm entspricht somit einer erkannten physikalischen Interaktion.

Als nächstes wählen Sie eine Achse und weisen jedem Bauteil ein Zeichen zu. Die Stärke einer Kraft bleibt positiv, während ihre Komponente negativ sein kann, wenn die Kraft gegenüber der positiven Achse zeigt. Für den Wagen im Beispiel, würde die links als positiv statt geben $R_x=-6\,\mathrm{N}$ und $a_x=-3\,\mathrm{m/s^2}$. Beide Beschreibungen zeigen eine resultierende Kraft und eine Beschleunigung nach rechts.

Die anfängliche Geschwindigkeit ergänzt die Beschreibung der Bewegung. Wenn sich der Wagen zuerst nach links bewegt, würde er langsamer fahren, bis seine Geschwindigkeit abbricht; wenn das Ergebnis dann nach rechts bleibt, würde das Motorrad nach rechts fahren. Die Richtung der Beschleunigung kommt von den Kräften, während die Richtung der Bewegung auch davon abhängt, wie sich der Körper am Anfang bewegte.
:::

## Das dritte newtonsche Gesetz

:::teorema{#terzo-principio titolo="Kräfte einer Wechselwirkung"}
Wenn Körper $A$ eine Kraft auf Körper $B$ ausübt, dann übt Körper $B$ gleichzeitig eine Kraft auf $A$ gleich große, parallel zur ersten Kraft und zeigt in die entgegengesetzte Richtung. Wir schreiben, welche Körperkraft jede Kraft ausübt und auf welchen Körper sie wirkt
$$
\vec F_{A\to B}=-\vec F_{B\to A}.
$$
Das ist **Newtons drittes Gesetz der Bewegung**, ein empirisches Gesetz. Die beiden Kräfte wirken auf verschiedene Körper.

Wenn eine Hand eine Wand mit einer Kraft von $20\,\mathrm{N}$ drückt, übt die Wand auf der Hand eine Kraft von $20\,\mathrm{N}$ in die entgegengesetzte Richtung aus. Im Kraftdiagramm der Hand erscheint die Kraft der Wand auf der Hand; im Wanddiagramm erscheint die Kraft der Hand auf der Wand.
:::

:::attenzione{titolo="Gleich große entgegengesetzte Kräfte auf verschiedene Körper"}
Die beiden Kräfte in einer Interaktion stornieren nicht im Freikörper-Diagramm für einen einzelnen Körper. Zwei Wagen mit $2\,\mathrm{kg}$ und $4\,\mathrm{kg}$ Massen auf einer reibungslosen Spur interagieren durch eine Feder, die $8\,\mathrm{N}$ auf jede ausübt. Ihre Beschleunigungen haben die Magnituden $4\,\mathrm{m/s^2}$ und $2\,\mathrm{m/s^2}$ und zeigen in entgegengesetzte Richtungen. Die Kräfte haben die gleiche Größe, aber die verschiedenen Massen geben unterschiedliche Beschleunigungen.
:::

## Gleichgewicht und Reaktionskraft der Auflage

:::teorema{#equilibrio titolo="Kräftegleichgewicht am Massenpunkt"}
Die **Bedingung des Gleichgewichts** des materiellen Punktes ist, dass das Ergebnis der Kräfte nichts ist. Die Beschleunigung beträgt dann Null. Wenn es zunächst in Ruhe ist, bleibt es im **statischen Gleichgewicht**. Wenn seine Anfangsgeschwindigkeit ungleich Null ist, hält sie diese Geschwindigkeit aufrecht und wird als im dynamischen Gleichgewicht bezeichnet.

In einem zweidimensionalen Problem müssen beide Komponenten verschwinden, so
$$
\begin{cases}
R_x=0,\\[4pt]
R_y=0.
\end{cases}
$$
Wenn beispielsweise ein Körper $7\,\mathrm{N}$ nach rechts empfängt und stehen bleiben muss, muss eine zweite horizontale Kraft $-7\,\mathrm{N}$ sein. Diese Bedingung betrifft den materiellen Punkt; für einen ausgedehnten Körper, dessen Rotation ebenfalls untersucht wird, sind weitere Bedingungen für die Momente der Kräfte erforderlich.
:::

:::definizione{#reazione-normale titolo="Normalkraft"}
Eine Oberfläche, die einen Körper unterstützt, übt eine Kraft senkrecht zur Oberfläche aus, die **Normalkraft** genannt wird. Seine Größe wird durch $N$ bezeichnet. Das Wort Normal bedeutet senkrecht.

Ein Buch, das auf einer horizontalen Oberfläche ruht, unterliegt seinem Gewicht $P=mg$ nach unten und der Normalkraft $N$ nach oben. Das Gleichgewicht gibt, wenn man als positiv nach oben nimmt
$$
N-mg=0,
\qquad N=mg.
$$
Für ein Massenbuch $1\,\mathrm{kg}$, mit $g=9{,}81\,\mathrm{m/s^2}$, ist die Reaktion $9{,}81\,\mathrm{N}$ wert. Das Gewicht und die Normalkraft wirken auf dasselbe Buch, so dass sie ausgleichen. Der dritte Partner des Gewichts des Buches ist der Gravitationszug, den das Buch auf der Erde ausübt.

::grafico{assi=0 uguale=1 linee="-3,-0.5 3,-0.5" poligoni="-0.8,-0.5 0.8,-0.5 0.8,0.5 -0.8,0.5" vettori="0,0,0,2.2,N;0,0,0,-2.2,P" xmin=-3.5 xmax=3.5 ymin=-3 ymax=3 titolo="Kräftebild eines ruhenden Körpers auf einer waagerechten Ebene. Normalkraft und Gewichtskraft sind gleich groß und entgegengesetzt gerichtet"}
:::

:::osservazione{titolo="Die Reaktionskraft hängt von den übrigen Kräften ab"}
Wenn auf dem Buch auch eine vertikale Kraft $F$ nach unten ausgeübt wird, gibt das Gleichgewicht $N-mg-F=0$, dann $N=mg+F$. Zum Beispiel, mit Masse $1\,\mathrm{kg}$ und $F=3\,\mathrm{N}$, erhalten Sie $N=12{,}81\,\mathrm{N}$. Im Fall mit dem Gewicht und der Reaktion entlang der Vertikalen, folgt das Verhältnis $N=mg$ von der vertikalen Beschleunigung nichts. Im Allgemeinen wird die Reaktion aus der Gleichung der Bewegung, einschließlich aller vertikalen Kräfte. Ein gewöhnlicher Kontakt kann den Körper schieben; ein negativer Wert von $N$ würde darauf hinweisen, dass die Kontakthypothese überprüft werden muss.
:::

## Die Zugkraft in einem Faden

:::definizione{#tensione titolo="Spannung"}
Ein gestreckter Faden übt eine Kraft in seiner Richtung aus, die sich auf den Faden richtet. Sein Betrag wird **Seilspannung** genannt und mit $T$ angegeben. Im Idealfadenmodell wird die Masse und die Dehnung des Fadens vernachlässigt; wenn der Faden auf eine ideale Fuhre übergeht, wird auch die Masse und Reibung der Fuhre vernachlässigt.

Für eine Masse, die an einer einzigen vertikalen Schnur hängt, sind die Kräfte die Aufwärtsspannung und das Abwärtsgewicht. Wenn der Körper in Ruhe ist oder sich mit konstanter Geschwindigkeit bewegt, $T=mg$. Wenn es vertikal beschleunigt, nimmt es nach oben, wie positiv gibt
$$
T-mg=ma,
\qquad T=m(g+a).
$$
Für eine Masse von $2\,\mathrm{kg}$, die auf $1\,\mathrm{m/s^2}$, mit $g=9{,}81\,\mathrm{m/s^2}$, beschleunigt, ist die Spannung $21{,}62\,\mathrm{N}$. Da die Spannung das Gewicht übersteigt, zeigt die resultierende Kraft nach oben.

::grafico{assi=0 uguale=1 linee="-2,2.8 2,2.8;0,2.8 0,0.5" poligoni="-0.5,-0.5 0.5,-0.5 0.5,0.5 -0.5,0.5" vettori="0,0,0,2,T;0,0,0,-1.5,P" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=3.2 titolo="Eine hängende Masse beschleunigt nach oben, wenn die Seilkraft die Gewichtskraft übersteigt. Die Pfeile zeigen nur die Kräfte auf die Masse"}
:::

## Die Haftreibung

:::definizione{#attrito-statico titolo="Reibung zwischen relativ zueinander ruhenden Flächen"}
Die **Haftreibung** eine tangentiale Kraft zur Kontaktfläche, die den Beginn des Schiebevorgangs verhindern kann. Seine Größe passt sich der Kraft an, die benötigt wird, um das Schieben zu verhindern, bis zu einem maximalen Wert. In dem hier verwendeten Modell,
$$
0\leq F_s\leq\mu_sN.
$$
Die Zahl $\mu_s$ ist der **Haftreibungskoeffizient**. Er hängt von den Oberflächen ab und ist dimensionslos. Die maximale Haftreibung ist $F_{s,\max}=\mu_sN$.

Ein Gehäuse auf einer horizontalen Ebene, horizontal gezogen mit $5\,\mathrm{N}$ und noch still, erhält eine Reibung von $5\,\mathrm{N}$ in der entgegengesetzten Richtung. Wenn $\mu_sN=12\,\mathrm{N}$, ist dieses Gleichgewicht möglich, weil $5\leq12$. Der Wert $12\,\mathrm{N}$ ist die verfügbare Grenze; die tatsächliche Reibung in der beschriebenen Situation beträgt $5\,\mathrm{N}$.

Wenn die Kraft, die erforderlich ist, um die Kiste in Ruhe zu halten, die Grenze überschreitet, beginnt die Kiste zu rutschen. Gleichheit entspricht dem Grenzfall des Haftreibungsmodells.
:::

## Gleitreibung und Beschleunigung

:::definizione{#attrito-dinamico titolo="Reibung beim Gleiten"}
Wenn die Oberflächen relativ zueinander gleiten, gibt das Modell **Gleitreibung** die Größe der Reibungskraft an als
$$
F_d=\mu_dN,
$$
wobei $\mu_d$ der Gleitreibungskoeffizient ist. Die Kraft ist gegen die relative Gleitbewegung. Die Formel beschreibt ein ungefähres Modell, das für Probleme geeignet ist, bei denen die Koeffizienten als konstant behandelt werden.

Auf einer horizontalen Fläche, mit einer horizontalen Zugkraft $F$, keine zusätzlichen vertikalen Kräfte und null vertikale Beschleunigung, $N=mg$. Wenn der Körper nach rechts rutscht und $F$ nach rechts zeigt, dann nimmt er nach rechts als positiv, gibt Newtons zweites Gesetz
$$
F-\mu_dmg=ma.
$$
Für eine Box von $5\,\mathrm{kg}$, mit $\mu_d=0{,}20$, Kraft $F=20\,\mathrm{N}$ und mit hier $g=10\,\mathrm{m/s^2}$, ist die Reibung $10\,\mathrm{N}$ wert. Die resultierende Kraft ist daher $10\,\mathrm{N}$ und die Beschleunigung ist $2\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 linee="-3,-0.5 3,-0.5" poligoni="-0.6,-0.5 0.6,-0.5 0.6,0.5 -0.6,0.5" vettori="0,0,2,0,F;0,0,-1,0,Fd;0,0,0,5,N;0,0,0,-5,P" xmin=-3.5 xmax=3.5 ymin=-6 ymax=6 titolo="Ein Körper gleitet auf einer Ebene nach rechts. Die Gleitreibungskraft wirkt nach links. Gewichtskraft und Normalkraft gleichen sich aus"}
:::

:::osservazione{titolo="Bremsen allein durch Reibung"}
Wenn der Schlepper entfernt wird, während der Körper nach rechts rutscht, ist die horizontale Folge $-\mu_dmg$. Durch die Masse wird $a=-\mu_dg$ geteilt, bis der Strom weitergeht. Mit $\mu_d=0{,}20$ und $g=10\,\mathrm{m/s^2}$, die Beschleunigung ist $-2\,\mathrm{m/s^2}$. Nach dem Stopp ist die statische Situation erneut zu berücksichtigen; das Bremsmodell beschreibt keine weitere spontane Bewegung nach hinten.
:::
