---
titolo: "Numerisches Denken"
sommario: "Tabellen und Diagramme lesen, Daten vergleichen, mit Prozentwerten, Indizes, Mittelwerten und Schätzungen arbeiten."
---

## Überschriften, Einheiten und Umfang der Daten

:::definizione{#intestazioni-e-unita titolo="Einen Wert ablesen"}
Jede Tabellenzelle ordnet eine Zahl einer Größe, einer Kategorie und einem Zeitraum zu. In der Überschrift stehen die Größe und die Einheit. An den Zeilen- und Spaltenbezeichnungen erkennt man, auf welche Gruppe sich die Zahl bezieht. Die Anmerkungen geben an, welche Beobachtungen in die Zählung einfließen.

Die gleiche Zahl kann daher verschiedene Mengen beschreiben. Ein Wert von $18$ in einer Spalte in Tausend Euro entspricht $18\,000\,\mathrm{EUR}$. Eine Rate von $18\%$ bedeutet $18$ Einheiten für alle $100$ Einheiten in der Referenzpopulation.
:::

:::esempio{titolo="Gleiche Zeile, verschiedene Größen"}
Das Register zeigt die Aktivitäten im April in zwei Bürgersälen.

| Saal | Veranstaltungen | Zugang (Zentner) | An folgenden Tagen geöffnet |
| --- | ---: | ---: | ---: |
| Lila | 12 | 9 | 20 |
| Zeder | 16 | 8 | 25 |

Viola Halle hat $9\cdot 100=900$ Einträge aufgenommen. Die Aufteilung $900$ von $12$ ergibt $75$ Einträge pro Veranstaltung, sofern alle aufgezeichneten Einträge mit den Ereignissen in Zusammenhang standen. Die Aufteilung $900$ durch $20$ statt gibt einen Durchschnitt von $45$ Einträgen pro Tag geöffnet. Der Nenner folgt aus der Frage. Ein Eintrag ist ein aufgezeichneter Besuch, so dass dieselbe Person mehr als einmal gezählt werden kann, wenn sie an mehreren Veranstaltungen teilnimmt.
:::

:::osservazione
Die auf verschiedenen Skalen ausgedrückten Zahlen werden vor dem Vergleich in dieselbe Einheit umgerechnet. Eine $1{,}4$ tausend Euro wert $1\,400\,\mathrm{EUR}$. Der Unterschied gegenüber $950\,\mathrm{EUR}$ liegt daher bei $450\,\mathrm{EUR}$. Wenn die Frage nach einem Verhältnis zwischen beiden Kosten, die beide in Tausend Euro, der gemeinsame Faktor $1\,000$ Es wird vereinfacht.

Auch die Zeit ist Teil der Daten. Ein vierteljährlicher und ein monatlicher Zählungsbericht können das gleiche Phänomen beschreiben, aber der Vergleich ihrer Beträge beantwortet eine andere Frage als der Vergleich der jeweiligen monatlichen Durchschnittswerte.
:::

:::attenzione
Eine Notiz im Schlüssel kann Null von fehlenden Daten unterscheiden. Wenn der Gedankenstrich "nicht erkannt" bedeutet, dokumentiert eine Tabelle mit $80$ Eingängen am Montag und ein Bindestrich am Dienstag $80$ Eingänge am einzigen Tag. Die Summe für beide Tage erfordert auch den Wert des Dienstags. Ein angegebener Nullwert ist in der Summe als aufgezeichneter Wert enthalten.
:::

## Tabellen, Filter und Gesamtwerte

:::definizione{#tabelle-e-totali titolo="Kombination von Kategorien"}
Eine Zwei-Wege-Tabelle kreuzt Beobachtungen anhand von zwei Kriterien ein. Ein Innenzellwert gehört sowohl zu seiner Zeilenkategorie als auch zu seiner Spaltenkategorie. Ein **marginales Gesamtergebnis** erfasst alle Werte einer Zeile oder Spalte, wenn die kumulierten Kategorien voneinander getrennt sind. Wenn die Tabelle bereits Gesamtwerte zeigt, ist jeder Innenwert bereits in den entsprechenden Summen enthalten.
:::

:::esempio{titolo="Anteile mit unterschiedlichen Bezugsgruppen"}
Ein Workshop verzeichnet $48$ Anmeldungen über zwei Teilnahmemodi.

| Gruppe | In Gegenwart | Fernbedienung | Insgesamt |
| --- | ---: | ---: | ---: |
| Morgen | 18 | 6 | 24 |
| Abend | 8 | 16 | 24 |
| Insgesamt | 26 | 22 | 48 |

Unter den **Abend** Anmeldungen liegt der Anteil der Teilnehmer an der Ferne bei $\dfrac{16}{24}=\dfrac{2}{3}$. Unter den Teilnehmern **aber recht bescheiden** ist der Anteil für den Abend $\dfrac{16}{22}=\dfrac{8}{11}$ registriert. Der Zähler ist derselbe, weil beide Berechnungen die $16$ entfernten Abendregistrierungen zählen. Die Nenner unterscheiden sich, weil jeder Anteil eine andere Referenzgruppe verwendet.

Um alle für den Morgen registrierten **oder** Personen auszuwählen, fügen Sie die beiden Randsummen hinzu und subtrahieren Sie die Überschneidung, die in beiden enthalten ist. Man erhält $24+26-18=32$.
:::

:::osservazione
Ein fehlender Wert kann von einem festen Gesamtwert wiederhergestellt werden. Wenn $72$ Parzellen in genau drei disjunkt Gewichtsklassen fallen und die ersten beiden $18$ und $24$ enthalten, enthält das dritte $72-18-24=30$. Die komplette Partition rechtfertigt die Subtraktion. Kann sich die dritte Kategorie überschneiden, ist die gleiche Berechnung nicht mehr gerechtfertigt.
:::

:::attenzione
Werden die Proportionen getrennt abgerundet, so kann ihre angezeigte Summe von $100\%$ abweichen. Drei Kategorien mit exakten Anteilen von jeweils $\dfrac{1}{3}$ zeigen $33\%$, wenn sie auf das nächste ganze Prozent abgerundet werden. Die kombinierte $99\%$ ergibt sich aus Rundung. Um genaue Zählungen zu rekonstruieren, verwenden Sie die ursprünglichen Frequenzen oder geben Sie das Intervall im Einklang mit der gemeldeten Präzision.
:::

## Balkendiagramme und Zeitreihen

:::definizione{#grafici-e-scale titolo="Skalierung und visueller Vergleich"}
Der Schlüssel entspricht Farben, Symbolen oder Linienstilen der Datenreihe. Die Achsen geben Variablen, Einheiten und Skalen an. In einem Balkendiagramm mit einer Linearachse, beginnend bei Null, ist die Balkenlänge proportional zum Wert. In einem Liniendiagramm paart sich ein Punkt eine Zeit mit einem aufgezeichneten Wert. Ein gerader Abschnitt zwischen den Punkten zeigt eine lineare Veränderung zwischen den Beobachtungen. Werte innerhalb der Strecke sind Schätzungen, es sei denn, die Daten geben eine konstante Rate über dieses Intervall an.

Auf einer linearen Skala stellen gleich große Zeckenmarken gleiche numerische Stufen dar. Wenn die vertikale Achse $40$, $50$ und $60$ zeigt, hat ein Punkt auf halbem Weg zwischen den ersten beiden Marken eine vertikale Koordinaten von $45$.
:::

:::esempio{titolo="Änderung in unterschiedlichen Intervallen"}
Das Wasservolumen in einem Tank wird in unregelmäßigen Abständen gemessen. Die horizontale Koordinatenzahl $x$ gibt Zeit in Stunden. Die Ordinate $y$ gibt das Volumen in Litern an.

::grafico{xmin=0 xmax=7 ymin=0 ymax=50 linee="0,12 2,24 6,36" punti="0,12,pieno;2,24,pieno;6,36,pieno" titolo="Volumen in Litern nach 0, 2 und 6 Stunden"}

Zwischen den ersten und zweiten Beobachtungen wächst das Volumen $24-12=12\,\mathrm{L}$ in $2\,\mathrm{h}$. Der Durchschnittssatz beträgt daher $\dfrac{12}{2}=6\,\mathrm{L/h}$. Zwischen der zweiten und dritten Beobachtung steigt das Volumen um weitere $12\,\mathrm{L}$ über $4\,\mathrm{h}$, so dass die durchschnittliche Rate $3\,\mathrm{L/h}$. Die absoluten Erhöhungen sind gleich, während die Durchschnittsraten sich unterscheiden, weil die Intervalle unterschiedlich lang sind.
:::

:::esempio{titolo="Kumulierte Reihe und Tagesproduktion"}
Ein Archiv hat bis Ende Montag insgesamt $30$ Dokumente digitalisiert, bis Ende Dienstag $80$ und bis Ende Mittwoch $110$. Um die Produktion am Mittwoch allein zu finden, subtrahieren Sie die beiden aufeinander folgenden kumulativen Summen. Der Wert ist $110-80=30$. Die gleiche Berechnung ergibt $80-30=50$ für Dienstag, so Dienstag hat die größere Zunahme der zwei Tage, obwohl Mittwoch hat die höchste kumulative Summe.
:::

:::osservazione
Einige Diagramme zeigen zwei vertikale Skalen. Lesen Sie jede Reihe gegen die Achse, die im Schlüssel angegeben ist. Wenn ein Tick $6\,\mathrm{km}$ auf der Distanzskala und $12$ Minuten auf der Dauerskala repräsentiert, bedeutet ein Punkt am zweiten Tick $12\,\mathrm{km}$ oder $24$ Minuten, abhängig von seiner Serie. Um die Höhen zu vergleichen, wandeln Sie sie zunächst in die gemessenen Mengen um.
:::

:::attenzione
Wenn der sichtbare Teil der Achse bei $90$ beginnt, erscheint ein $110$ erreichender Balken doppelt so lang wie ein $100$ erreichender Balken. Die Werte sind $110$ und $100$ und ihre Beziehung ist $\dfrac{110}{100}=1{,}1$. Um festzustellen, wie viel größer die erste ist, lesen Sie die Skala und berechnen Sie die Differenz oder das Verhältnis zwischen den Werten.
:::

## Relevante Daten und sachgerechte Vergleiche

:::definizione{#dati-pertinenti titolo="Gesuchte Größe und Vergleichsbasis"}
Die **Basis für Vergleich** ist die Gruppe oder Einheit, auf die sich ein Ergebnis bezieht. Um die Produktivität von zwei Teams zu vergleichen, könnten die Maßnahmen Artikel pro Mitarbeiter, pro Maschine oder pro Stunde sein. Die Bedeutung ergibt sich aus der in der Frage genannten Grundlage. Wenn der geforderte Satz pro Arbeitnehmer und Stunde ist, ist die Grundlage die Anzahl der Personenstunden, die für die Arbeit ausgegeben werden.

Das Aufschreiben der erwarteten Einheit hilft, die Spalten zu identifizieren, die wichtig sind. Euro pro Kilometer erfordert die Kosten in Euro und die Entfernung in Kilometer. Eine Fluggast-Zahlungsspalte geht in die Berechnung ein, wenn die Frage nach Euro pro Passagier oder Euro pro Passagierkilometer stellt.
:::

:::esempio{titolo="Anzahl und Häufigkeit pro Einheit"}
Zwei Unterstützungszentren verwenden die gleiche Definition einer Anfrage, die bei erstem Kontakt gelöst wurde.

| Mitte | Anträge | Bei der ersten Berührung gelöst | Bedienstete |
| --- | ---: | ---: | ---: |
| Alpha | 300 | 210 | 12 |
| Beta | 180 | 144 | 9 |

Alfa hat die größere Anzahl von Anfragen bei Erstkontakt gelöst, weil $210>144$. Alfas Anteil ist $\dfrac{210}{300}=70\%$. Betas ist $\dfrac{144}{180}=80\%$. Die Wahrscheinlichkeit, dass eine zufällige Anfrage *in der Mitte* beim ersten Kontakt gelöst wurde, ist daher bei Beta höher. Die Personalzählung wäre für eine gesonderte Produktivitätsfrage relevant.
:::

:::esempio{titolo="Dieselbe Bezugspopulation"}
Ein Bericht erfasst $150$ Antworten, die in einer Woche gesammelt wurden, darunter $60$ von neuen Nutzern. Die Plattform registrierte $400$ neue Nutzer im gleichen Zeitraum. Der Anteil der neuen Nutzer *unter den Befragten* verwendet $\dfrac{60}{150}=40\%$. Wenn jeder neue Benutzer nur einmal antworten kann, ist der Prozentsatz der neuen Benutzer *, die reagiert haben* $\dfrac{60}{400}=15\%$. Die beiden Formulierungen identifizieren verschiedene Populationen.
:::

:::osservazione
Wenn eine Zählung eine Teilmenge betrifft, müssen der Zähler und Nenner auf das gleiche Zeitfenster verweisen und die gleiche Definition der zu zählenden Einheiten verwenden. Eine Rate von Beschwerden pro Bestellung für die erste Hälfte des Monats erfordert auch die Anzahl der Bestellungen in der Hälfte des Monats. Eine Tabelle, die nur die monatliche Auftragssumme enthält, gibt ein anderes Verhältnis an. Ein Tarif für die kürzere Periode erfordert seine eigene Auftragszahl oder genügend Informationen, um sie abzuleiten.
:::

## Prozentsätze, Abweichungen und Prozentpunkte

:::definizione{#rapporti-e-percentuali titolo="Anteil, Abweichung und relative Änderung"}
$V_0>0$ sei der Ausgangswert und $V_1$ der spätere Wert. Ich **Absoluter Abstand** ist $V_1-V_0$ und die Einheit der Daten zu speichern. Die **relative Änderung** verwendet den Ausgangswert als Basis und gleicht
$$
r=\frac{V_1-V_0}{V_0}.
$$
Der entsprechende Prozentsatz ist $100r$. Wenn $V_0$ und $V_1$ bereits als Prozentsätze angegeben sind, beschreibt deren Differenz in **Prozentpunkte** die absolute Veränderung zwischen den beiden Proportionen.
:::

:::esempio{titolo="Eine Differenz zwischen Raten"}
Der Anteil der an einem Tag gelieferten Aufträge steigt von $32\%$ auf $40\%$. Der Unterschied beträgt $40-32=8$ Prozentpunkte. Die Unterscheidung zwischen $8$ Punkten und dem Anfangsanteil von $32\%$ ergibt $\dfrac{8}{32}=\dfrac{1}{4}$ Punkte. Der Anteil ist daher gegenüber seinem ursprünglichen Wert um $25\%$ gestiegen. Um die Änderung der Anzahl der gelieferten Bestellungen an einem Tag zu finden, ist auch die Gesamtzahl der Bestellungen hinter jeder Rate erforderlich.
:::

:::esempio{titolo="Aufeinanderfolgende Änderungen"}
Eine Stadt reduziert den Wasserverbrauch um $20\%$ von den $500$ Einheiten des Vorjahres. Der neue Verbrauch beträgt $500\cdot 0{,}8=400$. Steigt der Verbrauch im folgenden Jahr um $20\%$, so basiert dieser Anstieg auf $400$. Man erhält $400\cdot 1{,}2=480$. Im Vergleich zu den anfänglichen $500$ Einheiten beträgt die absolute Änderung $-20$ Einheiten, bzw. $-4\%$ Einheiten. Das Produkt der Faktoren $0{,}8\cdot 1{,}2=0{,}96$ liefert den gleichen Vergleich, ohne den ursprünglichen Verbrauch zu kennen.
:::

:::attenzione
Ein Anteil kann steigen, wenn die entsprechende Zahl sinkt. Wenn die Aufträge am Tag geliefert werden, bewegen sich die Anzahl der Aufträge von $25\%$ von $1\,200$ auf $30\%$ von $900$, die Zahl der Aufträge beträgt $300$ und $270$. Der Anteil steigt um $5$ Prozentpunkte, während die Zahl der Lieferungen am selben Tag um $30$ sinkt. Der entsprechende Vergleich hängt davon ab, welche Menge die Frage verlangt.
:::

## Indexzahlen und Rückwärtsrechnung mit Prozentsätzen

:::definizione{#indici-e-valori-inversi titolo="Index zur Basis 100 und Ausgangswert"}
Bei dem Referenzwert $V_b>0$ ist der **base-100 Index** eines Wertes $V_t$
$$
I_t = 100\frac{V_t}{V_b}.
$$
Ein Index von $108$ entspricht einem Wert von $108\%$ der Basis, der $8\%$ höher ist als der Basiswert. Das Verhältnis von zwei Werten in derselben Reihe kann durch Teilung ihrer Indizes erreicht werden, da sie den gemeinsamen Faktor $100$ und die gleiche Basis $V_b$ haben.

Eine relative Änderung $r$ macht den Anfangswert $V_0$ in $V_1=(1+r)V_0$. Wenn $1+r$ nicht Null ist, kann der Anfangswert durch die Division $V_1$ durch diesen Faktor zurückgewonnen werden.
:::

:::esempio{titolo="Von einem Zwischenindex zum anderen"}
Die indexierten Kosten eines Dienstes betragen $125$ im Juni und $115$ im September auf derselben Basis. Die Beziehung zwischen September und Juni ist $\dfrac{115}{125}=0{,}92$. Die Kosten gingen somit um $8\%$ gegenüber Juni zurück. Der Index sank um $10$ Indexpunkte, und die Grundlage für die prozentuale Veränderung war der Juni Index von $125$.

Wenn die Kosten des Basiszeitraums $240\,\mathrm{EUR}$ betragen, entspricht der Index $115$ $240\cdot 1{,}15=276\,\mathrm{EUR}$. Die Bedeutung des Index bestimmt, welche der beiden Probleme gelöst werden.
:::

:::esempio{titolo="Gesamtwert rekonstruieren und zurückrechnen"}
In einer Umfrage wählen $12\%$ der Befragten oder $42$ Personen einen früheren Zeitabschnitt. Insgesamt entspricht $N$ $0{,}12N=42$, also $N=\dfrac{42}{0{,}12}=350$. Das gleiche gilt für eine Ermäßigung. Wenn ein Betrag um $30\%$ reduziert $126\,\mathrm{EUR}$ entspricht, dann $126\,\mathrm{EUR}$ $70\%$ des ursprünglichen Wertes. Es teilt sich durch $0{,}7$ und ergibt $180\,\mathrm{EUR}$.
:::

:::osservazione
Wenn zwei Reihen von verschiedenen tatsächlichen Werten ausgehen, geben gleiche Indizes die gleiche Veränderung von ihren jeweiligen Basen an. Zum Vergleich der tatsächlichen Werte multiplizieren Sie jeden Index mit seiner eigenen Basis und teilen Sie sich mit $100$. Ein Index $110$ für eine Gemeinde mit $2\,000$ Anwesenden ist $2\,200$ Anwesenden wert. Der gleiche Index mit einer Basis von $800$ entspricht $880$ Besuchen.
:::

## Gewichtete Mittelwerte und aggregierte Verhältnisse

:::definizione{#medie-e-aggregati titolo="Gewichte und Mittelwert mehrerer Gruppen"}
Der **gewichtete Mittelwert** kombiniert Werte, die verschiedene Mengen Beobachtungen darstellen. Wenn $a_i$ die Gruppe $i$ repräsentiert und ihr Gewicht $w_i\ge 0$ beträgt, mit einer positiven Summe von Gewichten, ist der Mittelwert
$$
\overline{a}=\frac{\sum_i w_i a_i}{\sum_i w_i}.
$$
Für Mittel aus disjunkt Gruppen sind die Gewichte die Zählungen der Beobachtungen. Die Multiplikation eines Gruppenmittels durch seine Zählung rekonstruiert die Gesamtgruppe. Wenn alle Gruppenzahlen gleich sind, storniert der gemeinsame Faktor und das kombinierte Mittel ist das arithmetische Mittel der Gruppenmittel.
:::

:::esempio{titolo="Aus den Gruppen rekonstruierte Werte"}
Eine Packung enthält $12$ Packungen mit einem Durchschnittsgewicht von $90\,\mathrm{g}$ pro Packung. Eine andere enthält $8$ Packungen mit einem Mittelwert von $140\,\mathrm{g}$. Das Gesamtgewicht beträgt
$$
12\cdot 90+8\cdot 140=1\,080+1\,120=2\,200\,\mathrm{g}.
$$
Da die Packungen $20$ sind, beträgt das Durchschnittsgewicht $\dfrac{2\,200}{20}=110\,\mathrm{g}$. Es ist näher an $90\,\mathrm{g}$, weil die erste Gruppe mehr Pakete hat. Der Mittelwert betrifft das Paketgewicht, so dass jedes Paket das gleiche statistische Gewicht hat.
:::

:::esempio{titolo="Ein Verhältnis für die Gesamtheit"}
Die Nord-Zweigstelle bearbeitet $36$ von $40$ Anfragen vor Ablauf der Frist. Der Südzweig verarbeitet $96$ von $120$. Die Gesamtquote verwendet die Gesamtzahl der Erfolge und die Gesamtzahl der Anfragen. Man erhält $\dfrac{36+96}{40+120}=\dfrac{132}{160}=82{,}5\%$. Die Anfragezahl gibt dem Südzweig mehr Gewicht, so dass der Gesamtkurs näher an seinem eigenen Satz von $80\%$ liegt.
:::

:::osservazione
Ein gewichtetes Mittel mit positiven Gewichten liegt zwischen den kleinsten und größten Werten. Die Wiederherstellung einer fehlenden Gruppe bedeutet, dass die Berechnung umgekehrt wird. Wenn $20$ Messungen durchschnittlich $14$ und der erste $12$ Durchschnitt $10$, die volle Summe $280$ und die bekannte Gruppe insgesamt $120$. Die anderen $8$ Messungen haben daher eine Summe von $160$ und einen Mittelwert von $20$.
:::

## Schätzung, Schwellenwerte und Ergebniskontrolle

:::definizione{#stime-e-controlli titolo="Schätzung und exakter Vergleich"}
Eine **Schätzung** ersetzt einen oder mehrere Inputs durch naheliegende Werte und liefert ein ungefähres Ergebnis. Dies ist nützlich für die Überprüfung der Größenordnung oder den Vergleich gut getrennten Bereichen. Wenn eine Frage stellt, ob eine Rate einen Schwellenwert erreicht, kann ein genauer Vergleich schneller sein als die Prozentzahl. Für $b>0$ entspricht die Bedingung $\dfrac{a}{b}\ge r$ $a\ge rb$, da das Multiplizieren mit $b$ die Richtung der Ungleichung bewahrt.
:::

:::esempio{titolo="Schwellenwert und Rundung"}
Eine Bibliothek soll innerhalb eines Tages mindestens $80\%$ von $444$ Anfragen bearbeiten. Die numerische Schwelle beträgt $0{,}8\cdot 444=355{,}2$. Da die Zahl eine ganze Zahl ist, müssen mindestens $356$ Anfragen bearbeitet werden. Ein Ergebnis von $355$ kann nach dem Runden als $80\%$ angezeigt werden, bleibt aber unter der genauen Schwelle.
:::

:::esempio{titolo="Welche Aussage folgt aus den Daten?"}
Es gibt $196$ zahlende Besucher und jede Fahrkarte kostet zwischen $18\,\mathrm{EUR}$ und $22\,\mathrm{EUR}$. Die Erträge liegen also zwischen $196\cdot 18=3\,528\,\mathrm{EUR}$ und $196\cdot 22=4\,312\,\mathrm{EUR}$. Die Daten gewährleisten, dass die Erträge über $3\,500\,\mathrm{EUR}$ liegen, während sie mit einem geringeren oder einem mehr als $4\,000\,\mathrm{EUR}$-Ertrag kompatibel bleiben. Eine zentrale Schätzung von etwa $4\,000\,\mathrm{EUR}$ wird durch Runden von $196$ auf $200$ und unter Verwendung des Zwischenpreises von $20\,\mathrm{EUR}$ erzielt. Das Intervall legt fest, welche Anweisung sicher ist.
:::

:::osservazione
Um zu überprüfen, ob ein Ergebnis kohärent ist, sollten Sie seine Einheit, Reichweite und Zeichen berücksichtigen. Die Rate für eine Teilmenge fällt zwischen $0\%$ und $100\%$, während ein Index auf Basis von $100$ $100$ überschreiten kann. Wenn eine Kostensenkung erfolgt, liegt ihr endgültiger Multiplikator unter $1$ und ihre relative Veränderung von den Startkosten ist negativ.

In einer Mehrfachauswahlfrage bestimmt die Form des Ergebnisses auch die letzte Aufgabe. Ist der Antrag "vorerst", so ist eine Dauer von $45$ Minuten als $\dfrac{3}{4}\,\mathrm{h}$ zu bezeichnen. Wenn die Anfrage "wie viel mehr" ist, suchen Sie nach einem Abfall. Ist "jeder zusätzliche Prozentsatz" so wird der Unterschied durch den Referenzwert geteilt.
:::
