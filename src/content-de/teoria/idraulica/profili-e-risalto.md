---
titolo: "Staulinien und Wechselsprung"
sommario: "Wasserspiegellinien bei allmählich veränderlicher Strömung, Profiltypen bei schwachem und starkem Gefälle, Kontrollquerschnitte, Wechselsprung mit konjugierten Wassertiefen und Energieverlust sowie abschnittsweise Profilberechnung."
---

## Stationärer, allmählich veränderlicher Abfluss

Bei gleichförmiger Strömung ist die Wassertiefe in jedem Querschnitt eines Gerinnes gleich. Reale Gerinne haben jedoch Anfangs- und Endquerschnitte, Schütze, Schwellen und Gefällewechsel. In der Nähe dieser Stellen ändert sich die Wassertiefe von Querschnitt zu Querschnitt.

:::richiamo{#richiamo-correnti titolo="Normalabfluss, Grenztiefe und Froude-Zahl"}
In einem prismatischen Kanal der Steigung $i > 0$, gleichmäßiger Fluss hat Energie Neigung $J = i$ und Tiefe $h_0$, die aus der Gauckler-Strickler-Gleichung folgt
$$
Q = k_s\,A\,R^{\frac{2}{3}}\,\sqrt{i} .
$$
Die kritische Höhe $h_c$ löscht die Ableitung der spezifischen Energie $E = h + \dfrac{Q^2}{2 g A^2}$ und ist die Höhe, für die $Fr = 1$; für den rechteckigen Querschnitt der Breite $b$ gilt
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} .
$$
Der Durchfluss ist *subkritisch*wenn $Fr < 1$, oder äquivalent $h > h_c$, und*überkritisch* wenn $Fr > 1$, oder äquivalent $h < h_c$. Die kritische Steigung $i_c$ ist die Steigung, für die $h_0 = h_c$. Siehe Kapitel über den offenen Kanalfluss.
:::

