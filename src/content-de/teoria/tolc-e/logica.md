---
titolo: "Elementare Logik"
sommario: "Aussagen, logische Verknüpfungen und Verneinungen, Implikationen, Syllogismen und Mengen, Anordnungen, wahre und falsche Aussagen, Folgen, numerisches Schlussfolgern und Lesen von Tabellen."
---

## Aussagen und Junktoren

:::definizione{#enunciati titolo="Aussagen und Prämissen"}
Eine **Aussage** ist ein Satz, der entweder wahr oder falsch ist. „Turin liegt im Piemont“ ist eine wahre Aussage und „$9$ ist eine gerade Zahl“ eine falsche. Fragen und Aufforderungen sind keine Aussagen, denn sie sind weder wahr noch falsch. Aussagen bezeichnet man mit den Buchstaben $p$, $q$, $r$.

In einem logischen Problem werden die gegebenen Aussagen **lokale** genannt und werden als wahr angenommen, auch wenn sie imaginäre Situationen beschreiben. Eine **Abschluss** ist korrekt, wenn sie in *alle* Situationen wahr ist, in denen die Voraussetzungen wahr sind.

Aus der Prämisse "alle Bankkunden haben eine Kreditkarte" folgt, dass Paolo, Bankkunden, eine Kreditkarte hat. Das gleiche Prämisse ist mit einer Person kompatibel, die eine Kreditkarte hat und nicht Bankkunden ist, so ist der Satz "Wer eine Kreditkarte hat, ist Bankkunden" nicht eine korrekte Schlussfolgerung.
:::

:::definizione{#connettivi titolo="Negation, Konjunktion und Disjunktion"}
Die **logischen Bindemittel** *nicht*, *und* und *oder* erlauben uns, eine neue Aussage aus einer oder zwei Aussagen zu bilden.

- Die **Negation** von $p$ wird "nicht $p$" gelesen und $\lnot p$ geschrieben. Es ist wahr, wenn $p$ falsch und falsch ist, wenn $p$ wahr ist.
- Die **Konjunktion** von $p$ und $q$ wird mit "$p$ und $q$" gelesen und $p \land q$ geschrieben. Es ist nur dann wahr, wenn sowohl $p$ als auch $q$ wahr sind.
- Die **Zweckung** von $p$ und $q$ lautet "$p$ oder $q$" und wird $p \lor q$ geschrieben. Es ist wahr, wenn *mindestens eine* der Aussagen wahr ist, auch wenn beide wahr sind.

Der **Wahrheitstisch** führt alle möglichen Fälle auf. Wir verwenden T für "true" und F für "false".

| $p$ | $q$ | $p \land q$ | $p \lor q$ |
|:-:|:-:|:-:|:-:|
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

Wenn ein Aufruf verlangt, dass der Bewerber den Abschluss *e* hat, der Englisch kennt, erfüllt ein diplomierter Bewerber, der kein Englisch kennt, die Anforderung nicht. Wenn die Ausschreibung einen Abschluss *o*, Englischkenntnisse erfordert, erfüllt derselbe Bewerber die Anforderung, und auch der Inhaber beider Abschlüsse erfüllt sie.

Die Ausdrücke "aber", "noch" und "beide... und" alle drücken Konjunktion. Der Ausdruck "weder $p$ noch $q$" bedeutet "nicht $p$ und nicht $q$".
:::

## Negationen

:::definizione{#negazione titolo="Negation einer Aussage"}
Die Verweigerung einer Erklärung ist wahr in allen Fällen, in denen der Verkündete falsch ist und in allen Fällen, in denen der Verkündete wahr ist. So ist die Negation von "der Preis übersteigt $50$ Euro" "der Preis ist kleiner oder gleich $50$ Euro".

Die Aussage "der Preis ist weniger als $50$ Euro" verfehlt den Fall, wo der Preis genau $50$ Euro ist. In diesem Fall sind sowohl diese Aussage als auch das Original falsch, so dass sie nicht gegenseitig negiert werden können.

Eine Aussage zweimal zu verneinen, stellt die ursprüngliche Bedeutung wieder her. „Es ist nicht wahr, dass Sara nicht arbeitet" bedeutet „Sara arbeitet".
:::

:::teorema{#leggi-di-de-morgan titolo="De Morgan’sche Gesetze"}
Zwei Aussagen sind **äquivalent**, wenn sie in allen Fällen den gleichen Wahrheitswert haben. De Morgans Gesetze sagen uns, wie man eine Konjunktion oder eine Disjunktion negiert.

- "Nicht ($p$ und $q$)" entspricht "nicht $p$ *oder* nicht $q$".
- "Nicht ($p$ oder $q$)" entspricht "nicht $p$ *und* nicht $q$".

Die Verbindung "$p$ und $q$" ist falsch, wenn mindestens einer der beiden Aussagen falsch ist, und dies ist der Fall, der von "nicht $p$ oder nicht $q$" beschrieben wird. Die Trennung "$p$ oder $q$" ist nur dann falsch, wenn beide falsch sind, d. h. wenn sie "nicht $p$ und nicht $q$" bedeutet. In der Leugnung wird das "e" also "o" und das "o" zu "e."

Die Negation von "Luca studies and works" ist "Luca does not study or Luca does not work, or both". Die Negation von "der Zug ist spät oder abgesagt" ist "der Zug ist weder spät noch abgesagt".
:::

:::definizione{#quantificatori titolo="Quantoren"}
**Quantifier** geben an, wie viele Mitglieder einer Gruppe eine bestimmte Eigenschaft haben.

- "Alle", "jedes", "jeder" behaupten das Eigentum für alle Elemente, ohne Ausnahme. "Niemand" leugnet es für alle Elemente.
- "Es gibt", "mindestens ein" und "einige" sagen, dass ein oder mehrere Mitglieder das Eigentum haben.

In der Logik bedeutet "einige" "mindestens eins" und erlaubt die Möglichkeit von "alles". Wenn alle $20$ Mitarbeiter in einem Büro Englisch sprechen, ist die Aussage "einige Mitarbeiter im Büro sprechen Englisch" wahr.

Ein Ausdruck mit "alle" ist falsch, wenn es ein Element gibt, das nicht das Eigentum hat. Dieses Element wird als **Gegenbeispiel** bezeichnet. Die Aussage "alle ungeraden Zahlen sind erste" ist falsch, weil $9$ ungerade und $9 = 3 \cdot 3$.
:::

:::teorema{#negazione-quantificatori titolo="Negation von Aussagen mit Quantoren"}
Um die Aussage zu negieren, ändern Sie "alle" in "mindestens ein" oder "mindestens ein" in "alle", und negieren Sie die Eigenschaft.

| Angabe | Negation |
|---|---|
| Alle $A$ sind $B$ | Mindestens ein $A$ ist nicht $B$ |
| Mindestens ein $A$ ist $B$ | Keine $A$ ist $B$ |
| Keine $A$ ist $B$ | Mindestens ein $A$ ist $B$ |
| Mindestens ein $A$ ist nicht $B$ | Alle $A$ sind $B$ |

Ein einziger geschlossener Laden widerlegt "alle Geschäfte im Stadtzentrum sind offen". Seine Negation ist daher "mindestens ein Geschäft im Stadtzentrum ist geschlossen".
:::

:::attenzione
Betrachten wir "kein Student hat die Prüfung bestanden" und "alle Studenten bestanden die Prüfung". In einer Klasse von $30$ Studenten, wo $12$ bestanden, sind beide Aussagen falsch, so auch nicht die Negation der anderen. Die Negation von "alle Studierenden bestanden die Prüfung" ist "mindestens ein Student hat die Prüfung nicht bestanden", was in dieser Klasse der Fall ist.
:::

## Implikation und Bedingungen

:::definizione{#implicazione titolo="Implikation"}
Eine **Implikation** ist die Aussage "wenn $p$ dann $q$", geschrieben $p \Rightarrow q$. Die Aussage $p$ ist die **Hypothese**und $q$ die**Fazit**. Die Implikation ist nur dann falsch, wenn die Hypothese wahr ist und die Schlussfolgerung falsch ist.

| $p$ | $q$ | $p \Rightarrow q$ |
|:-:|:-:|:-:|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Ein Geschäft verspricht Anna: "Wenn die Ausgaben $80$ Euro überschreiten, ist die Lieferung kostenlos." Das Versprechen ist nur falsch, wenn Anna mehr als $80$ Euro ausgibt und die Lieferung bezahlt. Für Ausgaben von $60$ Euro steht das Versprechen nicht, also bleibt es wahr, sowohl wenn die Lieferung bezahlt wird als auch wenn sie kostenlos ist.

Die Negation von "if $p$ dann $q$" ist daher "$p$ und nicht $q$". Die Negation des Versprechens des Ladens ist "Anna gibt mehr als $80$ Euro aus und die Lieferung ist nicht kostenlos".
:::

:::teorema{#contronominale titolo="Kontraposition, Umkehrung und Inversion"}
Aus einer Implikation "wenn $p$ dann $q$" erhalten wir drei weitere Implikationen.

| Name | Angabe | "Wenn $p$ dann $q$" |
|---|---|:-:|
| Gegennominal | wenn nicht $q$ dann nicht $p$ | ja |
| Umkehren | wenn $q$ dann $p$ | nein |
| Kontrast | wenn nicht $p$ dann nicht $q$ | nein |

**connominal** ist gleichbedeutend mit der Anfangsimplikation, weil die beiden Sätze im gleichen Fall falsch sind, in dem $p$ wahr ist und $q$ falsch ist.

Die Aussage "wenn eine Zahl in $0$ endet, dann ist sie durch $5$ teilbar" ist wahr. Sein Kontrapositiv, "wenn eine Zahl nicht durch $5$ teilbar ist, dann endet sie nicht in $0$", ist auch wahr. Das Konverse, "wenn eine Zahl durch $5$ teilbar ist, dann endet sie in $0$", ist falsch, weil $15$ durch $5$ teilbar ist und in $5$ endet. Die gleiche Zahl $15$ widerlegt das Gegenteil, "wenn eine Zahl nicht in $0$ endet, dann ist sie nicht durch $5$ teilbar".
:::

:::definizione{#condizione-necessaria-sufficiente titolo="Hinreichende und notwendige Bedingung"}
Wenn "wenn $p$ dann $q$" wahr ist, sagen wir, dass $p$ eine **hinreichende Bedingung**für $q$ und $q$ eine**notwendige Bedingung** für $p$ ist. *Ausreichend* bedeutet, dass $p$ $q$ garantiert. * Notwendig* bedeutet, dass wir ohne $q$ keine $p$ haben können, wie die kontrapositiven Zustände.

Die folgenden drei Sätze haben die gleiche Bedeutung wie "wenn $p$ dann $q$".

- $p$ reicht für $q$.
- $q$ ist für $p$ erforderlich.
- $p$ nur wenn $q$.

In Neapel geboren zu werden ist genug, um in Italien geboren zu werden und es ist nicht notwendig, weil diejenigen, die in Bari geboren wurde, in Italien geboren. Die Regel "für die Teilnahme am Wettbewerb ist ein Diplom erforderlich" ist gleichbedeutend mit "wenn eine Person am Wettbewerb teilnimmt, dann ist sie diplomiert." Die Regel besagt nicht, dass jeder Absolvent teilnehmen kann, weil der Wettbewerb andere Anforderungen erfordern kann.

Die Aussage "$p$, wenn und nur wenn $q$", geschrieben $p \Leftrightarrow q$, kombiniert "if $p$, dann $q$" mit "if $q$, dann $p$". Jede Bedingung ist dann **notwendig und hinreichend** für die andere. Zum Beispiel ist eine ganze Zahl sogar, wenn und nur, wenn sie durch $2$ teilbar ist.
:::

:::teorema{#deduzioni titolo="Gültige und ungültige Schlüsse"}
Eine **Deduktion** ergibt eine Schlussfolgerung aus zwei oder mehr Annahmen. Wenn die erste Prämisse "wenn $p$ dann $q$" ist, gibt es vier gemeinsame Möglichkeiten für die zweite Prämisse.

| Zweites Argument | Was man daraus ableiten kann |
|---|---|
| $p$ ist wahr | $q$ ist wahr |
| $q$ ist falsch | $p$ ist falsch |
| $q$ ist wahr | Nichts über $p$ |
| $p$ ist falsch | Nichts über $q$ |

Die zweite Reihe verwendet das Kontrapositiv. In den letzten beiden Zeilen könnte die andere Aussage entweder wahr oder falsch sein, so dass keine Schlussfolgerung gerechtfertigt ist.

Angenommen, die Prämisse lautet "wenn eine Gesellschaft an der Börse notiert ist, veröffentlicht sie ihre Bilanz". Alpha ist gelistet, daher veröffentlicht es seine Bilanz. Beta veröffentlicht ihre Bilanz nicht, daher ist sie nicht aufgeführt. Gamma veröffentlicht ihre Bilanz, aber die Prämissen nicht feststellen, ob es aufgeführt ist. Delta ist nicht aufgeführt, und die Prämissen stellen nicht fest, ob sie ihre Bilanz veröffentlicht.

Implikationen können miteinander verbunden werden. Aus "wenn es regnet, wird das Spiel verschoben" und "wenn das Spiel verschoben wird, werden Tickets zurückerstattet", können wir schließen "wenn es regnet, werden Tickets zurückerstattet".
:::

## Syllogismen und Mengen

:::definizione{#insiemi-e-quantificatori titolo="Quantoren und Venn-Diagramme"}
Ein **Sammlung** ist eine Gruppe von Objekten, die als **Elemente** bezeichnet werden, die durch eine Eigenschaft identifiziert werden, wie die Menge der Schüler eines Kurses oder die Menge der Personen, die Englisch sprechen. In einem **Venn** Diagramm ist jeder Satz eine geschlossene Region des Plans und seine Elemente sind die inneren Punkte der Region. Die Aussagen mit den Quantifizierungsgebern entsprechen drei Zeichnungen.

- "Alle $A$ sind $B$" bedeutet, dass die Region $A$ vollständig innerhalb der Region $B$ liegt.
- „Nr. $A$ ist $B$" bedeutet, dass die beiden Regionen keine gemeinsamen Punkte haben.
- "etwa $A$ sind $B$" bedeutet, dass die Überlappung mindestens ein Element enthält.
:::

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Alle $A$ sind $B$. Die Menge $A$ ist in der Menge $B$ enthalten"}

::venn{tipo="disgiunti" nomi="A,B" titolo="Kein $A$ ist $B$. Beide Mengen haben keine gemeinsamen Elemente"}

::venn{zone="ab" nomi="A,B" elementi="ab:x" titolo="Einige $A$ sind $B$. Im gemeinsamen Bereich gibt es mindestens ein Element $x$"}

:::teorema{#sillogismi titolo="Syllogismen"}
Ein **Syllogismus** ist ein Schluss aus zwei Prämissen mit einer Schlussfolgerung. Dabei treten drei Mengen auf. Einer von ihnen, der **Mittlere Begriff**, erscheint in beiden Prämissen und fehlt an der Schlussfolgerung. Bei $B$ als Mittelwert gelten folgende Muster.

| Erste Voraussetzung | Zweites Argument | Schlussfolgerung |
|---|---|---|
| Alle $A$ sind $B$ | Alle $B$ sind $C$ | Alle $A$ sind $C$ |
| Alle $A$ sind $B$ | Keine $B$ ist $C$ | Keine $A$ ist $C$ |
| Einige $A$ sind $B$ | Alle $B$ sind $C$ | Einige $A$ sind $C$ |
| Einige $A$ sind $B$ | Keine $B$ ist $C$ | Einige $A$ sind nicht $C$ |

Jedes Muster wird mit einem Muster gesteuert. Im ersten Teil ist die Region von $A$ in der Region von $B$ enthalten, die wiederum in der Region von $C$ enthalten ist, so dass die Region von $A$ in der Region von $C$ enthalten ist. Von "alle Buchhalter sind Absolventen" und "alle Absolventen haben die Abiturprüfung bestanden," folgt "alle Buchhalter haben Abiturprüfung bestanden."
:::

:::attenzione
Die Prämissen "alle $A$ sind $B$" und "etwa $B$ sind $C$" implizieren nicht "etwa $A$ sind $C$". Alle Katzen sind Säugetiere und einige Säugetiere sind Hunde, aber keine Katze ist ein Hund. Der Teil von $B$, der sich mit $C$ überschneidet, könnte ganz außerhalb von $A$ liegen.
:::

:::teorema{#conteggi-con-insiemi titolo="Zählaufgaben mit zwei Mengen"}
Die **Vereinigung** $A \cup B$ besteht aus allen Elementen in $A$ oder $B$ oder beides. Der **Durchschnitt** $A \cap B$ besteht aus den Elementen in $A$ und $B$. Wenn $n(A)$ die Anzahl der Elemente in $A$ bezeichnet, dann
$$
n(A \cup B) = n(A) + n(B) - n(A \cap B).
$$
Die Summe $n(A) + n(B)$ zählt jedes Element in der Kreuzung zweimal, so dass wir die Mächtigkeit der Schnittmenge einmal subtrahieren.

In einer Gruppe von $40$ Schülern sprechen $25$ Englisch, $18$ Französisch und $8$ beide Sprachen. Die Zahl, die mindestens eine der beiden Sprachen sprechen, ist $25 + 18 - 8 = 35$, also $40 - 35 = 5$ sprechen keines. Von den Schülern sprechen $25 - 8 = 17$ nur Englisch und $18 - 8 = 10$ nur Französisch.
:::

::venn{zone="ab" nomi="I,F" universo=1 elementi="a:17;ab:8;b:10;u:5" titolo="Menge $U$ der $40$ Studierenden mit der Menge $I$ der Englischsprechenden und der Menge $F$ der Französischsprechenden. $17$ sprechen nur Englisch, $8$ beide Sprachen, $10$ nur Französisch und $5$ keine der beiden Sprachen"}

## Reihenfolgen, Anordnungen und Aussagen

:::definizione{#relazioni-ordine titolo="Anordnungen"}
Beziehungen wie "es ist höher als", "es ist mehr als", "vor Ankunft" haben die Eigenschaft **transitiv**, das heißt, wenn $a$ vor $b$ und $b$ vor $c$ liegt, dann $a$ vor $c$. Dank dieser Eigenschaft kommen die Informationen einer Frage in einer einzigen Kette zusammen.

In dem Text heißt es: "Anna verdient mehr als Bruno. Carla verdient weniger als Bruno. Dario verdient mehr als Anna." Man zeigt jede Person mit dem Initialen an und schreibt $A > B$ für "Anna verdient mehr als Bruno." Die drei Informationen sind $A > B$, $B > C$ und $D > A$, also ist die Kette
$$
D > A > B > C.
$$
Dario verdient am meisten und Carla am wenigsten.

Einige Informationen setzen die vollständige Reihenfolge nicht fest. Wenn Sie "Elena verdient mehr als Carla" hinzufügen, Elena kann jeden Platz in der Kette vor Carla besetzen, dann aus dem Text nicht, ob Elena verdient mehr oder weniger als Anna.
:::

:::definizione{#disposizioni-con-vincoli titolo="Anordnungen unter Bedingungen"}
In einem **Arrangement**-Problem nehmen Personen oder Objekte nummerierte Positionen ein, wie z.B. Sitze in einer Reihe, Wochentage oder Etagen eines Gebäudes. Das Problem gibt **Beeinträchtigungen**, dass die Anordnung zu erfüllen. Beginnen Sie mit dem, das die wenigsten Möglichkeiten lässt und prüfen Sie jeden Fall wiederum. Verwerfen Sie jeden Fall, der eine Beschränkung verletzt.

Aldo, Bea, Ciro und Dina sitzen auf den Plätzen $1$, $2$, $3$ und $4$, nummeriert von links nach rechts. Bea sitzt sofort zu Aldo's Recht. Ciro sitzt an beiden Enden. Dina sitzt irgendwo zu Aldos linker Seite.

Aldo und Bea können $1$ und $2$, $2$ und $3$, $3$ und $4$ Sitze einnehmen. Dina muss zu Aldos Linkem sitzen und Aldo den Sitz $1$ ausschliessen. Wenn das Paar $2$ und $3$ Sitze belegt, bleiben nur $1$ und $4$ Sitze für Ciro übrig, beide am Ende. Aldo und Bea nehmen $3$ und $4$ Sitze, Ciro nimmt $2$ Platz und Dina $1$ Sitz.

| Platz | $1$ | $2$ | $3$ | $4$ |
|---|:-:|:-:|:-:|:-:|
| Person | Dina | Ciro | Aldo | Bea |
:::

:::definizione{#vero-e-falso titolo="Wahre und falsche Aussagen"}
In diesen Problemen geben einige Personen eine Erklärung ab, und der Text sagt, wie viele Aussagen wahr sind. Es geht um Hypothesen. Es wird davon ausgegangen, dass es sich um eine Tatsache handelt, dass man die Zahl der Aussagen zählt und die Hypothese, ob die Zahl von der Zahl abweicht, die im Text angegeben ist, nicht berücksichtigt. Eine Hypothese wird auch dann verworfen, wenn sie zu einer **Verletzung** führt, d. h. zu zwei Informationen, die nicht zusammen zutreffend sein können.

Einer zwischen Ivo, Lea und Max hat eine Vase zerbrochen, und eine der drei Aussagen ist wahr. Ivo sagt: "Lea war es." Lea sagt: "Ich war es nicht." Max sagt: "Ich war es nicht."

| Hypothesen über den Täter | Ivo | Lea | Max | Echte Erklärungen |
|---|:-:|:-:|:-:|:-:|
| Ivo | F | V | V | $2$ |
| Lea | V | F | V | $2$ |
| Max | F | V | F | $1$ |

Nur die letzte Reihe gibt genau eine wahre Aussage, so dass Max die Vase gebrochen hat.

Die Aussagen von Ivo und Lea sind eine Leugnung der anderen, so dass eine wahr ist und die andere falsch ist. Da die wahre Aussage nur eine ist, ist die Aussage von Max falsch, und man kommt zu der gleichen Schlussfolgerung ohne die Tabelle.
:::

## Zahlen- und Buchstabenfolgen

:::definizione{#successioni-numeriche titolo="Zahlenfolgen"}
Eine **Nachfolge** ist eine geordnete Liste von Zahlen, die als **Termine** bezeichnet werden und mit einer Regel gebaut wurden. Die Frage lautet, ob die Liste weiter geführt werden soll oder ob eine fehlende Frist erforderlich ist. Die Regel wird durch Berechnung der Unterschiede zwischen aufeinander folgenden Begriffen und, wenn die Unterschiede nicht zeigen, die Regularität, die Beziehungen.

| Regel | Folge | Nächster Termin |
|---|---|:-:|
| Immer $7$ hinzufügen | $4,\ 11,\ 18,\ 25$ | $32$ |
| Es wird immer mit $2$ multipliziert | $3,\ 6,\ 12,\ 24$ | $48$ |
| Die Unterschiede nehmen um $1$ zu | $2,\ 3,\ 5,\ 8,\ 12$ | $17$ |
| Jeder Begriff ist die Summe der beiden vorhergehenden | $1,\ 3,\ 4,\ 7,\ 11$ | $18$ |
| Die Operationen wechseln sich ab $\cdot\, 3$ und $-2$ | $2,\ 6,\ 4,\ 12,\ 10,\ 30$ | $28$ |
| Zwei Erbschaften wechseln sich ab | $5,\ 20,\ 7,\ 18,\ 9,\ 16$ | $11$ |

In der letzten Zeile werden die ungeraden Stellenbedingungen $5$, $7$, $9$ um $2$ erhöht und die Stellenbedingungen $20$, $18$, $16$ um $2$ verringert. Die erforderliche Frist ist ungerade, also $9 + 2 = 11$.
:::

:::definizione{#successioni-di-lettere titolo="Buchstabenfolgen"}
In einer Folge von Buchstaben ersetzt jeder Buchstabe seine Platznummer im Alphabet, und die Reihenfolge wird numerisch. Der Text der Frage gibt an, welches Alphabet verwendet wird. Im italienischen Alphabet sind es $21$.

| Briefe | Stellen |
|---|:-:|
| A, B, C, D, E, F, G | von $1$ a $7$ |
| H, I, L, M, N, O, P | von $8$ a $14$ |
| Q, R, S, T, U, V, Z | von $15$ a $21$ |

Die Folge B, E, H, M entspricht den Zahlen $2$, $5$, $8$, $11$, die um $3$ steigen. Die nächste Nummer ist $14$, also der nächste Buchstabe ist P.
:::

## Numerisches Denken

:::teorema{#problemi-di-eta titolo="Altersaufgaben"}
In Altersproblemen wird durch einen Brief ein heutiges Alter angegeben und das andere Alter wird durch diesen Brief geschrieben. Nach $k$ Jahren steigt das Alter jeder Person um $k$, so dass der Unterschied zwischen zwei Alter bleibt der gleiche zu jeder Zeit.

Heute ist ein Vater dreimal so alt wie sein Sohn und in $12$ Jahren ist er doppelt so alt wie sein Sohn. Wenn $x$ das Alter des Kindes ist, ist der Vater $3x$ Jahre alt. In $12$ Jahren werden die beiden Altersstufen $x + 12$ und $3x + 12$ sein, also
$$
\begin{aligned}
3x + 12 &= 2(x + 12)\\[6pt]
3x + 12 &= 2x + 24\\[6pt]
x &= 12.
\end{aligned}
$$
Der Sohn ist $12$ Jahre alt und sein Vater $36$. In $12$ Jahren werden sie $24$ und $48$ Jahre alt sein, $48$ ist zweimal $24$.
:::

:::teorema{#tempi-e-lavori titolo="Zeiten und Arbeitsleistungen"}
Jemand, der einen Job in $t$ Stunden mit konstanter Geschwindigkeit beendet, schließt $\dfrac{1}{t}$ des Jobs jede Stunde ab. Wenn zwei Personen zu ihren üblichen Preisen zusammenarbeiten, fügen Sie die Fraktionen, die sie pro Stunde zu ergänzen.

Ein Mitarbeiter kann eine Reihe von Dokumenten in $6$ Stunden und ein Kollege kann die gleiche Arbeit in $3$ Stunden. Gemeinsam, in einer Stunde, beenden sie
$$
\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}
$$
Die Arbeit wird in $2$ Stunden abgeschlossen. Die Zeit, die wir zusammen verbringen, ist kürzer als jede der beiden Zeiten, denn jeder hat nur einen Teil der Arbeit.
:::

:::teorema{#resti-e-cicli titolo="Reste und wiederkehrende Vorgänge"}
Die Teilung einer natürlichen Zahl $a$ durch eine nichtzero natürliche Zahl $b$ ergibt einen Quotient $q$ und eine **remainder** $r$ weniger als $b$, mit $a = b \cdot q + r$. $100$ durch $7$ zu teilen, gibt $14$ und $2$ wegen $100 = 7 \cdot 14 + 2$.

Der Rest ist nötig, wenn eine Sequenz immer gleich wiederholt wird. Die Wochentage wiederholen sich alle $7$ Tage, also nach einem Vielfachen von $7$ Tagen ist der Wochentag der gleiche. Wenn heute Dienstag ist, werden in $100$ Tagen $14$ Wochen und weitere $2$ Tage vergehen, also Donnerstag.
:::

:::teorema{#conteggi titolo="Zählaufgaben"}
Zwei häufige Zählprobleme beinhalten Lücken und Paare.

- **Objekte und Intervalle.** Entlang einer Geraden mit zwei Extremen werden $n$ Objekte in einer Reihe durch $n - 1$ Intervalle getrennt. In einer Allee von $120\,\mathrm{m}$ mit einem Baum alle $10\,\mathrm{m}$, einschließlich der beiden Extreme, sind die Intervalle $\dfrac{120}{10} = 12$ und die Bäume $13$.
- **Paare.** In einer Gruppe von $n$ Personen sind die Paare $\dfrac{n(n-1)}{2}$. Jedes der $n$ Personen bildet ein Paar mit jedem der anderen $n - 1$, und so wird jedes Paar zweimal gezählt. Wenn $6$ Menschen ihre Hand schütteln, jedes Paar einmal, sind die Hände zu stecken $\dfrac{6 \cdot 5}{2} = 15$.
:::

:::definizione{#media titolo="Arithmetisches Mittel"}
Die **arithmetisches Mittel** Mehr Zahlen sind ihre Summen, geteilt durch die Zahl, die sie sind. Um die Summe zurückzugewinnen, multiplizieren Sie den Mittelwert mit der Anzahl der Werte.

Ein Student hat eine mittlere Note von $25$ über $4$ Prüfungen, so dass die Noten bis zu $4 \cdot 25 = 100$ addieren. Wenn der Student $30$ Punkte auf der fünften Prüfung, ist der neue Mittelwert
$$
\frac{100 + 30}{5} = 26.
$$
:::

## Tabellen und Daten lesen

:::definizione{#tabelle titolo="Eine Tabelle lesen"}
Jeder Wert in einer Tabelle erscheint an der Kreuzung einer Zeile und einer Spalte. Die Überschriften geben uns Auskunft, welche Werte und welche Einheiten sie verwenden. Die folgende Tabelle zeigt die Einnahmen für drei Geschäfte in zwei aufeinander folgenden Jahren in Tausenden von Euro.

| Geschäft | Erstes Jahr | Zweites Jahr |
|---|:-:|:-:|
| Mitte | $200$ | $230$ |
| Hafen | $120$ | $150$ |
| Standort | $80$ | $70$ |
| Insgesamt | $400$ | $450$ |

Wir können die Tabelle benutzen, um drei Arten von Fragen zu beantworten.

- Die **Differenz** zwischen zwei Daten. Die Einnahmen des Centro Shop erhöhen sich um $230 - 200 = 30$ tausend Euro und $30$ Tausende Euro erhöhen auch die Einnahmen aus dem Porto-Shop.
- **Prozentuale Veränderung.** Teilen Sie die Änderung durch den Anfangswert. Die Zunahme betrug $\dfrac{30}{200} = 15\%$ im Stadtzentrum und $\dfrac{30}{120} = 25\%$ im Hafengeschäft. Die gleiche Zunahme in Euro gibt verschiedene Prozentsätze, weil die anfänglichen Einnahmen unterschieden.
- Die **Quote** eines Teils der Gesamtsumme. Im zweiten Jahr verwirklicht der Hafen Shop $\dfrac{150}{450} = \dfrac{1}{3}$ von den gesamten Erträgen, d.h. ungefähr $33{,}3\%$.

Für mehr über die Berechnung der Prozentsätze, siehe Kapitel über Zahlen und Prozentsätze.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione
Im logischen Abschnitt des TOLC-E sind $13$ Fragen und die Zeit beträgt $30$ Minuten, so dass für jede Frage im Durchschnitt etwas mehr als zwei Minuten. Jede Frage hat fünf Antworten, von denen nur eine richtig ist. Eine korrekte Antwort ist $1$ Punkt, eine nicht gegebene Antwort ist $0$ Punkte und eine falsche Antwort entfernt $0{,}25$ Punkte.
:::

:::esempio{titolo="Negation in zwei Schritten"}
Annullieren Sie eine Aussage mit einem Quantifier und einem Connectivum in zwei Schritten. Schalten Sie den Quantifikator und verwenden De Morgans Gesetze, um das Folgende zu negieren. Von "alle Mitglieder bezahlten die Gebühr und unterschrieben das Formular" erhalten wir "mindestens ein Mitglied hat die Gebühr nicht bezahlt oder nicht unterzeichnet das Formular".
:::

:::esempio{titolo="Prämissen mit Pfeilen darstellen"}
Wenn man jede Prämisse als Pfeil zwischen Buchstaben schreibt, lesen die Ketten und Gegennamen direkt. Mit $P$ "Preis steigt," mit $V$ "Senken ab," mit $R$ "Produktion verringert," werden die Voraussetzungen "wenn der Preis steigt, sinken die Verkäufe" und "wenn die Verkäufe sinken, wird die Produktion verringert" zu $P \Rightarrow V \Rightarrow R$. Wenn die Produktion nicht zurückgegangen ist, gibt die umgekehrte Kette "die Verkäufe nicht gesunken" und dann "der Preis nicht gestiegen".
:::

:::esempio{titolo="Eine Antwort mithilfe eines Gegenbeispiels ausschließen"}
Ein gültiger Abschluss muss in jeder Situation im Einklang mit den Räumlichkeiten halten. Um eine Antwort zu beseitigen, finden Sie einen Fall, in dem die Voraussetzungen wahr sind und die Antwort falsch ist. Angesichts "alle Manager sprechen Englisch", ein englischsprachiger Mitarbeiter, der kein Manager ist, widerlegt "jeder, der Englisch spricht, ist ein Manager".
:::

:::esempio{titolo="Antworten durch Einsetzen überprüfen"}
Bei Problemen mit Alter, Überresten und Bestimmungen wird jede Antwort direkt auf den Text überprüft. Auf die Frage "Welche Zahl, geteilt durch $7$, gibt es $3$ Rest?" trifft die Antwort $45$ mit $45 = 7 \cdot 6 + 3$ zu.
:::

:::esempio{titolo="Gegensätzliche Aussagen"}
Wenn zwei Charaktere Aussagen machen, dass sie eine Leugnung der anderen sind, ist eine von ihnen wahr und die andere ist falsch. Wenn der Text sagt, dass eine einzige Erklärung falsch ist, dann ist die falsche Erklärung eine von diesen beiden, und alle anderen sind wahr.
:::
