---
titolo: "Gleichungen lösen und Formeln umstellen"
sommario: "Gleichungen und Gleichungssysteme lösen, physikalische Formeln nach gesuchten Größen umstellen und die Ergebnisse anhand der Aufgabenbedingungen überprüfen."
---

## Gleichheiten und Äquivalenzumformungen

:::definizione{#equivalenza titolo="Gleichung und Lösungsmenge"}
Eine **Gleichung** setzt zwei Ausdrücke gleich, die man als ihre *Seiten* bezeichnet. Sie hängen von einer zu bestimmenden Größe ab. Der Buchstabe $x$ steht für die **Unbekannte**. Eine Lösung ist ein zulässiger Wert für $x$, bei dessen Einsetzen beide Seiten denselben Wert annehmen. Zwei Gleichungen sind über derselben Grundmenge äquivalent, wenn ihre Lösungsmengen dort übereinstimmen. So kann man eine Gleichung durch eine andere ersetzen, mit der sich leichter rechnen lässt.
:::

::::teorema{#trasformazioni-equivalenti titolo="Umkehrbare Rechenoperationen auf beiden Seiten"}
In einer Definitionsmenge, in der alle Ausdrücke definiert sind, ergibt das Hinzufügen des gleichen Ausdrucks zu beiden Seiten oder das Abziehen von beiden Seiten eine äquivalente Gleichung. Das gleiche gilt, wenn beide Seiten durch einen Ausdruck multipliziert oder geteilt werden, der in der gesamten Definitionsmenge ungleich Null ist. Die erste Eigenschaft erlaubt uns, die Bedingungen mit dem Unbekannten auf einer Seite zu sammeln. Die zweite lässt uns die unbekannten oder klaren Nenner isolieren.

:::dimostrazione
Um Gleichwertigkeit zu ermitteln, wenden Sie den umgekehrten Vorgang an. Wenn $L$ und $R$ die beiden Seiten bezeichnen und $u$ auf dem Gebiet definiert ist, dann impliziert $L=R$ $L+u=R+u$. $u$ von der zweiten Gleichheit abzuziehen, stellt die erste wieder her. Wenn $k\ne0$ in der gesamten Definitionsmenge, dann $L=R$ impliziert $kL=kR$. Die Division durch $k$ stellt die ursprüngliche Gleichheit wieder her. Bei Subtraktion und Teilung gilt dasselbe für die Operationen in umgekehrter Reihenfolge.
:::
::::

:::esempio{titolo="Zwei Terme mit gleichem Wert"}
Um $4x+2=2x+8$ zu lösen, ziehen Sie zunächst $2x$ von beiden Seiten ab. Der Term, der das Unbekannte enthält, bleibt links. Dann subtrahieren $2$ von beiden Seiten und teilen durch den restlichen Koeffizienten.
$$
\begin{aligned}
4x+2&=2x+8 \\[6pt]
2x+2&=8 \\[6pt]
2x&=6 \\[6pt]
x&=3 .
\end{aligned}
$$
Für $x=3$ sind beide Seiten $14$ wert. In der Koordinatenebene sind die Graphen der beiden Seiten Geraden. Der Schnittpunkt hat $3$ shirt und $14$ angeordnet, so dass die Gleichungslösung die Punkt-Abszisse ist.

::grafico{f="4*x+2;2*x+8" xmin=-1 xmax=4 ymin=-2 ymax=18 punti="3,14,pieno" segmenti="3,0,3,14;0,14,3,14" titolo="Beide Seiten haben den Wert $14$ für $x=3$"}

:::

:::attenzione{titolo="Multiplikation mit einem Faktor, der null sein kann"}
Aus $x=2$ folgt $x(x-1)=2(x-1)$. Die zweite Gleichung ist auch zufrieden, wenn $x=1$, weil beide Seiten Null werden. Die Multiplikation um $x-1$ behält daher die Gleichwertigkeit nur auf dem Gebiet $x\ne1$.
:::

:::osservazione{titolo="Differenz zwischen den beiden Seiten"}
Um eine Kandidatenlösung zu testen, berechnen Sie das **residual** $L-R$, den Unterschied zwischen der linken und rechten Seite. Für die Gleichung $4x+2=2x+8$ ist der Rest $2x-6$. Bei $x=2$ ist es $-2$, also ist die linke Seite weniger als die rechte. Bei $x=4$ ist es $2$, also ist die linke Seite größer. Bei $x=3$ ist der Rest gleich Null. Eine Gleichung in Form $L-R=0$ zu schreiben lässt uns die Nullen eines einzigen Ausdrucks finden. In Anwendungen werden beide Seiten und ihre Differenz in den gleichen Einheiten ausgedrückt.
:::

## Lineare Gleichungen

:::definizione{#equazioni-lineari titolo="Koeffizient der Unbekannten und konstantes Glied"}
Nach dem Ausbau der Produkte und dem Sammeln von gleichartigen Termen kann eine lineare Gleichung in $x$ als $ax=b$ geschrieben werden. Die Zahl $a$ ist der Koeffizient von $x$ und $b$ der konstante Term. Wenn $a\ne0$, die Gleichung hat Grad eins. Der Wert $a$ bestimmt, ob wir uns durch den Koeffizienten teilen können.

- Wenn $a\ne0$, teilen Sie durch $a$, um die einzigartige Lösung $x=\dfrac{b}{a}$ zu erhalten.
- Wenn $a=0$ und $b=0$, die Gleichheit für alle $x$ in der Definitionsmenge. Es ist eine Identität auf diesem Gebiet.
- Wenn $a=0$ und $b\ne0$, ist die Gleichheit für jeden $x$ falsch. Das Lösungsset ist leer.

Diese drei Fälle gelten auch, wenn die Koeffizienten von einem Parameter abhängen, einer Menge, deren Wert von einem Problem zum anderen variiert.
:::

:::esempio{titolo="Unbekannte auf beiden Seiten"}
Um $3(2x-1)=4x+9$ zu lösen, erweitern Sie das Produkt links. Der Faktor $3$ vervielfacht sich sowohl $2x$ als auch $-1$. Dann subtrahieren $4x$ von beiden Seiten und fügen Sie $3$ auf beiden Seiten.
$$
\begin{aligned}
6x-3&=4x+9 \\[6pt]
2x-3&=9 \\[6pt]
2x&=12 \\[6pt]
x&=6 .
\end{aligned}
$$
Der verbleibende Koeffizient ist $2$, also gibt die Division nur einen Wert an. Bei $x=6$ ist die linke Seite $3\cdot11=33$ und die rechte Seite $24+9=33$.
:::

:::esempio{titolo="Gleichung mit einer veränderlichen Angabe"}
Betrachten wir $k(x+1)=3x+k$, wo $k$ eine feste reelle Zahl ist. Erweitern Sie das Produkt und subtrahieren $k$ von beiden Seiten. Dann sammeln Sie die Bedingungen in $x$.
$$
\begin{aligned}
kx+k&=3x+k \\[6pt]
(k-3)x&=0 .
\end{aligned}
$$
Wenn $k\ne3$, der Koeffizient ungleich Null ist, ist die einzige Lösung $x=0$. Wenn $k=3$, beide Seiten der zweiten Gleichung gleich Null für jede $x$ sind. Die Formel $x=\dfrac{0}{k-3}$ gilt nur im ersten Fall.
:::

:::esempio{titolo="Verformung einer Feder mit Anfangslast"}
In einem linearen Modell beträgt die gemessene Kraft $F=F_0+kx$. Der angegebene Wert $F_0=5\,\mathrm{N}$ ist die Kraft bei Nullverformung, und $k=40\,\mathrm{N/m}$ ist die Federkonstante. Bei einer gemessenen Kraft von $25\,\mathrm{N}$ ist die Verformung $x$ zu finden. Die Subtraktion der Anfangskraft ergibt zunächst den Teil proportional zu $x$.
$$
\begin{aligned}
kx&=F-F_0=20\,\mathrm{N} \\[6pt]
x&=\frac{20\,\mathrm{N}}{40\,\mathrm{N/m}}
  =0{,}5\,\mathrm{m}.
\end{aligned}
$$
Der Term $F_0$ wird in Newton ausgedrückt, so dass er von $F$ subtrahiert werden kann. Der Ersatz von $x$ in der Formel ergibt $5+40\cdot0{,}5=25$ newton.
:::

## Formeln umstellen und Maßeinheiten prüfen

:::definizione{#inverse titolo="Eine Größe als Funktion der übrigen ausdrücken"}
Eine **umgekehrte Formel** eine der Größen, die in einem Bericht durch die anderen vorhanden sind. Die Menge, die wir wollen, ist das Unbekannte, und die anderen sind gegeben. $\rho=\dfrac{m}{V}$ definiert beispielsweise die Dichte $\rho$ einer Probe mit Masse $m$ und Volumen $V>0$. Die Multiplikation um $V$ gibt die Masse, $m=\rho V$. Wenn $\rho>0$, die Division dieser letzten Gleichheit durch $\rho$ ergibt $V=\dfrac{m}{\rho}$. So lässt uns dieselbe Beziehung eine von drei Größen berechnen, je nachdem, welche zwei bekannt sind.
:::

:::esempio{titolo="Volumen einer Probe"}
Eine Probe hat eine Masse von $20\,\mathrm{g}$ und eine Dichte von $4\,\mathrm{g/cm^3}$. Gesucht ist ihr Volumen. Da die Dichte positiv ist, können wir die nach $V$ aufgelöste Formel verwenden.
$$
\begin{aligned}
V&=\frac{m}{\rho} \\[6pt]
&=\frac{20\,\mathrm{g}}{4\,\mathrm{g/cm^3}} \\[6pt]
&=5\,\mathrm{cm^3}.
\end{aligned}
$$
Im Quotient werden die Masseneinheiten vereinfacht und bleibt die Volumeneinheit. Um das Ergebnis zu überprüfen, wird die Masse durch $m=\rho V$ neu berechnet und $20\,\mathrm{g}$ gefunden.

::grafico{f="4*x;20" xmin=0 xmax=8 ymin=0 ymax=31 nomi="V,m" legenda="m=4V;m=20" punti="5,20,pieno" segmenti="5,0,5,20" titolo="Bei $V$ in $\mathrm{cm^3}$ und $m$ in $\mathrm{g}$ bestimmt die Höhe $20\,\mathrm{g}$ das Volumen $5\,\mathrm{cm^3}$"}

:::

:::esempio{titolo="Druck und Kraft auf eine Fläche"}
Ein gleichmäßiger Druck $p=8\,\mathrm{kPa}$ wird durch eine Normalkraft des Betrags $F$ auf einer ebenen Fläche von $A=250\,\mathrm{cm^2}$ ausgeübt. Da $p=\dfrac{F}{A}$ und $A>0$, multipliziert mit dem Bereich erhalten Sie $F=pA$. Um das Ergebnis in Newton auszudrücken, wird der Druck in Pascal und die Fläche in Quadratmeter umgewandelt.
$$
\begin{aligned}
p&=8\,000\,\mathrm{Pa} \\[6pt]
A&=250\cdot10^{-4}\,\mathrm{m^2}
   =0{,}025\,\mathrm{m^2} \\[6pt]
F&=8\,000\,\mathrm{Pa}\cdot0{,}025\,\mathrm{m^2}
   =200\,\mathrm{N}.
\end{aligned}
$$
Die Flächenumwandlung verwendet $10^{-4}$, da das Verhältnis von Zentimetern zu Metern quadriert werden muss. Pascals mal Quadratmeter gibt Newtons, wie erwartet für eine Kraft.
:::

:::osservazione{titolo="Dimensionsprüfung der umgestellten Formel"}
Die Ausdrücke $V=\dfrac{m}{\rho}$ und $V=m\rho$ geben verschiedene Einheiten an. Wenn $m$ in Gramm und $\rho$ in Gramm pro Kubikzentimeter ist, hat das Produkt Einheiten von $\mathrm{g^2/cm^3}$, die mit Volumen unvereinbar sind. Der Quotient hat Einheiten von $\mathrm{cm^3}$. Die Dimensionen der Prüfpuppe zeigen sich daher, wenn ein Produkt und ein Quotient ausgetauscht wurden. Die Substitution der Werte in die ursprüngliche Relation überprüft auch die numerischen Faktoren, die sich ändern können, ohne die Einheiten zu beeinflussen.
:::

:::esempio{titolo="Stoffmenge aus dem Gasgesetz"}
$pV=nRT$ bezieht sich für ein ideales Gas auf den Druck $p$, Volumen $V$, Stoffmenge $n$ und absolute Temperatur $T$. Die Gaskonstante ist ungefähr $R=8{,}31\,\mathrm{J/(mol\,K)}$. $n$ zu finden, wenn $T>0$, können wir durch das Produkt $RT$ teilen, weil es positiv ist. Mit $p=83{,}1\,\mathrm{kPa}$, $V=0{,}030\,\mathrm{m^3}$ und $T=300\,\mathrm{K}$ erhalten Sie
$$
\begin{aligned}
n&=\frac{pV}{RT} \\[6pt]
&=\frac{83\,100\cdot0{,}030\,\mathrm{J}}
        {8{,}31\cdot300\,\mathrm{J/mol}} \\[6pt]
&=1{,}0\,\mathrm{mol}.
\end{aligned}
$$
Das Produkt $pV$ hat Energieeinheiten, weil ein Pascha mal ein Kubikmeter einem Joule entspricht. Das Produkt $RT$ wird in Joule pro Mol gemessen. Ihr Verhältnis hat daher die erforderliche Einheit.
:::

## Produkte und Nenner

:::osservazione{#parentesi titolo="Ausmultiplizieren und gemeinsamer Nenner"}
Um ein Produkt zu erweitern, wenden Sie die Vertriebseigenschaft auf jeden Term in der Summe an. Zum Beispiel $-3(x-2)=-3x+6$, weil $-3$ auch $-2$ vervielfacht. In einer Gleichung mit Brüchen, zuerst bestimmen Sie die Definitionsmenge, dann multiplizieren Sie beide Seiten mit einem gemeinsamen Nenner. Der gewählte Faktor vervielfacht auch alle ohne Bruch geschriebenen Terme. Wenn die Nenner von $x$ abhängen, bleiben die von der Definitionsmenge ausgeschlossenen Werte nach Vereinfachung ausgeschlossen.
:::

:::esempio{titolo="Brüche mit Zahlen im Nenner"}
In der Gleichung $\dfrac{x-2}{4}+\dfrac{x+1}{6}=3$ ist die Zahl $12$ ein häufiges Vielfaches von $4$ und $6$. Die Multiplikation beider Seiten um $12$ gibt eine Gleichung ohne Nenner.
$$
\begin{aligned}
3(x-2)+2(x+1)&=36 \\[6pt]
3x-6+2x+2&=36 \\[6pt]
5x-4&=36 \\[6pt]
x&=8 .
\end{aligned}
$$
Bei $x=8$ sind beide Terme gleich $\dfrac{3}{2}$, also ist ihre Summe $3$. Der gemeinsame Nenner ist eine nicht Nullzahl, und die Gleichung ist für jeden realen $x$ definiert.
:::

:::esempio{titolo="Gemeinsamer Faktor und ausgeschlossener Wert"}
In der Gleichung $\dfrac{x^2-1}{x+1}=x-1$ ist die linke Seite für $x\ne-1$ definiert. Für diese Werte, Faktor der Zähler und stornieren Sie den Faktor $x+1$.
$$
\frac{(x-1)(x+1)}{x+1}=x-1 .
$$
Die Gleichung gilt daher für alle reellen Zahlen außer $-1$. Bei $x=-1$ ist die rechte Seite $-2$, während die linke Seite undefiniert ist. Der offene Kreis unterscheidet das Diagramm des Quotienten von der Geraden, die seinen vereinfachten Ausdruck darstellt.

::grafico{f="(x^2-1)/(x+1)" xmin=-4 xmax=4 ymin=-6 ymax=5 punti="-1,-2,vuoto" titolo="Der Quotient stimmt mit $x-1$ überein, wo er definiert ist. Der Punkt $(-1,-2)$ ist ausgeschlossen"}

:::

:::attenzione{titolo="Vereinfachte Gleichung und ursprünglicher Definitionsbereich"}
Um $\dfrac{x+2}{x-1}=\dfrac{3}{x-1}$ zu lösen, benötigen Sie $x\ne1$ und multiplizieren Sie mit $x-1$. Die neue Gleichung gibt $x+2=3$, also ist der einzige Kandidat $x=1$. Da der ursprüngliche Nenner an diesem Punkt Null ist, hat die Gleichung **keine Lösungen**. Die Berechnung nach Multiplikation muss auf der ursprünglichen Definitionsmenge interpretiert werden.
:::

:::esempio{titolo="Zwei Faktoren im gemeinsamen Nenner"}
In der Gleichung
$$
\frac{2}{x-1}+\frac{3}{x+1}=\frac{x+4}{x^2-1}
$$
die Definitionsmenge ohne $x=1$ und $x=-1$ ausschließt. Da $x^2-1=(x-1)(x+1)$ können wir $x^2-1$ als gemeinsamen Nenner für alle drei Terme verwenden.
$$
\begin{aligned}
2(x+1)+3(x-1)&=x+4 \\[6pt]
5x-1&=x+4 \\[6pt]
4x&=5 .
\end{aligned}
$$
Die Lösung ist $x=\dfrac54$, die zur Definitionsmenge gehört. Der Faktor, der im ersten Term übrig bleibt, ist $x+1$, da der Nenner dieses Terms bereits $x-1$ enthielt. In dem zweiten Glied ist der Restfaktor $x-1$. Der Term rechts hatte bereits den vollen gemeinsamen Nenner, so dass nur noch sein Zähler bleibt.
:::

## Formeln mit Differenzen und Vorzeichen

:::definizione{#variazioni titolo="Anfangswert, Endwert und Änderung"}
Die Veränderung einer Menge ist ihr Endwert abzüglich ihres Anfangswerts. In der Kalorimetriegleichung $Q=mc(T_f-T_i)$, $T_f$ und $T_i$ sind die endgültigen und ersten Temperaturen, $m$ ist die Masse, $c$ ist die spezifische Wärmekapazität und $Q$ ist die Wärme, die durch die Probe ausgetauscht wird. Wir gehen davon aus, $m>0$ und nehmen $c>0$ als konstant über das Intervall, ohne Phasenänderungen. In diesem Modell ist $Q$ positiv, wenn die Probe Wärme absorbiert und negativ, wenn sie Wärme freisetzt. Da $mc>0$ hat $Q$ das gleiche Vorzeichen wie die Temperaturänderung.
:::

:::esempio{titolo="Endtemperatur beim Abkühlen"}
Eine Probe bei $22\,^\circ\mathrm{C}$ gibt $360\,\mathrm{J}$ ab und hat eine Wärmekapazität $mc=120\,\mathrm{J/K}$. Zuerst teilen Sie durch $mc$, um die Temperaturänderung zu finden. Dann die Anfangstemperatur hinzufügen.
$$
\begin{aligned}
T_f-T_i&=\frac{Q}{mc} \\[6pt]
&=\frac{-360\,\mathrm{J}}{120\,\mathrm{J/K}}
=-3\,\mathrm{K}.
\end{aligned}
$$
Eine Änderung von $-3\,\mathrm{K}$ entspricht einer Änderung von $-3\,^\circ\mathrm{C}$. Die Endtemperatur ist daher $19\,^\circ\mathrm{C}$. Im Diagramm bezeichnet $d$ den numerischen Wert der Differenz $T_f-T_i$ in Kelvins. Für $d<0$ ist die Wärme ausgetauscht $Q$ auch negativ.

::grafico{f="120*x" xmin=-4 xmax=4 ymin=-450 ymax=450 nomi="d,Q" legenda="Q=120d" punti="-3,-360,pieno" titolo="Die Änderung $d=-3$ in $\mathrm{K}$ entspricht $Q=-360\,\mathrm{J}$"}

:::

:::esempio{titolo="Anfangstemperatur aus der Endtemperatur"}
mit Wärmeleistung $mc=120\,\mathrm{J/K}$ eine Endtemperatur von $27\,^\circ\mathrm{C}$ nach einer Resorption von $600\,\mathrm{J}$. Die Lösung des Verhältnisses $T_f-T_i=\dfrac{Q}{mc}$ für $T_i$ ergibt
$$
T_i=T_f-\frac{Q}{mc}.
$$
Der Quotient ist $5\,\mathrm{K}$, also die Anfangstemperatur $22\,^\circ\mathrm{C}$. Wenn $Q$ positiv ist, überschreitet die Endtemperatur die Ausgangstemperatur. Dieser Vergleich überprüft das Minuszeichen in der neu angeordneten Formel.
:::

:::osservazione{titolo="Bedingungen für die Berechnung der Masse"}
Wenn die Masse $m$ die unbekannte in der Kalorimetriegleichung ist, können wir durch $c(T_f-T_i)$ nur teilen, wenn dieses Produkt ungleich Null ist. So gibt eine Probe $900\,\mathrm{J}$ ab und ihre Temperatur sinkt um $5\,\mathrm{K}$. Wenn $c=600\,\mathrm{J/(kg\,K)}$, die Masse ist
$$
m=\frac{-900\,\mathrm{J}}{600\,\mathrm{J/(kg\,K)}\cdot(-5\,\mathrm{K})}
 =0{,}3\,\mathrm{kg}.
$$
Das Verhältnis ist positiv, weil die Wärme und die Temperaturänderung das gleiche Vorzeichen haben. Wenn die Temperaturänderung Null ist, gibt die Formel $Q=0$ für jede positive Masse an. In diesem Fall erfüllt jede zulässige Masse die Gleichheit, wenn $Q=0$. Wenn der Messwert $Q\ne0$ ist, erfüllt keine Masse das Modell mit diesen Daten.
:::

## Quadratische Gleichungen und Wurzeln

::::teorema{#quadratiche titolo="Diskriminante und Lösungsformel"}
$a$, $b$ und $c$ sind reelle Zahlen mit $a\ne0$. Für die Gleichung $ax^2+bx+c=0$ definieren Sie die Diskriminante $\Delta=b^2-4ac$. Wenn $\Delta$ nicht negativ ist, werden die wirklichen Lösungen durch
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}.
$$
Für $\Delta>0$ gibt es zwei verschiedene Wurzeln. Für $\Delta=0$ stimmen die beiden Ausdrücke überein und geben eine einzige Lösung, die doppelte Nullstelle genannt wird. Für $\Delta<0$ ist das eigentliche Lösungsset leer. Die Diskriminante sagt uns daher, wie viele Lösungen es gibt, bevor wir sie berechnen.

:::dimostrazione
Die Gleichung so umschreiben, dass ihre linke Seite ein Quadrat ist. Multiplikation um $4a$ und Neuordnung der Terme
$$
4a^2x^2+4abx=-4ac.
$$
$b^2$ zu beiden Seiten hinzuzufügen, ergibt $(2ax+b)^2=b^2-4ac=\Delta$. Das Quadrat einer reellen Zahl ist nicht negativ. Für $\Delta\ge0$ haben wir $2ax+b=\pm\sqrt{\Delta}$ und wir können durch $2a$ teilen, weil $a\ne0$.
:::
::::

::::teorema{#annullamento-prodotto titolo="Satz vom Nullprodukt"}
$A$ und $B$ sind reelle Zahlen. Das Produkt $AB$ ist gleich Null, wenn und nur, wenn mindestens ein Faktor gleich Null ist. Wenn die linke Seite einer Gleichung als Produkt linearer Faktoren geschrieben wird und die rechte Seite Null ist, reduziert sich die Gleichung daher auf eine lineare Gleichung für jeden Faktor. $(x+5)(x-4)=0$ entspricht zum Beispiel $x+5=0$ oder $x-4=0$, die Lösungen sind $-5$ und $4$.

:::dimostrazione
Wenn $A=0$ oder $B=0$, das Produkt $AB$ Null ist, weil jede Zahl multipliziert mit Null gibt Null. Nehmen wir dagegen an, dass $AB=0$ und $A\ne0$. Da $A\ne0$ existiert das reziproke $\dfrac{1}{A}$, und wir können beide Seiten von $AB=0$ mit ihm multiplizieren. Das ergibt $B=\dfrac{1}{A}\cdot0=0$, wenn also der erste Faktor ungleich Null ist, muss der zweite Null sein.
:::
::::

:::attenzione{titolo="Produkt gleich einer Zahl ungleich null"}
Die Eigenschaft gilt nur für Produkte gleich Null. In der Gleichung $(x-1)(x-3)=3$ würde die Einstellung eines Faktors zu einem Zeitpunkt, der $3$ entspricht, $x=4$ und $x=6$ ergeben. Bei $x=6$ ist die linke Seite $5\cdot3=15$, also ist $6$ keine Lösung. Stattdessen erweitern Sie das Produkt und bewegen $3$ auf der linken Seite.
$$
\begin{aligned}
x^2-4x+3-3&=0 \\[6pt]
x(x-4)&=0 .
\end{aligned}
$$
Die Lösungen sind $0$ und $4$, und für beides das erste ursprüngliche Mitglied beträgt $3$.
:::

:::esempio{titolo="Zwei Nullstellen derselben Parabel"}
Für $x^2-5x+6=0$ gilt $\Delta=(-5)^2-4\cdot1\cdot6=1$. Die Formel gibt
$$
x_1=\frac{5-1}{2}=2,\qquad x_2=\frac{5+1}{2}=3 .
$$
Da $(x-2)(x-3)=x^2-5x+6$ können die gleichen Werte durch die Einstellung jedes Faktors gleich Null ermittelt werden. Auf dem Graphen sind die beiden Wurzeln die horizontalen Koordinaten der Punkte, an denen die Parabel die $x$-Achse trifft.

::grafico{f="x^2-5*x+6" xmin=0 xmax=5 ymin=-1 ymax=5 punti="2,0,pieno;3,0,pieno" titolo="Die Parabel hat zwei Nullstellen bei $x=2$ und $x=3$"}

:::

:::attenzione{titolo="Quadratwurzel und Lösungen einer quadratischen Gleichung"}
Das Symbol $\sqrt{9}$ bezeichnet $3$. Die Gleichung $u^2=9$ hat die beiden Lösungen $u=3$ und $u=-3$, weil das Quadrat von jedem $9$ ist. In der Formel $E_c=\dfrac12mv^2$, wenn $m>0$, $E_c\ge0$ und $v$ die *Magnitude* der Geschwindigkeit bezeichnet, verwenden wir $v=\sqrt{\dfrac{2E_c}{m}}$. Mit $m=2\,\mathrm{kg}$ und $E_c=16\,\mathrm{J}$ ist die Geschwindigkeit $4\,\mathrm{m/s}$. Die gleiche Energie würde sich aus einer Geschwindigkeitskomponente von $-4\,\mathrm{m/s}$ für Gerade Bewegung entlang einer Achse mit einer angegebenen positiven Richtung ergeben.
:::

:::esempio{titolo="Doppelte Nullstelle und fehlende reelle Nullstellen"}
Das Trinom $x^2-4x+4$ ist das Quadrat $(x-2)^2$. Es ist nur bei $x=2$ Null, und sein Diskriminant ist tatsächlich $16-16=0$. Das Hinzufügen von $1$ zum konstanten Term gibt die Gleichung
$$
(x-2)^2+1=0 .
$$
Für jeden echten $x$ ist die linke Seite mindestens $1$, so dass die Lösung leer ist. Die Diskriminante des Trinom $x^2-4x+5$ ist $16-20=-4$, in Übereinstimmung mit diesem Ergebnis. In beiden Beispielen tritt das Minimum bei demselben Wert $x=2$ auf. Seine vertikale Koordinatenänderung von Null zu Eins.
:::

## Systeme aus zwei Gleichungen

:::definizione{#sistemi titolo="Gleichzeitig zu erfüllende Bedingungen"}
Eine Lösung eines **System** von zwei Gleichungen in $x$ und $y$ ist ein geordnetes Paar $(x,y)$, das beides erfüllt. In der Substitutionsmethode lösen Sie eine Gleichung für entweder unbekannt in Bezug auf die andere, dann verwenden Sie diesen Ausdruck in der zweiten Gleichung. In der Eliminationsmethode kombinieren Sie die Gleichungen, um den Koeffizienten von einem unbekannten Null zu machen. Die erste Gleichung zu halten und die zweite durch die zweite minus ein Vielfaches der ersten zu ersetzen, ist eine reversible Operation. Das Hinzufügen des gleichen Mehrfachen stellt die ursprüngliche Gleichung wieder her.
:::

:::esempio{titolo="Elimination und Schnittpunkt von Geraden"}
Wir lösen das System
$$
\begin{cases}
x+y=7,\\
2x+y=10.
\end{cases}
$$
Halten Sie die erste Gleichung und subtrahieren Sie ihre linke Seite von der linken Seite der Sekunde. Auch die entsprechenden rechten Seiten subtrahieren. Man erhält $x=10-7=3$, also $y=7-3=4$. Das Paar erfüllt die Gleichrangigkeiten $3+4=7$ und $2\cdot3+4=10$. In der Abbildung besteht jede Zeile aus den Paaren, die ihre Gleichung befriedigen. Der Punkt $(3,4)$ liegt auf beiden Linien.

::grafico{f="7-x;10-2*x" xmin=-1 xmax=7 ymin=-2 ymax=12 punti="3,4,pieno" segmenti="3,0,3,4;0,4,3,4" titolo="Der Schnittpunkt der Geraden bestimmt das Zahlenpaar $(3,4)$"}

:::

:::esempio{titolo="Volumenbilanz und Bilanz des gelösten Stoffs"}
Zwei Lösungen, die dieselbe Lösung enthalten, werden in Konzentrationen von $3\,\mathrm{g/L}$ und $9\,\mathrm{g/L}$ gemischt. Es werden Additivmengen und kein Leck an Lösungsmitteln eingenommen. Das Endvolumen beträgt $0{,}8\,\mathrm{L}$ und die Endkonzentration $6\,\mathrm{g/L}$, so dass die Endmasse der Lösung $4{,}8\,\mathrm{g}$ beträgt. Indem mit $x$ und $y$ Die Zahlenwerte der beiden Bände in Litern sind zwei Bilanzen.
$$
\begin{cases}
x+y=0{,}8,\\
3x+9y=4{,}8.
\end{cases}
$$
Dreimal die erste Gleichung wird durch die Subtraktion von der zweiten Gleichung $6y=4{,}8-2{,}4=2{,}4$ ersetzt. $y=0{,}4$ und $x=0{,}8-0{,}4=0{,}4$. Die beiden Bände sind positiv und die Masse der Lösung beträgt $3\cdot0{,}4+9\cdot0{,}4=4{,}8$ Gramm.
:::

:::osservazione{titolo="Vereinbare Angaben und parallele Geraden"}
Wenn zwei Gleichungen sich schneidende Geraden darstellen, gibt ihre Schnittstelle ein einzelnes geordnetes Paar. Zufallslinien geben alle Paare auf der gleichen Linie. Unterschiedliche parallele Geraden geben eine leere Lösungsmenge. Zum Beispiel drücken $x+y=5$ und $2x+2y=10$ die gleiche Einschränkung aus, weil die zweite doppelt so groß ist wie die erste. Wenn die rechte Seite der zweiten Gleichung $12$ ist, ergibt die Division durch $2$ $x+y=6$. Kein Paar kann sowohl Summe $5$ als auch Summe $6$ haben.
:::

:::osservazione{titolo="Mögliche Konzentrationen einer Mischung"}
$C_1<C_2$ sind die Konzentrationen der beiden ersten Lösungen, $V_1$ und $V_2$ deren nichtnegative Volumen und $V=V_1+V_2>0$ deren Endvolumen. Wird die Lösung konserviert, erfüllt die Endkonzentration $C$ $C_1V_1+C_2V_2=CV$. $V_1=V-V_2$ erhält man
$$
V_2=\frac{C-C_1}{C_2-C_1}\,V .
$$
Da $V_2$ zwischen Null und $V$ liegt, liegt das Verhältnis, das die Konzentrationsdifferenz multipliziert, zwischen Null und Eins. $C$ muss daher zwischen $C_1$ und $C_2$ liegen. Wenn beide Volumen positiv sind, liegt die Endkonzentration strikt zwischen den Ausgangskonzentrationen. Sind die Anfangskonzentrationen gleich, so ist die Lösungsbilanz das Volumengleichgewicht multipliziert mit ihrer gemeinsamen Konzentration. In diesem Fall bestimmen die beiden Salden die Gesamtsumme, lassen aber die einzelnen Volumina unbestimmt, sofern die Endkonzentration denselben Wert hat.
:::

:::esempio{titolo="Kalibrierung anhand zweier Messwerte"}
Die Spannung $U$, die über einen Sensor über einen bestimmten Temperaturbereich gemessen wird, folgt dem Modell $U=aT+b$. Hier bezeichnen $T$ bzw. $U$ die Zahlenwerte in Grad Celsius bzw. Volt. A $20\,^\circ\mathrm{C}$ werden $0{,}7\,\mathrm{V}$ und $30\,^\circ\mathrm{C}$ $0{,}9\,\mathrm{V}$ gelesen. Diese beiden Messungen erfordern, dass
$$
\begin{cases}
20a+b=0{,}7,\\
30a+b=0{,}9 .
\end{cases}
$$
Die erste Gleichung aus der zweiten ergibt $10a=0{,}2$, dann $a=0{,}02$. Die erste Gleichung ergibt $b=0{,}3$. Im Kalibrierbereich $T=23$ Das Modell liefert $U=0{,}02\cdot23+0{,}3=0{,}76$, d.h $0{,}76\,\mathrm{V}$. Die zweite Messung erlaubt es uns, den Koeffizienten $a$ vom konstanten Term $b$ zu unterscheiden.
:::

## Definitionsbereich und physikalisch zulässige Lösungen

:::attenzione{#condizioni titolo="Mathematische Bedingungen und Modellbedingungen"}
Mathematische Definitionsmenge sammelt Werte, für die Ausdrücke Bedeutung haben. Ein Nenner muss sich von Null unterscheiden. Eine Wurzel von realer Quadratwurzel muss nicht negativ sein. Das Modell kann zusätzliche Bedingungen vorschreiben. Zum Beispiel kann ein Flüssigkeitsvolumen durch die Kapazität des Behälters begrenzt werden, und eine Zeit ist größer oder gleich null. Die Gleichung zu lösen und diese Einschränkungen aufzuzwingen sind zwei verschiedene Schritte.

Eine Operation, die nicht reversibel ist, kann zusätzliche Kandidaten einführen. Zum Beispiel, squaring beide Seiten von $\sqrt{x+5}=x-1$ ergibt $x^2-3x-4=0$, so $x=4$ oder $x=-1$. Bei $x=-1$ ist die linke Seite $2$ und die rechte Seite $-2$, so dass der Wert ausgeschlossen ist. Bei $x=4$ sind beide Seiten gleich $3$. In diesem Fall hätte die Bedingung $x-1\ge0$ vor der Berechnung $-1$ ausgeschlossen.
:::

:::richiamo{titolo="Satz vom Nullprodukt"}
Wenn $A$ und $B$ reelle Zahlen sind, dann $AB=0$, wenn und nur, wenn $A=0$ oder $B=0$.
:::

::::teorema{#quadrato-membri titolo="Beide nichtnegativen Seiten quadrieren"}
$L$ und $R$ seien zwei nicht negative reelle Zahlen. Dann $L=R$, wenn und nur, wenn $L^2=R^2$. In einer Gleichung, die eine Quadratwurzel, wie $\sqrt{x+5}=x-1$, beinhaltet, müssen also beide Seiten nicht negativ sein. Für die Werte, die diese Bedingung erfüllen, gibt das Quadrieren eine gleichwertige Gleichung und führt keine zusätzlichen Kandidaten ein.

:::dimostrazione
Wenn $L=R$, die Quadrate der beiden Zahlen übereinstimmen, so $L^2=R^2$. $L^2=R^2$ impliziert $L^2-R^2=0$ oder ähnlich $(L-R)(L+R)=0$. Für das Stornogesetz des Produkts haben Sie $L-R=0$ oder $L+R=0$. Im zweiten Fall ist die Summe zweier nichtnegativer Zahlen gleich Null, also $L=R=0$. In beiden Fällen hält $L=R$ daher.
:::
::::

:::esempio{titolo="Bedingung an die rechte Seite"}
In der Gleichung $\sqrt{x+5}=x-1$ ist die linke Seite nicht negativ, wo immer sie definiert ist. Die Bedingung $x-1\ge0$ macht auch die rechte Seite nicht negativ und impliziert $x+5\ge6>0$, so arbeiten wir mit $x\ge1$. In dieser Region entspricht die Gleichung $x+5=(x-1)^2$ oder $x^2-3x-4=0$. Von den beiden Wurzeln $4$ und $-1$ genügt nur $4$ $x\ge1$. Ohne Bedingung erfüllt der Wert $-1$ $L^2=R^2$ mit $L=2$ und $R=-2$, und der Satz gilt nicht, weil $R<0$.

::grafico{f="sqrt(x+5);x-1" xmin=-6 xmax=7 ymin=-4 ymax=6 punti="4,3,pieno;-1,2,vuoto;-1,-2,vuoto" segmenti="-1,-2,-1,2" titolo="Die Kurven $y=\sqrt{x+5}$ und $y=x-1$ schneiden sich nur in $(4,3)$. Bei $x=-1$ haben die beiden Seiten die Werte $2$ und $-2$"}

:::

:::esempio{titolo="Zeit bis zum Auftreffen auf dem Boden"}
In einem Modell der vertikalen Bewegung ist der numerische Wert der Höhe in Metern $h(t)=8+6t-2t^2$, wobei $t$ der numerische Wert der verstrichenen Zeit in Sekunden ist. Das Modell beschreibt die Bewegung vom Start bis zum ersten Kontakt mit dem Boden, so dass wir einen Wert $t\ge0$ mit $h(t)=0$ suchen. Die Verteilung der Gleichung durch $-2$ und die Faktorisierung des Polynoms gibt
$$
\begin{aligned}
t^2-3t-4&=0 \\[6pt]
(t-4)(t+1)&=0.
\end{aligned}
$$
Die algebraischen Wurzeln sind $4$ und $-1$. Nur $4$ erfüllt die Bedingung nach verstrichener Zeit. Das Objekt trifft somit nach dem Start auf den Boden $4\,\mathrm{s}$. Die andere Kreuzung gehört zu einer algebraischen Erweiterung des Graphen.

::grafico{f="8+6*x-2*x^2" xmin=-2 xmax=5 ymin=-6 ymax=14 nomi="t,h" legenda="h=8+6t-2t^2" punti="-1,0,vuoto;4,0,pieno" titolo="Bei $t$ in $\mathrm{s}$ und $h$ in $\mathrm{m}$ ist die zulässige Nullstelle $t=4$"}

:::

:::osservazione{titolo="Die Antwort in der ursprünglichen Aufgabe überprüfen"}
Sobald ein Ergebnis gefunden wurde, kann es in die ursprüngliche Formel ersetzt werden. Im Höhenmodell $h(4)=8+24-32=0$ erfüllt die gefundene Zeit die Voraussetzung für das Erreichen des Bodens. In der Dichteformel überprüft die Substitution auch die Konsistenz der Einheiten. In einem System von Gleichgewichtsgleichungen erfordert die Prüfung die Wiederherstellung sowohl des Gesamtvolumens als auch der Masse der gelösten Lösung. Die Prüfung hat daher die gleiche Struktur wie das ursprüngliche Problem und adressiert jede Bedingung, die eine Lösung definiert.
:::

:::esempio{titolo="Berechnetes Volumen und Fassungsvermögen des Gefäßes"}
Um $0{,}04\,\mathrm{mol}$ Lösung zu lösen und eine Konzentration von $0{,}08\,\mathrm{mol/L}$ zu erreichen, benötigt das Verhältnis $c=\dfrac{n}{V}$ das endgültige Volumen
$$
V=\frac{0{,}04\,\mathrm{mol}}{0{,}08\,\mathrm{mol/L}}
 =0{,}50\,\mathrm{L}.
$$
Das Volumen ist positiv und erfüllt die mathematische Beziehung. Ein Behälter mit einem $0{,}35\,\mathrm{L}$-Fassungsvermögen verlangt jedoch $V\le0{,}35\,\mathrm{L}$. Da das berechnete Volumen dieser Grenzwert überschreitet, ist der Behälter zu klein, um die Lösung mit den angegebenen Mengen vorzubereiten. Die Substitution in die Formel überprüft die Konzentration, während der Vergleich mit der Kapazität bestimmt, ob das Ergebnis tatsächlich im Problem erreicht werden kann.
:::