:::definizione{#moto-gradualmente-vario titolo="Stationärer, allmählich veränderlicher Abfluss"}
Der Freikanalstrom ist **stabil und stufenweise variiert**, wenn die Durchflussrate in Zeit und Tiefe so langsam entlang des Kanals variiert, dass der Druck in jedem Abschnitt hydrostatisch bleibt und der Höhenverlust pro Einheitslänge aus der Gleichstromwiderstandsgleichung in der lokalen Tiefe berechnet werden kann:
$$
J = \frac{v^2}{k_s^2\,R^{\frac{4}{3}}} ,
\qquad
v = \frac{Q}{A} .
$$
Die beiden Annahmen sind erfüllt, solange die Stromlinien fast parallel zum Boden sind, d. h. bis die Änderung von $h$ auf einer Länge von manchmal nur eine geringe Wasserhöhe im Vergleich zu $h$ beträgt.

Diese Definition ermöglicht es, eine Differentialgleichung für $h(x)$ zu schreiben und dann der freie Wasserspiegel entlang des Kanals zu verfolgen. Die hydraulische Wechselsprung, bei der sich die Höhe in wenigen Metern verdoppelt, entspricht diesen Annahmen nicht und wird mit der globalen Gleichung untersucht.

::schema{solidi="0,1.00 8,0.40 8,0.00 0,0.60" acqua="0,1.00 2,0.85 4,0.70 6,0.55 8,0.40 8,1.66 6,1.93 4,2.17 2,2.39 0,2.60" linee="0,2.60 2,2.39 4,2.17 6,1.93 8,1.66" energia="0,2.72 2,2.52 4,2.31 6,2.09 8,1.85" tratteggi="0,-0.60 8,-0.60" quote="4 -0.60,4 0.70,z,0.8;4 0.70,4 2.17,h,0.8" etichette="6.8,-0.15,i;0.8,2.88,J;2.0,-0.82,piano di riferimento" riferimento=0 titolo="Bei allmählich veränderlicher Strömung fällt die Sohle mit dem Gefälle $i$ und die Energielinie mit dem Gefälle $J$"}
:::

:::osservazione{#piezometrica-pelo-libero titolo="Die Drucklinie fällt mit dem Wasserspiegel zusammen"}
Auf dem freien Wasserspiegel ist der relative Druck nichts, so dass die piezometrische Höhe eines Punkts der Oberfläche $h_p = z + h$ wert ist. Die Druckverteilung im Abschnitt ist hydrostatisch, daher hat jeder Punkt im Abschnitt die gleiche piezometrische Höhe. Der freie Wasserspiegel **ist** dann die piezometrische Strömung, und die Linie der Gesamtenergiehöhen liegt über ihr der kinetischen Höhe $\dfrac{v^2}{2g}$.
:::

## Die Wasserspiegeldifferenzialgleichung

::::teorema{#equazione-del-profilo titolo="Wasserspiegeldifferenzialgleichung bei allmählich veränderlichem Abfluss"}
Sowohl ein permanenter Strom in Bewegung allmählich abwechslungsreich, mit konstanter Durchfluß $Q$, in einem prismatischen Hangkanal des Grunds $i$, mit einem Informationskoeffizienten $\alpha = 1$. Art $h(x)$ die Wasserhöhe im Abszisseteil $x$, gemessen entlang des Kanals in Richtung der Strömung, ist
$$
\frac{dh}{dx} = \frac{i - J}{1 - Fr^2} ,
$$
wobei $J$ die Energieabsenkung ist und $Fr$ die Froude-Zahl, beide in der Tiefe $h(x)$ bewertet.

Die Gleichung ist die Grundlage für die Profilverfolgung. Sein Zeichen sagt, ob der freie Wasserspiegel steigt oder fällt, und die beiden Werte $h_0$ und $h_c$ die den Zähler und den Nenner ablösen, um mögliche Fälle zu trennen.

:::dimostrazione
Differenzieren Sie die Gesamtenergiehöhe im Verhältnis zu $x$ und identifizieren Sie die Froudenzahl im Geschwindigkeitsbegriff.

Die Gesamtenergiehöhe bei der Koordinaten $x$ ist
$$
H = z + h + \frac{Q^2}{2 g A^2} ,
$$
$z$ ist die Sohlenhöhe und $A = A(h)$ ist der Flussbereich. Das Bett steigt bei Steigung $i$, also $\dfrac{dz}{dx} = -i$. Die Gesamtenergiehöhe nimmt in der Strömungsrichtung bei Steigung $J$ ab, also $\dfrac{dH}{dx} = -J$. Unterschiedlich $H$ gibt
$$
-J = -i + \frac{dh}{dx} - \frac{Q^2}{g A^3}\,\frac{dA}{dh}\,\frac{dh}{dx} .
$$
Die nasse Fläche wächst mit Wasserhöhe entsprechend der Breite des freien Wasserspiegels, das heißt $\dfrac{dA}{dh} = B$. Die Zahl von Froude ist $Fr = \dfrac{v}{\sqrt{g\,h_m}}$ mit $h_m = \dfrac{A}{B}$, also
$$
Fr^2 = \frac{Q^2}{A^2}\,\frac{B}{g A} = \frac{Q^2 B}{g A^3} .
$$
Ersetzen wird $-J = -i + \left(1 - Fr^2\right)\dfrac{dh}{dx}$, und deshalb, da $Fr \neq 1$,
$$
\frac{dh}{dx} = \frac{i - J}{1 - Fr^2} .
$$
:::
::::

:::osservazione{#lettura-equazione titolo="Vorzeichen der beiden Terme"}
Das Zähler- und Nenner-Wechselzeichen bei $h_0$ bzw. $h_c$.

- Die Energieabsenkung nimmt mit zunehmender Tiefe ab, da der Fließquerschnitt und der hydraulische Radius zunehmen. Da $J = i$, wenn $h = h_0$, haben wir $J < i$ für $h > h_0$ und $J > i$ für $h < h_0$. Der Zähler ist daher positiv über der Normalwassertiefe und negativ unter ihm.
- Die Froudezahl entspricht $1$, wenn $h = h_c$ und mit $h$ steigt. Der Nenner ist daher positiv für $h > h_c$ (subkritischer Fluss) und negativ für $h < h_c$ (schießender Abfluss).

Die beiden Zeichen bestimmen zusammen, ob die Durchflusstiefe nach unten steigt oder sinkt. In einem milden Kanal mit $h_c < h < h_0$ ist der Zähler negativ und der Nenner positiv, so dass $\dfrac{dh}{dx} < 0$ und der Fluss wird flacher stromabwärts.
:::

:::osservazione{#asintoti titolo="Verhalten in der Nähe von $h_0$ und $h_c$"}
Für $h \to h_0$ neigt der Zähler auf Null und der Nenner auf einen anderen Wert als Null, so dass $\dfrac{dh}{dx} \to 0$ und der freie Wasserspiegel parallel zum Boden und die Normalwassertiefe ist ein Asymptot, nur in unendlicher Entfernung erreicht.

Für $h \to h_c$ neigt der Nenner auf Null und der Zähler auf einen anderen Wert als Null, so dass $\left|\dfrac{dh}{dx}\right| \to \infty$ und der freie Wasserspiegel neigen dazu, senkrecht zum Boden. Die Voraussetzung einer allmählichen Änderung ist nicht mehr erfüllt, so dass das mit dieser Gleichung berechnete Profil in der Nähe der kritischen Höhe nur den Trend des Stroms beschreibt und der tatsächliche Durchgang auf einem kurzen Abschnitt stattfindet.
:::

## Klassifikation der Wasserspiegellinien

:::definizione{#regioni titolo="Bereiche 1, 2 und 3"}
Die Linien parallel zum Bett in den Höhen $h_0$ und $h_c$ teilen den Raum über dem Bett in drei Zonen, von oben nach unten nummeriert:

- **Region 1**: $h$ größer als $h_0$ und $h_c$;
- **Region 2**: $h$ zwischen $h_0$ und $h_c$;
- **Region 3**: $h$ weniger als $h_0$ und $h_c$.

Das Profil wird nach dem Buchstaben des Hügels und der Nummer der Region benannt, in der es sich befindet: $M$ für den Gerinne mit geringem Gefälle ($i < i_c$, vom Englischen *mild*), $S$ für den Hügel mit starker Steigung ($i > i_c$, *steep*), $C$ für den Hügel mit kritischer Steigung, $H$ für den horizontalen Kanal, $A$ für den Kanal mit Gegenneigung. Ein Profil bleibt in der Region, in der es beginnt, denn um aus ihr herauszukommen, sollte es $h_0$ passieren, wo die Ableitung nichts ist, oder $h_c$, wo die Voraussetzungen nicht erfüllt sind.
:::

:::osservazione{#profili-debole titolo="Gerinne mit geringem Gefälle (M1, M2, M3)"}
Auf einer leichten Steigung $h_0 > h_c$ und gleichmäßiger Strömung ist unterkritisch.

- **M1** ($h > h_0$): positiver Zähler, positiver Nenner, also $\dfrac{dh}{dx} > 0$. Der freie Wasserspiegel steigt in stromabwärts, neigt zu $h_0$ und steigt auf dem Berg und wird horizontal auf dem Tal, weil $J$ und $Fr$ neigen zu Null zu wachsen $h$. Es ist das Aufstoßen vor einer Schwelle, einem Stauwerk oder einer Verengung.
- **M2** ($h_c < h < h_0$): Negativzähler, positiver Nenner, also $\dfrac{dh}{dx} < 0$. Die Tiefe sinkt von $h_0$ auf $h_c$. Dieses Abziehprofil entwickelt sich stromaufwärts eines Sohlabsturzs oder eines Übergangs in eine steile Strecke.
- **M3** ($h < h_c$): Negativzähler, Negativnenner, dann $\dfrac{dh}{dx} > 0$. Die Tiefe steigt stromabwärts von einem vorgeschriebenen Wert in Richtung $h_c$, und das Profil endet in einem Wechselsprung. Dieses Profil folgt häufig dem Abfluss unter einem Schleusentor.

::schema{solidi="0,0.70 12,0.40 12,-0.02 0,0.28" tratteggi="0,2.15 12,1.85;0,1.40 12,1.10" linee="0.40,0.99 0.61,1.00 0.83,1.02 1.04,1.03 1.26,1.05 1.47,1.06 1.69,1.08 1.90,1.09 2.11,1.11 2.33,1.13 2.54,1.15 2.76,1.17 2.97,1.20 3.19,1.23 3.40,1.28;4.30,2.03 4.54,2.03 4.77,2.02 5.01,2.01 5.24,2.00 5.48,1.98 5.71,1.97 5.95,1.95 6.19,1.93 6.42,1.91 6.66,1.87 6.89,1.83 7.13,1.76 7.36,1.65 7.60,1.25;8.50,1.95 8.72,1.95 8.94,1.96 9.16,1.96 9.39,1.97 9.61,1.99 9.83,2.02 10.05,2.05 10.27,2.10 10.49,2.15 10.71,2.22 10.94,2.30 11.16,2.39 11.38,2.49 11.60,2.60" etichette="2.0,0.92,M3;5.4,1.80,M2;10.0,2.21,M1;12.6,1.85,h_0;12.6,1.10,h_c" riferimento=0 titolo="Die drei Bereiche eines Gerinnes mit schwachem Gefälle und die zugehörigen Wasserspiegellinien"}
:::

:::osservazione{#profili-forte titolo="Gerinne mit starkem Gefälle (S1, S2, S3)"}
Auf einem steilen Hang $h_0 < h_c$ und gleichmäßiger Strömung ist überkritisch. Die Normalwassertiefen- und Grenztiefenlinien tauschen Positionen aus, indem sie die Zeichen in der Profilgleichung ändern.

- **S1** ($h > h_c$): positiver Zähler, positiver Nenner, also $\dfrac{dh}{dx} > 0$. Das Profil beginnt stromabwärts eines Wechselsprungs und steigt bis die Wasseroberfläche horizontal wird, zum Beispiel stromabwärts eines Damms auf einem steilen Kanal.
- **S2** ($h_0 < h < h_c$): positiver Zähler, negativer Nenner, also $\dfrac{dh}{dx} < 0$. Die Tiefe sinkt von $h_c$ in Richtung $h_0$. Dieses Profil bildet sich unmittelbar flussabwärts eines Übergangs von einer flach geneigten Strecke zu einer steilen Strecke.
- **S3** ($h < h_0$): Negativzähler, Negativnenner, also $\dfrac{dh}{dx} > 0$. Die Tiefe steigt von einem auferlegten Wert, wie zum Beispiel die durch eine Schleusentoröffnung eingestellte, auf $h_0$ an.

::schema{solidi="0,0.95 12,0.05 12,-0.37 0,0.53" tratteggi="0,1.90 12,1.00;0,2.31 12,1.41" linee="0.40,1.21 0.61,1.29 0.83,1.36 1.04,1.42 1.26,1.48 1.47,1.53 1.69,1.57 1.90,1.60 2.11,1.63 2.33,1.64 2.54,1.65 2.76,1.65 2.97,1.65 3.19,1.64 3.40,1.63;4.30,1.97 4.54,1.78 4.77,1.71 5.01,1.66 5.24,1.61 5.48,1.58 5.71,1.55 5.95,1.52 6.19,1.49 6.42,1.46 6.66,1.44 6.89,1.41 7.13,1.39 7.36,1.37 7.60,1.35;8.50,1.71 8.72,1.98 8.94,2.14 9.16,2.27 9.39,2.39 9.61,2.50 9.83,2.61 10.05,2.72 10.27,2.83 10.49,2.93 10.71,3.03 10.94,3.13 11.16,3.23 11.38,3.33 11.60,3.42" etichette="2.0,1.38,S3;5.9,1.70,S2;10.3,2.86,S1;12.6,1.00,h_0;12.6,1.41,h_c" riferimento=0 titolo="Die drei Bereiche eines Gerinnes mit starkem Gefälle und die zugehörigen Wasserspiegellinien"}
:::

:::osservazione{#profili-limite titolo="Gerinne mit horizontaler Sohle, Grenzgefälle und Gegengefälle"}
In den drei Grenzfällen gibt es keine oder nur eine kritische Bewegungshöhe, so dass eine der beiden Geraden verloren geht und nur zwei Regionen übrig bleiben.

- **Hintergrundkanal** ($i = 0$): Der Zähler ist für jede Höhe $-J < 0$ wert. Die Region 1 existiert nicht, weil $h_0$ man endlos denken kann. Es gibt das Profil **H2**zwischen $h_c$ und dem unendlichen, absteigend nach dem Tal und das Profil**H3** unter $h_c$, das nach dem Tal wächst.
- **Kritisch-Hang** ($i = i_c$, d.h. $h_0 = h_c$): Die beiden Geraden sind identisch. Die Profile **C1** über und **C3** unter bleiben, beide fast horizontal, weil Zähler und Nenner zusammen stornieren.
- **Hintergrundkanal** ($i < 0$): Der Zähler ist $i - J < 0$ für jede Höhe und die Normalwassertiefe gibt es nicht. Die restlichen Profile sind **A2** und **A3**, mit Formen analog zu H2 und H3.

Sobald $h_0$ und $h_c$ bekannt sind, identifizieren die Zeichen des Zählers und Nenners jedes Profil.
:::

:::attenzione
Bei allmählich veränderlichem Abfluss durchquert das Wasserspiegelprofil die kritische Tiefe *nicht*. In einem Gerinne mit geringem Gefälle, $h_0 = 1{,}26\,\mathrm{m}$ und $h_c = 0{,}61\,\mathrm{m}$ folgt eine Strömung mit einer Wassertiefe von $0{,}25\,\mathrm{m}$ unterhalb eines Schützes einem M3-Profil. Dabei nimmt die Wassertiefe stromabwärts zu. Nähert sie sich $h_c$, so geht das Profil nicht in ein M2-Profil über, denn bei diesem nimmt die Wassertiefe stromabwärts ab. Der Übergang vom schießenden zum strömenden Abfluss erfolgt durch einen Wechselsprung, bei dem sich die Strömung abrupt ändert.
:::

## Kontrollquerschnitte und Berechnungsrichtung

:::definizione{#sezione-di-controllo titolo="Kontrollquerschnitt"}
Eine **Kontrollquerschnitt** ist ein Abschnitt, in dem die Wasserhöhe bekannt ist, weil sie durch ein Artefakt oder die Kanalgeometrie festgelegt wird, unabhängig davon, was in den benachbarten Abschnitten geschieht. Beispiele sind:

- der Abschnitt unterhalb eines Schleusentors, bei dem die Öffnung des Tors und der Kontraktionskoeffizient die Tiefe bestimmen;
- die Auslassung an einem Sohlabsturz oder der Beginn einer steilen Strecke, bei der $h = h_c$ festgestellt wird;
- die unmittelbar vor einem Schwellen- oder Wehrabschnitt liegende Strecke, in der die Bewertungskurve der Struktur die Tiefe mit der Durchflussrate zusammenfasst;
- die Sektion, in der der Kanal in ein Reservoir oder einen flussabwärts verlaufenden Kanal gelangt, wobei der Wasserstand die Tiefe bestimmt.

Das Profil wird aus einem Kontrollquerschnitt berechnet, der den Ausgangszustand der Differenzgleichung liefert.
:::

:::osservazione{#direzione-tracciamento titolo="Berechnung vom Unterwasser bei strömendem und vom Oberwasser bei schießendem Abfluss"}
Kleine Störungen bewegen sich mit Geschwindigkeit $\sqrt{g\,h_m}$ relativ zum Wasser. In subkritischem Durchfluss $v < \sqrt{g\,h_m}$ kann eine Störung stromaufwärts und nachgelagerte Bedingungen die Tiefe an den Abschnitten stromaufwärts bestimmen. Das Profil eines langsamen Stroms wird daher von **unterstrom nach oberstrom ** aus der hinteren Steuerfläche gezogen. Bei überkritischem Durchfluss $v > \sqrt{g\,h_m}$ kann keine Störung vor- und in einem Abschnitt stromaufwärts und in der Tiefe verkehren, hängt nur von den vorgelagerten Bedingungen ab. Das Profil eines schnellen Stroms wird daher verfolgt **vom oberstrom nach unterstrom**, ausgehend von der Kontrollabteilung vorgeschaltet.

Dies gibt einen Vorgang für lange Kanäle. Berechnen Sie $h_0$ und $h_c$ in jeder Strecke, identifizieren Sie die Steuerungen, bestimmen Sie, ob jede Strecke einen subkritischen oder überkritischen Fluss hat, und verfolgen Sie jedes Profil in die entsprechende Richtung, bis es ein anderes Profil oder einen Sprung trifft.
:::

:::esempio{titolo="Wechsel von geringem zu starkem Gefälle"}
Ein rechteckiger Kanal $4\,\mathrm{m}$ Tür $Q = 6\,\mathrm{m^3/s}$ mit $k_s = 50\,\mathrm{m^{1/3}/s}$; der Oberwasserquerschnitt hat $i_1 = 0{,}0008$ und der Unterwasserquerschnitt $i_2 = 0{,}020$. Es ergibt sich $h_c = 0{,}612\,\mathrm{m}$, $i_c = 0{,}00660$, also $h_{01} = 1{,}26\,\mathrm{m}$ mit $i_1 < i_c$ und $h_{02} = 0{,}426\,\mathrm{m}$ mit $i_2 > i_c$.

Der Strom schaltet von langsam zu schnell, so dass im Steigungswechselteil $h = h_c$ festgelegt wird, das der Steuerabschnitt ist. Der Strom ist im Vorwärtsgang langsam und das Profil ist vom Tal zurückverfolgt, also von $h_c$ geht es mit einem M2-Profil zurück, das auf $h_{01}$ neigt. Der Strom ist stromabwärts schnell und das Profil fährt vom Berg aus, also von $h_c$ abwärts mit einem Profil S2, das auf $h_{02}$ neigt.

::schema{solidi="0,1.60 6,1.30 12,0.40 12,0.00 0,1.20" tratteggi="0,2.06 6,1.76;6,1.76 12,0.86;0,2.55 6,2.25;6,1.62 12,0.72" linee="0.00,2.55 0.50,2.52 1.00,2.49 1.50,2.47 2.00,2.44 2.50,2.41 3.00,2.38 3.50,2.34 4.00,2.30 4.50,2.25 5.00,2.19 5.50,2.10 6.00,1.77;6.00,1.76 6.50,1.61 7.00,1.52 7.50,1.43 8.00,1.35 8.50,1.27 9.00,1.19 9.50,1.11 10.00,1.03 10.50,0.95 11.00,0.88 11.50,0.80 12.00,0.73" etichette="3.5,2.17,M2;7.3,1.63,S2;13.0,1.12,h_c;13.0,0.42,h_0;2.0,2.72,i_1 < i_c;10.6,1.98,i_2 > i_c" riferimento=0 titolo="Beim Übergang von schwachem zu starkem Gefälle liegt der Kontrollquerschnitt am Gefällewechsel mit $h = h_c$"}
:::

## Der Wechselsprung

:::definizione{#risalto titolo="Wechselsprung"}
Der **Hydraulikstrom** ist der scharfe Durchgang von schnellem Strom zu langsamem Strom, der nur wenige Meter lang verläuft, mit starker Turbulenz, welliger Oberfläche und Lufteinschluss. Die Wasserhöhe wird von $h_1 < h_c$ auf $h_2 > h_c$ erhöht; beide Höhen werden als **verheiratet** bezeichnet.

Im Wechselsprung sind die Stromlinien nicht parallel und die Abscheidung konzentriert, so dass die Profilgleichung nicht gilt. Die Energiebilanz enthält den Verlust $\Delta E$, der unbekannt ist; die Bilanz der Menge der Bewegungen nicht, weil die einzigen Kräfte auf dem Spiel sind die Druck auf die extremen Abschnitte, Gewicht und Reaktion der Wände. Der Wechselsprung wird dann mit der globalen Gleichung untersucht.

::schema{solidi="0,0 12,0 12,-0.45 0,-0.45" acqua="0,0 12,0 12,1.60 10.2,1.60 9.0,1.55 7.8,1.42 6.6,1.20 5.4,0.92 4.2,0.63 3,0.40 0,0.40" linee="0,0.40 3,0.40 4.2,0.63 5.4,0.92 6.6,1.20 7.8,1.42 9.0,1.55 10.2,1.60 12,1.60" energia="0,2.39 3,2.39;10.2,1.72 12,1.72" tratteggi="3,1.72 10.2,1.72" quote="2.2 0,2.2 0.40,h_1,0.55;11.2 0,11.2 1.60,h_2,-0.6;5 1.72,5 2.39,ΔE,0.6" etichette="1.1,0.72,corrente veloce;7.8,0.70,corrente lenta" riferimento=0 titolo="Beim Wechselsprung sinkt die Energiehöhe zwischen Anfangs- und Endquerschnitt um $\Delta E$"}
:::

:::richiamo{#richiamo-equazione-globale titolo="Integraler Impulssatz bei stationärer Strömung"}
Für ein Regelvolumen mit konstantem Durchflussrategehalt $Q$ mit einem Einlass und einem Auslass, jeweils in einem eindimensionalen Fließquerschnitt,
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
$\vec{\Pi}_i = p_i A_i \hat{n}_i$ sind die Druckkräfte auf die in das Regelvolumen gerichteten Abschnitte, $\vec{G}$ das Volumengewicht der Flüssigkeit und $\vec{R}$ die Kraft, die von den Wänden auf die Flüssigkeit ausgeübt wird. Siehe Kapitel über die Integrale Impulsgleichung.
:::

:::definizione{#spinta-totale titolo="Gesamtkraft einer Strömung"}
Die **Momentum-Funktion in Krafteinheiten** in einem Abschnitt der Tiefe $h$ ist die Summe der hydrostatischen Kraft auf diesem Abschnitt und der Impulsstrom durch ihn. für einen rechteckigen Kanal der Breite $b$,
$$
S(h) = \frac{\gamma\,b\,h^2}{2} + \rho\,Q\,v = \frac{\gamma\,b\,h^2}{2} + \frac{\rho\,Q^2}{b\,h} .
$$
Der erste Term steigt mit $h^2$ und der zweite mit $\dfrac{1}{h}$ an, so dass $S(h)$ ein Minimum hat. Die Einstellung der Ableitung gleich Null ergibt
$$
\gamma\,b\,h - \frac{\rho\,Q^2}{b\,h^2} = 0
\quad\Longrightarrow\quad
h^3 = \frac{Q^2}{g\,b^2} ,
$$
das Minimum des Gesamtschubs fällt in $h = h_c$. Jeder Wert von $S$ über dem Minimum wird von zwei Höhen, eine kleinere und eine über $h_c$, angenommen, und diese beiden Höhen sind miteinander verbunden.

::grafico{f="19.62*x^2+25/x" xmin=0.15 xmax=2.2 ymin=0 ymax=130 punti="0.4,65.6,pieno;1.596,65.6,pieno;0.86,43.6,vuoto" segmenti="0.4,0,0.4,65.6;1.596,0,1.596,65.6;0.86,0,0.86,43.6" nomi="h,S" etichette="0.45,78,h₁;1.66,78,h₂;1.0,34,hc" titolo="Stützkraft $S(h)$ in $\mathrm{kN}$ für $Q = 10\,\mathrm{m^3/s}$ und $b = 4\,\mathrm{m}$. Beide konjugierten Wassertiefen haben dieselbe Stützkraft. Das Minimum liegt bei $h_c$"}
:::

::::teorema{#altezze-coniugate titolo="Konjugierte Wassertiefen des Wechselsprungs"}
Sowohl eine Wechselsprung in einem rechteckigen Kanal der Breite $b$ und horizontaler Boden, mit $Q$ Tragfähigkeit. Die hydrostatische Druckverteilung in den beiden Extremabschnitten und die Widerstandsfähigkeit des Bodens auf der Höhe des Wechselsprungs sind zu berücksichtigen. Diese $h_1$ und $h_2$ Höhen vor und nach dem Berg und $Fr_1 = \dfrac{v_1}{\sqrt{g\,h_1}}$ die Anzahl der Schnellstrom-Froude, ist es wert
$$
\frac{h_2}{h_1} = \frac{1}{2}\left(\sqrt{1 + 8\,Fr_1^2} - 1\right) .
$$

Diese Beziehung bestimmt die folgenden Tiefen von vorgelagerten Bedingungen und kann daher den Wasserstand flussabwärts eines Schleusentors oder an der Spitze eines Spillways vorhersagen. In Bezug auf nachgelagerte Bedingungen ist die gleiche Relation $h_1$ in Bezug auf $h_2$ und $Fr_2$.

:::dimostrazione
Die Idee ist, die globale Gleichung auf das Wasservolumen zwischen den beiden Abschnitten anzuwenden, in dem die unbekannte Kraft durch die Abscheidung nicht erscheint.

Als Kontrollvolumen wird der Stromabschnitt zwischen Abschnitt $1$ und Abschnitt $2$ verwendet und die Gesamtgleichung auf die Achse $x$ projiziert, horizontal und in die Richtung der Strömung gerichtet. Das Gewicht ist vertikal, also ist seine Länge $x$ nichts; der Boden ist horizontal und seine Festigkeit ist vernachlässigt, so dass auch $R_x$ ist null. Die Drucke auf die beiden Abschnitte sind in Richtung des Volumens gerichtet, also
$$
\Pi_{1x} = +\frac{\gamma\,b\,h_1^2}{2} ,
\qquad
\Pi_{2x} = -\frac{\gamma\,b\,h_2^2}{2} ,
$$
weil die hydrostatische Kraft auf einem vertikalen rechteckigen Teil $\gamma\,h_G\,A = \gamma\,\dfrac{h}{2}\,b\,h$ ist. Die auf $x$ projizierte Impulsgleichung wird
$$
\rho\,Q\,(v_2 - v_1) = \frac{\gamma\,b\,h_1^2}{2} - \frac{\gamma\,b\,h_2^2}{2} ,
$$
$S(h_1) = S(h_2)$, so dass der gesamte Schub durch der Wechselsprung erhalten bleibt.

Teilen Sie durch $b$ und führen Sie die Durchflussrate pro Einheit Breite $q = \dfrac{Q}{b}$, mit $v = \dfrac{q}{h}$:
$$
\frac{\gamma}{2}\left(h_1^2 - h_2^2\right) = \rho\,q^2\left(\frac{1}{h_2} - \frac{1}{h_1}\right)
= \rho\,q^2\,\frac{h_1 - h_2}{h_1 h_2} .
$$
Die beiden Höhen sind unterschiedlich, so dass Sie durch $h_1 - h_2$ teilen und erhalten, da $\rho = \dfrac{\gamma}{g}$,
$$
\frac{h_1 + h_2}{2} = \frac{q^2}{g\,h_1 h_2}
\quad\Longrightarrow\quad
h_1 h_2 (h_1 + h_2) = \frac{2 q^2}{g} .
$$
Da $Fr_1^2 = \dfrac{q^2}{g\,h_1^3}$ erhalten wir $\dfrac{2q^2}{g} = 2\,h_1^3\,Fr_1^2$, und die Division durch $h_1$ gibt
$$
h_2^2 + h_1 h_2 - 2\,h_1^2\,Fr_1^2 = 0 .
$$
Dieser Quadratus in $h_2$ hat nur eine positive Wurzel,
$$
h_2 = \frac{-h_1 + \sqrt{h_1^2 + 8\,h_1^2\,Fr_1^2}}{2}
= \frac{h_1}{2}\left(\sqrt{1 + 8\,Fr_1^2} - 1\right) .
$$
:::
::::

:::esempio{titolo="Konjugierte Wassertiefen und Gesamtkraft"}
In einem rechteckigen Kanal, der $b = 4\,\mathrm{m}$ breit ist und $Q = 10\,\mathrm{m^3/s}$, unterhalb einer Schütztafel führt, hat der Strom $h_1 = 0{,}40\,\mathrm{m}$ Höhe. Es ist bekannt, dass
$$
v_1 = \frac{10}{4 \cdot 0{,}40} = 6{,}25\,\mathrm{m/s} ,
\qquad
Fr_1 = \frac{6{,}25}{\sqrt{9{,}81 \cdot 0{,}40}} = 3{,}16 ,
$$
so ist der Fluss überkritisch und
$$
h_2 = \frac{0{,}40}{2}\left(\sqrt{1 + 8 \cdot 3{,}16^2} - 1\right) = 1{,}60\,\mathrm{m} .
$$
Die Überprüfung erfolgt mit dem Gesamtschub: $S(h_1) = \dfrac{9{,}81 \cdot 4 \cdot 0{,}40^2}{2} + \dfrac{1000 \cdot 10^2}{4 \cdot 0{,}40 \cdot 1000} = 3{,}14 + 62{,}5 = 65{,}6\,\mathrm{kN}$ und $S(h_2) = 50{,}2 + 15{,}6 = 65{,}8\,\mathrm{kN}$, gleich beim Runden.
:::

::::teorema{#perdita-nel-risalto titolo="Energieverlust beim Wechselsprung"}
Unter den gleichen Annahmen, die für die sequente Tiefe Beziehung verwendet werden, ist der Gesamthöhenverlust über den Sprung
$$
\Delta E = E_1 - E_2 = \frac{(h_2 - h_1)^3}{4\,h_1 h_2} .
$$

Der Verlust hängt vom Würfel der Tiefenzunahme ab, so dass ein Sprung mit einem großen Unterschied zwischen den folgenden Tiefen viel Energie ableitet. Deshalb werden hydraulische Sprünge an den Zehen von Staudamm-Spillways eingesetzt. Die zerstreute Leistung ist $P = \gamma\,Q\,\Delta E$.

:::dimostrazione
Berechnen Sie den Unterschied in spezifischen Energien und nutzen Sie die bereits zwischen den folgenden Tiefen abgeleitete Beziehung.

Das Bett ist horizontal, so dass der Unterschied in den Gesamtköpfen dem Unterschied in den spezifischen Energien entspricht:
$$
\Delta E = \left(h_1 + \frac{q^2}{2 g h_1^2}\right) - \left(h_2 + \frac{q^2}{2 g h_2^2}\right)
= (h_1 - h_2) + \frac{q^2}{2g}\,\frac{h_2^2 - h_1^2}{h_1^2 h_2^2} .
$$
Die Ableitung des sequenten Tiefenverhältnisses ergibt $\dfrac{q^2}{g} = \dfrac{h_1 h_2 (h_1 + h_2)}{2}$, also $\dfrac{q^2}{2g} = \dfrac{h_1 h_2 (h_1 + h_2)}{4}$. Ersatz und Aufhebung von $h_1 h_2$ gönnen
$$
\Delta E = (h_1 - h_2) + \frac{(h_1 + h_2)(h_2 - h_1)(h_2 + h_1)}{4\,h_1 h_2}
= (h_2 - h_1)\left[\frac{(h_1 + h_2)^2}{4 h_1 h_2} - 1\right] .
$$
Da $(h_1 + h_2)^2 - 4 h_1 h_2 = (h_2 - h_1)^2$, folgt daraus, dass
$$
\Delta E = \frac{(h_2 - h_1)^3}{4\,h_1 h_2} .
$$
Beide Tiefen sind positiv und $h_2 > h_1$, also $\Delta E > 0$ und Gesamtenergiehöhe nach unten abnimmt.
:::
::::

:::osservazione{#lunghezza-del-risalto titolo="Länge des Wechselsprungs"}
Die Gleichgewichtsgleichungen bestimmen nicht die Länge des Wechselsprungs, weil sie von der turbulenten Struktur abhängt. Es werden Formeln verwendet, die auf Labormessungen in rechteckigen Kanälen basieren, einschließlich Smetanas Ausdruck,
$$
L \simeq 6\,(h_2 - h_1) ,
$$
die zuverlässige Werte für $2 < Fr_1 < 10$ ergeben. Die Messungen des United States Bureau of Reclamation geben $L$ zwischen $4{,}5\,h_2$ und $6\,h_2$ im Bereich der stabilen Wechselsprung. Für der Wechselsprung des vorherigen Beispiels ergibt sich $L \simeq 6\,(1{,}60 - 0{,}40) = 7{,}2\,\mathrm{m}$.
:::

:::osservazione{#tipi-di-risalto titolo="Form des Wechselsprungs in Abhängigkeit von $Fr_1$"}
Labortests zeigen, dass das Auftreten des Sprungs und der Anteil der Energie, die es ableitet, von der vorgelagerten Froudenzahl abhängt. Die übliche Klassifizierung ist:

- $1 < Fr_1 < 1{,}7$: Welle, mit einer Folge von Oberflächenwellen und sehr kleine Abriss;
- $1{,}7 < Fr_1 < 2{,}5$: schwaches Gewicht, wenig geschüttelte Oberfläche;
- $2{,}5 < Fr_1 < 4{,}5$: Schwingungsdruck mit einem Strahl, der sich vom Boden zur Oberfläche bewegt und Wellen erzeugt, die sich nach unten ausbreiten;
- $4{,}5 < Fr_1 < 9$: stabile Wechselsprung, mit einer Position, die für die Talbedingungen nicht empfindlich ist und zwischen $45\%$ und $70\%$ der Energiehöhe im Oberwasser zerfällt;
- $Fr_1 > 9$: starker Sprung, mit intensiven Turbulenzen, hoher Energieausscheidung und einer unregelmäßigen nachgelagerten Oberfläche.

Stillbecken sind so groß, dass sie im Stall-Sprungbereich betrieben werden.
:::

## Lage des Wechselsprungs

:::osservazione{#posizione-del-risalto titolo="Lage des Wechselsprungs"}
Der Schwerpunkt liegt in dem Abschnitt, in dem die Höhe des schnellen und des langsamen Stroms miteinander verbunden sind. Bei einer Schütztafel auf einem schwach geneigten Kanal mit Höhe $h_1$ am Ausgang der Schütztafel und Höhe $h_0$ im Unterwasserquerschnitt wird die konjugierte Höhe von $h_1$ mit $h_0$ verglichen.

- Wenn die verheiratete Höhe von $h_1$ $h_0$ beträgt, beginnt der Wechselsprung sofort hinter der Schütztafel.
- Wenn die konjugierte Höhe von $h_1$ größer als $h_0$ ist, reicht die Talhöhe nicht aus, um den Schwerpunkt im Abschnitt der Schütztafel zu stützen. Der schnelle Strom geht weiter mit einem M3 Profil, das in stromabwärts steigt, und der Wechselsprung entsteht, wo die Höhe des M3 Profils $h_0$ Konjugation ist. Der Schwerpunkt wird als **Entfernt** bezeichnet, und seine Entfernung von der Schütztafel wird nach der Schritt-für-Schritt-Methode berechnet.
- Wenn die verheiratete Höhe von $h_1$ unter $h_0$ liegt, ist der Talstand zu hoch und der Schwerpunkt wird gegen die Schütztafel gedrückt, die teilweise ertrunken bleibt. Der Wechselsprung wird als **ertrunken** bezeichnet, und die Formel der verheirateten Höhen gilt nicht in dieser Form.

::schema{solidi="0,0 18,0 18,-0.5 0,-0.5;5.95,0.30 6.15,0.30 6.15,2.90 5.95,2.90" acqua="0,0 5.95,0 5.95,2.50 0,2.50;6.15,0 18,0 18,1.45 16.2,1.45 14.5,1.40 12.8,1.25 11.1,1.00 9.4,0.32 6.15,0.30" linee="0,2.50 5.95,2.50;6.15,0.30 9.4,0.32 11.1,1.00 12.8,1.25 14.5,1.40 16.2,1.45 18,1.45" tratteggi="6.15,1.45 18,1.45;6.15,0.74 18,0.74" etichette="7.9,0.54,M3;12.5,1.78,risalto;18.8,1.45,h_0;18.8,0.74,h_c;2.8,1.30,paratoia" riferimento=0 titolo="Beim abgerückten Wechselsprung verbindet die M3-Linie das Schütz mit dem Querschnitt, dessen Wassertiefe zu $h_0$ konjugiert ist"}
:::

:::esempio{titolo="Wechselsprung unterhalb eines Schützes"}
Ein rechteckiger Kanal, der $b = 4\,\mathrm{m}$ breit ist, mit $k_s = 55\,\mathrm{m^{1/3}/s}$ und $i = 0{,}0008$, Tür $Q = 8\,\mathrm{m^3/s}$. Es ergibt $h_0 = 1{,}45\,\mathrm{m}$ und $h_c = 0{,}742\,\mathrm{m}$, so dass das Gerinne ist schwach steil. Am Ausgang der Schütztafel ist die Höhe $h_1 = 0{,}30\,\mathrm{m}$, mit $v_1 = 6{,}67\,\mathrm{m/s}$ und $Fr_1 = 3{,}89$, seine Ehe gilt $1{,}51\,\mathrm{m}$.

Die Ehe ist größer als $h_0 = 1{,}45\,\mathrm{m}$, daher wird der Schwerpunkt entfernt. Die Höhe des Profils M3 im Abschnitt des Reliefs ist die Gebirgskonjugate von $h_0$, das heißt $0{,}320\,\mathrm{m}$, und das Profil M3 verwendet $3{,}2\,\mathrm{m}$, um von $0{,}300\,\mathrm{m}$ auf $0{,}320\,\mathrm{m}$ zu wechseln.
:::

:::osservazione{#vasche-di-dissipazione titolo="Tosbecken"}
Am Fuß eines Abflusses kommt der Strom schnell an und muss vor dem Eindringen in den natürlichen Hügel langsam wieder auf den Strom gebracht werden, um den Boden nicht zu erodieren. Die **Sammelwanne** ist ein beschichteter Kanalabschnitt mit einem unteren Boden im Vergleich zum Talboden, der so lang ist, dass der Schwerpunkt nicht mehr zu verlieren ist. Die Absenkung erhöht die verfügbare Höhe nach unten und hält der Wechselsprung innerhalb der Wanne, auch wenn der Höhenunterschied unter $h_2$; die Länge wird um $L$ erhöht, und die terminale Schwelle stabilisiert die Position des Wechselsprungs. Die vollständige Dimensionierung gehört zur Konstruktion der Wasserwerke.

::schema{solidi="0,0.60 4,0.60 4,0 13,0 13,0.60 17,0.60 17,-0.60 0,-0.60" acqua="0,0.60 4,0.60 4,0 13,0 13,0.60 17,0.60 17,2.00 13,2.00 11.4,1.95 9.8,1.80 8.2,1.50 6.6,1.10 5.0,0.90 4,0.90 0,0.90" linee="0,0.90 5.0,0.90 6.6,1.10 8.2,1.50 9.8,1.80 11.4,1.95 13,2.00 17,2.00" etichette="2.2,1.20,corrente veloce;9.0,2.22,risalto;15.0,1.25,alveo di valle;13.45,0.28,d" riferimento=0 titolo="Im Tosbecken erhöht die um $d$ abgesenkte Sohle die verfügbare Wassertiefe und hält den Wechselsprung im Becken"}
:::

## Abschnittsweise Wasserspiegelberechnung

:::definizione{#metodo-passo-a-passo titolo="Schrittverfahren"}
Die **direkte-Schritt-Methode** berechnet den Abstand zwischen zwei Abschnitten von ihren angegebenen Tiefen. Schreiben Sie die Profilgleichung in der Form, die spezifische Energie auf Steigung,
$$
\frac{dE}{dx} = i - J ,
\qquad
E = h + \frac{Q^2}{2 g A^2} ,
$$
die sich aus der Gesamtenergiehöhe $H = z + E$ mit $\dfrac{dz}{dx} = -i$ und $\dfrac{dH}{dx} = -J$ ergibt. Zwischen nahe gelegenen Abschnitten der Tiefen $h_j$ und $h_{j+1}$ ersetzen die Energieneigung durch ihr Mittel, um
$$
\Delta x = \frac{E_{j+1} - E_j}{i - \bar{J}} ,
\qquad
\bar{J} = \frac{J_j + J_{j+1}}{2} .
$$
Wählen Sie vom Kontrollquerschnitt aus eine Tiefenfolge von der Initiale bis zur Zieltiefe und summieren Sie die $\Delta x$ Werte für die einzelnen Schritte. Der Fehler sinkt mit der Schrittgröße, so überprüfen Sie das Ergebnis, indem Sie die Berechnung mit den Schritten halb so groß wiederholen.
:::

:::esempio{titolo="Zwei Rechenschritte für ein M3-Profil"}
Im Kanal des vorherigen Beispiels ($b = 4\,\mathrm{m}$, $Q = 8\,\mathrm{m^3/s}$, $k_s = 55\,\mathrm{m^{1/3}/s}$, $i = 0{,}0008$) wird der Abstand zwischen dem Abschnitt, in dem $h = 0{,}300\,\mathrm{m}$ und $h = 0{,}310\,\mathrm{m}$, mit einem Zwischenschritt bei $0{,}305\,\mathrm{m}$ berechnet.

| $h$ ($\mathrm{m}$) | $v$ ($\mathrm{m/s}$) | $R$ ($\mathrm{m}$) | $E$ ($\mathrm{m}$) | $J$ | $\bar{J}$ | $\Delta x$ ($\mathrm{m}$) |
|---|---|---|---|---|---|---|
| 0,300 | 6,667 | 0,2609 | 2,5653 | 0,08814 |  |  |
| 0,305 | 6,557 | 0,2646 | 2,4966 | 0,08366 | 0,08590 | 0,807 |
| 0,310 | 6,452 | 0,2684 | 2,4315 | 0,07948 | 0,08157 | 0,806 |

Die Gesamtstrecke beträgt $0{,}807 + 0{,}806 = 1{,}61\,\mathrm{m}$. Die Tiefe steigt stromabwärts, wie bei einem M3 Profil erwartet, während die spezifische Energie sinkt, weil die Reibungsgefälle viel größer ist als die Sohlenneigung.
:::
