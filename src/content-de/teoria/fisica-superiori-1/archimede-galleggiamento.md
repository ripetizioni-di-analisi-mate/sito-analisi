---
titolo: "Archimedischer Auftrieb und Schwimmen"
sommario: "Eingetauchtes Volumen, scheinbare Gewichtskraft, Dichte, Tragfähigkeit und Körper mit Zwangsbedingungen."
---

## Das archimedische Prinzip

:::osservazione{titolo="Größen und Einheiten in diesem Kapitel"}
Ein **Fluid** ist ein Stoff, der fließen kann und die Form seines Behälters annimmt. Zu den Fluiden gehören Flüssigkeiten wie Wasser und Öl sowie Gase wie Luft. Ein Fluid ist *in Ruhe*, wenn es sich nicht bewegt. Die **freie Oberfläche** einer Flüssigkeit, auch Flüssigkeitsspiegel genannt, ist die Fläche, an der die Flüssigkeit mit der Luft in Berührung steht.

- Eine **Kraft** ist ein Schub oder Zug und wird in Newton, Symbol $\mathrm N$ gemessen. Das **Gewicht** eines Körpers ist die Kraft, mit der die Erde sie nach unten zieht, und es steht $P$ geschrieben.
- Der Buchstabe $g$ gibt an, wie viele Newtons jedes Kilogramm wiegt. In der Nähe der Erdoberfläche ist es etwa $9{,}8\,\mathrm{N/kg}$ wert und in den Beispielen des Kapitels auf $10\,\mathrm{N/kg}$ gerundet. Ein $m$-Massenkörper hat $P=mg$ Gewicht, also wiegt ein $3\,\mathrm{kg}$-Körper $30\,\mathrm N$.
- Der Liter, Symbol $\mathrm L$, ist eine Einheit des Volumens. Ein Liter ist ein Kubikdezimeter, also $1000\,\mathrm{cm^3}$, und $1\,\mathrm L=0{,}001\,\mathrm m^3$.
- Die **Dichte** eines Stoffes ist seine Masse, geteilt durch sein Volumen. Es ist mit dem griechischen Buchstaben $\rho$ geschrieben, lesen Sie "rho". Das Wasser hat eine Dichte von $1000\,\mathrm{kg/m^3}$, das heißt $1\,\mathrm{kg/L}$. Ein Liter Wasser hat daher eine Masse von $1\,\mathrm{kg}$ und wiegt $10\,\mathrm N$.
- **Druck** ist die Kraft, die durch die Fläche geteilt wird, auf die die Kraft drückt. Es wird in Pascal, Symbol $\mathrm{Pa}$, und $1\,\mathrm{Pa}$ ist der Druck von $1\,\mathrm N$ auf $1\,\mathrm m^2$ gemessen. Tausend Pascals sind ein Kilopascal, $\mathrm{kPa}$. In einer Flüssigkeit mit Restdichte $\rho$ steigt der Druck mit der Tiefe. Wenn man um einen Abstand von $h$ nach unten geht, steigt es um $\rho g h$ (Kapitel auf Druck in Flüssigkeiten). In Wasser fügt jeder zusätzliche Meter $1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}$ hinzu.
:::

