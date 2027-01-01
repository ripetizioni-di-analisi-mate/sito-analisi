---
titolo: "Syllogismen und Quantoren"
sommario: "Aussagen mit „alle“, „kein“ und „einige“ verstehen und verneinen. Wir prüfen, welche Aussagenpaare gleichzeitig wahr oder falsch sein können, und entscheiden mit Venn-Diagrammen, ob eine Schlussfolgerung zwingend aus den Prämissen folgt."
---

## Quantoren

:::definizione{#quantificatori titolo="Allquantor und Existenzquantor"}
Viele Aussagen in Prüfungsfragen beziehen sich auf eine **Gruppe** von Personen oder Dingen, etwa Bewerber, Behörden oder Züge. Sie geben an, wie viele Mitglieder der Gruppe eine bestimmte Eigenschaft haben. Wörter, die solche Mengenangaben ausdrücken, heißen **Quantoren**.

- Der **universale Quantifikator** gilt für *jedes* Mitglied der Kategorie. Es wird durch "alle", "alle" oder "alle" und in negativen Aussagen durch "Nein" oder "Keine" ausgedrückt.
- Der **existentielle Quantifikator** gilt für *mindestens ein* Mitglied der Kategorie. Es wird durch "einige", "einige", "mindestens eins", "es gibt" oder "es gibt".

Die Aussage "Jeder Servicezähler ist offen" ist universell, so dass ein einziger geschlossener Zähler ihn falsch macht. Die Aussage "Es gibt einen offenen Dienstzähler" ist existenziell, so dass ein einziger offener Dienstzähler sie wahr macht.
:::

:::osservazione{#alcuni-in-senso-logico titolo="„Einige“ bedeutet mindestens eines"}
In der Logik bedeutet "einige" *mindestens eins, möglicherweise alle*. Die Aussage "Einige Mitarbeiter sprechen Englisch" ist wahr, wenn nur ein Mitarbeiter Englisch spricht, und es ist auch wahr, wenn sie alle es tun. In der Alltagssprache bedeutet jemand, der "einige" sagt, oft "einige tun das und andere nicht". In Testfragen vermittelt die Aussage diese zusätzlichen Informationen nicht. Daher "besteht zumindest ein Mitarbeiter aus Englisch" aus "Einige Mitarbeiter sprechen Englisch", während "Einige Mitarbeiter nicht Englisch" nicht sprechen.
:::

:::osservazione{#categorie-non-vuote titolo="Kategorien mit mindestens einem Element"}
Das traditionelle Quadrat der Opposition geht davon aus, dass die Kategorie der Subjekte mindestens ein Mitglied hat. In Fragen, die leere Kategorien zulassen, wird die Benennung einer Kategorie nicht festgestellt, dass sie ein Mitglied hat. Zum Beispiel folgt "Einige Nachtschicht-Offiziere haben einen Führerschein" aus "Alle Nachtschicht-Offiziere haben einen Führerschein", wenn mindestens ein Offizier arbeitet, dass Schicht. Die Frage kann die erforderlichen Informationen explizit angeben, zum Beispiel indem sie sagt: "Es sind $12$ Bücher im Regal."
:::

## Die vier Aussageformen

:::definizione{#forma-universale-affermativa titolo="Alle A sind B"}
Die Aussage "Alle $A$ sind $B$" besagt, dass jedes Mitglied der Kategorie $A$ auch zur Kategorie $B$ gehört. In einem Venn-Diagramm liegt der Kreis für $A$ innerhalb des Kreises für $B$. Die Erklärung sagt nichts über die Mitglieder von $B$ außerhalb $A$, so "Alle Mitglieder der Carabinieri haben eine medizinische Untersuchung bestanden" bedeutet nicht, dass jeder, der eine medizinische Untersuchung bestanden hat, ist ein Mitglied der Carabinieri.

::venn{tipo="incluso" zone="a,ab" nomi="B,A" titolo="Alle $A$ sind $B$. Nur die farbigen Bereiche können Elemente enthalten. Der Teil von $A$ außerhalb von $B$ ist leer"}

:::

:::definizione{#forma-universale-negativa titolo="Kein A ist B"}
Die Aussage "No $A$ is $B$" besagt, dass kein Mitglied zu beiden Kategorien gehört. Die beiden Kreise sind voneinander getrennt. Die Aussage funktioniert in beide Richtungen, so "kein Arzt in der Abteilung ist ein Bewohner" und "kein Bewohner ist ein Arzt in der Abteilung" sagen die gleiche Sache.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" titolo="Kein $A$ ist $B$. Die beiden Kategorien haben keine gemeinsamen Elemente"}

:::

:::definizione{#forma-particolare-affermativa titolo="Einige A sind B"}
Der Satz "Einige $A$ sind $B$" besagt, dass mindestens ein Element sowohl $A$ als auch $B$ gehört. In dem Diagramm wird das Symbol $\times$ als gemeinsame Zone bezeichnet, die sicherlich mindestens ein Element enthält; die übrigen Bereiche können entweder voll oder leer sein. Auch dieser Satz wird in den beiden Versen gelesen, so dass "einige Touristen sind Franzosen" gleichbedeutend mit "einige Franzosen sind Touristen," weil beide behaupten, dass es einen französischen Touristen gibt.

::venn{zone="a,ab,b" nomi="A,B" elementi="ab:×" titolo="Einige $A$ sind $B$. Das Zeichen $\times$ zeigt an, dass der gemeinsame Bereich mindestens ein Element enthält"}

:::

:::definizione{#forma-particolare-negativa titolo="Einige A sind keine B"}
Der Satz "Einige $A$ sind nicht $B$," besagt, dass mindestens ein Element von $A$ nicht bei $B$ liegt. Das Symbol $\times$ geht in den Teil von $A$ außen bei $B$. Im Gegensatz zu "Keine $A$ ist $B$" und "einige $A$ sind $B$" kann dieser Satz nicht stürzen. Der Satz "Einige Absolventen sind keine Führungskräfte" kann in einem Büro, in dem alle Führungskräfte diplomiert sind, wahr sein, so dass sie nicht folgen "Einige Führungskräfte sind keine Absolventen."

::venn{zone="a,ab,b" nomi="A,B" elementi="a:×" titolo="Einige $A$ sind keine $B$. Mindestens ein Element von $A$ liegt außerhalb von $B$"}

:::

:::osservazione{#frasi-equivalenti titolo="Äquivalente Aussagen in Testfragen"}
Zwei Aussagen sind **äquivalent**, wenn sie in genau den gleichen Situationen wahr sind. Prüfungshinweise und Prüfungsfragen verwenden für die vier Formulare viele unterschiedliche Formulierungen.

| Quizformulierung | Form |
| --- | --- |
| Jede $A$ ist $B$; wer ist $A$ ist $B$; nur $B$ sind $A$ | Alle $A$ sind $B$ |
| Keine $A$ ist $B$; keine $B$ ist $A$; es gibt keinen $A$, der $B$ ist | Keine $A$ ist $B$ |
| Mindestens ein $A$ ist $B$; es gibt eine $A$, die ist $B$; einige $B$ sind $A$ | Einige $A$ sind $B$ |
| Nicht alle $A$ sind $B$; mindestens $A$ nicht $B$ | Einige $A$ sind nicht $B$ |

Die Aussage "Nur Mitarbeiter mit fünf Jahren Dienst können eine Übertragung beantragen" bedeutet, dass jeder, der eine Übertragung beantragen kann, ein Mitarbeiter mit fünf Jahren Dienst sein muss. Die "nur" wird in diesem Zusammenhang ausführlich auf die notwendigen und hinreichenden Bedingungen eingegangen.
:::

## Negation quantifizierter Aussagen

:::teorema{#negazione-quantificatori titolo="Negation der vier Aussageformen"}
Die **Negation** einer Aussage ist genau dann wahr, wenn die ursprüngliche Aussage falsch ist. Die vier Formen haben die folgenden Negationen:

| Satz | Negation |
| --- | --- |
| Alle $A$ sind $B$ | Einige $A$ sind nicht $B$ (mindestens $A$ nicht $B$) |
| Einige $A$ sind nicht $B$ | Alle $A$ sind $B$ |
| Keine $A$ ist $B$ | Einige $A$ sind $B$ (mindestens $A$ ist $B$) |
| Einige $A$ sind $B$ | Keine $A$ ist $B$ |

Die Regel gilt, weil ein universeller Satz falsch wird, sobald nur ein Element gefunden wird, das ihn nicht respektiert. Um die Fälschung "Alle Türen sind offen" zu machen, reicht eine geschlossene Tür, also ist die Negation "zumindest eine Tür ist nicht geöffnet." Ebenso "Kein Kandidat kam spät" ist falsch, sobald ein Kandidat zu spät kam.
:::

:::attenzione
Die Verneinung von „Alle $A$ sind $B$“ lautet *nicht* „Kein $A$ ist $B$“. In einem Büro mit $10$ Beschäftigten, von denen $7$ einen Hochschulabschluss haben, sind die Aussagen „Alle Beschäftigten haben einen Hochschulabschluss“ und „Niemand hat einen Hochschulabschluss“ beide falsch. Daher kann die zweite Aussage keine Verneinung der ersten sein. Die richtige Verneinung lautet „Mindestens eine beschäftigte Person hat keinen Hochschulabschluss“. Diese Aussage ist in dem Büro wahr.
:::

:::esempio{titolo="Negation bei einer zusammengesetzten Eigenschaft"}
Der Satz "Jeder zugelassene Kandidat hat sowohl den schriftlichen als auch den mündlichen Test bestanden" ist universal, so dass seine Ablehnung besagt, dass es einen zugelassenen Bewerber gibt, der *nicht* Er hat beide Tests bestanden. In den Gesetzen von De Morgan, die im Zusammenhang mit dem Thema "Verbindungen" behandelt werden, heißt es "nicht (schriftlich und mündlich) " oder "nicht schriftlich" oder "nicht mündlich" mit "oder" inklusive. Die Negation ist daher "zumindest ein zugelassener Kandidat hat die schriftliche Prüfung nicht bestanden oder die mündliche Prüfung nicht bestanden."
:::

## Das logische Quadrat

:::definizione{#quadrato-logico titolo="Kontradiktorische, konträre und subkonträre Aussagen"}
Der **Quadrat des Einspruchs** klassifiziert Paar von Aussagen, die aus den vier Formen mit den gleichen $A$ und $B$ gezogen werden, je nachdem, ob die beiden Aussagen wahr oder beide falsch sein können. Die Tabellen für das Quadrat gehen davon aus, dass die Betreffkategorie $A$ mindestens ein Mitglied hat.

- Zwei Aussagen sind **widersprüchlich**, wenn sie weder wahr noch falsch sein können, das heißt, wenn einer die Negation des anderen ist.
- Zwei Aussagen sind **gegen**, wenn sie nicht beide wahr sein können, aber beide falsch sein können.
- Zwei Aussagen sind **subcontrary**, wenn sie beide wahr sein können, aber nicht beide falsch sein können.

| Paar | Beziehung | beide wahr | beide falsch |
| --- | --- | --- | --- |
| Alle $A$ sind $B$ / Einige $A$ sind nicht $B$ | kontradiktorische Aussagen | nein | nein |
| Keine $A$ ist $B$ / Einige $A$ sind $B$ | kontradiktorische Aussagen | nein | nein |
| Alle $A$ sind $B$ / Keine $A$ ist $B$ | konträre Aussagen | nein | ja |
| Einige $A$ sind $B$ / Einige $A$ sind nicht $B$ | subkonträre Aussagen | ja | nein |

Die Aussagen "Alle Züge sind pünktlich" und "Kein Zug ist pünktlich" sind gegenteilig, weil beide falsch an einem Tag sind, an dem einige Züge pünktlich sind und andere nicht. Die Aussagen "Einige Züge sind pünktlich" und "Einige Züge sind nicht pünktlich" sind subkontral, weil beides an einem Tag, an dem einige Züge pünktlich sind und andere nicht, und sie können nicht beide falsch sein, weil jeder Zug entweder ist oder nicht pünktlich ist.
:::

:::teorema{#vero-e-falso-nel-quadrato titolo="Was aus der Wahrheit oder Falschheit einer Aussageform folgt"}
Wenn eine der vier Formen bekanntermaßen wahr oder falsch ist, gibt die Tabelle die Wahrheitswerte der anderen drei an. Das Symbol? bedeutet, dass der Wahrheitswert unbestimmt ist.

| Datum | Alle $A$ sind $B$ | Keine $A$ ist $B$ | Einige $A$ sind $B$ | Einige $A$ sind nicht $B$ |
| --- | --- | --- | --- | --- |
| "Alle $A$ sind $B$" | W | F | W | F |
| Falsch "Alle $A$ sind $B$" | F | ? | ? | W |
| Wahr "Keine $A$ ist $B$" | F | W | F | W |
| Falsch "Keine $A$ ist $B$" | ? | F | W | ? |
| wahr "Einige $A$ sind $B$" | ? | F | W | ? |
| falsch "Einige $A$ sind $B$" | F | W | F | W |
| Wahr "Einige $A$ sind nicht $B$" | F | ? | ? | W |
| falsch "Einige $A$ sind nicht $B$" | W | F | W | F |

Jede Reihe folgt aus den Beziehungen im Quadrat der Opposition und der Konvention, dass $A$ mindestens ein Mitglied hat. Wenn "alle $A$ sind $B$" wahr ist, dann ist jedes Element von $A$ auch in $B$; da $A$ mindestens ein Element hat, ist "einige $A$ sind $B$" wahr; der Satz "einige $A$ sind $B$" heißt **subalterna** von "Alle $A$ sind $B$." Wenn stattdessen "einige $A$ sind $B$" ist wahr, können die anderen Elemente von $A$ innen oder außerhalb von $B$ bleiben, und deshalb die erste und letzte Zeile Box enthalten?.
:::

## Der Syllogismus

:::definizione{#sillogismo titolo="Syllogismus"}
Eine **Syllogismus** ist eine Argumentation, die aus zwei quantifizierten Sätzen besteht, die **Prämissen**, und einen dritten Satz, **Schlussfolgerung**. Die Prämissen teilen eine Kategorie, den **Mittelbegriff**, der in der Schlussfolgerung nicht vorkommt. Im Syllogismus

- Alle Inspektoren sind Beamte;
- alle Beamten haben eine Wettbewerbsprüfung bestanden;
- Daher haben alle Inspektoren eine Wettbewerbsprüfung bestanden,

Der mittlere Begriff ist "Beamte", und die Schlussfolgerung verbindet die beiden übrigen Kategorien "Inspektoren" und "Menschen, die eine Wettbewerbsprüfung bestanden haben".
:::

:::definizione{#sillogismo-valido titolo="Gültiger Syllogismus"}
Ein Syllogismus ist **gültig**, wenn seine Schlussfolgerung in *jeder* Situation, in der die Voraussetzungen wahr sind, wahr ist. In einem gültigen Syllogismus gibt es also keine Situation mit wahren Prämissen und einer falschen Schlussfolgerung. Ein ungültiger Syllogismus räumt mindestens eine solche Situation ein, die als **Gegenbeispiel** bezeichnet wird.

Testfragen stellen, welche Schlussfolgerung "notwendigerweise" aus den Prämissen folgt, also welche Schlussfolgerung den Syllogismus gültig macht. Die Wahrheit der Prämissen in der realen Welt ist irrelevant, weil wir sie als wahr akzeptieren und nur überprüfen, was folgt. Der Syllogismus "Alle Katzen können schwimmen; Fufi ist eine Katze; daher kann Fufi schwimmen" ist auch dann gültig, wenn die erste Prämisse falsch ist.
:::

## Gültige Syllogismen

:::teorema{#schemi-validi titolo="Häufige gültige Schlussmuster"}
Die folgenden Syllogismen gelten für jede Wahl der Kategorien $A$, $B$ und $C$; die mittlere Frist beträgt $B$.

| Erstes | zweite Prämisse | Schlussfolgerung |
| --- | --- | --- |
| Alle $A$ sind $B$ | Alle $B$ sind $C$ | Alle $A$ sind $C$ |
| Alle $A$ sind $B$ | Keine $B$ ist $C$ | Keine $A$ ist $C$ |
| Einige $A$ sind $B$ | Alle $B$ sind $C$ | Einige $A$ sind $C$ |
| Einige $A$ sind $B$ | Keine $B$ ist $C$ | Einige $A$ sind nicht $C$ |
| Alle $B$ sind $A$ | Einige $B$ sind $C$ | Einige $A$ sind $C$ |

Die erste Form ist gültig, weil, wenn der Kreis für $A$ in dem für $B$ liegt und der Kreis für $B$ darin liegt, dass für $C$, dann liegt der Kreis für $A$ in dem für $C$. Die zweite ist gültig, weil $A$ innerhalb von $B$ liegt und $B$ keine Mitglieder mit $C$ hat, also $A$ auch keine Mitglieder mit $C$. In den letzten drei Formen, betrachten das Mitglied, dessen Existenz durch die Prämisse garantiert ist, die "einige" enthält. Die Prämissen sagen uns, zu welchen Kategorien es gehört.

::venn{tipo="tre" zone="abc,bc,c" nomi="A,B,C" titolo="Alle $A$ sind $B$ und alle $B$ sind $C$. Der einzige Bereich von $A$, der Elemente enthalten kann, liegt innerhalb von $C$"}

::venn{tipo="tre" zone="ab,b,c" nomi="A,B,C" titolo="Alle $A$ sind $B$ und kein $B$ ist $C$. Der einzige Bereich von $A$, der Elemente enthalten kann, liegt außerhalb von $C$"}

:::

:::esempio{titolo="Eine Prämisse mit „einige“"}
Von den Prämissen "einige Mitarbeiter des Registers sind in der Gewerkschaft registriert" und "alle Mitglieder der Gewerkschaft erhalten den Newsletter" folgt "einige Mitarbeiter des Registers erhalten den Newsletter." Es gibt nämlich einen Mitarbeiter des Gewerkschaftsregisters; da er bei der Gewerkschaft angemeldet ist, erhält er den Newsletter. Dieser Mitarbeiter ist also ein Mitarbeiter des Buchhalters, der den Newsletter erhält. Es folgt nicht "Alle Mitarbeiter des Registers erhalten den Newsletter," weil fraktionslose Mitarbeiter ihn möglicherweise nicht erhalten.

::venn{tipo="tre" zone="a,ac,abc,bc,c" nomi="anagr.,sind.,newsletter" elementi="abc:×" titolo="Der Bereich der Gewerkschaftsmitglieder ohne Newsletter ist leer. Der gewerkschaftlich organisierte Beschäftigte $\times$ liegt daher im gemeinsamen Bereich aller drei Kategorien"}

:::

:::teorema{#sillogismi-con-un-individuo titolo="Syllogismen mit einer Person"}
Wenn eine Prämisse eine einzelne Person betrifft, sind die folgenden beiden Formulare gültig.

- Wenn alle $A$ $B$ sind und Anna $A$ ist, dann ist Anna $B$.
- Wenn alle $A$ $B$ sind und Anna keine $B$ ist, dann ist Anna keine $A$.

Die zweite Form ist gültig, weil Anna, wenn sie ein $A$ wäre, sie wäre auch eine $B$ durch die erste Prämisse. So folgt „Paolo nicht in der Vertriebsabteilung" aus „Alle Vertriebsmitarbeiter haben ein Firmenauto" und „Paolo hat kein Firmenauto." Gleiches gilt für eine negative Prämisse. Wenn kein Clubmitglied ein Minderjähriger ist und Giulia ein Minderjähriger ist, dann ist Giulia kein Mitglied.
:::

## Überprüfung mit Diagrammen und Gegenbeispielen

:::definizione{#diagramma-delle-premesse titolo="Diagramm der Prämissen"}
Um einen Syllogismus zu überprüfen, ziehen Sie drei einander schneidende Kreise, einen für jede Kategorie, und lesen Sie die Prämissen eins nach dem anderen.

- Eine Prämisse mit "alle" oder "keine" sagt, welche Bereiche *leer* sind. "Alle $A$ sind $B$" leert die $A$-Gebiete außerhalb von $B$; "Keine $A$ ist $B$" leert die gemeinsamen $A$- und $B$-Gebiete.
- Eine Prämisse, die "einige" enthält, garantiert *mindestens ein* Mitglied. Nach der Identifizierung der Regionen, die die universellen Prämissen leer machen, stellen Sie eine $\times$ in der Region, die dieses Mitglied enthalten muss. Wenn zwei Regionen möglich sind, legen Sie die Markierung auf ihre gemeinsame Grenze, um zu zeigen, dass mindestens eine von ihnen das Mitglied enthält.

Die leeren Stellen bleiben in den Abbildungen weiß und die anderen sind farbig. Die Schlussfolgerung folgt notwendigerweise, wenn sie bereits in das Diagramm geschrieben ist. Für "Alle $A$ sind $C$" muss jeder farbige Bereich von $A$ $C$ innen sein, und für "einige $A$ sind $C$" muss ein $\times$ innen $A$ und innen $C$ sein. Die Methode funktioniert, weil das Diagramm alle Situationen zeigt, die mit den Voraussetzungen kompatibel sind.
:::

:::osservazione{#controesempio titolo="Suche nach einem Gegenbeispiel"}
Um eine Schlussfolgerung auszuschließen, genügt eine konkrete Situation, in der die Voraussetzungen wahr sind und die Schlussfolgerung falsch ist. Unter den Voraussetzungen "Alle Katzen sind Säugetiere" und "Alle Hunde sind Säugetiere" ist die Schlussfolgerung "Alle Katzen sind Hunde" in der realen Welt falsch, während die Voraussetzungen wahr sind; so ist das Schema "Alle $A$ sind $B$, alle $C$ sind $B$, also sind alle $A$ sind $C$" **nicht gültig**. Ein Gegenbeispiel ist die Ersetzung der Kategorien der Quiz-Kategorien, deren Situation bekannt ist, wie Tiere, Zahlen oder Städte.

::venn{tipo="tre" zone="ac,bc,c" nomi="gatti,cani,mammiferi" titolo="Gegenbeispiel mit Katzen und Hunden. Beide Gruppen gehören zu den Säugetieren und haben keine gemeinsamen Elemente"}

:::

:::osservazione{#schemi-non-validi titolo="Häufige ungültige Schlussmuster"}
Die folgenden Formulare erscheinen häufig in Testfragen. Jeder hat ein Gegenbeispiel, so dass die angegebene Schlussfolgerung nicht aus den Prämissen folgt.

- **Nicht verteiltes Medium**: aus "Alle $A$ sind $B$" und "Alle $C$ sind $B$" folgt nicht "Alle $A$ sind $C$." Das Gegenbeispiel ist das von Katzen, Hunden und Säugetieren.
- **Zwei besondere Prämissen**: aus "einige $A$ sind $B$" und "einige $B$ sind $C$" folgt nicht "einige $A$ sind $C$." Einige gerade Zahlen sind mehrere von $3$ und einige von $3$ Vielfachen sind ungerade, aber keine gerade Zahl ist ungerade.
- **Zwei negative Annahmen**: aus "Keine $A$ ist $B$" und "Keine $B$ ist $C$" folgt nicht "Keine $A$ ist $C$." Keine Katze ist ein Fisch und kein Fisch ist ein Säugetier, aber alle Katzen sind Säugetiere.
- **Erklärter Nachfolger**: "Alle $A$ sind $B$" und "Luka ist ein $B$" folgt nicht "Luka ist ein $A$." Alle Ärzte sind Absolventen und Luca ist diplomiert, aber Luca kann Ingenieur sein.
- **Vorheriger verweigert**: "Alle $A$ sind $B$" und "Marco ist kein $A$" folgt nicht "Marco ist kein $B$." Alle Mitglieder des Clubs zahlen eine Gebühr und Marco ist kein Partner, aber Marco kann den Anteil für die Gäste zahlen.

Die letzten beiden Fehler erscheinen auch im Thema über notwendige und hinreichende Bedingungen, wo "Alle $A$ sind $B$" der Implikation entspricht "wenn jemand ein $A$ ist, dann sind sie eine $B$."
:::

:::esempio{titolo="Eine Schlussfolgerung, die sich nicht ableiten lässt"}
"Alle Angestellten im ersten Stock haben Abschlüsse" und "Alle Teilzeitbeschäftigten haben Abschlüsse" implizieren nicht "Einige Mitarbeiter im ersten Stock arbeiten Teilzeit." Im Diagramm ist die Region, die allen drei Kreisen gemeinsam ist, gefärbt, so dass sie Mitglieder enthalten kann. Im Diagramm ist der gemeinsame Bereich der drei Kreise farbig, so dass er Elemente enthalten kann; da keine Prämisse setzt es ein $\times$, kann es auch leer sein. Ein Büro, in dem das Personal im ersten Stock alle Vollzeit arbeiten kann die Prämissen wahr machen und die Schlussfolgerung falsch.

::venn{tipo="tre" zone="ab,abc,bc,b" nomi="1° p.,laureati,part-time" titolo="Die Bereiche der Beschäftigten im ersten Stock und der Teilzeitkräfte außerhalb der Hochschulabsolventen sind leer. Der gemeinsame Bereich aller drei Kategorien kann Elemente enthalten oder leer sein"}

:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Strategien für Multiple-Choice-Fragen"}
Ein paar wiederkehrende Schritte helfen, Fragen über Quantifikatoren schnell zu beantworten.

- **Die Prämissen in vier Formen umschreiben**: "nur $B$ sind $A$" wird "Alle $A$ sind $B$" und "nicht alle" wird "Einige... nicht." Nach der Übersetzung erkennt man das Schema.
- **Nelgen Sie mit der Tabelle**: Die Ablehnung eines Satzes mit "alle" enthält "mindestens einen... nicht" und die Negation eines Ja-Symbols mit "einigen" enthält "keine." Optionen, die "alle" mit "keine" leugnen, werden sofort verworfen.
- **Zeichnen Sie drei Randkreise**: Sie räumen die Bereiche aus, die durch "alle" und "keine" gekennzeichnet sind, und dann kreuzen Sie $\times$ für "einige." Jede Option wird mit dem Design verglichen.
- **Suchen Sie nach einem Gegenbeispiel für jede Option**: Eine Option, die in einer Situation falsch ist, die mit den Voraussetzungen vereinbar ist, folgt nicht unbedingt und wird gelöscht. Es genügt, Familiengruppen wie Tiere oder Zahlen zu haben.
- **Überprüfen Sie die Richtung**. "Alle $A$ sind $B$" kann nicht umgekehrt werden, um "Alle $B$ sind $A$" zu geben, während "No $A$ ist $B$" und "Cirka $A$ sind $B$" in beide Richtungen arbeiten.

Aus zwei besonderen oder zwei negativen Gründen folgt kein Satz, der die beiden externen Kategorien miteinander verbindet, also ist die richtige Antwort in diesen Fällen eine Option wie "keine der vorgeschlagenen Schlussfolgerungen," wenn sie zu den Angeboten gehört. In Fragen, "die nicht wahr sein können," wird die widersprüchliche Option mit einer guten Schlussfolgerung gesucht.
:::
