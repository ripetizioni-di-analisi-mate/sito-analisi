---
titolo: "Kritisches Denken"
sommario: "Aus Daten oder Bedingungen Schlüsse ziehen und Aussagen anhand eines kurzen Textes beurteilen."
---

## Daten und Aussagen

:::definizione{#dati-e-proposizioni titolo="Folgerung aus den Daten"}
Die **Prämissen** sind die Angaben, die in der Aufgabe als wahr vorausgesetzt werden. Eine **Aussage** ist ein Satz, der in einer festgelegten Situation entweder wahr oder falsch ist. Eine Situation ist mit den Prämissen *vereinbar*, wenn sie alle erfüllt. Eine Aussage ist notwendigerweise wahr, wenn sie in jeder solchen Situation zutrifft, und notwendigerweise falsch, wenn sie in jeder dieser Situationen falsch ist.

In einem Text können die Prämissen neben Hintergrundinformationen erscheinen. Ein Abzug beginnt mit der Identifizierung, wer oder was der Satz ist und welche Tatsachen auf sie zutreffen. Beziehen sich zwei Sätze auf verschiedene Gruppen oder Perioden, so gelten Informationen über den ersten nur für den zweiten, wenn der Durchgang eine Verbindung herstellt.
:::

:::esempio{titolo="Uhrzeiten und Dauer"}
Ein Labor öffnet um 9 Uhr und schließt um 13 Uhr. Eine Umfrage beginnt um 11 Uhr und findet ganz während der Öffnungszeiten statt. Die Dauer beträgt mehr als zwei Stunden, da sie spätestens 13 Uhr enden muss. Eine Dauer von drei Stunden ist ausgeschlossen, da sie die Frist um 14 Uhr würde. Eine Dauer von zwei Stunden entspricht den Räumlichkeiten, da die Erhebung genau zum Abschluss der Untersuchung abgeschlossen werden konnte. Eine einstündige Dauer passt auch zu den Fakten. Die tatsächliche Dauer bleibt daher unbestimmt.
:::

:::osservazione
Die Frage stellt sich, wie viele Situationen zu berücksichtigen sind. Um zu zeigen, dass ein Satz *möglich* ist, genügt es, eine Situation zu finden, in der es wahr ist und alle Voraussetzungen bestehen. Um zu zeigen, dass es *notwendig* ist, muss die Argumentation in jeder solchen Situation gelten. Im Beispiel der Öffnungszeiten folgt die zweistündige Begrenzung direkt aus der Schließzeit und hält unabhängig von der Dauer. Eine Situation, in der die Erhebung zwei Stunden dauert, zeigt nur, dass die Grenze erreicht werden kann.
:::

:::esempio{titolo="Vollständige Daten und fehlende Informationen"}
In einem Raum gibt es genau neun Stühle, jede in einer einzigen Farbe, rot oder blau. Fünf sind rot. Da Farben die einzigen Alternativen sind, sind vier Stühle blau. Wenn man die Gesamtzahl und die Anzahl der roten Stühle kennen würde, die Auswahl der Farben offen lassen, könnten die restlichen vier blau, alle grün oder mehr Farben sein. Die Anzahl der blauen Stühle wird durch die vollständige Liste der Alternativen zusammen mit der Gesamtzahl bestimmt.
:::

## Quantoren und Mengen

:::definizione{#quantificatori-e-insiemi titolo="Alle, keine, mindestens eines"}
Der **quantifizierende** zeigt an, wie viele Elemente eine Eigenschaft betreffen. $A$ und $B$ seien die Teilmengen eines Universums $U$, dessen Elemente zwei Eigenschaften erfüllen. Zu sagen, dass jede $A$ eine $B$ ist, bedeutet, dass $A$ in $B$, geschrieben $A\subseteq B$, enthalten ist. Dass keine $A$ ein $B$ ist, bedeutet, dass die Kreuzung $A\cap B$ leer ist. Dass etwa $A$ ein $B$ ist, bedeutet, dass $A\cap B$ mindestens ein Element enthält.

Eine Einfügung beschreibt, wo die Elemente von $A$ liegen, wenn es welche gibt. Eine universelle Aussage entspricht daher auch einer leeren $A$. Abschließend, dass es ein gemeinsames Element erfordert eine Existenz Prämisse, wie die Tatsachen, dass $A$ ist nicht leer und dass $A\subseteq B$.
:::

:::esempio{titolo="Inklusion mit einem bekannten Element"}
Jede Datei mit einem blauen Etikett wurde katalogisiert. Datei 12 hat ein blaues Etikett. Lassen Sie $A$ die Menge der Dateien mit blauen Etiketten und $B$ die Menge der katalogisierten Dateien sein. Dann $A\subseteq B$. Da die Datei 12 zu $A$ gehört, gehört sie auch zu $B$. Mindestens eine Datei wurde daher katalogisiert. Der Durchgang lässt die Möglichkeit offen, dass eine Datei mit einem anderen Label auch katalogisiert wurde.

::venn{tipo="incluso" nomi="B,A" zone="ab" elementi="ab:12" titolo="Akte 12 gehört zu A und daher auch zu B"}

:::

:::osservazione
Die Negation von „jeder $A$ ist ein $B$" erfordert mindestens einen $A$ außerhalb $B$. Zum Beispiel wäre die blau markierte Datei 35, die noch auf die Katalogisierung wartet, genug, um die Regel über Etiketten zu widerlegen, auch wenn alle anderen blau markierten Dateien katalogisiert worden wären. Die Negation von „no $A$ ist ein $B$" erfordert mindestens ein Element in der Kreuzung. Ein Gegenbeispiel muss jede noch gültige Prämisse erfüllen.
:::

:::esempio{titolo="Grenzen für eine Größe"}
Eine Gruppe umfasst mindestens drei Assistenten und höchstens fünf. Die Zahl $n$ der Assistenten erfüllt $3\leq n\leq 5$, so kann es 3, 4 oder 5 sein, sofern die anderen Fakten diese Werte erlauben. Die Aussage „Die Gruppe hat weniger als fünf Assistenten" würde 5 ausschließen. Abschließend, dass die Gruppe hat genau fünf Assistenten würde eine andere Tatsache, wie ein Minimum von fünf erfordern.
:::

## Bedingungen und Implikationen

:::definizione{#condizioni-e-implicazioni titolo="Hinreichende und notwendige Bedingung"}
Es seien $P$ und $Q$ Zwei Sätze. Die**Implikation** $P\implies Q$ sagt, dass jedes Mal, wenn $P$ wahr ist, auch $Q$ wahr ist. In diesem Fall ist $P$ ein *ausreichender*Zustand für $Q$ und $Q$ ein*unverzichtbarer* Zustand für $P$. Der Satz "$P$ nur, wenn $Q$" lautet also mit $P\implies Q$. "$P$ wenn $Q$" Richtung $Q\implies P$ hat.

Wenn $P\implies Q$ hält und $Q$ falsch ist, dann ist $P$ falsch. Wenn $P$ wahr wäre, müsste $Q$ auch wahr sein. Diese Schlussfolgerung ist **Kontraposition**. Wenn alles, was bekannt ist, ist, dass $Q$ wahr ist, lässt die Implikation sowohl die Möglichkeit offen, dass $P$ wahr ist, als auch die Möglichkeit, dass es falsch ist.
:::

:::esempio{titolo="Eine Zugangsregel"}
Ein Raum kann nur mit einer autorisierten Zugangskarte geöffnet werden. Proposition $P$ sagt, dass eine Person den Raum geöffnet hat. Proposition $Q$ sagt, dass sie eine autorisierte Zugangskarte benutzt haben. Die Regel gibt $P\implies Q$. Wenn die Person den Raum öffnete, benutzten sie eine autorisierte Karte. Wenn sie eine autorisierte Karte benutzten, lässt die Regel allein das Ergebnis offen. Ein zweites Schloss könnte zum Beispiel noch gesperrt werden. In dieser Situation ist $Q$ wahr, und $P$ ist falsch, und die Regel gilt immer noch.
:::

:::osservazione
Der Ausdruck „wenn und nur wenn" umfasst zwei Implikationen. Ein Auftrag wird beispielsweise dann ausgeführt, wenn und nur dann, wenn er die Inspektion und Zahlung bestanden hat. Für jede abgeschlossene Bestellung sind beide Bedingungen erfüllt. Die Übergabe der Prüfung *zusammen mit* Eingang der Zahlung ist auch genug für die Fertigstellung.

In der Logik beinhaltet „$P$ oder $Q$" die Möglichkeit, dass beide wahr sind, es sei denn, die Passage verlangt nach einem *genauen*. Wenn eine Regel es Antragstellern erlaubt, eine Quittung oder einen Transaktionscode zu liefern, erfüllt die Lieferung beide die Mindestanforderung. Wenn sie eine einzige Einreichmethode wählen müssen, schließen sich beide Methoden gegenseitig aus. Der Wortlaut der Regel bestimmt, welche Auslegung gilt.
:::

## Vorgaben und Reihenfolgen

:::definizione{#vincoli-e-ordinamenti titolo="Zulässige Situationen"}
Ein **Schritt** beschränkt die Situationen, die auftreten können. In einem Problem mit mehreren Einschränkungen ist eine Situation zulässig, wenn sie gleichzeitig *eingehalten wird*. Wenn es nur wenige Fälle gibt, ist es nützlich, die durch einige der Tatsachen erlaubten aufzulisten und dann alle auszuschließen, die eine zweite Bedingung verletzen. Eine Immobilie folgt aus dem Gelände, wenn sie in allen übrigen Fällen hält.

In einer Sequenz ist „vorher" eine transitive Beziehung. Wenn $A$ vor $B$ und $B$ vor $C$ liegt, dann ist $A$ vor $C$. Der Ausdruck „unmittelbar vorher" erfordert zusätzlich aufeinanderfolgende Positionen. Der Abstand zwischen den beiden Positionen ist daher eine zweite Bedingung.
:::

:::esempio{titolo="Reihenfolge von vier Beiträgen"}
Vier verschiedene Aufgaben $A$, $B$, $C$ und $D$ belegen vier Positionen, beginnend mit der ersten. $B$ kommt sofort nach $D$, während $A$ vor $D$ liegt. $C$ muss auch zuletzt kommen. Damit bleiben die Positionen 1, 2 und 3 für $A$, $D$ und $B$. Da $D$ eine Position vor und eine andere nach ihr benötigt, nimmt sie Position 2 ein. Die Bestellung ist daher $A,D,B,C$.

Wenn die Beschränkung auf die letzte $C$ gesetzt wird, wird die Sequenz $A,C,D,B$ machbar. $A$ kommt noch vor $D$, und das Paar $D,B$ nimmt aufeinander folgende Positionen ein. Die erste Reihenfolge zeigt, dass $D$ kann zweiten, während die zweite Reihenfolge zeigt, dass es dritten sein kann.
:::

:::esempio{titolo="Verteilung auf unterscheidbare Plätze"}
Drei Termine $L$, $M$ und $N$ besetzen drei separate Räume, eines pro Raum. $L$ kann nur die Räume 1 und 2 verwenden. $N$ verwendet den Raum 3. Auch $M$ kann nur die Salze 1 und 2 verwenden. Die Zuweisungen sind zwei.

| Saal 1 | Saal 2 | Saal 3 |
| --- | --- | --- |
| $L$ | $M$ | $N$ |
| $M$ | $L$ | $N$ |

In jeder Zuteilung werden $L$ oder $M$ Zimmer 1 verwendet. Diese Abtretung folgt daher aus dem Betrieb. Die Zuordnung von Raum 1 bis $L$ ist nur möglich. Die Tabelle unterscheidet die beiden Ansprüche, ohne Präferenzen zwischen den Räumen einzuführen.
:::

## Ausnahmen und Geltungsbereich der Regel

:::definizione{#eccezioni-e-ambito titolo="Geltungsbereich und Ausnahmen"}
Das **scope** einer Regel ist die Gruppe von Personen, Objekten oder Zeiten, auf die sie Anwendung findet. In dem Satz "Nicht dringende Praktiken gehen durch die gewöhnliche Kontrolle" *nicht dringend* die Angabe, für welche Verfahrensverfahren das Verfahren gilt. Um festzustellen, was mit dringenden Anträgen geschieht, muss man sehen, ob die Passage auch ein Verfahren für sie festlegt oder sie ausdrücklich von der Standardprüfung ausschließt.

Die Formulierung „die Regel gilt für nicht dringende Anträge" definiert den Anwendungsbereich, während „die dringenden Anträge von der Überprüfung ausgenommen sind" ein Ergebnis für dringende Anträge festlegt. Die Daten sind ebenfalls Teil des Geltungsbereichs. Wenn ab Montag eine Regel gilt, fallen die Informationen vom vorherigen Freitag außerhalb der angegebenen Frist.
:::

:::esempio{titolo="Eine Bedingung für zwei Gruppen"}
Besucher, die keine Lieferanten sind, benutzen den Westeingang. Lieferanten mit planmäßigen Lieferungen nutzen den Nordeingang. Eine Person, die den Besuch besucht, ist ein Lieferant und hat eine planmäßige Lieferung. Die zweite Regel gilt für diese Person, so dass der benannte Eingang der nördliche ist. Für einen Lieferanten ohne Termin weist der Durchgang keinen Eingang zu. Das Ergebnis für diesen Lieferanten ist unbestimmt, obwohl die Passage eine Regel für Lieferanten mit Terminen gibt.
:::

:::osservazione
Der Ausdruck "mindestens" oder "höchstens" oder "nur" kann sich auf einen einzigen Teil des Satzes beziehen. "Jede Schicht hat mindestens eine erfahrene Person" erfordert keine Erfahrung für alle Schichtarbeiter. "Nur die Mitarbeiter der Abendschicht haben Zugang zum Lager" bedeutet, dass ein Mitarbeiter mit Zugang am Abend arbeitet. Es ist möglich, dass ein Abendarbeiter keinen Zugang hat. Das Wort "nur" definiert dann die Gruppe, die das Eigentum besitzen kann, ohne es jedem Mitglied zuzuschreiben.
:::

:::esempio{titolo="Beobachtungszeitraum"}
Ein Register enthält alle zwischen dem 3 und dem 7. Juni eingegangenen Anträge. Im Bereich erscheinen elf Anfragen, alle vollständig. Der Satz "zwischen 3 und 7. Juni waren alle eingegangenen Anträge vollständig," folgt aus dem Register. Die gleiche Aussage, die auf den gesamten Juni ausgedehnt wurde, ist unbestimmt. Ein unvollständiger Antrag des 12 Juni würde sie falsch machen und mit dem Register kompatibel wäre. Ein Monat, in dem alle anderen Anträge vollständig sind, ist ebenfalls kompatibel.
:::

## Wahr, falsch oder nicht entscheidbar

:::definizione{#vero-falso-indeterminato titolo="Die drei Urteile"}
Wenn eine Frage anbietet **Wahre**, **False** und **Könnte nicht bestimmt werden**, ist das Urteil auf der Stelle basiert. Es gibt drei Fälle.

- **Wahr** wenn die Aussage aus den gemachten Informationen folgt. Sie kann in der Passage angegeben oder durch Abzug festgestellt werden.
- **Falsch** wenn die Daten auf seine Negation folgen. Der Text schließt jede Situation aus, in der die Aussage wahr wäre.
- **Kann nicht bestimmt werden** wenn die Tatsachen mindestens eine Situation zulassen, in der die Aussage wahr ist und mindestens eine, in der sie falsch ist.

Für das dritte Urteil sind zwei vollständig spezifizierte Beispiele nützlich. Die beiden Situationen können sich nur in der fehlenden Tatsache unterscheiden. In beiden Fällen müssen die Mengen, die Beschränkungen und der Anwendungsbereich beibehalten werden.
:::

:::esempio{titolo="Zwei mögliche Ankunftszeiten"}
Eine Fähre fährt um 8 Uhr ab und dauert mindestens 40 Minuten, höchstens aber eine Stunde. Die Aussage "vor 8:30 Uhr" ist falsch, denn die früheste Ankunft ist um 8:40 Uhr. "Kommt bis 9 Uhr" ist wahr, denn auch die maximale Dauer führt zu einer Ankunft um 9. "Vor 8:50 ist es nicht zu bestimmen. Eine 45-Minuten-Fahrt macht sie wahr und eine 55-Minuten-Fahrt macht sie falsch. Beide Zeiträume entsprechen den angegebenen Grenzwerten.
:::

:::osservazione
„Die Passage erlaubt uns, $P$ auszuschließen", und „die Passage erlaubt uns, $P$ abzuschließen" sind unterschiedliche Forderungen. Wenn für $P$ nur ein kompatibles Gegenbeispiel gefunden wird, ist ausgeschlossen, dass $P$ erforderlich ist. Um es für falsch zu erklären, muss festgestellt werden, dass seine Leugnung in allen Fällen gilt. Im Beispiel der Fähre ist eine 55-minütige Überfahrt nicht erforderlich, um vor 8:50 Uhr anzukommen. Die Dauer von 45 Minuten bestätigt, dass die Ankunft vor 8:50 möglich bleibt.
:::

:::esempio{titolo="Negation einer Existenzaussage"}
Wenn ein Schrank genau vier Ordner enthält und alle geschlossen sind, ist „mindestens ein Ordner offen" falsch, weil jeder der vier geschlossen ist. Wenn der Durchgang nur sagt, dass einer der vier Ordner geschlossen ist, könnte mindestens einer der anderen drei geöffnet sein. Sie könnten auch alle geschlossen werden. In diesem Fall kann der gleiche Anspruch nicht bestimmt werden.
:::

## Datengestützte Aussagen

:::definizione{#affermazioni-sui-dati titolo="Vergleich von Mengen und Anteilen"}
Eine **absolute Anzahl** gibt die Anzahl der Einheiten an. Eine **Quote** gibt diese Zahl an die Referenzsumme an. Zwei Zähler vergleichen, beantwortet eine andere Frage als der Vergleich ihrer Proportionen. Wenn von einer Gruppe zur anderen übergegangen wird, muss daher die für jeden Wert relevante Summe ermittelt werden.

In einer Tabelle mit einem Wert für jede Gruppe und Periode bezieht sich eine Zelle auf den Schnittpunkt von Zeile und Spalte. Eine Summe kann nur dann als Summe der Einträge interpretiert werden, wenn die Teile sich trennen und die Gruppe erschöpfen oder wenn die Passage diese Summe explizit so definiert.
:::

:::esempio{titolo="Zwei Stichproben unterschiedlichen Umfangs"}
Bei einer illustrativen Inspektion bestehen 15 Komponenten in einer Charge von 60 und 16 Komponenten in einer Charge von 80 eine zusätzliche Prüfung. Die zweite Charge hat mehr in absoluten Zahlen, weil $16>15$. Die beiden Anteile sind

$$
\frac{15}{60}=\frac{1}{4}=25\%, \qquad \frac{16}{80}=\frac{1}{5}=20\%.
$$

Die erste Charge hat daher den höheren Anteil. Die Zählungen stellen den Vergleich zwischen den beobachteten Chargen fest. Die Zuordnung der Unterschiede zum Herstellungsprozess würde Informationen erfordern, die ihre Wirkung von Unterschieden in Material, Ausrüstung und Messbedingungen isolieren.
:::

:::osservazione
Zwei Zähler für überlappende Kategorien können einige Elemente zweimal zählen. Wenn zum Beispiel 12 Besuche pro Monat den Hauptraum und 8 den Nebenraum beinhalten, gibt es 20 unterschiedliche Besuche in mindestens einem der beiden Zimmer nur, wenn kein Besuch beides beinhaltet. Wenn drei Besuche beides umfassen, gibt es $12+8-3=17$ verschiedene Besuche. Ist die Überlappung unbekannt, ist die Summe von 20 die größte mögliche Summe und die genaue Zahl bleibt unbestimmt.
:::

:::esempio{titolo="Grenze aus unvollständigen Daten"}
Für eine Schicht sind 24 Kontrollen geplant. Zwölf haben bereits positive Ergebnisse erzielt, fünf weitere sind negativ. Es bleiben $24-12-5=7$ Kontrollen. Selbst wenn alle sieben positiv waren, wären $12+7=19$ positive Ergebnisse zu verzeichnen. Der Satz "die Schicht kann mindestens 20 positive Ergebnisse haben" ist daher falsch. Die genaue Endzählung kann noch zwischen 12 und 19 liegen.
:::

## Aufgaben mit mehreren Aussagen

:::definizione{#combinazioni-di-proposizioni titolo="Aussagen getrennt bewerten"}
Wenn eine Frage mehrere nummerierte Vorschläge enthält, wird jeder auf die gleichen Voraussetzungen geprüft. Ein aufgeführter Satz ist eine Aussage, die bewertet werden soll und nicht zu einer Prämisse für die anderen wird. Eine Antwort wie „I und III nur" besagt, dass die beiden Sätze das angegebene Kriterium erfüllen, während die anderen außerhalb davon fallen.

Ist das Kriterium „die unbedingte Wahrheit", so wird ein nicht zu bestimmender Satz ebenso ausgeschlossen wie die unter den Voraussetzungen falsch sind. Ist das Kriterium „die unbedingt falsch sind", wird ein nicht zu bestimmender Satz erneut ausgeschlossen. Eine Änderung des Kriteriums kann die Antwort ändern, obwohl die Voraussetzungen gleich bleiben.
:::

:::esempio{titolo="Drei Aussagen über dieselbe Regel"}
In einem Verein können alle erwachsenen Mitglieder wählen. Mindestens ein erwachsenes Mitglied ist anwesend. Die Passage besagt auch, dass Besucher keine Mitglieder sind. Betrachten wir die drei Vorschläge I „mindestens ein Mitglied kann wählen", II „Kein erwachsenes Mitglied ist anwesend" und III „Jedes Mitglied kann wählen".

| Aussage | Würdigung | Entscheidender Schritt |
| --- | --- | --- |
| I | Wahr | Der anwesende volljährige Partner kann abstimmen. |
| II | Falsch | Die Anwesenheit eines volljährigen Partners wird gegeben. |
| III | Nicht bestimmbar | Die Abstimmung über minderjährige Mitglieder wird nicht festgelegt. |

Für III erfüllt ein Verein, dessen Mitglieder alle Erwachsenen sind, die Forderung. Ein Verein mit mindestens einem Mitglied, das minderjährig ist und von der Wahl ausgeschlossen ist, passt ebenfalls in den Raum, fälscht aber die Forderung. Die Antwort auf „Welches ist notwendigerweise wahr?" ist daher „Ich allein". Denn „Welches ist notwendigerweise falsch?", lautet die Antwort „nur II".
:::

:::osservazione
Der Ausdruck "welche Formulierung ist kompatibel?" fordert eine Möglichkeit. Die Frage "Welche Formulierung soll gelten?" ist dagegen mit Konsequenzen verbunden. Auf die Frage "Welche der folgenden kann nicht wahr sein?" antwortet der Satz, dessen *Negation* ist eine Folge der Daten. Bei Fragen an Paare von Aussagen, registrieren Sie die Beurteilung jeder vor dem Vergleich Paare vermeiden, als Implikationen behandeln die einfachen Ähnlichkeiten zwischen den Optionen.
:::
