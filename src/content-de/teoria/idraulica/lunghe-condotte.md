---
titolo: "Lange Rohrleitungen und Pumpanlagen"
sommario: "Lange Rohrleitungen zwischen zwei Behältern, Nachweis und Bemessung, Drucklinie und Druckkontrolle entlang des Profils, Förderhöhe und Pumpenleistung, Betriebspunkt und maximale Saughöhe."
---

## Modell der langen Rohrleitung

In einer Druckrohrleitung zwischen zwei Behältern geht auf drei Arten Energie verloren. Entlang der gesamten Leitung treten kontinuierliche Reibungsverluste auf. Hinzu kommen örtliche Verluste in Rohrkrümmern, an Regelarmaturen und an den Rohrenden. Außerdem führt die Strömung am Austritt kinetische Energie mit sich, die durch die Geschwindigkeitshöhe ausgedrückt wird. Ist die Rohrlänge im Vergleich zum Durchmesser sehr groß, überwiegt der erste Anteil. Das vereinfacht die Berechnung.

:::definizione{#lunga-condotta titolo="Lange Rohrleitung"}
Eine Druckleitung wird als **lange Rohrleitung** bezeichnet, wenn in der Lastbilanz nur die kontinuierlichen Höhenverluste gehalten werden und lokale Verluste und kinetische Höhen übersehen werden. Unter dieser Annahme fallen die Gesamt- und Piezometrischen Köpfe in jedem Abschnitt zusammen,
$$
H = z + \frac{p}{\gamma} + \frac{v^2}{2g} \simeq z + \frac{p}{\gamma} = h ,
$$
so dass die Energiegradlinie und hydraulische Gradlinie entlang einer geraden Steigungslinie $J$ zusammenfallen. Das Modell verwendet nur zwei Variablen, Durchflussrate $Q$ und Durchmesser $D$, um Wasserleitungen, Übertragungsleitungen und Pumpenentladungsleitungen zu analysieren, die sich für hunderte oder tausende von Metern erstrecken.

::schema{acqua="0,4.4 1.8,4.4 1.8,2.6 0,2.6;10.2,1.4 12,1.4 12,-0.2 10.2,-0.2" solidi="0,2.3 1.8,2.3 1.8,2.6 0,2.6;10.2,-0.5 12,-0.5 12,-0.2 10.2,-0.2" nodi="A,1.8,3,-;U,10.2,0.6,-" condotte="A-U,0.18,D" pelo="0,1.8,4.4,monte;10.2,12,1.4,valle" piezometrica="1.8,4.4 10.2,1.4" tratteggi="1.8,4.4 13,4.4;10.2,1.4 13,1.4" quote="13 4.4,13 1.4,Δz" etichette="5.3,3.75,piezometrica;6,0.95,L" titolo="Bei einer langen Leitung zwischen zwei Behältern verbindet die Drucklinie die beiden Wasserspiegel. Ihre Neigung entspricht dem Gefälle $J$"}
:::

:::osservazione{#quando-vale-lo-schema titolo="Wann das Modell anwendbar ist"}
Vergleichen Sie die beiden Termgruppen, indem Sie die Koeffizienten prüfen, die die Geschwindigkeitshöhe multiplizieren. Der Reibungsverlust ist $\lambda\,\dfrac{L}{D}\,\dfrac{v^2}{2g}$ und die Summe der kleinen Verluste entlang der Strecke ist $\left(\sum \xi\right)\dfrac{v^2}{2g}$, so dass das Modell anwendbar ist, wenn
$$
\lambda\,\frac{L}{D} \gg \sum \xi + 1 ,
$$
wobei $\sum \xi$ Sammelt Eingänge, Kurven und Einstellorgane, und sie addieren $1$ die am Ausgang verlorene kinetische Höhe berücksichtigt. Mit $\lambda \simeq 0{,}02$ ist das erste Mitglied $20$ für $\dfrac{L}{D} = 1000$ und $200$ für $\dfrac{L}{D} = 10\,000$, während das zweite Mitglied in der Reihenfolge einiger Einheiten bleibt. Für eine Leitung von $800\,\mathrm{m}$ mit $D = 400\,\mathrm{mm}$, $\lambda = 0{,}023$, Einlass, zwei Kurven und Auslauf beträgt $\lambda\,\dfrac{L}{D} = 46$ und $\sum \xi + 1 = 2{,}1$: der mit dem langen Führungsschema berechnete Volumenstrom übersteigt etwa $2\,\%$ den Gesamtbilanzwert.
:::

:::attenzione
Das Schema gilt nicht für kurze Leitungen. Für eine Leitung von $25\,\mathrm{m}$ mit $D = 300\,\mathrm{mm}$ und $\lambda = 0{,}025$ ist es $\lambda\,\dfrac{L}{D} = 2{,}08$, während Eingänge, zwei Kurven, eine offene Regale und die Ausfahrt $\sum \xi + 1 = 2{,}3$ geben: Lokalisierte Verluste übertreffen die kontinuierlichen, so dass alle geschrieben werden müssen. Die kurzen Verbindungsleitungen zwischen zwei Behältern und den Saugstämmen der Pumpen werden immer mit der vollständigen Bilanz berechnet.
:::

## Grundlagen des Strömungswiderstands

Die Langrohrberechnungen verwenden die Widerstandsgesetze für Druckrohre. Die erforderlichen Formulare sind hier angegeben.

:::richiamo{#darcy-weisbach titolo="Darcy-Weisbach-Gleichung"}
Bei einem Rundrohr mit Durchmesser $D$ Tragstrom bei mittlerer Geschwindigkeit $v$ ist der Energiegradient
$$
J = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} ,
$$
bei der der Reibungsfaktor $\lambda$ aus der Colebrook-White-Gleichung gewonnen wird,
$$
\frac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(\frac{2{,}51}{Re\sqrt{\lambda}} + \frac{\varepsilon}{3{,}71\,D}\right) ,
$$
mit $Re = \dfrac{v D}{\nu}$ und absoluter Wandrauhigkeit $\varepsilon$. Siehe Kapitel über Reibung und geringe Höhenverluste.
:::

:::richiamo{#formule-monomie titolo="Gauckler-Strickler-Formel"}
In einem völlig rauhen turbulenten Fluss kann der Energiegradient auch aus dem Kraftgesetz berechnet werden
$$
v = k_s\,R^{\frac{2}{3}}\,J^{\frac{1}{2}} ,
$$
wobei $R$ der hydraulische Radius ist und $k_s$ der Rauheitskoeffizient in $\mathrm{m^{1/3}/s}$, der nur vom Wandmaterial abhängt. Siehe Kapitel über Reibung und geringe Höhenverluste.
:::

## Gleichung der langen Rohrleitung

::::teorema{#equazione-della-lunga-condotta titolo="Gleichung der langen Rohrleitung"}
Lassen Sie zwei große Reservoirs, mit freien Oberflächen in den Höhen $z_1$ und $z_2$ wo $z_1 > z_2$, durch eine Pipeline der Länge $L$ und konstanten Durchmesser $D$ verbunden werden. Für einen konstanten, unkompressiblen Fluss unter den Longpipeline-Annahmen,
$$
z_1 - z_2 = J\,L .
$$
Der gesamte Unterschied in den freien Oberflächenhöhen wird daher durch Reibung abgeführt, so dass der Energiegradient bekannt ist, bevor die Durchflussrate bestimmt wurde:
$$
J = \frac{z_1 - z_2}{L} .
$$

:::dimostrazione
Schreiben Sie die Energiebilanz zwischen den beiden freien Oberflächen, wo alle Begriffe außer dem Höhenverlust bekannt sind.

Nehmen Sie Abschnitt $1$ an der freien Oberfläche des vorgelagerten Reservoirs und Abschnitt $2$ an der des nachgelagerten Reservoirs, wobei die Höhen von einem horizontalen Datum gemessen werden. Es werden Messdrücke verwendet, also $p_1 = p_2 = 0$ an beiden freien Oberflächen. Die Stauseen haben große Oberflächen, so dass die Geschwindigkeiten, bei denen die Oberflächen fallen oder steigen, vernachlässigbar sind und $v_1 = v_2 = 0$. Die Gesamtköpfe sind somit $H_1 = z_1$ und $H_2 = z_2$.

Zwischen den beiden Abschnitten ergibt Bernoullis Gleichung für den realen Fluss $H_1 = H_2 + \Delta H$, wobei $\Delta H$ der Gesamthöhenverlust ist. Im Langrohrmodell besteht der Gesamtverlust allein aus Reibung, also $\Delta H = J L$. Die drei Werte werden ersetzt, ergibt $z_1 = z_2 + J L$, also $z_1 - z_2 = J L$.
:::
::::

:::definizione{#resistenza-della-condotta titolo="Hydraulischer Widerstand einer Rohrleitung"}
$v = \dfrac{4Q}{\pi D^2}$ in die Darcy-Weisbach-Gleichung zu ersetzen
$$
J = \frac{\lambda}{D}\,\frac{1}{2g}\,\frac{16\,Q^2}{\pi^2 D^4} = \frac{8\,\lambda\,Q^2}{\pi^2 g\,D^5} ,
$$
so kann der Verlust entlang der gesamten Pfeife als $\Delta H = r\,Q^2$ geschrieben werden, mit
$$
r = \frac{8\,\lambda\,L}{g\,\pi^2 D^5} ,
$$
**Hydraulikwiderstand** der Leitung und gemessen in $\mathrm{s^2/m^5}$. Das Schreiben $\Delta H = r Q^2$ ist die Form, die für Leitungssysteme und den Betriebsort einer Pumpe verwendet wird, da es Länge, Durchmesser und Aushub in einer Zahl sammelt. Mit Gauckler-Strickler Formel ist der Widerstand $r = \dfrac{10{,}29\,L}{k_s^2\,D^{\frac{16}{3}}}$ wert, und diese Form wird verwendet, wenn die Aushitze der Wand mit $k_s$ zugeordnet wird. $L = 1000\,\mathrm{m}$, $D = 250\,\mathrm{mm}$ und $\lambda = 0{,}025$ ergibt $r = 2115\,\mathrm{s^2/m^5}$, also $Q = 90\,\mathrm{L/s}$ kostet $\Delta H = 2115 \cdot 0{,}090^2 = 17{,}1\,\mathrm{m}$.
:::

:::osservazione{#dipendenza-dal-diametro titolo="Einfluss des Durchmessers"}
Der Widerstand $r$ ist proportional zu $D^{-5}$, so dass bei Festentladung Höhenverlust sehr empfindlich auf Durchmesser ist. Die Erhöhung von $250\,\mathrm{mm}$ auf $300\,\mathrm{mm}$, d.h. $D$ um $20\,\%$, verringert den Verlust im Verhältnis $\left(\dfrac{250}{300}\right)^5 = 0{,}40$, d.h. es macht weniger als die Hälfte. Diese Abhängigkeit erklärt sowohl die Wahl eines wirtschaftlichen Rohrdurchmessers als auch die Wirkung der Verkrustung, die $D$ reduziert und $\varepsilon$ gleichzeitig erhöht.
:::

## Durchflussberechnung zur Überprüfung

Im Prüfungsproblem ist die Leitung zugewiesen, das heißt, sie sind bekannt $L$, $D$ und $\varepsilon$, und es ist bekannt, Höhenunterschied: Sie suchen nach dem Umfang, den das Verhalten trägt.

:::osservazione{#verifica titolo="Vorgehen bei der Überprüfung"}
Der Höhenunterschied ergibt sofort $J = \dfrac{z_1 - z_2}{L}$. Wenn der Reibungsfaktor $\lambda$ angegeben ist, lösen Sie die Darcy-Weisbach-Gleichung direkt auf die Geschwindigkeit,
$$
v = \sqrt{\frac{2 g D J}{\lambda}} ,
\qquad
Q = v\,\frac{\pi D^2}{4} ,
$$
und dann die Reynolds Nummer $Re = \dfrac{v D}{\nu}$ berechnen, um das angenommene Regime zu überprüfen. Wenn stattdessen $\lambda$ aus Colebrook-White erhalten werden muss, erfüllen die beiden Unbekannten $v$ und $\lambda$ zwei gleichzeitige Gleichungen:
$$
\begin{cases}
v = \sqrt{\dfrac{2 g D J}{\lambda}} \\[8pt]
\dfrac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(\dfrac{2{,}51}{Re\sqrt{\lambda}} + \dfrac{\varepsilon}{3{,}71\,D}\right)
\end{cases}
$$
:::

::::teorema{#verifica-diretta titolo="Direkte Lösung der Prüfaufgabe"}
Angenommen, $D$, $J$, $\varepsilon$ und $\nu$ sind bekannt. Das Produkt $Re\sqrt{\lambda}$ kann dann ohne vorheriges Finden der Durchflussrate gefunden werden:
$$
Re\,\sqrt{\lambda} = \frac{D}{\nu}\,\sqrt{2 g D J} ,
$$
Die Colebrook-White Gleichung gibt daher $\lambda$ in einem einzigen Schritt, und die Geschwindigkeit folgt aus $v = \sqrt{\dfrac{2 g D J}{\lambda}}$.

:::dimostrazione
Die Lösung der Darcy-Weisbach-Gleichung für Geschwindigkeit ergibt $v\sqrt{\lambda} = \sqrt{2 g D J}$. Durch Multiplikation beider Mitglieder mit $\dfrac{D}{\nu}$ erhalten Sie
$$
Re\,\sqrt{\lambda} = \frac{v D}{\nu}\,\sqrt{\lambda} = \frac{D}{\nu}\,\sqrt{2 g D J} ,
$$
wobei das zweite Mitglied nur Daten enthält. Da in Colebrook-Whites Formel die Unbekannte $\lambda$ als erstes Mitglied und als zweites Mitglied nur im Produkt $Re\sqrt{\lambda}$ erscheint, ist das zweite Mitglied jetzt eine Zahl, daher wird $\dfrac{1}{\sqrt{\lambda}}$ direkt berechnet.
:::
::::

:::esempio{titolo="Durchfluss einer vorgegebenen Leitung"}
Zwei Höhentanks mit einem Höhenunterschied von $18\,\mathrm{m}$ sind durch eine Leitung von $1200\,\mathrm{m}$, $D = 300\,\mathrm{mm}$, $\varepsilon = 0{,}25\,\mathrm{mm}$ verbunden. Die Kerbe beträgt $J = \dfrac{18}{1200} = 0{,}015$. Dann gilt
$$
Re\sqrt{\lambda} = \frac{0{,}300}{10^{-6}}\sqrt{2 \cdot 9{,}81 \cdot 0{,}300 \cdot 0{,}015} = 3 \cdot 10^{5} \cdot 0{,}2971 = 8{,}91 \cdot 10^{4} ,
$$
$$
\frac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(2{,}82\cdot 10^{-5} + 2{,}25\cdot 10^{-4}\right) = 7{,}19 ,
\qquad
\lambda = 0{,}0193 .
$$
$v = \sqrt{\dfrac{0{,}0883}{0{,}0193}} = 2{,}14\,\mathrm{m/s}$ und $Q = 2{,}14 \cdot 0{,}0707 = 0{,}151\,\mathrm{m^3/s}$, also $151\,\mathrm{L/s}$. Die Zahl der Reynolds beträgt $6{,}4 \cdot 10^{5}$, so ist die Strömung turbulent, wie die Formel von Colebrook-White erfordert.
:::

:::osservazione{#iterazione-su-lambda titolo="Wann eine Iteration erforderlich ist"}
Wenn die Daten Umfang und Durchmesser sind, ist die Anzahl der Reynolds bekannt, aber $\lambda$ erscheint beiden Mitgliedern der Colebrook-White Formel, so dass wir für weitere Annäherungen vorgehen: Es beginnt bei $\lambda_0 = 0{,}02$, es wird das zweite Mitglied berechnet, es wird $\lambda_1$ gewonnen und wiederholt. Das Verfahren konvergiert in drei oder vier Schritten, da der Logarithmus die Abhängigkeit von $\lambda$ sehr schwach macht; man hält an, wenn zwei aufeinander folgende Werte sich für weniger als $10^{-4}$ unterscheiden.
:::

## Wahl des Rohrdurchmessers bei der Bemessung

Im Projektproblem sind der zu tragende Volumenstrom, der verfügbare Höhenunterschied und die Streckenlänge bekannt: der Durchmesser wird gesucht.

::::teorema{#progetto-del-diametro titolo="Bemessungsdurchmesser"}
Lassen Sie $Q$, $L$ und die verfügbare Energiehöhe $\Delta H = z_1 - z_2$ gegeben werden. Aus der Darcy-Weisbach-Gleichung ergibt sich der Durchmesser
$$
D = \left(\frac{8\,\lambda\,L\,Q^2}{\pi^2 g\,\Delta H}\right)^{\frac{1}{5}} ,
$$
und aus der Gauckler-Strickler-Gleichung, seit $J = \dfrac{\Delta H}{L}$,
$$
D = \left(\frac{10{,}29\;Q^2}{k_s^2\,J}\right)^{\frac{3}{16}} .
$$

:::dimostrazione
Der erste Ausdruck folgt durch Lösung für $D$ in der Beziehung $\Delta H = \dfrac{8\lambda L Q^2}{\pi^2 g D^5}$.

Für die zweite, starten Sie ab $v = k_s R^{\frac{2}{3}} J^{\frac{1}{2}}$ mit $R = \dfrac{D}{4}$ für ein volles Rundrohr, was $J = \dfrac{v^2}{k_s^2}\left(\dfrac{4}{D}\right)^{\frac{4}{3}}$. Substitution von $v = \dfrac{4Q}{\pi D^2}$ gibt
$$
J = \frac{16\,Q^2}{\pi^2 D^4\,k_s^2}\cdot\frac{4^{\frac{4}{3}}}{D^{\frac{4}{3}}} = \frac{16 \cdot 4^{\frac{4}{3}}}{\pi^2}\;\frac{Q^2}{k_s^2\,D^{\frac{16}{3}}} ,
$$
und da $\dfrac{16 \cdot 4^{\frac{4}{3}}}{\pi^2} = 10{,}29$, ergibt es $J = \dfrac{10{,}29\,Q^2}{k_s^2\,D^{\frac{16}{3}}}$. Die Lösung für $D$ gibt dem Exponenten $\dfrac{3}{16}$.
:::
::::

:::osservazione{#diametri-commerciali titolo="Handelsüblicher Durchmesser und verbleibende Energiehöhe"}
Der Durchmesser, der die Projektgleichung löst, ist kein Produktionsdurchmesser, daher wird der **unmittelbar größerer Handelsdurchmesser**, in der Reihe $100$, $150$, $200$, $250$, $300$, $400$, $500\,\mathrm{mm}$. Bei dem größten Durchmesser ist der tatsächliche Verlust geringer als die verfügbare Last, so dass eine **Restlast** $\Delta H_{\mathrm{disp}} - \Delta H_{\mathrm{eff}}$ übrig bleibt, die entweder in einem Steuerorgan am Talhintergrund abgeschieden oder als höherer Eingangsdruck akzeptiert werden muss. Der geringere Handelsdurchmesser würde dagegen einen größeren Verlust des Höhenunterschieds zur Folge haben, so dass die erforderliche Durchflussrate nicht weiter transportiert würde. Die Wanddicke wird dann nach dem maximalen Betriebsdruck und dem Material ausgewählt und auf die hydraulischen Baukurse verwiesen.
:::

:::esempio{titolo="Bemessung mit der Potenzformel"}
Eine Leitung aus beschichtetem Gusseisen, $k_s = 90\,\mathrm{m^{1/3}/s}$, muss $Q = 80\,\mathrm{L/s}$ zu $L = 2000\,\mathrm{m}$ mit einem Höhenunterschied von $30\,\mathrm{m}$ bringen. Es ergibt sich $J = 0{,}015$ und
$$
D = \left(\frac{10{,}29 \cdot 0{,}080^2}{90^2 \cdot 0{,}015}\right)^{\frac{3}{16}} = \left(5{,}42\cdot10^{-4}\right)^{\frac{3}{16}} = 0{,}244\,\mathrm{m} .
$$
Es wird dann $D = 250\,\mathrm{mm}$ angenommen, für die der Fall auf $J = 0{,}0132$ fällt und der tatsächliche Verlust $26{,}4\,\mathrm{m}$ beträgt: $3{,}6\,\mathrm{m}$ bleiben in einer Talschächterin zu zerstreuen. Die Geschwindigkeit beträgt $1{,}63\,\mathrm{m/s}$, die im üblichen Bereich der Aquädukte enthalten ist.
:::

## Drucklinie und Druck entlang des Leitungsverlaufs

Nach Bekanntwerden der Durchflussrate sollte überprüft werden, ob die Pipeline in jedem Abschnitt zufriedenstellend funktioniert. Vergleichen Sie die hydraulische Gradlinie mit dem Höhenprofil der Rohrmittellinie.

::::teorema{#pressione-lungo-il-profilo titolo="Druck in einem Rohrquerschnitt"}
Sowohl eine lange $J$ Fallleitung, die von einem Tank mit freiem Wasserspiegel in Höhe von $z_1$ beginnt. Die vorstehende $x$ Assisse, gemessen am Eintritt und $z(x)$ Assisse, die Höhe der Achse der Leitung, die piezometrische Höhe und der relative Druck im Abschnitt der Assisse $x$ gelten
$$
h(x) = z_1 - J\,x ,
\qquad
\frac{p(x)}{\gamma} = z_1 - J\,x - z(x) .
$$
Die Druckhöhe an einem Abschnitt ist daher der vertikale Abstand zwischen der hydraulischen Linie und der Rohrmittellinie an diesem Abschnitt.

:::dimostrazione
Die Energiebilanz zwischen der Reservoiroberfläche und dem Abschnitt in Abstand $x$ auftragen. Die Gesamtenergiehöhe an der freien Oberfläche ist $z_1$, weil der Relativdruck Null ist und die Geschwindigkeit vernachlässigbar ist. Im Langrohrmodell fallen die Gesamt- und Piezometrischen Köpfe zusammen, und der Verlust zwischen den Abschnitten beträgt $J x$, also $h(x) = z_1 - J x$. Die Definition des piezometrischen Kopfes, $h(x) = z(x) + \dfrac{p(x)}{\gamma}$, ergibt $\dfrac{p(x)}{\gamma} = h(x) - z(x)$, wie angegeben.
:::
::::

:::osservazione{#lettura-del-disegno titolo="Interpretation des Schemas"}
Die Piezometrie ist eine Gerade, die vom freien Oberwasserspiegel beginnt und zum freien Unterwasserspiegel oder zum Anteil der Achse des Leitungsaustritts führt, wenn die Rohrleitung in die Atmosphäre abfällt, denn in diesem Abschnitt ist der relative Druck nichts. Wo die piezometrischen Werte über der Achse des Leitungsdrucks liegen, ist der Druck positiv; wo der Druck negativ ist, d. h. das Verhalten ist depressiv. Das Höhenprofil hingegen folgt dem Boden und kann mehrmals ansteigen und fallen, so dass sich der Abstand zwischen den beiden Linien von Abschnitt zu Abschnitt ändert.

::schema{nodi="A,1.6,4.2,-;C,5,5,-;E,8.2,2.2,-;U,11.4,1,-" acqua="0,5.8 1.6,5.8 1.6,3.9 0,3.9;11.4,1 13,1 13,-0.6 11.4,-0.6" solidi="0,3.6 1.6,3.6 1.6,3.9 0,3.9;11.4,-0.9 13,-0.9 13,-0.6 11.4,-0.6" condotte="A-C-E-U,0.16,D" pelo="0,1.6,5.8,monte;11.4,13,1,valle" piezometrica="1.6,5.8 11.4,1" etichette="7.6,4.6,piezometrica;5,5.6,p<0;8.7,1.45,p>0" titolo="Wo das Leitungsprofil über der Drucklinie liegt, ist der Relativdruck negativ"}
:::

## Kritische Punkte und Leitungen nahe der Druckhöhenebene

:::definizione{#punto-critico titolo="Kritischer Punkt einer langen Rohrleitung"}
Der **kritische Punkt** ist der Abschnitt mit dem niedrigsten Manometerdruck. Da
$$
\frac{p(x)}{\gamma} = z_1 - \big(z(x) + J\,x\big) ,
$$
Der Druck ist minimal, wenn die maximale Menge $z(x) + J x$ beträgt. Der kritische Punkt ist daher der höchste Punkt im Profil im Vergleich zur piezometrischen, und er fällt nicht im Allgemeinen mit dem höchsten Punkt der Strecke zusammen: ein kleinerer, aber weit entfernter Abschnitt kann $z + J x$ größer sein, da der kumulierte Verlust $J x$ größer ist.
:::

:::esempio{titolo="Bestimmung des kritischen Punkts"}
Eine lange Leitung $2800\,\mathrm{m}$ beginnt mit einem Tank mit einem Haar bei $92\,\mathrm{m}$ und erreicht einen Tank mit einem Haar bei $62\,\mathrm{m}$, mit einem Fall $J = \dfrac{30}{2800} = 0{,}0107$. Die Route führt durch die Punkte $(1400\,\mathrm{m};\,84\,\mathrm{m})$ und $(2100\,\mathrm{m};\,78\,\mathrm{m})$. Beurteilen Sie $z + J x$ in jedem Abschnitt:
$$
84 + 0{,}0107 \cdot 1400 = 99{,}0\,\mathrm{m} ,
\qquad
78 + 0{,}0107 \cdot 2100 = 100{,}5\,\mathrm{m} .
$$
Das Maximum ist im zweiten Abschnitt, also ist der kritische Punkt $2100\,\mathrm{m}$, wo der Druck $92 - 100{,}5 = -8{,}5\,\mathrm{m}$ Wassersäule wert ist, während an der Spitze des Profils $-7{,}0\,\mathrm{m}$ wert ist.
:::

:::attenzione
Der relative Druck in einer Leitung darf nicht unter den Wert fallen, der die Flüssigkeit zu ihrem Dampfdruck führt. Bei Wasser bei $20\,^\circ\mathrm{C}$ ist der Dampfdruck $2{,}34\,\mathrm{kPa}$, also bei absoluten Drücken $\dfrac{2{,}34}{9{,}81} = 0{,}24\,\mathrm{m}$ und bei relativen Drucken $101{,}3\,\mathrm{kPa}$, bei atmosphärischem Druck $0{,}24 - 10{,}33 = -10{,}09\,\mathrm{m}$. In der Praxis wird eine Marge und akzeptiert bis zu $-7\,\mathrm{m}$, weil über diesen Wert die gelöste Luft frei wird und bildende Beutel, die den nützlichen Abschnitt reduzieren. Für die Durchführung des vorhergehenden Beispiels ist der kritische Punkt bei $-8{,}5\,\mathrm{m}$ über dem zulässigen Grenzwert zu liegen, so dass der Volumenstrom verringert oder die Strecke verringert werden muss.
:::

:::osservazione{#regolazione-con-saracinesca titolo="Durchflussverringerung mit einem Schieber"}
Die Verringerung der Durchflussrate reduziert den Energiegradienten, so dass die hydraulische Gradlinie weniger steil fällt und der Druck am kritischen Punkt steigt. Bei einem Mindestwert von $\dfrac{p_{\min}}{\gamma}$ im kritischen Abschnitt bei Abstand $x_c$ und Höhe $z_c$ ist der zulässige maximale Gradient
$$
J_{\mathrm{amm}} = \frac{z_1 - z_c - \dfrac{p_{\min}}{\gamma}}{x_c} ,
$$
und das bestimmt die Durchflussrate. Die Last, die der Widerstand nicht zerstreut, d. h. $(z_1 - z_2) - J_{\mathrm{amm}} L$, muss in einem Koeffizient von $\xi$ platziert werden **nach dem kritischen Punkt**, da ein konzentrierter Verlust die piezometrischen Werte nur in den folgenden Abschnitten senkt.

::schema{nodi="A,1.6,4.5,-;C,5,5.1,-;U,11.6,1.3,-" acqua="0,5.9 1.6,5.9 1.6,4.2 0,4.2;11.6,1.3 13,1.3 13,-0.3 11.6,-0.3" solidi="0,3.9 1.6,3.9 1.6,4.2 0,4.2;11.6,-0.6 13,-0.6 13,-0.3 11.6,-0.3" condotte="A-C-U,0.16,D" pelo="0,1.6,5.9,monte;11.6,13,1.3,valle" piezometrica="1.6,5.9 11.6,3.3;11.6,3.3 11.6,1.3" etichette="7.4,4.9,piezometrica;12.2,2.6,saracinesca;4.3,5.7,punto critico" titolo="Der unterstrom gelegene Schieber senkt die Drucklinie erst hinter sich und erhöht damit den Druck vor dem Schieber"}
:::

## Förderhöhe und Leistung von Pumpanlagen

Ist der Förderbehälter höher als der Versorgungsbehälter, muss eine Pumpe in der Pipeline sowohl die statischen Auftriebs- als auch die Höhenverluste überwinden.

::::teorema{#prevalenza titolo="Förderhöhe einer Pumpe"}
Betrachten Sie zwei Reservoirs mit freien Oberflächenhöhen $z_1$ und $z_2$, mit $z_2 > z_1$, verbunden durch ein Rohr mit Widerstand $r$, das eine Pumpe enthält. Um die Durchflussrate $Q$ zu liefern, muss die Pumpe die Flüssigkeit mit dem **Förderhöhe** versorgen
$$
H_p = (z_2 - z_1) + r\,Q^2 ,
$$
das ist der statische Lift plus der gesamte Rohrkopfverlust.

:::dimostrazione
Die Pumpe überträgt Energie pro Stückgewicht $H_p$ auf die Flüssigkeit, die durch sie hindurchgeht, wodurch die Gesamtenergiehöhe um $H_p$ erhöht wird.

Diese Erhöhung der Energiebilanz zwischen den Reservoirflächen ist miteinzubeziehen:
$$
H_1 + H_p = H_2 + \Delta H .
$$
An beiden freien Oberflächen ist der Relativdruck gleich Null und die Geschwindigkeit ist vernachlässigbar, also $H_1 = z_1$ und $H_2 = z_2$. Das Modell mit langer Pipeline gibt den Gesamtverlust als $\Delta H = r Q^2$ an. Die Substitution ergibt $z_1 + H_p = z_2 + r Q^2$, also $H_p = (z_2 - z_1) + r Q^2$.
:::
::::

:::definizione{#potenza-della-pompa titolo="Nutzleistung und Leistungsaufnahme"}
Die von der Pumpe gelieferte **hydraulische Ausgangsleistung** entspricht dem Gewicht der je Zeiteinheit angehobenen Flüssigkeit, multipliziert mit der Förderhöhe,
$$
P_u = \gamma\,Q\,H_p .
$$
Die Maschine absorbiert mehr als sie abgibt, weil sie Energie in mechanische und hydraulische Reibungen abnimmt. • $\eta$ Gesamtrendite der Gruppe mit $0 < \eta < 1$, **Leistungsaufnahme** gilt
$$
P = \frac{\gamma\,Q\,H_p}{\eta} .
$$
Mit $\gamma$ in $\mathrm{kN/m^3}$, $Q$ in $\mathrm{m^3/s}$ und $H_p$ in $\mathrm{m}$ ergibt sich eine Leistung von $\mathrm{kW}$. Für $Q = 40\,\mathrm{L/s}$, $H_p = 50{,}6\,\mathrm{m}$ und $\eta = 0{,}72$ beträgt die Zahl $P = \dfrac{9{,}81 \cdot 0{,}040 \cdot 50{,}6}{0{,}72} = 27{,}6\,\mathrm{kW}$. Die mit den jährlichen Betriebsstunden multiplizierte Eingangsleistung ergibt den jährlichen Energieverbrauch, die Hauptbetriebskosten eines Pumpsystems.

::schema{nodi="A,1.6,1.2,-;P,4,1.2,-;C,7,4.4,-;U,10.4,4.4,-" acqua="0,1.5 1.6,1.5 1.6,-0.2 0,-0.2;10.4,5.6 12,5.6 12,4 10.4,4" solidi="0,-0.5 1.6,-0.5 1.6,-0.2 0,-0.2;10.4,3.7 12,3.7 12,4 10.4,4" condotte="A-P-C-U,0.16,D" pompa="4,1.2,P" pelo="0,1.6,1.5,monte;10.4,12,5.6,valle" piezometrica="1.6,1.5 4,1.5;4,7.2 10.4,5.6" quote="4.6 1.5,4.6 7.2,H_p,-0.8" etichette="7.5,6.9,piezometrica" titolo="Die Pumpe hebt die Drucklinie um $H_p$ an. Danach fällt sie mit dem Druckgefälle bis zum Spiegel des Zielbehälters ab"}
:::

## Kennlinien und Betriebspunkt

Der erforderliche Energiehöhe erhöht sich mit Durchflussrate, während die Energiehöhe, den die Pumpe liefern kann, nachlässt. Die tatsächliche Durchflussrate ist der Wert, mit dem die beiden Köpfe übereinstimmen.

:::definizione{#curve-caratteristiche titolo="Rohrleitungs- und Pumpenkennlinie"}
Die **Systemkurve** zeigt den erforderlichen Energiehöhe gegen Durchflussrate,
$$
H_c(Q) = \Delta z_g + r\,Q^2 ,
$$
eine Parabel mit dem Gipfel über die Achse der bestellten Höhenunterschiedshöhe $\Delta z_g$. Die **charakteristische Krümmung der Pumpe** ist die Grafik der Förderhöhe, die die Maschine bei der unterschiedlichen Durchflussrate liefert, die aus den Prüfversuchen des Herstellers abgeleitet und häufig in der Form halogeniert wird
$$
H_p(Q) = H_0 - a\,Q^2 ,
$$
wobei $H_0$ die Förderhöhe mit geschlossenem Mund ist. Die beiden Kurven dienen dazu, zu vorhersagen, wie die Anlage auf eine Änderung reagiert: Einen Teil der Regaltür zu schließen erhöht $r$ und macht die steilste Kurve der Leitung, während das Füllen des Ankunftstanks erhöht $\Delta z_g$ und schleppt es nach oben.
:::

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Sowohl $f$ kontinuierlich auf $[a, b]$ mit $f(a)\,f(b) < 0$. Dann gibt es mindestens einen Punkt $c \in (a, b)$ mit $f(c) = 0$; wenn außerdem $f$ auf $[a, b]$ fest monoton ist, ist dieser Punkt einzigartig. Siehe dazu das Thema der kontinuierlichen Funktionen der Analyse 1.
:::

::::teorema{#punto-di-funzionamento titolo="Betriebspunkt"}
$H_p$ werden streng abnehmend und kontinuierlich auf $[0, +\infty)$, mit $H_p(0) = H_0 > \Delta z_g$ und $H_p(Q) \to -\infty$ als $Q \to +\infty$, und $H_c(Q) = \Delta z_g + r Q^2$ mit $r > 0$. Es gibt genau eine Durchflussrate $Q_F > 0$, bei der $H_p(Q_F) = H_c(Q_F)$. Dies ist die Durchflussrate tatsächlich durch das System geliefert, und der gemeinsame Wert $H_F = H_c(Q_F)$ ist der Bedienkopf.

:::dimostrazione
Definieren Sie $f(Q) = H_p(Q) - H_c(Q)$, eine Funktion kontinuierlich auf $[0, +\infty)$ als Unterschied von zwei kontinuierlichen Funktionen.

Es ergibt sich $f(0) = H_0 - \Delta z_g > 0$ für Voraussetzungen, während für $Q$ ziemlich groß $f(Q) < 0$, da $H_p$ bei $-\infty$ und $H_c$ wächst. Der Zwischenwertsatz gibt daher einen Punkt $Q_F > 0$ an, bei dem $f$ verschwindet.

Außerdem ist $H_p$ stark absteigend und $H_c$ stark zunehmend bei $[0, +\infty)$, so dass $f$ stark abfallend ist, so dass die Null einzigartig ist.
:::
::::

:::esempio{titolo="Berechnung des Betriebspunkts"}
Eine Kurvenpumpe $H_p = 55 - 900\,Q^2$ mit $Q$ in $\mathrm{m^3/s}$ und $H_p$ in $\mathrm{m}$ hebt Wasser für einen Höhenunterschied von $30\,\mathrm{m}$ durch eine Leitung mit $L = 1000\,\mathrm{m}$, $D = 250\,\mathrm{mm}$ und $\lambda = 0{,}025$, d.h. $r = 2115\,\mathrm{s^2/m^5}$. Die Ausbesserung der verfügbaren und benötigten Köpfe gibt
$$
55 - 900\,Q^2 = 30 + 2115\,Q^2 ,
\qquad
Q^2 = \frac{25}{3015} = 8{,}29 \cdot 10^{-3} ,
$$
$Q_F = 0{,}0911\,\mathrm{m^3/s}$, also $91{,}1\,\mathrm{L/s}$, und $H_F = 30 + 2115 \cdot 8{,}29\cdot10^{-3} = 47{,}5\,\mathrm{m}$.

::grafico{f="30+2115*x^2;55-900*x^2" xmin=0 xmax=0.14 ymin=20 ymax=60 punti="0.0911,47.5,pieno,F" nomi="Q,H" etichette="0.1,32,condotta;0.03,52,pompa" titolo="Betriebspunkt $F$ mit $Q$ in $\mathrm{m^3/s}$ und $H$ in $\mathrm{m}$"}
:::

## Ansaugung, Kavitation und wirtschaftlicher Durchmesser

:::definizione{#npsh titolo="Verfügbare Haltedruckhöhe"}
Der mit $\mathrm{NPSH}_d$ bezeichnete **net-Übersaugkopf** ist der absolute Energiehöhe am Pumpeneinlass weniger die Energiehöhe, der dem Dampfdruck entspricht. Für eine Pumpe in Höhe $z_a$ über der Saugreservoiroberfläche mit Höhenverlust $\Delta H_a$ in der Saugleitung,
$$
\mathrm{NPSH}_d = \frac{p_{\mathrm{atm}} - p_v}{\gamma} - z_a - \Delta H_a .
$$
Der Hersteller gibt für jede Fördermenge den erforderlichen Wert $\mathrm{NPSH}_r$ an, der auf dem Prüfstand gemessen wird und von der Geometrie des Laufrads abhängt. Der Betrieb ist normal, wenn $\mathrm{NPSH}_d \geq \mathrm{NPSH}_r$; unter diesem Wert werden Dampfblasen im Laufrad gebildet, die in den Bereichen mit höherem Druck implodieren und die Schaufeln korrumpieren.
:::

:::osservazione{#altezza-di-aspirazione titolo="Maximale Saughöhe"}
Die Bedingung $\mathrm{NPSH}_d \geq \mathrm{NPSH}_r$ gibt die maximale Höhe an, in der die Pumpe über der freien Oberfläche installiert werden kann:
$$
z_a \leq \frac{p_{\mathrm{atm}} - p_v}{\gamma} - \Delta H_a - \mathrm{NPSH}_r .
$$
Bei Wasser bei $20\,^\circ\mathrm{C}$ ist der erste Wert $\dfrac{101{,}3 - 2{,}34}{9{,}81} = 10{,}09\,\mathrm{m}$, so dass der Nutzwert um den Wert des Verlustes im Saugstamm und der von der Maschine geforderten Belastung verringert wird. Mit $\Delta H_a = 0{,}38\,\mathrm{m}$ und $\mathrm{NPSH}_r = 3{,}5\,\mathrm{m}$ erhalten wir $z_a \leq 6{,}21\,\mathrm{m}$. Der Saugstamm wird dann kurz, mit einem breiten Durchmesser und wenigen Kurven, und die Bilanz dieses Abschnitts wird immer mit allen lokalisierten Verlusten geschrieben.

::schema{nodi="S,1.6,0.4,-;G,1.6,2.6,-;P,5.2,3.4,-" acqua="0,1.6 3,1.6 3,-0.8 0,-0.8" solidi="0,-1.1 3,-1.1 3,-0.8 0,-0.8" condotte="S-G-P,0.14,D_a" pompa="5.2,3.4,P" pelo="0,3,1.6,aspirazione" tratteggi="1.6,1.6 6.6,1.6;5.2,3.4 6.6,3.4" quote="6.4 1.6,6.4 3.4,z_a,-0.7" etichette="2.3,3.7,tronco aspirante" titolo="Bei einer Pumpe über dem Wasserspiegel begrenzen der Luftdruck und die erforderliche saugseitige Druckhöhe die Höhe $z_a$"}
:::

:::osservazione{#diametro-economico titolo="Wirtschaftlicher Durchmesser"}
In einer Hebeanlage wird der Durchmesser nicht durch einen Höhenunterschied auferlegt, da die Pumpe die erforderliche Last liefert, so dass Sie zwei Kosten vergleichen, die sich im entgegengesetzten Sinne unterscheiden. Die Kosten der Rohrleitung steigen mit dem Durchmesser, etwa im Verhältnis zu $D$; die jährlichen Energiekosten sind proportional zur Förderhöhe und enthalten daher den Begriff $r Q^2$, proportional zu $D^{-5}$. Die Summe der jährlichen Energiekosten und der jährlichen Abschreibungsanteil der Fluggesellschaft hat daher einen Mindestumfang, und der entsprechende Durchmesser wird als **wirtschaftlicher Durchmesser bezeichnet**.

Für $Q = 100\,\mathrm{L/s}$, $L = 2000\,\mathrm{m}$, Höhenunterschied $20\,\mathrm{m}$, $\lambda = 0{,}02$, $\eta = 0{,}75$, $4000$ Betriebsstunden pro Jahr, Energie bei $0{,}20\,\text{€/kWh}$, $800\,\text{€/m}$ pro Meter Durchmesser und Abschreibung in $25$ Jahren, die jährlichen Gesamtkosten in Tausend Euro wert
$$
C(D) = 20{,}93 + \frac{0{,}0346}{D^5} + 64\,D ,
$$
mit $D$ in Metern, und sein Minimum fällt auf $D = 0{,}373\,\mathrm{m}$, das heißt auf den Handelsdurchmesser $400\,\mathrm{mm}$.

::grafico{f="20.93+0.0346/x^5;64*x;20.93+0.0346/x^5+64*x" xmin=0.2 xmax=0.6 ymin=0 ymax=90 punti="0.373,49.6,pieno" nomi="D,C" etichette="0.52,17,energia;0.5,37,condotta;0.44,60,totale" titolo="Jahreskosten in Tausend Euro in Abhängigkeit vom Durchmesser $D$ in Metern. Das Minimum liegt bei $D = 0{,}373\,\mathrm{m}$"}
:::
