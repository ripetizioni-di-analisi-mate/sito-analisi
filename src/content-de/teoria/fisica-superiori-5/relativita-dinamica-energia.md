---
titolo: "Spezielle Relativitätstheorie: Dynamik und Energie"
sommario: "Relativistischer Impuls und relativistische Energie, Äquivalenz von Masse und Energie sowie Erhaltungssätze bei Stößen, Zerfällen und Paarbildung. Wir berechnen die bei Kernspaltung und Kernfusion frei werdende Energie und betrachten das Äquivalenzprinzip der allgemeinen Relativitätstheorie."
---

## Relativistischer Impuls

:::richiamo{titolo="Lorentz-Faktor"}
Für eine Geschwindigkeit $v$ mit $0 \leq v < c$ setzen wir $\beta = \dfrac{v}{c}$ und $\gamma = \dfrac{1}{\sqrt{1 - \frac{v^2}{c^2}}} = \dfrac{1}{\sqrt{1 - \beta^2}}$. Der Faktor $\gamma$ hat den Wert $1$ für $v = 0$. Er ist größer als $1$ für $v > 0$ und strebt gegen $+\infty$ für $v \to c$. Siehe hierzu das Kapitel über Raum und Zeit in der speziellen Relativitätstheorie.
:::

:::definizione{#quantita-di-moto-relativistica titolo="Relativistischer Impuls"}
In diesem Kapitel bezeichnet $m$ die **Masse** eines Teilchens, das gemessen wird, wenn es in Ruhe ist, auch als Ruhemasse bezeichnet. Masse ist eine Eigenschaft des Teilchens und hat den gleichen Wert in jedem Bezugssystem. Ein Teilchen der Masse $m$, das sich mit Geschwindigkeit $\vec{v}$ bewegt, hat **relativistisches Impuls**
$$
\vec{p} = \gamma\, m\, \vec{v} ,
\qquad
p = \gamma\, m\, v = \frac{m v}{\sqrt{1 - \dfrac{v^2}{c^2}}} .
$$
Für kleine Geschwindigkeiten im Vergleich zu $c$ ist es $\gamma \approx 1$ und die Menge der klassischen Bewegung $m v$ wieder, für Geschwindigkeiten in der Nähe von $c$ ist die Menge der relativistischen Bewegung viel größer als $m v$. Zum Beispiel ein Elektron mit $v = 0{,}80\,c = 2{,}40 \cdot 10^{8}\,\mathrm{m/s}$ hat $\gamma = \dfrac{5}{3} \approx 1{,}67$, dann
$$
p = \frac{5}{3} \cdot 9{,}11 \cdot 10^{-31} \cdot 2{,}40 \cdot 10^{8}\,\mathrm{kg\cdot m/s} \approx 3{,}64 \cdot 10^{-22}\,\mathrm{kg\cdot m/s} ,
$$
während $m v \approx 2{,}19 \cdot 10^{-22}\,\mathrm{kg\cdot m/s}$.

::grafico{f="x/sqrt(1-x^2);x" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=6 nomi="β,p" legenda="\gamma\beta;\beta" titolo="Impuls in Einheiten von $mc$ als Funktion von $\beta$. Der relativistische Impuls $\gamma m v$ stimmt mit $m v$ für kleine $\beta$ überein und strebt gegen $+\infty$ für $\beta \to 1$"}

:::

:::osservazione{#perche-gamma-mv titolo="Warum der Impuls ändert Form"}
In der klassischen Mechanik wird der Gesamtimpuls eines isolierten Systems in jedem Inertialsystem konserviert. Werden Geschwindigkeiten mit Hilfe relativistischer Geschwindigkeitszugabe berechnet, kann die Summe der Mengen $m v$ vor und nach einem Zusammenstoß in einem Bezugssystem gleich und in einem anderen unterschiedlich sein. Die Menge $\gamma m v$ wird in jedem Inertialsystem konserviert, wie Einsteins erstes Postulat verlangt, also ist dies der Impuls, der in der speziellen Relativitätstheorie verwendet wird.
:::

:::attenzione
In einigen Büchern wird das Produkt $\gamma m$ als relativistische Masse bezeichnet, und es wird gesagt, dass die Masse mit Geschwindigkeit wächst. In diesem Thema ist die Masse $m$ immer die Ruhemasse, die nicht von der Geschwindigkeit abhängt. Ein Elektron hat eine Masse von $9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ sowohl still als auch $0{,}80\,c$; bei Geschwindigkeit wächst der Faktor $\gamma$, der in des Impulses und in der Energie erscheint.
:::

:::osservazione{#secondo-principio-relativistico titolo="Zweites Prinzip der relativen Dynamik"}
Newtons zweites Gesetz bleibt gültig, wenn es in relativistischer Dynamik ausgedrückt wird. In dieser Form ist die durchschnittliche Kraft auf einem Teilchen während des Intervalls $\Delta t$
$$
\vec{F} = \frac{\Delta \vec{p}}{\Delta t} .
$$
Die Form $\vec{F} = m \vec{a}$ gilt nur für $v \ll c$. Wenn z.B. ein Elektron von der Haltestelle aus fährt und durch $10\,\mathrm{ns}$ einer konstanten Kraft von $1{,}6 \cdot 10^{-13}\,\mathrm{N}$, seine Menge an letzten Bewegung ist $p = F\,\Delta t = 1{,}6 \cdot 10^{-21}\,\mathrm{kg\cdot m/s}$, wie in der klassischen Mechanik; die entsprechende Geschwindigkeit wird mit dem Verhältnis zwischen Energie und Impuls berechnet.
:::

## Gesamtenergie und Ruheenergie

:::definizione{#energia-totale titolo="Gesamtenergie und Ruheenergie"}
Die **Gesamtenergie** eines Teilchens der Masse $m$, das sich mit Geschwindigkeit $v$ bewegt, ist
$$
E = \gamma\, m c^2 .
$$
Bei $v = 0$ haben wir $\gamma = 1$ und die Gesamtenergie reduziert sich auf die **Restenergie**
$$
E_0 = m c^2 ,
$$
die das Teilchen selbst hat, wenn es sich in Ruhe befindet. Da $\gamma > 1$ für $v > 0$ ist die Gesamtenergie eines bewegten Teilchens größer als seine Ruheenergie. Ein Proton hat zum Beispiel Ruheenergie
$$
E_0 = 1{,}67 \cdot 10^{-27} \cdot \left( 3{,}00 \cdot 10^{8} \right)^2\,\mathrm{J} \approx 1{,}50 \cdot 10^{-10}\,\mathrm{J} ,
$$
$v = 0{,}60\,c$, wo $\gamma = 1{,}25$, hat es insgesamt $E = 1{,}25 \cdot 1{,}50 \cdot 10^{-10}\,\mathrm{J} \approx 1{,}88 \cdot 10^{-10}\,\mathrm{J}$ Energie.
:::

:::teorema{#equivalenza-massa-energia titolo="Gleichwertigkeit von Masse und Energie"}
Jede Masse $m$ entspricht einer Ruheenergie $E_0 = m c^2$ und umgekehrt. Wenn ein System in Ruhe Energie $\Delta E$ in seine Umgebung überträgt, z. B. als Strahlung oder Wärme, sinkt seine Masse um
$$
\Delta m = \frac{\Delta E}{c^2} .
$$
Dieses Ergebnis von Einsteins wird hier ohne Nachweis angenommen und durch Messungen in der Kern- und Teilchenphysik bestätigt. Der Faktor $c^2 = 9{,}00 \cdot 10^{16}\,\mathrm{m^2/s^2}$ ist sehr groß, also entspricht eine kleine Masse einer enormen Energie. Zum Beispiel entspricht $1\,\mathrm{g}$ Materie $10^{-3} \cdot 9{,}00 \cdot 10^{16}\,\mathrm{J} = 9{,}0 \cdot 10^{13}\,\mathrm{J}$ Energie, die ein $1\,\mathrm{GW}$ Kraftwerk in $9{,}0 \cdot 10^{4}\,\mathrm{s}$ erzeugt, das heißt in etwa $25$ Stunden. In chemischen und thermischen Prozessen hingegen ist die Masseänderung zu gering, um sie zu messen.
:::

## Relativistische kinetische Energie

:::definizione{#energia-cinetica-relativistica titolo="Relativistische kinetische Energie"}
Die **kinetische Energie** $K$ eines Teilchens ist der Unterschied zwischen seiner gesamten Energie und seiner Ruheenergie:
$$
K = E - E_0 = (\gamma - 1)\, m c^2 .
$$
$W$ bezeichnen die Arbeit, die durch die resultierende Kraft auf dem Teilchen durchgeführt wird. Das Arbeitssatz $W = \Delta K$ bleibt mit diesem Ausdruck für $K$ gültig. Wenn ein Teilchen der Ladung $q$ in Ruhe beginnt und sich durch einen potenziellen Unterschied $\Delta V$ bewegt, arbeitet die elektrische Kraft $|q|\,\Delta V$, also $K = |q|\,\Delta V$ und $\gamma = 1 + \dfrac{K}{m c^2}$. Für ein Proton bei $v = 0{,}60\,c$ ist es $K = 0{,}25 \cdot 1{,}50 \cdot 10^{-10}\,\mathrm{J} \approx 3{,}8 \cdot 10^{-11}\,\mathrm{J}$, während die klassische Formel gibt $\dfrac{1}{2} m v^2 = \dfrac{1}{2} \cdot 0{,}36\, m c^2 \approx 2{,}7 \cdot 10^{-11}\,\mathrm{J}$, das heißt $28\%$ weniger.
:::

:::richiamo{titolo="Annäherung an den Differenzwert"}
Wenn $f$ in $x_0$ abgeleitet werden kann, dann ist für $h$ klein $f(x_0 + h) \approx f(x_0) + f'(x_0)\,h$ wert, mit einem Fehler, geteilt durch $h$, neigt bei $0$ durch $h \to 0$. Es wird auf das Thema der Mathe-Abfälle in 5. Jahr verwiesen.
:::

::::teorema{#limite-classico-energia-cinetica titolo="Klassische Begrenzung der kinetischen Energie"}
Für $v \ll c$ wird die relativistische kinetische Energie durch die klassische kinetische Energie angenähert:
$$
K = (\gamma - 1)\, m c^2 \approx \frac{1}{2} m v^2 .
$$
Die klassische Mechanik ist somit der Fall der Relativität bei kleinen Geschwindigkeiten im Vergleich zu $c$, und ihre Formeln können bis $\beta$ verwendet werden. Für ein Elektron mit $v = 0{,}10\,c$ gibt die relativistische Formel $K \approx 2{,}574\,\mathrm{keV}$ und die klassische Formel $2{,}555\,\mathrm{keV}$, mit einem Unterschied von weniger als $1\%$.

:::dimostrazione
Wir benutzen das Differential ungefähr $\gamma$. Set $x = \dfrac{v^2}{c^2}$, die klein ist, weil $v \ll c$, so dass $\gamma = (1 - x)^{-\frac{1}{2}}$. Betrachten Sie die Funktion $f(x) = (1 - x)^{-\frac{1}{2}}$. Durch die Kettenregel ist sein Ableitung
$$
f'(x) = -\frac{1}{2}\,(1 - x)^{-\frac{3}{2}} \cdot (-1) = \frac{1}{2}\,(1 - x)^{-\frac{3}{2}} ,
$$
$f(0) = 1$ und $f'(0) = \dfrac{1}{2}$. Bei der Verwendung der **linearen Annäherung** bei $x_0 = 0$ ergibt sich für kleine $x$,
$$
(1 - x)^{-\frac{1}{2}} \approx 1 + \frac{x}{2} .
$$
$x = \dfrac{v^2}{c^2}$ ergibt $\gamma \approx 1 + \dfrac{v^2}{2 c^2}$, also $\gamma - 1 \approx \dfrac{v^2}{2 c^2}$ und
$$
K = (\gamma - 1)\, m c^2 \approx \frac{v^2}{2 c^2}\, m c^2 = \frac{1}{2} m v^2 .
$$
:::
::::

::grafico{f="1/sqrt(1-x^2)-1;x^2/2" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=4 nomi="β,K" legenda="\gamma - 1;\dfrac{\beta^2}{2}" titolo="Kinetische Energie in Einheiten von $mc^2$. Die relativistische Formel $(\gamma - 1)\,mc^2$ und die klassische Formel $\dfrac{1}{2} m v^2$ stimmen für $\beta < 0{,}3$ nahezu überein und weichen bei höheren Geschwindigkeiten voneinander ab"}

## Einheiten der Teilchenphysik

:::definizione{#elettronvolt-mev titolo="Elektronvolt, MeV und abgeleitete Einheiten"}
Der **Elektronvolt** ist die kinetische Energie, die ein Teilchen mit Ladung $e$ erhält, wenn es sich durch einen möglichen Unterschied von $1\,\mathrm{V}$ bewegt:
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} ,
\qquad
1\,\mathrm{keV} = 10^{3}\,\mathrm{eV} ,
\qquad
1\,\mathrm{MeV} = 10^{6}\,\mathrm{eV} = 1{,}60 \cdot 10^{-13}\,\mathrm{J} .
$$
Eine Energie, geteilt durch $c^2$, ist eine Masse, wie der Bericht $E_0 = m c^2$, und eine Energie, geteilt durch $c$, ist eine Menge Bewegung, weil $\mathrm{J}/(\mathrm{m/s}) = \mathrm{kg\cdot m/s}$. Daher werden die Masseneinheiten und der Impuls verwendet
$$
1\,\mathrm{MeV}/c^2 = \frac{1{,}60 \cdot 10^{-13}}{\left( 3{,}00 \cdot 10^{8} \right)^2}\,\mathrm{kg} \approx 1{,}78 \cdot 10^{-30}\,\mathrm{kg} ,
\qquad
1\,\mathrm{MeV}/c = \frac{1{,}60 \cdot 10^{-13}}{3{,}00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 5{,}33 \cdot 10^{-22}\,\mathrm{kg\cdot m/s} .
$$
Mit diesen Einheiten werden Formeln verwendet, ohne in Joule umzuwandeln. Zum Beispiel hat ein $938\,\mathrm{MeV}/c^2$-Massenteilchen $938\,\mathrm{MeV}$-Energie. Bei den präziseren Konstantenwerten hat das Elektron $m_e c^2 = 0{,}511\,\mathrm{MeV}$ und das Proton $m_p c^2 = 938\,\mathrm{MeV}$; bei den abgerundeten Werten $m_e = 9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ und $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$ wird $0{,}512\,\mathrm{MeV}$ erreicht.
:::

:::esempio{titolo="Energie eines Protons in MeV"}
Ein Proton bewegt sich bei $v = 0{,}60\,c$, also $\gamma = 1{,}25$. Mit $m_p c^2 = 938\,\mathrm{MeV}$ erhalten Sie
$$
E = 1{,}25 \cdot 938\,\mathrm{MeV} \approx 1{,}17 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K = 0{,}25 \cdot 938\,\mathrm{MeV} \approx 235\,\mathrm{MeV} ,
$$
und die Menge an Bewegung ist $p = \gamma\, m\, v = \gamma \beta\, m c = 1{,}25 \cdot 0{,}60 \cdot 938\,\mathrm{MeV}/c \approx 704\,\mathrm{MeV}/c$. Die Werte in Joule, die in der Definition der Gesamtenergie berechnet werden, geteilt durch $1{,}60 \cdot 10^{-13}\,\mathrm{J/MeV}$, geben ungefähr die gleichen Werte in $\mathrm{MeV}$.
:::

## Energie und Impuls

::::teorema{#relazione-energia-quantita-di-moto titolo="Verhältnis zwischen Energie und Impuls"}
Für ein Teilchen der Masse $m$, Gesamtenergie $E$ und Impuls-Magnitude $p$ haben wir
$$
E^2 = p^2 c^2 + m^2 c^4 .
$$
Diese Relation verbindet $E$ und $p$ ohne die Geschwindigkeit zu erfordern. Die drei Mengen $E$, $pc$ und $m c^2$ werden alle in $\mathrm{MeV}$ gemessen und bilden ein rechtes Dreieck mit Hypotenuse $E$. Ein Proton mit $K = 500\,\mathrm{MeV}$ hat zum Beispiel $E = 938 + 500 = 1438\,\mathrm{MeV}$, also
$$
p c = \sqrt{E^2 - m^2 c^4} = \sqrt{1438^2 - 938^2}\,\mathrm{MeV} \approx 1{,}09 \cdot 10^{3}\,\mathrm{MeV} ,
$$
$p \approx 1{,}09 \cdot 10^{3}\,\mathrm{MeV}/c$.

::grafico{assi=0 uguale=1 linee="0,0 3.127,0 3.127,3.633 0,0;2.927,0 2.927,0.2 3.127,0.2" etichette="1.3,-0.4,mc² = 938 MeV;3.3,1.75,pc ≈ 1090 MeV;0.55,2.15,E = 1438 MeV" xmin=-0.5 xmax=5.5 ymin=-0.8 ymax=4 legenda=0 titolo="Die Größen $mc^2$, $pc$ und $E$ eines Protons mit $K = 500\,\mathrm{MeV}$ bilden ein rechtwinkliges Dreieck, weil $E^2 = p^2 c^2 + m^2 c^4$ gilt"}

:::dimostrazione
Berechnen Sie $E^2 - p^2 c^2$ anhand der Definitionen $E = \gamma m c^2$ und $p = \gamma m v$:
$$
\begin{aligned}
E^2 - p^2 c^2 &= \gamma^2 m^2 c^4 - \gamma^2 m^2 v^2 c^2 \\[6pt]
&= \gamma^2 m^2 c^4 \left( 1 - \frac{v^2}{c^2} \right) .
\end{aligned}
$$
Für die Definition des Lorentz Faktors gibt es $\gamma^2 = \dfrac{1}{1 - \frac{v^2}{c^2}}$, also $\gamma^2 \left( 1 - \dfrac{v^2}{c^2} \right) = 1$. Daher $E^2 - p^2 c^2 = m^2 c^4$, und tragen $p^2 c^2$ nach rechts, erhalten Sie die These.
:::
::::

:::osservazione{#velocita-da-energia titolo="Geschwindigkeit von Energie und Impuls"}
Die Aufteilung $p = \gamma m v$ durch $E = \gamma m c^2$ storniert den Faktor $\gamma m$ und gibt
$$
\frac{p}{E} = \frac{v}{c^2} ,
\qquad \text{also} \qquad
\beta = \frac{v}{c} = \frac{p c}{E} .
$$
Die Formel gibt die Geschwindigkeit, wenn $E$ und $pc$ bekannt sind. Für das Proton mit $K = 500\,\mathrm{MeV}$ ist es $\beta = \dfrac{1090}{1438} \approx 0{,}758$. Für Elektron, das die konstante Kraft des zweiten Relativismus-Prinzips, $p = 1{,}6 \cdot 10^{-21}\,\mathrm{kg\cdot m/s}$ und $m c = 2{,}73 \cdot 10^{-22}\,\mathrm{kg\cdot m/s}$, dann $\dfrac{p}{mc} \approx 5{,}85$ und
$$
\beta = \frac{p c}{\sqrt{p^2 c^2 + m^2 c^4}} = \frac{5{,}85}{\sqrt{5{,}85^2 + 1}} \approx 0{,}986 .
$$
Die klassische Formel $v = \dfrac{p}{m}$ würde $1{,}76 \cdot 10^{9}\,\mathrm{m/s}$, einen Wert von mehr als $c$ geben.
:::

::::teorema{#particelle-massa-nulla titolo="Keine Massenpartikel"}
Die Energie und der Impuls eines masselosen Teilchens werden durch
$$
E = p c ,
$$
und bewegt sich mit Geschwindigkeit $c$ in jedem Trägheits-Bezugssystem. Das bekannteste massenlose Teilchen ist das **photon**, ein Quanten der elektromagnetischen Energie, das im Kapitel über Schwarzkörperstrahlung, den photoelektrischen Effekt und den Compton-Effekt diskutiert wird. Zum Beispiel hat ein Photon von sichtbarem Licht mit Energie $E = 2{,}0\,\mathrm{eV}$ Menge an Bewegung
$$
p = \frac{E}{c} = \frac{2{,}0 \cdot 1{,}60 \cdot 10^{-19}}{3{,}00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 1{,}1 \cdot 10^{-27}\,\mathrm{kg\cdot m/s} .
$$

:::dimostrazione
Die Einstellung $m = 0$ in der Energie-Impuls-Beziehung ergibt $E^2 = p^2 c^2$. Da $E$ und $p$ sind positiv, $E = pc$. Die Formel für Geschwindigkeit in Bezug auf Energie und Impuls ergibt dann $\beta = \dfrac{p c}{E} = 1$, das heißt $v = c$.
:::
::::

## Die Lichtgeschwindigkeit als Grenzgeschwindigkeit

::::teorema{#velocita-limite titolo="Die Lichtgeschwindigkeit als Grenzgeschwindigkeit"}
Ein Teilchen der Masse $m > 0$ hat eine Geschwindigkeit unter $c$, jedoch viel Energie, die es erhält. Es immer näher an $c$ erfordert kinetische Energie, die ohne gebunden erhöht, weil
$$
\lim_{v \to c^-} (\gamma - 1)\, m c^2 = +\infty .
$$
So dienen zum Beispiel die kinetischen Energien, um ein Proton von der Haltestelle auf $0{,}90\,c$, $0{,}99\,c$ und $0{,}999\,c$ zu bringen, deren Einsatz die kinetische Energie ist
$$
K \approx 1{,}21 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K \approx 5{,}71 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K \approx 2{,}00 \cdot 10^{4}\,\mathrm{MeV} ,
$$
$\gamma \approx 2{,}29$, $7{,}09$ und $22{,}4$. Jede zusätzliche Ziffer $9$ in der Geschwindigkeit benötigt mehr als dreimal so viel Energie.

:::dimostrazione
Als $v \to c^-$ nähert sich der Radicand $1 - \dfrac{v^2}{c^2}$ $0$ von oben, also $\sqrt{1 - \dfrac{v^2}{c^2}} \to 0^+$ und $\gamma \to +\infty$. Da $m c^2$ eine positive Konstante ist, neigt $K = (\gamma - 1)\, m c^2$ auch zu $+\infty$. Ein Teilchen, das eine endliche Energie $K$ empfängt, hat daher eine endliche $\gamma = 1 + \dfrac{K}{m c^2}$ und somit $v < c$.
:::
::::

:::osservazione{#acceleratori titolo="Geschwindigkeit und Energie in Beschleunigern"}
In Teilchenbeschleunigern erhalten Protonen und Elektronen wesentlich mehr kinetische Energie als ihre Ruheenergie, aber ihre Geschwindigkeit bleibt unter $c$. Ein Elektron mit $K = 4{,}50\,\mathrm{MeV}$ hat $\gamma = 1 + \dfrac{4{,}50}{0{,}511} \approx 9{,}81$ und $\beta = \sqrt{1 - \dfrac{1}{\gamma^2}} \approx 0{,}995$, die Verdoppelung der Energie die Geschwindigkeit um weniger als $0{,}5\%$. Aus diesem Grund, mit hoher Energie, die empfangene Energie vor allem $\gamma$ wachsen, und damit die Menge an Bewegung, während die Geschwindigkeit fast gleich bleibt $c$.
:::

## Erhaltung von Energie und Impuls

:::teorema{#conservazione-energia-quantita-di-moto titolo="Erhaltung der Gesamtenergie und des Impulses"}
In einem isolierten System von Partikeln werden die Gesamtenergie $\sum E = \sum \gamma m c^2$ und der Gesamtimpuls $\sum \vec{p} = \sum \gamma m \vec{v}$ in jedem Inertialsystemrahmen konserviert. Dies ist ein experimentelles Gesetz, das bei allen beobachteten Kollisionen und Zerfallen gilt, auch wenn sich die Teilchen in verschiedene Teilchen verwandeln. Um ein Problem zu lösen, gleicht die gesamte Energie vor und nach dem Prozess und macht dasselbe für jede Komponente des Impulses. Die gesamten Energien umfassen Ruheenergien, so dass der Erhalt für die Umwandlung von kinetischer Energie in Masse und umgekehrt verantwortlich ist.
:::

:::attenzione
Relativ gesehen wird die Summe der Partikelmassen nicht gespeichert. Wenn ein feststehender Kern mit einer Masse von $M$ in zwei Fragmente von $m_1$ und $m_2$ Massen auseinander bricht, gibt die Energieerhaltung $M c^2 = \gamma_1 m_1 c^2 + \gamma_2 m_2 c^2$ und da $\gamma_1 > 1$ und $\gamma_2 > 1$ $m_1 + m_2 < M$ erreicht werden. Der Massenunterschied wurde zu einer kinetischen Energie der Fragmente.
:::

:::esempio{#urto-anelastico-relativistico titolo="Vollständig unelastischer Stoß"}
Zwei gleiche Körper mit einer Masse von $m$ bewegen sich auf derselben Geraden, mit Geschwindigkeiten $0{,}60\,c$ und $-0{,}60\,c$, und nach dem Aufprall bleiben sie zusammen. Der Gesamtimpuls ist Null, also ist der letzte Körper in Ruhe und seine gesamte Energie gleicht seiner Ruheenergie $M c^2$. Mit $\gamma = 1{,}25$ Energiespeicherung gibt
$$
M c^2 = 2 \gamma m c^2
\qquad \Longrightarrow \qquad
M = 2 \cdot 1{,}25\, m = 2{,}5\, m .
$$
Die Endmasse ist größer als $2m$. Die anfängliche kinetische Energie $2 (\gamma - 1)\, m c^2 = 0{,}50\, m c^2$ hat sich in die Erhöhung der Ruheenergie, $(M - 2m)\, c^2 = 0{,}50\, m c^2$ verwandelt.
:::

::::teorema{#decadimento-due-corpi titolo="Verfällt ein feststehendes Teilchen in zwei Teilchen"}
Ein Teilchen der Masse $M$ zerfällt zunächst bei der Ruhe in zwei Teilchen der Massen $m_1$ und $m_2$ mit $M > m_1 + m_2$. Die beiden Teilchen bewegen sich dann in entgegengesetzte Richtungen mit momenta gleicher Magnitude $p$, und die Gesamtenergie der ersten ist
$$
E_1 = \frac{M^2 + m_1^2 - m_2^2}{2M}\, c^2 ,
$$
Die zweite Seite wird mit $m_1$ und $m_2$ ausgetauscht. Die Energie der beiden Teilchen wird also allein durch die Massen bestimmt. Zum Beispiel ist ein stiller Pionier mit stiller Energie $139{,}6\,\mathrm{MeV}$, der mit $105{,}7\,\mathrm{MeV}$ und einem vernachlässigbaren Neutrino in einen Myon verfällt; der Myon hat Energie
$$
E_1 = \frac{139{,}6^2 + 105{,}7^2}{2 \cdot 139{,}6}\,\mathrm{MeV} \approx 109{,}8\,\mathrm{MeV} ,
$$
kinetische Energie $109{,}8 - 105{,}7 = 4{,}1\,\mathrm{MeV}$.

::grafico{assi=0 uguale=1 vettori="0,0,2.6,0,p₁;0,0,-2.6,0,p₂" punti="0,0,pieno" etichette="-0.25,0.35,M;2.75,0.3,m₁;-3.1,0.3,m₂" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=1 legenda=0 titolo="Das ruhende Teilchen der Masse $M$ zerfällt in zwei Teilchen mit entgegengesetzten Impulsen $\vec{p}_1 = -\vec{p}_2$"}

:::dimostrazione
Der Impuls vor dem Zerfall ist Null, also nach dem Zerfall $\vec{p}_1 + \vec{p}_2 = \vec{0}$. Die beiden momenta weisen daher in entgegengesetzte Richtungen und haben die gleiche Größe $p$. Die gesamte Energie vor dem Zerfall ist $M c^2$, also
$$
E_1 + E_2 = M c^2 .
$$
Schreiben Sie die **Energie-Impuls-Beziehung** für die beiden Teilchen $E_1^2 = p^2 c^2 + m_1^2 c^4$ und $E_2^2 = p^2 c^2 + m_2^2 c^4$ und subtrahieren Sie die zweite Gleichung von der ersten. Die Bezeichnung $p^2 c^2$ storniert, geben
$$
E_1^2 - E_2^2 = \left( m_1^2 - m_2^2 \right) c^4 .
$$
Die linke Seite ist ein Unterschied von Quadraten gleich $(E_1 - E_2)(E_1 + E_2) = (E_1 - E_2)\, M c^2$. Durch $M c^2$ zu teilen gibt $E_1 - E_2 = \dfrac{m_1^2 - m_2^2}{M}\, c^2$. Diese Gleichung zu $E_1 + E_2 = M c^2$ hinzufügen
$$
2 E_1 = M c^2 + \frac{m_1^2 - m_2^2}{M}\, c^2 = \frac{M^2 + m_1^2 - m_2^2}{M}\, c^2 ,
$$
und teilen durch $2$ erhalten wir den Anspruch. Die Bedingung $M > m_1 + m_2$ ist notwendig, weil die Gesamtenergie jedes Teilchens mindestens seine Ruheenergie ist, also $M c^2 = E_1 + E_2 \geq (m_1 + m_2)\, c^2$.
:::
::::

## Paarbildung und Paarvernichtung

:::definizione{#antiparticella titolo="Antiteilchen"}
Jedes Teilchen hat einen **Antiteilchen** der gleichen Masse und eine entgegengesetzte elektrische Ladung. Der Antiteilchen des Elektrons ist das **Positron**, mit Masse $m_e$ und Ladung $+e$. Ein Teilchen und sein Antiteilchen können aus Energie in der Paarproduktion zusammen erzeugt werden, oder sie können Photonen vernichten und produzieren. In beiden Prozessen wird die Gesamtladung konserviert, weil das Paar, wie die Photonen, Null-Nettoladung hat. Zum Beispiel ist die Ruheenergie eines Elektron-positron-Paars $2\, m_e c^2 = 1{,}022\,\mathrm{MeV}$.
:::

:::esempio{#annichilazione titolo="Annikulierung eines Elektrons und eines Standpositionierers"}
Ein Elektron und ein Positron, beide stehen, zerstören sich. Die Menge der ersten Bewegung ist nichts und die ursprüngliche Energie ist $2\, m_e c^2 = 1{,}022\,\mathrm{MeV}$. Ein einziges Photon würde die Menge an Bewegungen $p = \dfrac{E}{c}$ anders als null, so dass die Menge an Bewegungen nicht erhalten würde. Es werden also zwei Photonen mit entgegengesetzten Bewegungen erzeugt, die die gleiche Energie haben, weil $E = pc$:
$$
E_\gamma = m_e c^2 = 0{,}511\,\mathrm{MeV} .
$$
Positronen-Emissionstomographie (PET), eine medizinische Bildgebungstechnik, setzt auf die Erkennung dieser beiden Photonen, die in entgegengesetzte Richtungen ausgestoßen werden.
:::

:::osservazione{#creazione-di-coppie titolo="Erstellen eines Paares aus einem Photon"}
Ein Photon ausreichender Energie, das in der Nähe eines Kerns vorbeigeht, kann sich in ein Elektron-positron-Paar verwandeln. Der Prozess ist für ein Photon im Vakuum nicht möglich. Tatsächlich ist für jedes Teilchen des Drehmoments $E_i = \sqrt{p_i^2 c^2 + m_e^2 c^4} > p_i c$ wert, so dass das Drehmoment insgesamt mehr als $(p_1 + p_2)\, c$ Energie hat, was wiederum größer oder gleich dem Betrag der Gesamtmotorradmenge ist, multipliziert mit $c$. Das Photon hat genau die gleiche Energie wie $pc$, also können Energie und Menge an Bewegungen nicht beides erhalten. Der Kern absorbiert einen Teil der Bewegung und erhält als sehr schwer eine vernachlässigbare kinetische Energie. Die minimale Energie des Photons ist daher die Ruheenergie des Drehmoments, $1{,}022\,\mathrm{MeV}$; ein Photon von $3{,}00\,\mathrm{MeV}$ produziert ein Drehmoment mit kinetischer Gesamtenergie $3{,}00 - 1{,}022 \approx 1{,}98\,\mathrm{MeV}$.

::grafico{assi=0 uguale=1 curve="t,0.15*sin(6*t),-4,-0.35" vettori="0,0,2.6,1.3,e⁻;0,0,2.6,-1.1,e⁺" punti="0,0,pieno" etichette="-0.6,-0.5,nucleo;-3.6,0.45,fotone" xmin=-4.3 xmax=3.6 ymin=-1.6 ymax=1.8 legenda=0 titolo="Ein Photon wird in Kernnähe in ein Elektron und ein Positron umgewandelt. Der Kern nimmt einen Teil des Impulses auf"}

:::

## Bindungsenergie von Atomkernen

:::definizione{#unita-di-massa-atomica titolo="Atomare Masseneinheit"}
Die atomaren und nuklearen Massen werden in **atomaren Masseneinheiten** gemessen, wobei jeder Wert ein Zwölftel der Masse eines Kohlenstoff-12-Atoms entspricht:
$$
1\,\mathrm{u} = 1{,}6605 \cdot 10^{-27}\,\mathrm{kg} .
$$
Mit den präzisesten Werten der Konstanten beträgt die entsprechende Ruheenergie $1\,\mathrm{u} \cdot c^2 = 931{,}5\,\mathrm{MeV}$, also entspricht eine Massedifferenz von $0{,}001\,\mathrm{u}$ $0{,}9315\,\mathrm{MeV}$. Proton hat Masse $m_p = 1{,}007276\,\mathrm{u}$ und Neutron $m_n = 1{,}008665\,\mathrm{u}$. Ein Kern mit $Z$ Protonen und $N$ Neutronen hat **Massenzahl**$A = Z + N$; Protonen und Neutronen werden zusammen**Nukleonen** genannt.
:::

:::definizione{#difetto-di-massa titolo="Masse und Bindungsenergie-Defekt"}
Der **Massendefekt** eines Kerns mit $Z$ Protonen, $N$ Neutronen und $m_{\text{Kern}}$ Massen ist
$$
\Delta m = Z\, m_p + N\, m_n - m_{\text{Kern}} .
$$
Ein Kern hat immer weniger Masse als die Summe der Massen seiner getrennten Kerne, also $\Delta m > 0$. Die **Bindungsenergie** $B = \Delta m\, c^2$ ist die Energie, die dem Kern zur Trennung in allen seinen Nukleonen zur Verfügung gestellt werden muss, und auch die Energie, die freigesetzt wird, wenn der Kern aus den Nukleonen gebildet wird. Der Helium-4-Kern mit $2$ Protonen, $2$ Neutronen und Masse $4{,}001506\,\mathrm{u}$ hat
$$
\begin{aligned}
\Delta m &= (2 \cdot 1{,}007276 + 2 \cdot 1{,}008665 - 4{,}001506)\,\mathrm{u} = 0{,}030376\,\mathrm{u} , \\[6pt]
B &= 0{,}030376 \cdot 931{,}5\,\mathrm{MeV} \approx 28{,}3\,\mathrm{MeV} .
\end{aligned}
$$
:::

:::osservazione{#masse-atomiche titolo="Berechnung mit den Massen der Atome"}
Tabellen geben normalerweise die Massen neutraler Atome, einschließlich ihrer Elektronen. Bei der Berechnung der Bindungsenergie wird dann anstelle des Protons die Masse des Wasserstoffatoms $m_{\text{H}} = 1{,}007825\,\mathrm{u}$ verwendet. Die $Z$ Elektronen werden dann einmal in $Z\, m_{\text{H}}$ und einmal in der Atommasse gezählt, so dass ihre Massen absagen. Die gleiche Annullierung tritt in nuklearen Reaktionen auf, wenn die Atome vor und nach der gleichen Gesamtzahl von Elektronen haben. Die Bindungsenergien der Elektronen, einige $\mathrm{eV}$ oder $\mathrm{keV}$, sind im Vergleich zu den Kernenergien vernachlässigbar.
:::

:::definizione{#energia-di-legame-per-nucleone titolo="Bindungsenergie pro Nukleon"}
Die **Bindungsenergie pro Nukleon** ist das Verhältnis von Bindungsenergie zu Massezahl $\dfrac{B}{A}$. Je größer das Verhältnis, desto stabiler der Kern. Helium-4 ist $\dfrac{B}{A} = \dfrac{28{,}3}{4}\,\mathrm{MeV} \approx 7{,}07\,\mathrm{MeV}$. Bei einer Abweichung von $A$ steigt das Verhältnis in den leichten Kernen rasch an, erreicht das Maximum von $8{,}8\,\mathrm{MeV}$ nahe an Eisen-56 und nimmt langsam in den Schwerkernen ab, bis zu etwa $7{,}6\,\mathrm{MeV}$ bei Uran-235. Die Energie wird daher freigesetzt, wenn sich zwei leichte Kerne in **fusion** verbinden und wenn sich ein schwerer Kern in **fission** in zwei mittlere Kerne aufspaltet, da in beiden Fällen die Kerne in Nukleen mit größerer Bindungsenergie pro Nukleon enden.

::grafico{linee="2,1.11 4,7.07 6,5.33 12,7.68 16,7.98 20,8.03 28,8.45 40,8.55 56,8.79 62,8.79 84,8.72 120,8.51 138,8.39 208,7.87 235,7.59" punti="4,7.07,pieno;56,8.79,pieno;235,7.59,pieno" etichette="15,6.2,⁴He;50,9.3,⁵⁶Fe;220,8.15,²³⁵U" vettori="20,4,70,4,fusione;230,4,150,4,fissione" xmin=0 xmax=250 ymin=0 ymax=10 nomi="A,MeV" legenda=0 titolo="Bindungsenergie pro Nukleon $\dfrac{B}{A}$ in MeV verschiedener Kerne als Funktion der Massenzahl $A$. Die Fusion leichter und die Spaltung schwerer Kerne führen zum Maximum nahe Eisen"}

:::

:::esempio{#fissione-fusione titolo="In Kernspaltung und Fusion freigesetzte Energie"}
In der Kernspaltung $\,^{235}\mathrm{U} + n \to {}^{141}\mathrm{Ba} + {}^{92}\mathrm{Kr} + 3n$ sind die Atommassen $m(^{235}\mathrm{U}) = 235{,}043930\,\mathrm{u}$, $m(^{141}\mathrm{Ba}) = 140{,}914411\,\mathrm{u}$ und $m(^{92}\mathrm{Kr}) = 91{,}926156\,\mathrm{u}$. Die Masse der Atome und Neutronen vor der Reaktion ist $236{,}052595\,\mathrm{u}$ und danach $235{,}866562\,\mathrm{u}$. Die Masse sinkt um $0{,}186033\,\mathrm{u}$, also ist die Energie frei
$$
Q = 0{,}186033 \cdot 931{,}5\,\mathrm{MeV} \approx 173\,\mathrm{MeV} ,
$$
etwa $0{,}73\,\mathrm{MeV}$ für jeden der $236$ Ausgangskerne. Bei des Schmelzens $\,^{2}\mathrm{H} + {}^{3}\mathrm{H} \to {}^{4}\mathrm{He} + n$ mit den Atommassen $m(^{2}\mathrm{H}) = 2{,}014102\,\mathrm{u}$, $m(^{3}\mathrm{H}) = 3{,}016049\,\mathrm{u}$ und $m(^{4}\mathrm{He}) = 4{,}002603\,\mathrm{u}$ sinkt die Masse um $0{,}018883\,\mathrm{u}$ und wird $17{,}6\,\mathrm{MeV}$ freigesetzt, etwa $3{,}5\,\mathrm{MeV}$ pro Kern. Die freigesetzte Energie erscheint als kinetische Energie der Produkte. Eine einzige Spaltung gibt mehr Energie frei, während das Schmelzen mehr Energie pro Brennstoffeinheit abgibt.
:::

## Einblick in die allgemeine Relativitätstheorie

:::teorema{#principio-di-equivalenza titolo="Grundsatz der Gleichwertigkeit"}
In einer ziemlich kleinen Raumregion und für eine relativ kurze Zeit unterscheiden sich die Auswirkungen eines einheitlichen Gravitationsfeldes nicht von denen eines Bezugssystems mit konstanter Beschleunigung. Es ist das Postulat, von dem Einstein ging, um die **allgemeine Relativitätstheorie**, die Theorie der Gravitation, die die Relativität auf beschleunigte Systeme ausdehnt. In einer geschlossenen Kabine, die von jeder Masse entfernt ist, die mit $a = 9{,}81\,\mathrm{m/s^2}$ nach oben beschleunigt, bewegt sich ein fallengelassenes Objekt genau wie auf der Erde zum Boden; in einer Kabine im freien Fall im Erdfeld treiben die Objekte, wie weit weg von jeder Masse.
:::

:::osservazione{#deflessione-della-luce titolo="Lichtaustritt"}
In einer nach oben rasenden Kabine kommt ein Lichtstrahl, der horizontal durch eine Wand eindringt, an der gegenüberliegenden Wand weiter unten an, da die Kabine inzwischen gestiegen ist; für einen Beobachter in der Kabine ist die Bahn des Radius gekrümmt. Für das Gleichwertigkeitsprinzip muss das Licht auch in einem Gravitationsfeld gebogen werden. Die allgemeine Relativität sieht vor, dass das Licht eines Sterns, der rasiert zur Sonne geht, um $1{,}75$ Bogensekunden umgeleitet wird. Während der Gesamtfinsternis von 1919 wurden die Positionen von Sternen in der Nähe des Randes der verdunkelten Sonne gemessen und mit denen der Sterne verglichen, die in der Nacht, weit weg von der Sonne, fotografiert wurden; die gemessene Verschiebung entsprach der Vorhersage der allgemeinen Relativität.

::grafico{assi=0 uguale=1 poligoni="0.800,0.000 0.773,0.207 0.693,0.400 0.566,0.566 0.400,0.693 0.207,0.773 0.000,0.800 -0.207,0.773 -0.400,0.693 -0.566,0.566 -0.693,0.400 -0.773,0.207 -0.800,0.000 -0.773,-0.207 -0.693,-0.400 -0.566,-0.566 -0.400,-0.693 -0.207,-0.773 0.000,-0.800 0.207,-0.773 0.400,-0.693 0.566,-0.566 0.693,-0.400 0.773,-0.207" curve="t,1.2-0.1*(t+sqrt(t^2+1)),-6,6" segmenti="6,-0.01,-6,2.38" punti="-6,1.19,pieno;-6,2.38,vuoto;6,-0.01,pieno" etichette="-6.1,0.75,stella;-6.4,2.75,posizione apparente;5.6,-0.45,Terra;-0.3,-0.15,Sole" xmin=-7 xmax=7 ymin=-1.2 ymax=3.2 legenda=0 titolo="Das Licht eines Sterns wird nahe der Sonne abgelenkt. Von der Erde aus erscheint der Stern in Richtung des eintreffenden Strahls gegenüber seiner wahren Position verschoben (Winkel stark vergrößert)"}

:::

:::osservazione{#dilatazione-gravitazionale titolo="Gravitationsbreite und GPS"}
Die allgemeine Relativität sieht vor, dass eine Uhr, die tiefer in einem Gravitationsfeld liegt, flacher geht als eine Uhr, die höher ist. In der Nähe der Erdoberfläche, bei einem kleinen Höhenunterschied von $h$ im Vergleich zum Erdstrahl, beträgt der Bruchteil, dessen höchste Uhr schneller geht $\dfrac{g h}{c^2}$; für $h = 1000\,\mathrm{m}$ beträgt $\dfrac{9{,}81 \cdot 1000}{9{,}00 \cdot 10^{16}} \approx 1{,}1 \cdot 10^{-13}$. Die Uhren der GPS-Satelliten, etwa $20\,200\,\mathrm{km}$ Höhe, gehen durch Gravitationseffekte um etwa $45\,\mu\mathrm{s}$ pro Tag im Vergleich zu den Bodenuhren, und durch die Ausdehnung der Zeiten der begrenzten Relativität, aufgrund ihrer Geschwindigkeit von ca. $3{,}9\,\mathrm{km/s}$, bleiben sie zurück von ca. $7\,\mu\mathrm{s}$ pro Tag. Das Nettoergebnis ist ein Vorschuß von etwa $38\,\mu\mathrm{s}$ pro Tag, die das System korrigiert. Ohne Korrektur würde das Licht zu jener Zeit $3{,}00 \cdot 10^{8} \cdot 38 \cdot 10^{-6}\,\mathrm{m} \approx 11\,\mathrm{km}$ gehen, und die berechneten Positionen würden einen Fehler, der um etwa $11\,\mathrm{km}$ pro Tag wächst.
:::
