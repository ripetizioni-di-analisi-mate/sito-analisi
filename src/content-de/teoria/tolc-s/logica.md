---
titolo: "Logisches Denken und Problemlösen"
sommario: "Aussagen, Bedingungen, Quantoren, Mengen, Einschränkungen und Verfahren mit Beispielen, Abbildungen und Überprüfung der Schlussfolgerungen."
---

## Aussagen und Wahrheitswerte

:::definizione{#enunciati titolo="Aussagen und Prämissen"}
Eine **Aussage** ist ein Satz, von dem sich sagen lässt, ob er wahr oder falsch ist. „Der Code hat vier Ziffern“ ist eine Aussage, denn ein Blick auf den Code zeigt, ob der Satz zutrifft. „Gib den Code ein“ ist eine Aufforderung. Da es keinen Sinn ergibt, nach dem Wahrheitsgehalt einer Aufforderung zu fragen, ist sie keine Aussage. Wahr und falsch heißen **Wahrheitswerte**.

Jede Aussage wird durch einen Großbuchstaben gekennzeichnet, z. B. $P$ = "der Code enthält vier Ziffern". Innerhalb eines Arguments bezeichnet derselbe Buchstabe immer dieselbe Aussage.

Die **Gelände** sind die Informationen, die die Frage als wahr gibt. Eine Schlussfolgerung **folgt** von den Räumlichkeiten, wenn es in jeder Situation, in der die Räumlichkeiten wahr sind, wahr ist. Nur die in der Frage stehenden Räumlichkeiten zählen. Wenn der Text besagt, dass alle Elektrofahrzeuge im Depot rot sind, dann sind sie es in dieser Frage, obwohl es Elektrofahrzeuge anderer Farben anderswo gibt.
:::

:::esempio{titolo="Eine mögliche und eine notwendige Schlussfolgerung"}
Die Räumlichkeiten sind "alle nummerierten Muster sind katalogisiert" und "Sample $a$ ist katalogisiert". Die Frage ist, ob $a$ nummeriert ist.

Die erste Prämisse besagt, dass jede Probe mit einer Zahl im Katalog steht und nichts über Proben ohne Zahl sagt. Es gibt also zwei Situationen, in denen beide Voraussetzungen wahr sind.

- Sample $a$ ist katalogisiert und nummeriert.
- Sample $a$ ist katalogisiert und hat keine Zahl.

Die Räumlichkeiten erlauben keine Wahl, so dass die Nummerierung von $a$ **unbestimmt** ist. Wenn stattdessen die zweite Prämisse "$a$ ist nummeriert" wäre, würde die erste auf $a$ gelten und "$a$ ist katalogisiert" wäre eine **notwendige** Schlussfolgerung, das heißt, eine, die von den Räumlichkeiten folgt.

Ein **Gegenbeispiel** ist eine Situation, in der die Voraussetzungen wahr sind und die vorgeschlagene Schlussfolgerung falsch ist. Die zweite Situation in der Liste ist ein Gegenbeispiel zum Schluss "$a$ ist nummeriert". Ein Gegenbeispiel reicht aus, um eine Schlussfolgerung abzulehnen.
:::

:::osservazione
Fragen stellen drei verschiedene Dinge über die gleichen Räumlichkeiten.

- "Kann wahr sein" fragt nach mindestens einer Situation, unter denen, wo die Räumlichkeiten wahr sind, wo der Satz wahr ist.
- "Muss wahr sein" fordert, dass der Satz in all diesen Situationen wahr ist.
- "Ist unmöglich" fordert, dass der Satz in all diesen Situationen falsch ist.

Im Beispiel der Proben kann "$a$ nummeriert" wahr sein, weil es in der ersten Situation wahr ist, und es muss nicht wahr sein, weil es falsch in der zweiten ist.
:::

## Junktoren und Negationen

:::definizione{#connettivi titolo="Konjunktion und Disjunktion"}
Ein **Connectiv** ist ein Wort, wie "nicht," "und" oder "oder," das aus einem oder zwei Aussagen ein neues bildet. Let $P$ = "Luca hat das Ticket" und $Q$ = "Luca hat das Dokument".

- Die **Negation** "Luca hat das Ticket nicht" steht geschrieben $\neg P$ und liest "nicht $P$". Es ist wahr, wenn $P$ falsch und falsch ist, wenn $P$ wahr ist.
- Die **Konjunktion**"Luca hat das Ticket *und* das Dokument" steht geschrieben $P\land Q$ und lautet "$P$ und $Q$". Es ist wahr, wenn beide Aussagen wahr sind.
- Die **Disjunktion**"Luca hat das Ticket *oder* das Dokument" steht geschrieben $P\lor Q$ und lautet "$P$ oder $Q$". Es ist wahr, wenn mindestens eine der beiden Aussagen wahr ist, auch wenn beides sind, weshalb sie *inclusive* genannt wird.

Ein **Tafel der Wahrheit** listet, eine pro Zeile, alle Kombinationen von echten (V) und falschen (F) Aussagen der Ausgangs, mit dem Wert des zusammengesetzten Exponats.

| $P$ | $Q$ | $P\land Q$ | $P\lor Q$ |
| --- | --- | --- | --- |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

In der zweiten Reihe hat Luca das Ticket und hat das Dokument nicht, so dass die Konjunktion falsch ist und die Disjunktion wahr ist.

"Luca hat genau eines der beiden Dinge" erfordert mindestens eine Aussage, um wahr zu sein und nicht beides. Es ist geschrieben $(P\lor Q)\land\neg(P\land Q)$ und ist wahr in der zweiten und dritten Reihe. In den Fragen dieses Kapitels hat ein unqualifiziertes "oder" die integrale Bedeutung.
:::

::::teorema{#de-morgan titolo="De Morgan’sche Gesetze"}
De Morgans Gesetze sagen, wie man einen Satz negiert, der mit "und" oder "oder" gebaut wurde.

- "Es stimmt nicht, dass Luca das Ticket und das Dokument hat" bedeutet, dass zumindest eines fehlt, das heißt, Luca hat das Ticket nicht oder das Dokument nicht.
- "Es stimmt nicht, dass Luca das Ticket oder das Dokument hat" bedeutet, dass beide fehlen, das heißt, Luca hat das Ticket nicht und das Dokument nicht.

In Symbolen, für alle Angaben $P$ und $Q$,
$$
\neg(P\land Q)\iff(\neg P)\lor(\neg Q),
$$
$$
\neg(P\lor Q)\iff(\neg P)\land(\neg Q).
$$
Das Symbol $\iff$ wird als "gleichwertig" gelesen und zeigt an, dass die beiden Ausdrücke in jeder Zeile der Tabelle den gleichen Wahrheitswert haben.

:::dimostrazione
Die Konjunktion $P\land Q$ ist in der zweiten, dritten und vierten Zeile der Tabelle falsch, d. h. in den Zeilen, in denen mindestens eine von $P$ und $Q$ falsch ist. Dies sind die gleichen Zeilen, in denen $\neg P$ oder $\neg Q$ wahr ist, so dass die erste Äquivalenz gilt. Die Disjunction $P\lor Q$ ist nur in der vierten Reihe falsch, was die einzige ist, wo $\neg P$ und $\neg Q$ sind beide wahr, so dass die zweite hält.
:::
::::

:::esempio{titolo="Voraussetzungen für einen Antrag"}
Eine Anfrage ist genau dann vollständig, wenn sie eine Signatur und mindestens ein Kontakt-Details, Telefon oder E-Mail hat. Mit $F$ = "es gibt eine Signatur", $T$ = "es gibt eine Telefonnummer" und $E$ = "es gibt eine E-Mail", ist die Anfrage vollständig, wenn $F\land(T\lor E)$ wahr ist. Es ist unvollständig, wenn die Negation wahr ist, die mit De Morgans beiden Gesetzen gefunden wird, zuerst auf $\land$ und dann auf $\lor$ angewendet wird.
$$
\neg\bigl(F\land(T\lor E)\bigr)
\iff \neg F\lor\neg(T\lor E)
\iff \neg F\lor(\neg T\land\neg E).
$$
Die Anfrage ist daher unvollständig, wenn die Signatur fehlt, oder wenn Telefon und E-Mail fehlen. Eine Anfrage mit Unterschrift und ohne Kontaktdaten ist somit unvollständig.
:::

## Implikationen und Bedingungen

:::definizione{#implicazione titolo="Implikation"}
Eine**Implikation** ist ein Satz der Form "wenn..., dann...". Ein Elternteil verspricht seinem Kind: "Wenn du die Prüfung bestanden hast, schenke ich dir ein Fahrrad." Mit $P$ = "das Kind übertrifft die Prüfung" und $Q$ = "das Elternteil schenkt das Fahrrad" wird das Versprechen $P\Rightarrow Q$ geschrieben und es heißt "wenn $P$, dann $Q$" oder "$P$ impliziert $Q$." Der $P$-Befehl heißt **vorheriger**und der $Q$-Befehl**folgend**.

Die Implikation ist falsch, wenn die Verheißung gebrochen und in allen anderen Fällen wahr ist.

| $P$ | $Q$ | $P\Rightarrow Q$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

- Erste Reihe. Das Kind besteht die Prüfung und erhält das Fahrrad. Das Versprechen wird gehalten, also ist die Implikation wahr.
- Zweite Reihe. Das Kind besteht die Prüfung und erhält das Fahrrad nicht. Das Versprechen ist gebrochen, also ist die Implikation falsch.
- Dritte Reihe. Das Kind besteht nicht die Prüfung und erhält das Fahrrad trotzdem. Die Eltern hatten gesagt, was passieren würde, wenn die Prüfung bestanden und nichts über den gegenteiligen Fall, so dass das Versprechen nicht gebrochen und die Implikation ist wahr.
- Vierte Reihe. Das Kind besteht nicht die Prüfung und erhält das Fahrrad nicht. Auch hier ist das Versprechen nicht gebrochen, so dass die Implikation wahr ist.

Die Implikation ist daher nur in einem Fall falsch, mit $P$ wahr und $Q$ falsch, und es ist wahr, wenn der Vorfahr falsch ist, was auch immer $Q$ ist. Ebenso wird die Regel "wenn der Sensor Rauch erkennt, sendet er eine Warnung" nur gebrochen, wenn der Sensor Rauch erkennt und keine Warnung gesendet wird.

Die Implikation ist genau in den Zeilen wahr, wo $P$ falsch ist oder $Q$ wahr ist, also entspricht $P\Rightarrow Q$ $\neg P\lor Q$. Seine Negation ist nur in der zweiten Reihe wahr, also entspricht es $P\land\neg Q$, d.h. "das Kind hat die Prüfung bestanden und das Fahrrad nicht bekommen".
:::

::::teorema{#contrapposta titolo="Kontraposition und Schlussfolgerung"}
Aus der Regel "wenn es regnet, ist der Hof nass" folgt, dass, wenn der Hof nicht nass ist, es nicht regnet, weil mit Regen der Hof nass wäre. Der Satz "wenn der Hof nicht nass ist, regnet es nicht" ist der **Kontrapositiv** der Regel. Sie wird durch Tausch der beiden Aussagen und durch Negierung beider Aussagen gewonnen.

In Symbolen entspricht die Implikation $P\Rightarrow Q$ ihrem Kontrapositiv $\neg Q\Rightarrow\neg P$. Eine wahre Implikation gibt zwei Abzüge.

- Von $P\Rightarrow Q$ und $P$ bekommen wir $Q$. Es regnet, der Hof ist nass.
- Von $P\Rightarrow Q$ und $\neg Q$ bekommen wir $\neg P$. Der Hof ist nicht nass, so dass es nicht regnet.

:::dimostrazione
Die Implikation $P\Rightarrow Q$ ist nur dann falsch, wenn $P$ wahr ist und $Q$ falsch ist. Das Kontrapositiv ist nur dann falsch, wenn sein Vorherseher $\neg Q$ wahr ist und seine Folge $\neg P$ falsch ist, das heißt, im gleichen Fall. Die beiden Implikationen haben daher in jeder Zeile der Tabelle den gleichen Wert.

Wenn $P\Rightarrow Q$ und $P$ wahr sind, dann ist $Q$ wahr, denn mit $Q$ falsch wäre die Implikation falsch. Aus demselben Grund ist $P\Rightarrow Q$ wahr und $Q$ falsch, dann $P$ falsch.
:::
::::

:::definizione{#necessario-sufficiente titolo="Notwendige und hinreichende Bedingungen"}
Der Satz "wenn eine Person in Rom geboren wurde, diese Person wurde in Italien geboren" ist eine wahre Implikation.

- In Rom geboren zu werden ist eine **ausreichende** Bedingung für die Geburt in Italien, weil zu wissen, dass eine Person in Rom geboren wurde, genügt, um zu schließen, dass die Person in Italien geboren wurde.
- In Italien geboren zu werden ist eine **notwendige** Bedingung für die Geburt in Rom, weil niemand, der nicht in Italien geboren wurde, nicht in Rom geboren wurde. Der Zustand ist nicht ausreichend, da eine Person in Mailand geboren wurde in Italien geboren und nicht in Rom.

Im Allgemeinen, wenn $P\Rightarrow Q$ wahr ist, ist $P$ für $Q$ und $Q$ für $P$ notwendig.

- "Der Ausweis reicht, um reinzukommen" bedeutet "$\Rightarrow$ Eintrittskarte." Die Marke ist eine ausreichende Bedingung, das heißt, wer immer die Marke hat, tritt ein.
- "Eintritt ist nur erlaubt, wenn ein Abzeichen gehalten wird" ist Eintrag $\Rightarrow$ Abzeichen. Die Marke ist eine notwendige Bedingung, das heißt, wer die Marke betreten hat. Der Satz wird nur von einer Person widersprochen, die ohne Abzeichen eintritt, während eine Person mit dem Abzeichen, die draußen bleibt, es wahr lässt.
- "Eintritt ist erlaubt, wenn und nur, wenn ein Abzeichen gehalten wird", behauptet beide Implikationen und ist schriftlicher Eintrag $\iff$ Abzeichen. Die Plakette ist eine notwendige und ausreichende Bedingung, und hier wird das Symbol $\iff$ "wenn und nur wenn" gelesen.

Ein Satz mit "außer" ist eine Implikation, die vor dem Fehlen der Ausnahme besteht. "Sofern nicht unvorhergesehen, wird die Lieferung morgen" bedeutet keine unerwartete Lieferung $\Rightarrow$ morgen. Wenn Sie eine unerwartete, die Lieferung morgen oder später, und in beiden Fällen ist der Satz wahr.
:::

:::attenzione
Aus "wenn es regnet, ist der Hof nass" und "der Hof ist nass" folgt nicht, dass es regnet. Ein Hof, der gerade an einem sonnigen Tag gewaschen wurde, ist ein Gegenbeispiel, denn die beiden Räumlichkeiten sind wahr und "es regnet" ist falsch. Der gleiche Hof zeigt, dass aus "es nicht regnet" folgt nicht, dass "der Hof nicht nass ist".

Die beiden falschen Schlussfolgerungen verwenden anstelle der Regel $P\Rightarrow Q$ eine Implikation, die ihr nicht gleichwertig ist.

- Die **gegenüberliegenden** $Q\Rightarrow P$, d.h., "wenn der Hof nass ist, regnet es".
- Der **inverse** $\neg P\Rightarrow\neg Q$, d.h. "wenn es nicht regnet, ist der Hof nicht nass".
:::

## Quantoren und Mengen

:::definizione{#quantificatori titolo="Alle, einige, keine"}
Ein **quantifizierender** ist ein Wort, das sagt, wie viele Elemente einer Gruppe ein Satz bezieht.

- Der **universale**-Querwerter ist "alle" oder "alle". "Alle Schüler der Klasse haben das Buch," sagt er, dass jeder Schüler es ohne Ausnahme hat. Das Symbol ist $\forall$ und es wird "für jeden" gelesen.
- Der Quantifizierungsrechner **existentiell** Es ist "einige" oder "es existiert." "Einige Schüler der Klasse haben das Buch," sagt er *mindestens einen* Student hat es. In der Logik "einige" hat immer diese Bedeutung, so dass der Satz ist wahr mit nur einem Schüler und ist wahr, auch wenn das Buch alle haben. Das Symbol ist $\exists$ und es heißt "existierend."

Ein Satz mit "allem" behauptet nicht, dass es Elemente gibt. Wenn das Labor keine Mikroskope hat, "sind alle Mikroskope im Labor gewartet worden" ist wahr, weil im Widerspruch dazu ein ungenutztes Mikroskop benötigt würde. Um zu dem Schluss zu kommen, dass ein Serviceinstrument existiert, ist daher eine weitere Prämisse erforderlich, nämlich dass das Labor mindestens ein Mikroskop besitzt.

Ein **Satz** ist eine Gruppe von Objekten, die so genannten Elemente, und das Schreiben $x\in A$ heißt "$x$ gehört zu $A$." $A$ sei die Gruppe der Schüler in der Klasse und $B$ die Gruppe derer, die das Buch haben. Der **Intersection** $A\cap B$ ist der Satz von Elementen, die zu $A$ und $B$ gehören, und $\varnothing$ bezeichnet den leeren Satz, d.h. den Satz ohne Elemente.

- "Alle A sind B" ist geschrieben "$\forall x\in A$, $x\in B$", oder $A\subseteq B$, die gelesen wird "$A$ ist in $B$ enthalten".
- "Circh A are B" wird "$\exists x\in A$ so geschrieben, dass $x\in B$", oder $A\cap B\ne\varnothing$, das heißt, die Kreuzung ist anders als die leere Menge.
- "No A is B" ist geschrieben $A\cap B=\varnothing$, das heißt, die Kreuzung ist die leere Menge.

Im Diagramm des ersten Satzes wird die Region $A$ in die von $B$ gezeichnet, weil jedes Element von $A$ auch ein Element von $B$ ist.

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Alle A sind B. Die Menge A ist in B enthalten"}
:::

:::teorema{#negazione-quantificatori titolo="Negation von Aussagen mit Quantoren"}
Um "allen Schülern zu widersprechen, die den Auftrag übergeben haben", genügt es, wenn ein Student, der ihn nicht abgegeben hat, den Auftrag abgegeben hat. Die Negation eines Satzes mit "allem" ist daher ein Satz mit "es gibt mindestens einen" und umgekehrt.

- Die Negation von "all A are B" ist "es gibt mindestens ein A das nicht B ist".
- Die Negation von "etwa A sind B" ist "no A ist B".
- Die Negation von "no A is B" ist "mindestens ein A is B".
- Die Negation von "genau eins A ist B" ist "no A ist B, oder mindestens zwei A sind B".

Bei zwei Quantifikatoren gilt die Regel für beide. In "jeder Student hat mindestens einen Text gelesen", "jeder Student" wird "es gibt einen Schüler" und "mindestens ein Text" wird "kein Text", so dass die Negation "es gibt einen Schüler, der keinen Text gelesen hat".
:::

:::attenzione
Die Negation von "alle Studenten haben den Auftrag übergeben" ist "mindestens ein Student hat ihn nicht abgegeben", und nicht "kein Student hat ihn abgegeben". In einer Klasse von $20$ Schülern haben $19$ den Auftrag übergeben und $1$ nicht. Der Satz "alle haben ihn abgegeben" ist falsch, und "niemand hat ihn abgegeben" ist auch falsch. Ein Satz und seine Negation haben immer entgegengesetzte Wahrheitswerte, so dass der zweite nicht die Negation des ersten ist. Der Satz "mindestens ein Student hat ihn nicht abgegeben" ist stattdessen wahr.
:::

:::esempio{titolo="Ein gemeinsames Beispiel für zwei Prämissen"}
Die Räumlichkeiten sind "einige Techniker sind Freiwillige" und "alle Freiwilligen sind versichert". Bei der ersten gibt es mindestens eine Person, die sowohl ein Techniker und ein Freiwilliger ist, genannt *Zeuge* der Prämisse; nennen Sie sie Marta. Marta ist Freiwillige, also ist sie nach der zweiten Prämisse versichert. Deshalb sind **einige Techniker versichert**. Über Techniker, die nicht Freiwillige sind, sagen die Räumlichkeiten nichts, also "alle Techniker sind versichert" folgt nicht.

"Einige Techniker sind Freiwillige" und "einige Freiwillige sind Rentner", aber es folgt nicht, dass einige Techniker Rentner sind. Ein Gegenbeispiel ist eine Gruppe von zwei Personen, in der Marta Techniker und Freiwilliger ist und kein Rentner ist, während Piero Freiwilliger und Rentner ist und kein Techniker. Die beiden Räumlichkeiten sind wahr und kein Techniker ist Rentner. Im ersten Argument gelten die Prämissen für dieselbe Person; in diesem sind die beiden Zeugen unterschiedlich.
:::

:::osservazione
Die Reihenfolge der Quantifikatoren ändert die Bedeutung eines Satzes.

- „Jeder Student berät einen Tutor." Für jeden Schüler gibt es einen Tutor, der von einem Schüler zum anderen wechselt.
- "Es gibt einen Tutor, der von allen Studenten konsultiert wird." Der Tutor ist eine einzige Person, für jeden gleich.

Wenn Anna und Bruno den Tutor Rossi und Carla den Tutor Bianchi konsultieren, ist der erste Satz wahr und der zweite falsch, weil keine Tutor wird von allen drei konsultiert. Wenn der zweite Satz wahr ist, ist es der erste, denn der gemeinsame Tutor ist ein Tutor für jeden Schüler.
:::

## Zählen mit Mengen

:::definizione{#conteggi-insiemi titolo="Disjunkte Bereiche"}
Für einen endlichen Satz $A$ bezeichnet das Symbol $|A|$ die Anzahl seiner Elemente.

In einer Gruppe von Menschen, lassen $A$ die Reihe derer, die ein Instrument spielen und $B$ die Reihe derer, die einen Sport spielen. Jede Person liegt in genau einer von vier Regionen: A nur, B nur, beides auch nicht. Die Regionen sind **dijoint**, das heißt, sie haben keine Elemente gemeinsam, so dass in der Summe ihrer Zählungen jede Person einmal gezählt wird und die Summe ist die Summe $N$ der Gruppe.

::venn{tipo="due" nomi="A,B" universo="1" elementi="a:12;ab:5;b:8;u:7" titolo="Die vier Bereiche enthalten insgesamt 32 Elemente"}

Im Diagramm stellt das Rechteck die ganze Gruppe dar und jede Zahl sagt, wie viele Elemente seine Region enthält.

- $|A|=12+5=17$, weil $A$ Es besteht aus der Region "nur A" und der gemeinsamen Region. Genauso wie $|B|=8+5=13$.
- Die **union** $A\cup B$ ist die Gruppe von Elementen, die zu mindestens einer der beiden Gruppen gehören und $12+5+8=25$ Elemente enthalten.
- Die Elemente mit genau einer Eigenschaft, das heißt, die zu nur einer der beiden Sätze gehören, Nummer $12+8=20$.
- Die ganze Gruppe enthält $N=25+7=32$ Elemente.
:::

::::teorema{#inclusione-esclusione titolo="Einschluss und Ausschluss"}
Für zwei endliche Sätze $A$ und $B$,
$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$
Die Elemente mit genau einer Eigenschaftsnummer
$$
|A|+|B|-2|A\cap B|.
$$
Mit den Zahlen im Diagramm, $|A\cup B|=17+13-5=25$ und den Elementen mit genau einer Eigenschaftszahl $17+13-2\cdot 5=20$, wie in der Anzahl nach Regionen.

:::dimostrazione
In der Summe $|A|+|B|$ wird einmal ein Element gezählt, das nur zu einem Satz gehört, während ein gemeinsames Element zweimal gezählt wird, einmal in $|A|$ und einmal in $|B|$. In der Vereinigung muss jedes Element einmal gezählt werden, so dass $|A\cap B|$ einmal subtrahiert wird. Unter den Elementen mit genau einer Eigenschaft dürfen die gemeinsamen nicht gezählt werden, so dass $|A\cap B|$ zweimal subtrahiert wird.
:::
::::

:::esempio{titolo="Eine Untergrenze ohne Kenntnis der Schnittmenge"}
In einer Gruppe von $N=30$ Personen sprechen $19$ Menschen Französisch und bilden die Gruppe $A$, während $16$ Deutsch sprechen und $B$ bilden. Die Mindestanzahl der Personen, die beide Sprachen sprechen, ist erforderlich.

Die Formel für die Einbeziehung und den Ausschluss ergibt $|A\cap B|=19+16-|A\cup B|=35-|A\cup B|$. Es gibt $30$ Menschen, also hat die Gewerkschaft höchstens $30$ Elemente und die Kreuzung mindestens $35-30=5$. Der Wert $5$ wird mit $14$ Personen erreicht, die nur Französisch sprechen, $11$ die nur Deutsch sprechen und $5$ die beide sprechen, weil $14+11+5=30$. Die Schnittstelle ist in $B$ enthalten, so dass sie höchstens $16$ Elemente hat, und der Wert $16$ wird erreicht, wenn alle Menschen, die Deutsch sprechen, auch Französisch sprechen. Im Allgemeinen
$$
\max(0,|A|+|B|-N)\le |A\cap B|\le\min(|A|,|B|),
$$
$\le$ wird "weniger als oder gleich" genannt, $\max$ bezeichnet die größte und $\min$ die kleinste der aufgeführten Zahlen. Der $0$ wird benötigt, wenn $|A|+|B|$ weniger als $N$ ist. Ein Minimum oder ein Maximum wird nur dann festgelegt, wenn eine Verteilung, die es erreicht, ebenfalls beschrieben wird.
:::

:::osservazione
Mit drei Sätzen werden die drei Zählungen hinzugefügt, die drei paarweise Schnitte werden subtrahiert und die Schnittstelle aller drei addiert. Ein Element, das allen dreien gemeinsam ist, wird dreimal in der Summe gezählt und dreimal mit den paarweisen Schnittpunkten entfernt, so dass die letzte Ergänzung einmal zählt. Zum Beispiel enthält die Vereinigung mit den Elementen $10$, $9$ und $8$, den Paarweiser Schnitten von $4$, $3$ und $2$ und dem $1$ Element, das allen dreien gemeinsam ist, $10+9+8-4-3-2+1=19$ Elemente. In den Fragen enthält die Schnittmenge von zwei Sätzen auch die für alle drei gemeinsamen Elemente, sofern nicht anders angegeben.
:::

## Reihenfolgen, Zuordnungen und Netzwerke

:::definizione{#vincoli titolo="Bedingungen und Anordnungen"}
Eine **Konfiguration** ist eine vollständige Anordnung der Elemente, z. B. die Reihenfolge der Ankunft von vier Läufern. Ein **Vincolo** ist eine Bedingung, die die Konfiguration erfüllen muss, z. B. "Anna kommt vor Bruno." Die Antwort wird unter den Konfigurationen gesucht, die alle Einschränkungen erfüllen.

In einer Ordnung ohne Gleichheit, d. h. ohne zwei Elemente in derselben Position, bedeutet $A<B$ "A voraus B." Von $A<B$ und $B<C$ bekommen wir $A<C$. "A ist gleich vor B" verlangt außerdem, dass zwischen A und B kein Element vorhanden ist.

In einer **-Eins-zu-eins-Zuweisung** erhält jede Person eine einzige Rolle und jede Rolle wird einer einzelnen Person zugeordnet. Die Zuordnungen werden in einer Tabelle mit einer Zeile pro Person und einer Spalte pro Rolle aufgezeichnet, in der die durch die Einschränkungen ausgeschlossenen Zellen markiert sind. Dario, Elena und Franco teilen die Rollen von Torwart, Verteidiger und Stürmer, mit den Einschränkungen "Dario ist weder Torwart noch Verteidiger" und "Elena ist nicht Torhüter".

| | Türen | Verteidiger | Angreifer |
| --- | --- | --- | --- |
| Dario | nein | nein | |
| Elena | nein | | |
| Frei | | | |

A Dario bleibt nur ein Feld, also ist Dario angegriffen und diese Rolle schließt sich für Elena und Franco. A Elena bleibt dann der Verteidiger, und Franco der Torhüter. Wenn jede Person mehrere Zellen übrig hat, werden die Fälle getrennt untersucht, und in jedem der ursprünglichen Einschränkungen halten.
:::

:::esempio{titolo="Ein Block aufeinanderfolgender Tätigkeiten"}
Vier Tätigkeiten A, B, C, D belegen die Slots $1$, $2$, $3$, $4$. Es gibt drei Einschränkungen: B erfolgt unmittelbar nach A, C vor A, D besetzt den letzten Slot.

D belegt Slot $4$, also A, B, C besetzt die ersten drei Slots. A und B sind aufeinander folgende, also sind sie in den Schichten $1$ und $2$ oder $2$ und $3$ beschäftigt. Im ersten Fall A wäre in Slot $1$ und C würde keine früheren Slot. Der zweite Fall bleibt, mit C in Slot $1$. Die Ordnung ist **C, A, B, D** und es ist die einzige, die die drei Einschränkungen erfüllt.

Mit der einzigen Beschränkung "A geht C" sind mehrere Aufträge erlaubt, darunter A, B, C, D und B, A, C, D und D, A, C, B. Jeder von A, B und D *kann* zuerst sein, weil er zuerst in einem dieser Befehle ist. Keine Aktivität *muss* zuerst sein, da die gültigen Bestellungen nicht alle mit derselben beginnen.
:::

:::definizione{#reti titolo="Verbindungen und Wege"}
Eine **Netzwerk** besteht aus Punkten, die als **Eckpunkte**, und **Verbindungen** zwischen Spitzenpaaren. Die Eckpunkte stellen Orte dar, zum Beispiel die Haltestellen eines Busses, und die Verbindung zwischen A und B ist A-B geschrieben. In einem *direkt*-Netzwerk hat jede Verbindung eine Richtung, wie eine Einbahnstraße, während sie in einem *undirekt*-Netzwerk auf beide Weisen gereist werden kann.

Ein **Strecke** ist eine Verbindungsfolge, bei der jeder von dem Gipfel abfährt, an dem der vorherige vorbeikommt. Ein Knoten kann von einem anderen erreicht werden, wenn ein Pfad sie verbindet, und dies wird von der Liste der Verbindungen, nicht von der Nähe der Eckpunkte in der Zeichnung festgelegt.

Im nicht gerichteten Netz mit den Verbindungen A-B, B-C und B-D ist die einzige Verbindung von A A-B, so dass jeder Weg von A bis D durch B führt. B mit seinen Verbindungen entfernen lässt A von C und D getrennt. Die Verbindung A-D, A, D, wird hinzugefügt, ohne B zu überschreiten.

Die Pfade zwischen zwei Eckpunkten werden durch Auflistung, Scheitelpunkt durch Scheitelpunkt, die Verbindungen, die es verlassen gezählt. Im gerichteten Netz mit den Verbindungen A→B, A→C, B→D und C→D geht man von A auf B oder C und von jedem von ihnen nur auf D. Es gibt daher zwei Wege von A bis D, A→B→D und A→C→D.
:::

## Folgen, Verfahren und garantierte Ergebnisse

:::definizione{#procedure titolo="Anfangszustand und Anweisungen"}
Ein **Verfahren** ist eine Liste von Anweisungen, die von einem zugewiesenen Wert, der als **Ausgangszustand** bezeichnet wird, ausgeführt werden. Im Verfahren "ab $4$" verdoppelt sich der Ausgangszustand, dann wird $1$ abgezogen" beträgt $4$, nach der ersten Operation $2\cdot 4=8$ und nach der zweiten $8-1=7$. "Der Wert nach zwei Operationen" ist $7$, während "der zweite Wert, der den ursprünglichen Wert zählt" $8$ beträgt.

Eine **Nachfolge** ist eine geordnete Liste von Zahlen, so genannte Begriffe. Der Begriff in Position $n$ wird durch $a_n$ bezeichnet, der als "ein Sub $n$" bezeichnet wird. Eine Sequenz ist **periodisch**, wenn ein Block von $k$ Termen unverändert wiederholt. Der Rest der Teilung von $n$ durch $k$ gibt den Platz von $a_n$ innerhalb des Blocks, und ein Rest von $0$ entspricht dem letzten Platz. In der Sequenz $3, 5, 8, 3, 5, 8, \dots$ hat der Block $k=3$ Terme. Da $20=3\cdot 6+2$, der Rest ist $2$ und $a_{20}$ ist die zweite Ende der Blockade, das heißt $5$.

Eine Sequenz wird **durch Rezidiv** definiert, wenn jeder Term aus den vorherigen berechnet wird. In Regel $a_{n+2}=a_{n+1}+a_n$ heißt es, dass jeder Begriff die Summe der beiden vor ihm ist. Die Anwendung erfordert die ersten beiden Begriffe, die sogenannten Initialbedingungen. Mit $a_1=1$ und $a_2=1$ ergibt dies $a_3=1+1=2$, dann $a_4=2+1=3$ und $a_5=3+2=5$.
:::

:::attenzione
Eine endliche Liste von Zahlen, ohne eine bestimmte Regel, gibt mehr als eine Fortsetzung. Die Liste $2, 4, 8$ setzt sich mit $16$ fort, wenn jeder Term doppelt so hoch ist wie der vorherige, und mit $14$ weiter, wenn die Unterschiede zwischen den aufeinanderfolgenden Termen $+2$, $+4$, $+6$ sind. Aus diesem Grund wird in den Fragen die Regel genannt oder gefragt, welche der vorgeschlagenen Regeln alle genannten Begriffe enthält.
:::

::::teorema{#cassetti titolo="Schubfachprinzip"}
Wenn $7$ Socken in $3$ Schubladen gesteckt werden, enthält mindestens eine Schublade mindestens $3$ davon. Tatsächlich, mit höchstens $2$ Socken pro Schublade, gäbe es höchstens $3\cdot 2=6$ Socken in allen.

Im Allgemeinen, wenn mehr als $kr$ Objekte auf $k$ Gruppen verteilt sind, enthält mindestens eine Gruppe mindestens $r+1$ Objekte. Im Beispiel $k=3$, $r=2$ und es gibt $7$ Objekte, mehr als $kr=6$.

:::dimostrazione
Wenn jede Gruppe höchstens $r$ Objekte enthält, dann wären es höchstens $kr$ Objekte überhaupt. Es gibt mehr als $kr$ Objekte, also enthält mindestens eine Gruppe mehr als $r$, das heißt mindestens $r+1$. Bei $kr$ Objekten ist der Schluss nicht garantiert, da $r$ Objekte in jede Gruppe gesetzt werden können. $kr+1$ ist somit die kleinste Zahl, die eine Gruppe mit mindestens $r+1$ Objekten garantiert.
:::
::::

:::esempio{titolo="Eine Farbe oder Wiederholung garantieren"}
Eine Tasche enthält $4$ rote und $6$ blaue Token, die ohne zu schauen und ohne sie zurück zu setzen gezeichnet werden. Eine Reihe von Ziehungen garantiert ein Ergebnis, wenn das Ergebnis auch im schlimmsten Fall erzielt wird.

Um mindestens einen roten Token zu garantieren, ist der schlimmste Fall, dass alle $6$ blauen Token zuerst herauskommen. Danach bleiben nur noch rote Token in der Tasche, so dass $6+1=7$ Ziehungen benötigt werden.

Um zwei Token der gleichen Farbe zu garantieren, ist der schlimmste Fall, dass die ersten beiden Token unterschiedliche Farben haben. Das dritte Zeichen hat die Farbe eines der ersten beiden, also sind $3$ Ziehungen genug. Das ist das Taubenloch-Prinzip mit $k=2$ Farben und $r=1$.
:::

## Argumentation und Prüfung von Schlussfolgerungen

:::definizione{#argomentazioni titolo="Annahmen und Schlussfolgerungen eines Arguments"}
Ein **Argument** ist eine Argumentation, die von einer Tatsache ausgeht und zu einem Schluss kommt. Betrachten wir "den neuen Bibliotheks-Zeitplan ist nützlich, weil die Besucherzahl seit seinem Inkrafttreten zugenommen hat". Die Tatsache ist, dass die Anwesenheit zunimmt, und die Schlussfolgerung ist, dass der Zeitplan nützlich ist. Die **implizite Annahme**, d.h. die Prämisse, die das Argument ohne es zu schreiben verwendet, ist, dass die Erhöhung auf den Zeitplan zurückzuführen ist. Die Zunahme hat jedoch auch andere Erklärungen, beispielsweise eine Zunahme der Mitgliederzahl oder eine andere Art der Aufnahme von Anwesenheit.

Information **stärkt** das Argument, wenn es den Schritt von der Tatsache zur Schlussfolgerung glaubwürdiger macht, und **schwach** es, wenn es diesen Schritt weniger glaubwürdig macht.

- "Die Anzahl der Mitglieder ist gleich geblieben" verstärkt das Argument, weil es eine alternative Erklärung ausschließt.
- "Die Anzahl der Mitglieder hat sich verdoppelt" schwächt sie, weil sie eine alternative Erklärung liefert.

Die Stärkung eines Arguments ist weniger als der Beweis für seine Schlussfolgerung, und es ist weniger als der Beweis für die Schlussfolgerung falsch.
:::

:::esempio{titolo="Ein kontrollierter Vergleich"}
Zwei Gruppen von Studenten nehmen den gleichen Test. Gruppe 1, die mit einem neuen Arbeitsblatt untersucht wurde, erzielt $26$ Punkte von $30$ im Durchschnitt. Gruppe 2, die ohne Arbeitsblatt untersucht wurde, erzielt $22$. Das Argument ist "das Arbeitsblatt ist nützlich, weil die Gruppe, die es verwendet hat, $4$ Punkte mehr erzielte".

- Wenn Gruppe 1 bereits vor dem Erhalt des Arbeitsblattes einen $4$-Punkt-Vorsprung hatte, wird das Argument geschwächt, weil der Unterschied durch die Ausgangsstufe der Vorbereitung erklärt wird.
- Wenn vor dem Arbeitsblatt die beiden Gruppen den gleichen Durchschnitt hatten und dann für die gleiche Anzahl von Stunden untersucht wurden, wird das Argument verstärkt, weil diese beiden alternativen Erklärungen ausgeschlossen sind.
:::

:::osservazione
Eine Antwort wird überprüft, indem eine konkrete Situation aufgebaut wird, die alle Daten in der Frage erfüllt und überprüft, ob die Antwort in ihr stimmt. Bei Problemen mit Zahlen ist die Überprüfung, dass eine Anzahl von Personen eine nicht-negative Ganzzahl ist und dass die Teile zu der angegebenen Summe addieren. Bei verbalen Problemen geht es um die Bedeutung von "allem", "einigem" und "keinem" und ob sich die zusammen verwendeten Räumlichkeiten auf dieselbe Person beziehen.

Eine Schlussfolgerung, die eine Prämisse erfordert, die nicht in der Frage steht, bleibt unbestimmt, auch wenn die Prämisse vernünftig erscheint.
:::