::::teorema{#archimede titolo="Gewichtskraft des verdrängten Fluids"}
Ein Körper, der in eine stille Flüssigkeit eingetaucht ist, erhält von der Flüssigkeit eine nach oben gerichtete Kraft, die **Archimedes-Spulung** genannt wird und mit $F_A$ gekennzeichnet wird.

Die Auftriebskraft kommt vom Druck. Die Flüssigkeit drückt auf den gesamten eingetauchten Teil der Körperoberfläche. Da der Druck mit der Tiefe zunimmt, drückt die Flüssigkeit härter auf die unteren Körperteile als auf die oberen Teile. Die Summe aller dieser Druckkräfte wird **resultant** genannt, und sie weist daher nach oben.

**Archimedes-Prinzip** besagt, dass das Schubmodul, das heißt sein Wert ohne Versanzeige, dem Gewicht der bewegten Flüssigkeit entspricht. Die verdrängte Flüssigkeit ist die Flüssigkeit, die den Raum besetzen würde, in dem der eingetauchte Teil des Körpers jetzt ist.

Der Band des eingetauchten Teils wird **immersed Volume** genannt und ist $V_i$ geschrieben. Es ist das Volumen, aus dem der Körper die Flüssigkeit ausschließt. Die Flüssigkeitsdichte wird $\rho_f$ geschrieben, wo der kleine Buchstabe $f$ für "fluid" steht. Die verdrängte Flüssigkeit hat Masse $\rho_f V_i$ und Gewicht $\rho_f V_i\,g$. Wenn die Flüssigkeitsdichte und $g$ gleich sind, d.h. sie haben an jedem Punkt den gleichen Wert, dann ist die Auftriebskraft daher
$$
F_A=\rho_f gV_i.
$$
Der Luftauftrieb auf dem exponierten Teil, also dem Körperteil außerhalb der Flüssigkeit, wird vernachlässigt, wenn er im Vergleich zum Flüssigkeitsauftrieb klein ist. Ein Liter Luft wiegt etwa $0{,}012\,\mathrm N$, ein Liter Wasser wiegt $10\,\mathrm N$.

:::dimostrazione
Bevor der Körper eingefügt wird, ist der Raum, den der eingetauchte Teil einnehmen wird, voller Flüssigkeit. Zwei Dinge wirken auf diesen Teil der Flüssigkeit: ihr Gewicht, das nach unten zeigt, und die Druckkräfte der umgebenden Flüssigkeit. Diese Flüssigkeit ist stationär, so dass die Druckkräfte auf ihrer Oberfläche ihr Gewicht ausgleichen. Ihr Ergebnis zeigt daher nach oben und hat eine Größe, die dem Gewicht des Anteils entspricht.

Wenn das Volumen die freie Oberfläche erreicht, wird Druck im Verhältnis zum atmosphärischen Druck verwendet, d.h. der Druck wird gemessen, beginnend mit dem Druck der Luft über der Flüssigkeit. Dieser relative Druck ist an der freien Oberfläche gleich Null, also gibt es keine Kraft, auf dieser Seite zu zählen.

Im Denken wird der Teil der Flüssigkeit jetzt durch einen Körper ersetzt, dessen eingetauchter Teil die gleiche Form hat. Der Druck an einem Punkt der umgebenden Flüssigkeit hängt von der Tiefe des Punktes ab, der gleich geblieben ist. Da die Drücke auf der benetzten Oberfläche gleich sind, ist die resultierende Druckkraft diejenige, die die ersetzte Flüssigkeit unterstützt. Die Auftriebskraft auf den Körper entspricht daher dem Gewicht dieser Flüssigkeit.

Dies zeigt, warum die Flüssigkeitsdichte in die Berechnung eintritt. Das Material, aus dem der Körper besteht, erscheint nicht in der Formel.
:::
::::

:::esempio{titolo="Druckunterschied an einem Prisma"}
Ein Prisma ist ein solider, gleich und paralleler, sogenannter Basen, wie eine Schachtel. Ein vertikales Prisma, das vollständig in Wasser der Dichte $1000\,\mathrm{kg/m^3}$ ist, hat die beiden horizontalen Grundlagen der Fläche $A=0{,}02\,\mathrm m^2$ und der Höhe $h=0{,}3\,\mathrm m$. Es stellt sich $g=10\,\mathrm{N/kg}$.

Die Unterseite ist $0{,}3\,\mathrm m$ tiefer als die obere. Der Druck $p_2$ auf der Unterseite ist somit höher als der Druck $p_1$ auf der Oberfläche durch
$$
p_2-p_1=\rho_f g h=1000\cdot10\cdot0{,}3\,\mathrm{Pa}=3000\,\mathrm{Pa}.
$$
Das Wasser drückt den Boden nach oben mit der Kraft $p_2A$ und den oberen Boden mit der Kraft $p_1A$. Die Kräfte auf den Seitenseiten sind horizontal und balancieren, denn in jeder Tiefe drückt das Wasser mit dem gleichen Druck von allen Seiten.
$$
F_A=p_2A-p_1A=(p_2-p_1)A=(3000\,\mathrm{Pa})(0{,}02\,\mathrm m^2)=60\,\mathrm N.
$$
Das Prismavolumen beträgt $Ah=0{,}02\,\mathrm m^2\cdot0{,}3\,\mathrm m=0{,}006\,\mathrm m^3$, d.h. $6\,\mathrm L$. Sechs Liter Wasser wiegen tatsächlich sechzig Newtons, wie Archimedes' Prinzip sagt.

In der Abbildung ist die horizontale Linie die Wasseroberfläche und die beiden Pfeile die Kräfte $p_1A$ und $p_2A$ auf den Basen.
:::

::grafico{assi=0 uguale=1 linee="-2,2 4,2" poligoni="0,0 2,0 2,1.5 0,1.5" vettori="1,1.9,1,1.5,;1,-1.35,1,0,p₂ A" etichette="2.8,0.75,h;1.25,1.7,p₁ A" xmin=-3 xmax=5 ymin=-2 ymax=3 titolo="Eingetauchtes Prisma. Auf die Unterseite wirkt die größere Kraft. Die Pfeile zeigen nur die senkrechten Komponenten"}

:::esempio{titolo="Ein Prisma ohne Drehung verschieben"}
Einen Körper zu übersetzen bedeutet, ihn zu bewegen, ohne ihn zu drehen. Im Fall des hohen Prisma $0{,}3\,\mathrm m$ sind die beiden horizontalen Seiten z. B. in der Tiefe von $0{,}15\,\mathrm m$ und $0{,}45\,\mathrm m$ zu finden. Im Vergleich zum Druck auf die freie Oberfläche sind die Erhöhungen $\rho_f g h$ $1000\cdot10\cdot0{,}15\,\mathrm{Pa}=1500\,\mathrm{Pa}$ bzw. $1000\cdot10\cdot0{,}45\,\mathrm{Pa}=4500\,\mathrm{Pa}$.

Wenn man das Prisma von $0{,}20\,\mathrm m$ senkt, erreicht man $0{,}35\,\mathrm m$ und $0{,}65\,\mathrm m$ Flächen in der Tiefe. Die Senkung fügt $1000\cdot10\cdot0{,}20\,\mathrm{Pa}=2000\,\mathrm{Pa}$ zu beiden Messwerte, die $3500\,\mathrm{Pa}$ und $6500\,\mathrm{Pa}$ werden. Der Druckunterschied zwischen den beiden Streben ist $\Delta p_1$ vor der Absenkung und $\Delta p_2$ danach. Der griechische Buchstabe $\Delta$, delta, bezeichnet einen Unterschied.
$$
\begin{aligned}
\Delta p_1&=4500\,\mathrm{Pa}-1500\,\mathrm{Pa}=3000\,\mathrm{Pa},\\
\Delta p_2&=6500\,\mathrm{Pa}-3500\,\mathrm{Pa}=3000\,\mathrm{Pa}.
\end{aligned}
$$
Der Druck steigt in der Flüssigkeit mit der gleichen Geschwindigkeit, d.h. jeder zusätzliche Meter Tiefe fügt immer $10000\,\mathrm{Pa}$ hinzu. Solange das ganze Objekt benetzt bleibt, steigen die Drücke an den oberen und unteren Flächen um dieselbe Menge und ihre Netto-Vertikalkraft hält die gleiche Größe.

Diese Argumentation beruht auf der einheitlichen Dichte der Flüssigkeit und der Steifigkeit des Prismas. Ein Körper ist steif, wenn er weder Form noch Volumen ändert. Für einen Körper, der komprimiert, der Abstand zwischen den Flächen und das untergetauchte Volumen auf dem Weg nach unten, und die Auftriebskraft mit ihnen.

In der Grafik gibt die Gerade den Manometerdruck in Kilopascals in jeder Tiefe an. Die Punkte A, B, C und D sind die vier Flächen.

::grafico{f="10*x" punti="0.15,1.5,pieno,A;0.45,4.5,pieno,B;0.35,3.5,pieno,C;0.65,6.5,pieno,D" xmin=0 xmax=0.78 ymin=0 ymax=8 nomi="profondità (m),p_rel (kPa)" titolo="Vor dem Absenken liegen die Flächen bei A und B, danach bei C und D. Der Druckunterschied beträgt stets 3 kPa."}
:::

## Eingetauchtes Volumen und Umkehraufgaben

:::osservazione{#inverse titolo="Das Volumen bestimmen, das Fluid verdrängt"}
Das äußere Volumen $V$ eines Körpers ist der Raum, der von seiner äußeren Oberfläche, einschließlich aller Hohlräume, umschlossen ist. Ein Körper ist wasserdicht, wenn die Flüssigkeit nicht hineinkommt.

- Für einen starren, wasserdichten Körper, der vollständig untergetaucht ist, nimmt der eingetauchte Teil sein äußeres Volumen ein, also $V_i=V$.
- Ein teilweise eingetauchter Körper gibt $V_i<V$.
- Eine Schachtel, d.h. leer innen, ist trocken, wenn sie geschlossen ist, so dass das Wasser draußen bleibt. Für eine hohle versiegelte Box wird das eingetauchte Außenvolumen verwendet, dazu gehört auch die Hohlraum, da auch die Flüssigkeit aus der Hohlraumhöhle ausgeschlossen ist.
- Wenn eine Öffnung Wasser in einen Teil der Kavität erlaubt, ist die Flüssigkeit, die eintritt, nicht mehr von diesem Volumen ausgeschlossen.

Ein umgekehrtes Problem gibt die Auftriebskraft und fragt nach dem eingetauchten Volumen oder nach der Flüssigkeitsdichte. Aus der Formel $F_A=\rho_f gV_i$, die beide Seiten durch $\rho_f g$ teilt, ergibt sich
$$
V_i=\frac{F_A}{\rho_f g}.
$$
Mit einem Schub von $72\,\mathrm N$ in einem Öl der Dichte $800\,\mathrm{kg/m^3}$ und $g=10\,\mathrm{N/kg}$, das Volumen bewegt $\dfrac{72}{800\cdot10}\,\mathrm m^3=0{,}009\,\mathrm m^3$. Das ist $9\,\mathrm L$, weil $1\,\mathrm L=10^{-3}\,\mathrm m^3$. Wenn ein Teil des Körpers hervorsteht, bestimmt der Auftrieb allein nicht das Gesamtvolumen.

Wenn die Auftriebskraft und das eingetauchte Volumen bekannt sind, ergibt die Division durch $gV_i$ stattdessen die Flüssigkeitsdichte. Mit den gleichen Daten
$$
\rho_f=\frac{F_A}{gV_i}=\frac{72}{10\cdot0{,}009}\,\mathrm{kg/m^3}=800\,\mathrm{kg/m^3}.
$$

Ein Überlaufgefäß hat ein Auslassloch in seiner Seite. Wenn ein Körper eingetaucht wird, steigt der Füllstand, und die Flüssigkeit über dem Austritt fließt heraus und wird in einem zweiten Gefäß gesammelt. Das gesammelte Volumen entspricht dem verdrängten Volumen, wenn die Flüssigkeit bereits vor dem Eintauchen am Auslass ist. Ist der Anfangspegel niedriger, füllt ein Teil des verdrängten Volumens den Raum bis zum Ausgang. Um das untergetauchte Volumen zu finden, wird das Volumen, das benötigt wird, um den Austritt zu erreichen und das gesammelte Wasser hinzugefügt.
:::

:::esempio{titolo="Geschlossener und gefluteter Hohlraum"}
Zwei Schalen desselben Typs haben ein äußeres Volumen von $5\,\mathrm L$ und einen Hohlraum von $3\,\mathrm L$. Das Schalenmaterial, das ist das Material, aus dem jede Schale besteht, nimmt daher $5\,\mathrm L-3\,\mathrm L=2\,\mathrm L$ ein. Sie sind voll in Wasser getaucht, mit $\rho_f=1\,\mathrm{kg/L}$ und $g=10\,\mathrm{N/kg}$.

Die versiegelte Schale hat ihre Hohlraum voll von Luft und schließt alle $5\,\mathrm L$ aus. Die zweite Schale hat Öffnungen, und im Gleichgewicht ist ihre Kavität voller Wasser, das mit der umgebenden Flüssigkeit verbunden ist. Die Buoyancy auf dieser Schale stammt also aus dem $2\,\mathrm L$, der vom Schalenmaterial besetzt ist. Jeder Liter ohne gibt $10\,\mathrm N$ Auftrieb. Die beiden Auftriebskräfte sind $50\,\mathrm N$ bzw. $20\,\mathrm N$.

Das Ergebnis für die offene Schale geht davon aus, dass das Wasser im Inneren Teil der umgebenden Flüssigkeit bleibt. In der Physik ist ein System die Gesamtheit der Körper, deren Kräfte addiert werden. Wenn ein System definiert ist, um sowohl die Schale als auch das Wasser darin zu enthalten, ändert sich die Oberfläche, auf der die Druckkräfte berechnet werden, und das Gewicht des inneren Wassers wird dem Gewicht des Systems hinzugefügt. Das Gleichgewicht bleibt konstant, vorausgesetzt das Gewicht und die Kontaktfläche beziehen sich auf das gleiche System.

::grafico{assi=0 uguale=1 linee="-0.5,3 7.5,3;0,0 3,0 3,2 0,2 0,0;5.32,2 4,2 4,0 7,0 7,2 5.68,2;5.32,2 5.32,1.58 4.4,1.58 4.4,0.42 6.6,0.42 6.6,1.58 5.68,1.58 5.68,2" poligoni="0.4,0.42 2.6,0.42 2.6,1.58 0.4,1.58" etichette="1.5,1,aria;5.5,1,acqua;5.5,2.35,apertura" xmin=-0.65 xmax=7.63 ymin=-0.55 ymax=3.3 titolo="Die Hohlräume haben dasselbe Volumen. Der offene Hohlraum ist mit der äußeren Flüssigkeit verbunden."}
:::

## Scheinbares Gewicht

:::teorema{#apparente titolo="Zugkraft am Kraftmesser"}
Ein Leistungsprüfstand ist ein Werkzeug mit einer Feder, die eine Kraft in newton misst. Ein Körper, der mit einem Faden an einem Leistungsprüfstand hängt, wird mit einer Kraft von $T$, der so genannten Spannung, nach oben gezogen, und der Leistungsprüfstand zeigt den Wert von $T$ an.

Betrachten wir einen Körper, der von einer Federwaage darüber schwebt, stationär und ohne andere Kontakte untertaucht ist. Drei Kräfte wirken auf den Körper.

- Das Gewicht $P$ zeigt nach unten.
- Die Spannung $T$ der Schnur zeigt nach oben.
- Die Auftriebskraft $F_A$ zeigt nach oben.

Der Körper ist stationär, also die Aufwärtskräfte und die Abwärtskraftbilanz und $T+F_A=P$. Die Lesart ist $T=P-F_A$, vorausgesetzt, die Schnur bleibt straff. Die Lesart unter diesen Bedingungen wird **scheinliches Gewicht** genannt. Das Gravitationsgewicht $P$ ist unverändert, da die Masse des Körpers und $g$ innerhalb und außerhalb der Flüssigkeit gleich sind.

Wenn ein Feststoff $90\,\mathrm N$ wiegt, bei dem der Luftauftrieb vernachlässigt wird und der Federkraftmesser $60\,\mathrm N$ liest, wenn der Feststoff vollständig in Wasser getaucht ist, beträgt der Auftrieb $F_A=P-T=90\,\mathrm N-60\,\mathrm N=30\,\mathrm N$. Der Unterschied $P-T$ wird auch als scheinbarer Gewichtsverlust.

Die beiden Messwerte geben die Dichte des Festkörpers an. $\rho_c$ sei die Dichte des Körpers, wo der Buchstabe $c$ für "Korporate", italienisch für Körper, steht und $V$ sein Volumen sein soll. Die Masse des Feststoffs ist $\rho_cV$. Das Gewicht des Festkörpers und der scheinbare Verlust sind $\rho_c Vg$ bzw. $\rho_f Vg$. Die erste durch die zweite zu teilen gibt
$$
\frac{P}{P-T}=\frac{\rho_c Vg}{\rho_f Vg}=\frac{\rho_c}{\rho_f},
\qquad
\frac{\rho_c}{\rho_f}=\frac{90}{30}=3.
$$
Der Feststoff hat die dreifache Dichte des Wassers, das ist $3000\,\mathrm{kg/m^3}$. Das gleiche Band $V$ erscheint im Gewicht und in der Auftriebskraft und löscht, weil das Eintauchen vollständig ist, und so $V_i=V$.
:::

:::osservazione{#reazione-bilancia titolo="Auf das Gefäß übertragene Kraft"}
Ein Wasserbehälter ruht auf einer Waage. Ein Körper, der von einer unabhängigen Stütze festgehalten wird, wird eingetaucht, ohne das Gefäß zu berühren und ohne Wasser auszulassen. Das Wasser drückt mit der Kraft $F_A$ auf den Körper. Newtons drittes Gesetz, das Prinzip der Handlung und Reaktion, besagt, dass, wenn ein Körper eine Kraft auf einen zweiten Körper ausübt, der zweite auf den ersten eine Kraft von gleicher Größe und entgegengesetzter Richtung ausübt. Durch dieses Gesetz übt der Körper eine gleiche Abwärtskraft auf das Wasser aus. Die Skala misst daher eine Kraft, die $F_A$ höher ist als ihre Messung mit dem Körper aus der Flüssigkeit heraus.

Zeigt die Skala Masse, steigt die Lesemenge um $\Delta m=\dfrac{F_A}{g}$. Mit einem Schub von $3\,\mathrm N$ und $g=10\,\mathrm{N/kg}$ steigt das Lesen um $\dfrac{3}{10}\,\mathrm{kg}=0{,}3\,\mathrm{kg}$. Das Gewicht des Wassers und des Schiffes ist gleich geblieben. Die äußere Stütze trägt den Teil des Körpergewichts, dass Auftrieb nicht ausgleicht, das ist $P-F_A$.
:::

:::esempio{titolo="Anzeige eines Kraftmessers bis zum Erschlaffen des Seils"}
Ein Körper wiegt $45\,\mathrm N$ und hat ein Volumen von $5\,\mathrm L$. Mit $\rho_f=1\,\mathrm{kg/L}$ und $g=10\,\mathrm{N/kg}$ wird es allmählich in Wasser getaucht. Jeder Liter unter Wasser verdrängt $1\,\mathrm{kg}$ Wasser und fügt $10\,\mathrm N$ Auftrieb hinzu. Die Federwaage $T=P-F_A$ sinkt daher für jeden zusätzlichen Liter unter Wasser um $10\,\mathrm N$.

Der Messwert ist null, wenn die Druckkraft $45\,\mathrm N$ erreicht, also $V_i=4{,}5\,\mathrm L$. In der Grafik ist Punkt A der Körper ganz aus dem Wasser und Punkt B ist der Körper mit $4{,}5\,\mathrm L$ Tauchen.

Die Anwendung der gleichen Formel bei $5\,\mathrm L$ würde $45\,\mathrm N-50\,\mathrm N=-5\,\mathrm N$ geben. Das negative Vorzeichen zeigt, dass vollständiges Untertauchen eine Abwärtskraft von $5\,\mathrm N$ erfordert, um das Gleichgewicht zu erhalten. Ein Schwingstand über dem Körper zieht nur nach oben, dann wird der Faden locker. Von dort aus brauchen wir eine andere Bindung, um größere Tauchen zu erzwingen, z. B. einen Bodenfaden.

::grafico{linee="0,45 4.5,0" punti="0,45,pieno,A;4.5,0,pieno,B" xmin=0 xmax=6 ymin=0 ymax=52 nomi="Vᵢ (L),tensione (N)" titolo="Der Abschnitt endet bei 4,5 L. Dort wird der Faden schlaff. Bei tieferem Eintauchen kann er das Gleichgewicht nicht aufrechterhalten."}
:::

:::osservazione{titolo="Wann der Auftrieb in Luft eine Rolle spielt"}
Das Wiegen in der Luft eines stillstehenden Körpers von Volumen $V$ gibt $T_\mathrm{aria}=P-\rho_\mathrm{aria} Vg$. Im Wasser, bei Volltauchen und ohne Kontakt, hat man $T_\mathrm{acqua}=P-\rho_\mathrm{acqua}Vg$. Durch die Entfernung der zweiten Messwert aus der ersten, das Gewicht $P$ wird gelöscht. Der Unterschied zwischen den Messwerten ist also
$$
T_\mathrm{aria}-T_\mathrm{acqua}=(\rho_\mathrm{acqua}-\rho_\mathrm{aria})Vg.
$$
Für einen Körper von $0{,}005\,\mathrm m^3$, mit $g=10\,\mathrm{N/kg}$ und Dichte von Wasser und Luft von $1000$ und $1{,}2\,\mathrm{kg/m^3}$, der Unterschied ist
$$
(1000-1{,}2)\cdot0{,}005\cdot10\,\mathrm N=49{,}94\,\mathrm N.
$$
Der Auftrieb im Wasser allein beträgt $1000\cdot0{,}005\cdot10\,\mathrm N=50\,\mathrm N$. Der Abstand von $0{,}06\,\mathrm N$ zwischen den beiden Werten ist der Luftdruck, $1{,}2\cdot0{,}005\cdot10\,\mathrm N$.

Die Auflösung eines Instruments ist der kleinste Unterschied, den das Instrument unterscheidet. Ein Werkzeug mit einer Auflösung von $1\,\mathrm N$ unterscheidet nicht den Abstand von $0{,}06\,\mathrm N$. In einer Messung, die hundertstel Newton unterscheidet, die den ganzen Unterschied zum Auftrieb vom Wasser zuweist, führt stattdessen eine sichtbare Diskrepanz ein.
:::

## Freies Schwimmen

:::teorema{#galleggiamento titolo="Auftriebskraft gleich Gewichtskraft"}
Ein Körper schwebt frei, wenn er in der drahtlosen Flüssigkeit und ohne Stützen steht. Ein Körper, der in der Ruhe unter der einzigen Aktion des Gewichts, nach unten, und des Schubs, nach oben schwimmt, erfüllt
$$
F_A=P.
$$
Die Buoyancy wächst mit dem eingetauchten Volumen und erreicht seinen größten Wert $\rho_f gV$, wenn das gesamte Volumen $V$ des Körpers eingetaucht wird. Der Vergleich des Gewichts mit diesem maximalen Auftrieb ergibt drei Fälle.

- Liegt das Gewicht für das vollständige Eintauchen unter dem Auftrieb, schwebt der Körper mit einem Teil davon über der Oberfläche. Das eingetauchte Volumen ist das, für das der Auftrieb Gewicht gleicht.
- Übersteigt das Gewicht den maximalen Auftrieb, so balanciert kein eingetauchtes Volumen den Körper, denn $V_i$ liegt bei höchstens $V$. Der Körper sinkt.
- Wenn die beiden Kräfte genau bei vollständiger Eintauchen übereinstimmen, bleibt der Körper in Ruhe und vollständig in einer idealen einheitlichen Flüssigkeit, d.h. einer Flüssigkeit mit der gleichen Dichte in jeder Tiefe, suspendiert.

Ein Boot, das $5000\,\mathrm N$ wiegt, erhält $5000\,\mathrm N$ Schub, wenn es schwimmt. In Süßwasser der Dichte $1000\,\mathrm{kg/m^3}$ ist das Volumen $\dfrac{5000}{1000\cdot10}\,\mathrm m^3=0{,}5\,\mathrm m^3$ eingetauft. Denserwasser gibt die gleiche Kraft für ein kleineres verdrängtes Volumen. Im Meerwasser, das eine Dichte von ca. $1025\,\mathrm{kg/m^3}$ hat, ist das Volumen $\dfrac{5000}{1025\cdot10}\,\mathrm m^3\approx0{,}49\,\mathrm m^3$ eingetauft. In diesem Vergleich wird das Gewicht fixiert und das eingetauchte Volumen angepasst.
:::

:::esempio{titolo="Drei Blöcke gleichen Volumens"}
Drei starre Blöcke des Volumens $3\,\mathrm L$ werden aus der Ruhe entlassen, während sie vollständig in Wasser, weg vom Boden und ohne Saiten befestigt. Luft über der Oberfläche hat vernachlässigbare Auswirkungen. Jeder Block verdrängt $3\,\mathrm L$ Wasser, das ist $3\,\mathrm{kg}$. Mit $g=10\,\mathrm{N/kg}$ ist die anfängliche Auftriebskraft $30\,\mathrm N$ für jeden Block. Die Ergebnisse unterscheiden sich je nachdem, wie ihre Gewichte $P=mg$ mit denen $30\,\mathrm N$ vergleichen.

| Masse | Körpergewicht | Ideales Modell |
| --- | --- | --- |
| $2{,}1\,\mathrm{kg}$ | $21\,\mathrm N$ | Salz und schwimmt über der Oberfläche. |
| $3{,}0\,\mathrm{kg}$ | $30\,\mathrm N$ | Bleib im Gleichgewicht. |
| $3{,}6\,\mathrm{kg}$ | $36\,\mathrm N$ | Er kommt runter. |

Für den ersten Block übersteigt der Auftrieb zunächst das Gewicht, so dass der Block steigt. Wenn sie die Oberfläche erreicht, beginnt sie zu entstehen und schließt weniger Wasser aus, so dass der Auftrieb abnimmt. Die Druckkraft ist genau $21\,\mathrm N$ wert, wenn das Tauchen auf $2{,}1\,\mathrm L$ fällt und dort der Block mit $0{,}9\,\mathrm L$ aus dem Wasser schwimmt.

Der zweite Block hat ein Gewicht, das der Auftriebskraft entspricht und braucht keine Kontaktkraft, um unter Wasser zu bleiben.

Für den dritten Block ist die Auftriebskraft bereits auf ihrem Maximum, so dass eine weitere $36\,\mathrm N-30\,\mathrm N=6\,\mathrm N$ Auftriebskraft benötigt wird, um ihr Gewicht auszugleichen. Der Block geht nach unten.

Im Graphen ist die abfallende Linie die auftriebsstarke Kraft bis $3\,\mathrm L$ untergetaucht. Die Punkte A und B sind die Gleichgewichte der ersten und zweiten Blöcke.

::grafico{linee="0,0 3,30;0,21 3,21;0,30 3,30;0,36 3,36" punti="2.1,21,pieno,A;3,30,pieno,B" etichette="0.7,38,P = 36 N" xmin=0 xmax=3.3 ymin=0 ymax=41 nomi="volume immerso (L),forza (N)" titolo="Die waagerechten Geraden zeigen die drei Gewichtskräfte. Nur A und B liegen auf dem steigenden Abschnitt."}
:::

:::osservazione{titolo="Kleine vertikale Auslenkungen aus der Gleichgewichtslage"}
Der horizontale Querschnitt eines Körpers ist die Figur, die durch Schneiden mit einer horizontalen Ebene erhalten wird. Ein senkrechter Schwimmer hat den gleichen Abschnitt, der Fläche $A$ in jeder Höhe.

Mit dem festen Flüssigkeitsstand, senken Sie den Float um $\Delta h$. Der Schwimmer bleibt teilweise unter Wasser. Das eingetauchte Volumen steigt um $A\,\Delta h$. Sein Gewicht bleibt konstant, während seine Auftriebskraft um $\rho_f g A\Delta h$ ansteigt. Beim Freisetzen zeigt die anfängliche resultierende Kraft nach oben, weil die beiden Kräfte vor der Verschiebung und dem Auftrieb jetzt mehr Gewicht ausbalanciert sind. Die Erhöhung des Schwimmers reduziert den Auftrieb und gibt eine nach unten gerichtete resultierende Kraft.

Für $A=0{,}04\,\mathrm m^2$ und eine Senkung von $2\,\mathrm{cm}=0{,}02\,\mathrm m$ in Wasser, bewegen sich $0{,}04\,\mathrm m^2\cdot0{,}02\,\mathrm m=0{,}0008\,\mathrm m^3$ mehr. Die Ausgabe ergibt sich aus der $1000\cdot10\cdot0{,}0008\,\mathrm N=8\,\mathrm N$ nach oben mit $g=10\,\mathrm{N/kg}$.

Ein Gleichgewicht ist **stabil**, wenn die Kräfte nach einer kleinen Verschiebung den Körper wieder in seine Ausgangsposition bringen. Das Gleichgewicht ist in diesem Modell für kleine vertikale Verschiebungen stabil. Stabilität gegen Rotationen hängt auch davon ab, wo das Gewicht und die Auftriebskraft wirken.
:::

## Eingetauchter Volumenanteil

::::teorema{#frazione titolo="Verhältnis der Dichten"}
Der **immersed Fraktion** ist das Verhältnis $\dfrac{V_i}{V}$ des eingetauchten Volumens zum Gesamtvolumen des Körpers. Ein Bruch von $0{,}9$ bedeutet, dass $90\%$ des Volumens unter Wasser ist und $10\%$ entsteht.

Für einen Körper, der frei in einer einheitlichen Flüssigkeit schwebt, ist der eingetauchte Anteil
$$
\frac{V_i}{V}=\frac{\rho_c}{\rho_f},
$$
wobei $\rho_c=\dfrac{m}{V}$ die mittlere Körperdichte ist, die auf dem äußeren Volumen basiert, das Flüssigkeit bei vollständiger Eintauchen ausschließen würde.

Ein Körper ist homogen, wenn er aus einem einzigen Material ohne Hohlraum besteht, und dann ist die mittlere Dichte die Dichte des Materials. Für einen Hohlkörper ist das äußere Volumen der Hohlraum, so dass die mittlere Dichte niedriger ist als die des Materials. Eine dichte Masse $2\,\mathrm{kg}$ und das äußere Volumen $5\,\mathrm L$ haben eine mittlere Dichte $\dfrac{2\,\mathrm{kg}}{5\,\mathrm L}=0{,}4\,\mathrm{kg/L}$, unabhängig vom Material der Wände.

Das Verhältnis $\dfrac{\rho_c}{\rho_f}$ wird die relative Dichte des Körpers in Bezug auf die Flüssigkeit genannt. Die beiden Dichten sind in derselben Einheit, also ist die relative Dichte eine Zahl ohne Einheit.

:::dimostrazione
Das Gleichgewicht setzt die Auftriebskraft $\rho_f gV_i$ gleich Gewicht $mg=\rho_c Vg$, wo $m=\rho_cV$ verwendet wurde.
$$
\rho_f gV_i=\rho_c Vg
$$
Teilung durch das positive Produkt $\rho_f gV$. Auf der linken Seite werden $\rho_f$ und $g$ vereinfacht, auf der rechten Seite werden $V$ und $g$ vereinfacht.
$$
\frac{V_i}{V}=\frac{\rho_c}{\rho_f}
$$
Die Fraktion über Wasser ist eine minus die untergetauchte Fraktion, das heißt $1-\dfrac{V_i}{V}$.
:::
::::

:::esempio{titolo="Volumen unter und über Wasser"}
In Wasser der Dichte $1000\,\mathrm{kg/m^3}$ hat ein Block der Dichte $600\,\mathrm{kg/m^3}$ einen Bruch von $\dfrac{600}{1000}=0{,}6$ eingetauft, so dass es sechs Zehntel seines Volumens taucht, d.h. $60\%$. Wenn es insgesamt $20\,\mathrm L$ Volumen hat, taucht es $0{,}6\cdot20\,\mathrm L=12\,\mathrm L$ ein und lässt $20\,\mathrm L-12\,\mathrm L=8\,\mathrm L$ entstehen.

Bei einem vertikalen Prisma mit konstantem Querschnitt gilt der gleiche Anteil für Höhen, da das eingetauchte Volumen die Querschnittsfläche mal die eingetauchte Höhe ist und das Gesamtvolumen gleich Fläche mal die Gesamthöhe ist. Wenn der Querschnitt variiert, werden die Volumen direkt verwendet.

Die Grafik zeigt den eingetauchten Bruch in Abhängigkeit von der relativen Dichte. Punkt A ist der Block dieses Beispiels. Punkt B ist ein Körper mit der gleichen Dichte wie die Flüssigkeit, die vollständig eingetaucht ist.
:::

::grafico{f="x" nomi="ρc / ρf,Vᵢ / V" punti="0.6,0.6,pieno,A;1,1,pieno,B" xmin=0 xmax=1 ymin=0 ymax=1.1 titolo="Der eingetauchte Anteil wächst mit der relativen Dichte. Bei B ist der Körper gerade vollständig eingetaucht"}

:::esempio{titolo="Veränderlicher Querschnitt und eingetauchter Volumenanteil"}
Ein aufrechter Schwimmer besteht aus zwei übereinander gestapelten Abschnitten. Die unteren $10\,\mathrm{cm}$ haben eine horizontale Querschnittsfläche von $100\,\mathrm{cm^2}$ und die oberen $10\,\mathrm{cm}$ eine Fläche von $200\,\mathrm{cm^2}$. Das Volumen jedes Abschnitts ist seine Fläche mal seine Höhe, das ist $100\,\mathrm{cm^2}\cdot10\,\mathrm{cm}=1000\,\mathrm{cm^3}$ für den ersten und $2000\,\mathrm{cm^3}$ für den zweiten. Ihre Volumen sind daher $1\,\mathrm L$ und $2\,\mathrm L$, und das Gesamtvolumen beträgt $3\,\mathrm L$. Wenn der Schwimmer eine Masse von $2\,\mathrm{kg}$ hat, verdrängen sie $2\,\mathrm{kg}$ Wasser, das heißt $2\,\mathrm L$, um im Wasser zu bleiben.

Das Erreichen dieses Volumens nimmt den gesamten unteren Abschnitt, der den ersten Liter liefert. Ein Liter des oberen Teils muss noch untergetaucht werden. Jeder Zentimeter in diesem Abschnitt beträgt $200\,\mathrm{cm^2}\cdot1\,\mathrm{cm}=200\,\mathrm{cm^3}=0{,}2\,\mathrm L$, also brauchen wir noch weitere $\dfrac{1}{0{,}2}\,\mathrm{cm}=5\,\mathrm{cm}$.

Die untergetauchte Höhe beträgt $10\,\mathrm{cm}+5\,\mathrm{cm}=15\,\mathrm{cm}$ von $20\,\mathrm{cm}$ oder drei Vierteln. Das untergetauchte Volumen beträgt $2\,\mathrm L$ von $3\,\mathrm L$, oder zwei Dritteln der Gesamtsumme.

In der Grafik ist Punkt A die Schwimmposition und der Abschnittwechsel entspricht dem Punkt, an dem sich die Steigung verdoppelt, von $0{,}1\,\mathrm L$ auf $0{,}2\,\mathrm L$ pro Zentimeter.

::grafico{linee="0,0 10,1 20,3" punti="10,1,pieno;15,2,pieno,A;20,3,pieno" xmin=0 xmax=22 ymin=0 ymax=3.6 nomi="altezza immersa (cm),volume immerso (L)" titolo="Jeder Zentimeter Eintauchtiefe entspricht unten 0,1 L und oben 0,2 L."}
:::

## Belastung von Schwimmkörpern

:::teorema{#carichi titolo="Gesamtmasse und verfügbares Volumen"}
Ein Schwimmer mit einer Last überschwimmt wie ein einziger Körper, dessen Gewicht die Summe der beiden Gewichte ist. Betrachten Sie einen starren Schwimmer der Masse $m_0$ mit einer Last von $m_c$ über Wasser gehalten. Die Auftriebskraft $\rho_f gV_i$ entspricht dem Gesamtgewicht $(m_0+m_c)g$. Die Trennung beider Seiten durch $g$, Gleichgewicht ergibt
$$
\rho_f V_i=m_0+m_c.
$$
Im Wasser sind die verdrängten Liter mit $\rho_f=1\,\mathrm{kg/L}$ bis zu den gesamten Kilogramm.

Das für eine zusätzliche Masse $\Delta m$ erforderliche zusätzliche Volumen ist $\Delta V_i=\dfrac{\Delta m}{\rho_f}$. Im Wasser tauchen $3\,\mathrm{kg}$ zusätzliche Lasten wieder $3\,\mathrm L$ ein.

Die **payload** ist die größte Masse der Last. Wenn das größte vertauschbare Volumen $V_{\max}$ ist, beträgt die begrenzende Nutzlast $\rho_f V_{\max}-m_0$.

Mit $V_{\max}=80\,\mathrm L$ in Wasser mit Dichte $1\,\mathrm{kg/L}$ und einer Schwimmermasse von $24\,\mathrm{kg}$ beträgt die begrenzende Nutzlast $1\cdot80\,\mathrm{kg}-24\,\mathrm{kg}=56\,\mathrm{kg}$. Das Volumen, das aus dem Wasser bleibt, wird Reserve über Wasser genannt. Wenn $10\,\mathrm L$ über Wasser bleiben muss, wird das maximale untergetauchte Volumen $80\,\mathrm L-10\,\mathrm L=70\,\mathrm L$ und die Nutzlast sinkt auf $70\,\mathrm{kg}-24\,\mathrm{kg}=46\,\mathrm{kg}$.
:::

:::esempio{titolo="Gewichtskraft und Auftriebskraft der Last selbst"}
Eine wasserdichte Plattform mit externem Volumen $24\,\mathrm L$ hat Masse $12\,\mathrm{kg}$ und trägt eine Last von $8\,\mathrm{kg}$. Die Gesamtmasse ist $12\,\mathrm{kg}+8\,\mathrm{kg}=20\,\mathrm{kg}$. In Wasser, wo jeder Liter verdrängt ein Kilogramm unterstützt, verschiebt das System insgesamt $20\,\mathrm L$.

Bleibt die Last trocken, bietet die Plattform alle $20\,\mathrm L$ Verdrängungen und hat $24\,\mathrm L-20\,\mathrm L=4\,\mathrm L$ über der Oberfläche. Um eine Reserve von $5\,\mathrm L$ über der Oberfläche zu halten, taucht die Plattform höchstens $24\,\mathrm L-5\,\mathrm L=19\,\mathrm L$ ein und unterstützt $19\,\mathrm{kg}$ insgesamt. Die Trockenlast sinkt somit auf $19\,\mathrm{kg}-12\,\mathrm{kg}=7\,\mathrm{kg}$.

In der ersten Grafik gibt die Gerade das Volumen über Wasser für jede Trockenlast an, die in Litern $12$ minus die Kilogramm der Last beträgt. Punkt A ist die $7\,\mathrm{kg}$ Last und Punkt B die $8\,\mathrm{kg}$ Last.

Wird die ursprüngliche Last von $8\,\mathrm{kg}$ unter der Plattform aufgehängt und schließt sie $1\,\mathrm L$ Wasser aus, so hat das System noch die gleiche Gesamtmasse und bewegt sich $20\,\mathrm L$. Ein Liter wird durch die Ladung geliefert. Die Plattform bewegt sich dann $20\,\mathrm L-1\,\mathrm L=19\,\mathrm L$ und lässt $24\,\mathrm L-19\,\mathrm L=5\,\mathrm L$ entstehen.

Das Gewicht der Last ist in den beiden Fällen gleich. Was sich ändert, ist der Anteil der gesamten Auftriebskraft, die direkt auf die Last wirkt. In der zweiten Figur ist die Last auf der Plattform links und unter ihr rechts aufgehängt.

::grafico{linee="0,12 12,0" punti="7,5,pieno,A;8,4,pieno,B" xmin=0 xmax=15.5 ymin=0 ymax=13.5 nomi="carico asciutto (kg),riserva emersa (L)" titolo="Bei trockener Ladung bleibt in A die geforderte Reserve von 5 L. Bei der Ladung von B bleibt ein Liter weniger."}

::grafico{assi=0 linee="-0.4,0 7,0;5.4,-1.3 5.4,-2" poligoni="0,-1.4 2.25,-1.4 2.25,0.5 0,0.5;1,0.5 1.8,0.5 1.8,1.1 1,1.1;4.3,-1.3 6.55,-1.3 6.55,0.6 4.3,0.6;5,-2.48 5.8,-2.48 5.8,-2 5,-2" etichette="1.13,0.25,4 L;5.42,0.3,5 L" xmin=-0.65 xmax=7.2 ymin=-2.85 ymax=1.45 titolo="Links verdrängt allein die Plattform Flüssigkeit. Rechts verdrängt die Ladung zusätzlich 1 L."}
:::

## Gebundene Körper

:::osservazione{#vincoli titolo="Das Seil kann nach oben oder unten ziehen"}
Eine Bindung ist ein Objekt, das verhindert, dass sich ein Körper frei bewegt, wie zum Beispiel ein Seil, ein Faden oder der Boden des Behälters. Ein gestrecktes Seil zieht den Körper an die Stelle, wo es verankert ist.

- Für einen Körper, der neigen würde zu sinken, das heißt mit $P>F_A$, eine oben verankerte Schnur fügt Aufwärtsspannung hinzu. Die Aufwärtskräfte balancieren das Gewicht, also $T+F_A=P$ und $T=P-F_A$.
- Wenn der vollständig untergetauchte Körper dazu neigen würde, zu steigen, das heißt, wenn $F_A>P$, eine darunter verankerte Schnur, zum Beispiel unten, nach unten spannt. Die Buoyancy gleicht die beiden Abwärtskräfte aus, also $F_A=P+T$ und $T=F_A-P$.

Das Gleichgewicht wird unter Verwendung der Richtung der eigentlichen Beschränkung aufgebaut. Bei $F_A=28\,\mathrm N$ und $P=19\,\mathrm N$ Übertriebsgewicht ist die erforderliche Spannung $28\,\mathrm N-19\,\mathrm N=9\,\mathrm N$ nach unten. Ein Seil von oben könnte diese Kraft nicht anwenden, weil es nur nach oben zieht.
:::

:::esempio{titolo="Vor der Wahl der Bindung die Resultierende betrachten"}
Ein vollständig eingetauchter Block erhält einen Schub von $32\,\mathrm N$ und wiegt $22\,\mathrm N$. Nehmen Sie als positiv, das heißt schreiben Sie aufwärts Kräfte mit einem Pluszeichen und nach unten Kräfte mit einem Minuszeichen. Vor dem Anbringen einer Rückhalteeinrichtung treten die beiden Beiträge mit entgegengesetzten Zeichen in die resultierende Kraft ein und geben
$$
+32\,\mathrm N-22\,\mathrm N=+10\,\mathrm N.
$$
Die resultierende Kraft ist positiv, so dass der freie Block steigen würde. Die Rückhalteeinrichtung muss $-10\,\mathrm N$, d. h. $10\,\mathrm N$ nach unten liefern, um die Gesamtsumme wieder auf Null zu bringen.

Ein am Boden befestigter Faden liefert genau den gewünschten Vers mit einer Spannung von $T=10\,\mathrm N$. In der Abbildung wird der Block von dieser Schnur gehalten.

Wenn der Block an zwei Saiten befestigt wäre, eine oben und eine unten, würden die Gleichungen nur geben, dass die untere Saite mit $10\,\mathrm N$ mehr Kraft ziehen muss als die obere. Die Suche nach den beiden Spannungen getrennt würde eine weitere Information erfordern, wie eine Federwaage Messwert auf einem der Saiten.

::grafico{assi=0 uguale=1 linee="-2,-2.8 4,-2.8;2,-2.8 2,0" poligoni="-0.7,-0.45 2.4,-0.45 2.4,0.45 -0.7,0.45" vettori="0,0,0,3.2,F_A;0.8,0,0.8,-2.2,P;2,0,2,-1,T" xmin=-2.2 xmax=4.3 ymin=-3 ymax=3.7 titolo="Die Auftriebskraft von 32 N wirkt nach oben. Gewichtskraft und untere Seilkraft wirken mit 22 N und 10 N nach unten."}
:::

## Vergleich verschiedener Situationen

:::osservazione{#confronti titolo="Welche Faktoren ändern sich?"}
Die Auftriebskraft $F_A=\rho_f gV_i$ hängt nur von der Flüssigkeitsdichte, von $g$ und vom eingetauchten Volumen ab.

Für einen starren Körper, der vollständig in eine gleichmäßige Flüssigkeit eingetaucht ist, geben weg von Wänden und Boden verschiedene Tiefen dieselbe $V_i$ und somit dieselbe Auftriebskraft. Ein Körper von $5\,\mathrm L$ im Wasser getaucht erhält $50\,\mathrm N$ sowohl in $1\,\mathrm m$ als auch in $3\,\mathrm m$ Tiefe. Der absolute Druck, also der Gesamtdruck einschließlich des Luftdrucks, ist bei $3\,\mathrm m$ höher. Absolute Drücke ändern sich, während ihr Unterschied zwischen den oberen und unteren Körperteilen fixiert bleibt. Wenn sich die Flüssigkeitsdichte oder das untergetauchte Volumen mit der Tiefe ändert, wie bei einem Körper, der komprimiert, ändert sich auch die Auftriebskraft.

Bei gleichem Volumen, getaucht und flüssig, erhalten zwei Körper unterschiedlicher Masse gleiche Druckkraft. Das gleiche gilt für zwei Körper unterschiedlicher Form. Zwei Körper von $8\,\mathrm L$ vollständig in Wasser eingetaucht erhalten $80\,\mathrm N$, unabhängig von ihrer Masse und Form.

Bei gleichem Gewicht im Freiwasser geben zwei Flüssigkeiten unterschiedlicher Dichte gleich viel Schub mit unterschiedlichen Volumen.

Vor dem Vergleich der Bojeraten wird festgestellt, welche Menge das Experiment festhält. In den ersten beiden Vergleichen wird das eingetauchte Volumen festgelegt, im dritten das Gewicht festgelegt.
:::

:::esempio{titolo="Übergang zwischen zwei ruhenden Flüssigkeiten"}
Ein wasserdichter Körper ist vollständig auf dem Pferd der Trennung zwischen Öl der Dichte $0{,}8\,\mathrm{kg/L}$ und Wasser der Dichte $1\,\mathrm{kg/L}$ eingetaucht. Sein externes Volumen ist $5\,\mathrm L$. Wenn es $2\,\mathrm L$ Wasser ausschließt, schließt es $5\,\mathrm L-2\,\mathrm L=3\,\mathrm L$ Öl aus.

Die Oberflächenspannung ist eine Kraft, die entlang der Oberfläche zwei Flüssigkeiten trennt, und hier ist sie viel kleiner als die Auftriebskraft. Bei vernachlässigter Oberflächenspannung ist das Gewicht der verdrängten Flüssigkeit die Summe der Gewichte der beiden verdrängten Teile. Mit $g=10\,\mathrm{N/kg}$ ist es gültig
$$
F_A=(2\cdot1+3\cdot0{,}8)\cdot10\,\mathrm N=44\,\mathrm N.
$$
Ein Liter, der von Öl in Wasser umgeht, bewegt $10\,\mathrm N$ Wasser anstelle von $8\,\mathrm N$ Öl, so erhöht sich der Schub um $2\,\mathrm N$. Die gesamte Auftriebskraft ändert sich daher, wenn sich der Körper vertikal über die Grenze bewegt, selbst bei konstantem Gesamtvolumen. Im Diagramm geht die Auftriebskraft von $40\,\mathrm N$, mit dem Körper ganz in Öl, bis $50\,\mathrm N$, mit dem Körper ganz in Wasser, und Punkt A ist die Position dieses Beispiels.

Wird eine einzige Dichte verwendet, so muss sie der durchschnittliche Wert der verdrängten Volumen in den beiden Flüssigkeiten sein.
$$
\rho_\mathrm{media}=\frac{2\cdot1+3\cdot0{,}8}{5}\,\mathrm{kg/L}=0{,}88\,\mathrm{kg/L}.
$$

::grafico{linee="0,40 5,50" punti="0,40,pieno;2,44,pieno,A;5,50,pieno" xmin=0 xmax=5.5 ymin=36 ymax=53 nomi="volume in acqua (L),spinta (N)" titolo="Der Körper verdrängt stets 5 L. Ersetzt man einen Liter Öl durch einen Liter Wasser, steigt die Auftriebskraft."}
:::
