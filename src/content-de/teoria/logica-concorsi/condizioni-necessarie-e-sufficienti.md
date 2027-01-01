---
titolo: "Notwendige und hinreichende Bedingungen"
sommario: "Hinreichende, notwendige sowie notwendige und hinreichende Bedingungen unterscheiden. Wir übertragen sprachliche Formulierungen in Implikationen mit der richtigen Richtung, prüfen Schlussfolgerungen und lösen Aufgaben zu Implikationsketten, Regelwerken und Ausschreibungen."
---

## Hinreichende Bedingung

:::definizione{#condizione-sufficiente titolo="Hinreichende Bedingung"}
Eine **Aussage** ist ein Satz, der entweder wahr oder falsch ist, zum Beispiel „Heute regnet es“ oder „Marco hat einen Führerschein“. Seien $A$ und $B$ zwei Aussagen. Man nennt $A$ eine **hinreichende Bedingung** für $B$, wenn immer dann, wenn $A$ wahr ist, auch $B$ wahr ist. Diesen Zusammenhang drückt man durch den Satz „Wenn $A$, dann $B$“ aus. Er heißt **Implikation**. Dabei ist $A$ die *Voraussetzung* und $B$ die *Folgerung*. In Auswahlprüfungen wird dieselbe Implikation unterschiedlich formuliert:

- "wenn $A$, dann $B$," oder "wenn $A$, $B$";
- "$A$ reicht für $B$" oder "$A$ reicht für $B$";
- "wenn $A$, $B$," oder "wenn $A$, $B$."

In der Erklärung "Wiegt eine Verpackung mehr als $20$ kg, so gilt ein Zuschlag", ist ein Gewicht von mehr als $20$ kg eine hinreichende Bedingung für den Zuschlag. Wenn wir wissen, dass eine Verpackung $25$ kg wiegt, können wir schlussfolgern, dass der Zuschlag für diese Verpackung gilt, ohne weitere Informationen zu benötigen.
:::

:::teorema{#quando-e-falsa titolo="Wann eine Implikation falsch ist"}
Die Implikation "wenn $A$, dann $B$" ist in nur einem Fall falsch, wenn $A$ wahr ist und $B$ falsch ist. Das trifft in den anderen drei Fällen zu.

| $A$ | $B$ | wenn $A$, dann $B$ |
| --- | --- | --- |
| W | W | W |
| W | F | F |
| F | W | W |
| F | F | W |

Der Satz "Wenn es regnet, nimmt Lukas den Bus" spricht nur von Regentagen, also wird er erst von einem Tag an widerlegt, an dem es regnet und Lukas nicht den Bus nimmt. An einem Tag ohne Regen kann Lukas den Bus nehmen oder zu Fuß gehen, und in beiden Fällen bleibt der Satz wahr. Die Tabelle gibt Antworten auf die Fragen, die sich auf die Situation beziehen *kann nicht* , weil die einzige Situation ausgeschlossen, "wenn $A$, dann $B$"ist die mit $A$ e $B$ Falsch.
:::

:::osservazione{#implicazione-e-inclusione titolo="Deutung mithilfe von Mengen"}
Wenn $A$ und $B$ Eigenschaften von Personen, Tieren oder Zahlen beschreiben, bedeutet die Aussage "wenn ein Element Eigentum $A$ hat, dann hat es Eigentum $B$" dass der Satz von Elementen mit Eigenschaft $A$ in der Gruppe von Elementen mit Eigenschaft $B$ enthalten ist. Die Aussage "Wenn ein Tier eine Katze ist, dann ist es ein Säugetier", sagt, dass die Gruppe der Katzen in der Reihe der Säugetiere enthalten ist.

::venn{tipo="incluso" zone="ab" nomi="mammiferi,gatti" titolo="Die Menge der Katzen ist in der Menge der Säugetiere enthalten. Eine Katze zu sein ist daher eine hinreichende Bedingung dafür, ein Säugetier zu sein"}

Ein Element des kleineren Kreises liegt auch im größeren Kreis, so dass eine Katze genug ist, um ein Säugetier zu sein. Ein Element des größeren Kreises, wie ein Hund, kann außerhalb des kleineren liegen, so dass ein Säugetier nicht genug, um eine Katze zu sein.
:::

## Notwendige Bedingung

:::definizione{#condizione-necessaria titolo="Notwendige Bedingung"}
Wir sagen, $B$ ist eine **notwendige Bedingung** für $A$, wenn $A$ nicht wahr sein kann, wenn $B$ falsch ist. Die häufigsten Ausdrucksformen sind:

- "$A$ nur wenn $B$," oder "$A$ nur wenn $B$";
- "für $A$ zu halten, ist $B$ erforderlich", "$B$ ist erforderlich" oder "$B$ muss halten";
- "ohne $B$ gibt es keine $A$";
- "$B$ ist für $A$ unverzichtbar."

In der Erklärung "Sie können den Prüfungsraum nur betreten, wenn Sie Identifikation zeigen", die Identifizierung ist eine notwendige Voraussetzung für die Einreise. Daher zeigte jeder, der eingegeben wurde, eine Identifikation, und jeder, der nicht gezeigt hat, eine Identifikation nicht. Die Aussage garantiert keinen Zugang zu jedem, der eine Identifikation zeigt, denn auch ein Kandidat mit einer Identifikation kann aus einem anderen Grund ausgeschlossen werden, wie z. B. spät ankommen.
:::

:::teorema{#necessaria-e-implicazione titolo="Zwei Lesarten derselben Implikation"}
$B$ ist eine *notwendige* Bedingung für $A$, wenn und nur wenn die Implikation "wenn $A$, dann $B$" gilt. So sind die beiden Aussagen

- "$A$ ist eine hinreichende Bedingung für $B$"
- "$B$ ist eine notwendige Bedingung für $A$"

Sie haben dieselbe Bedeutung. Jede Beteiligung wird in zwei Arten zu lesen, und das Antezedens ist hinreichend für die daraus resultierende, während die Folge ist notwendig für den Vorgänger. Die Regel gilt, weil "$B$ für $A$ notwendig ist" schließt nur den Fall aus, in dem $A$ wahr ist und $B$ falsch ist, was der einzige Fall ist, in dem "wenn $A$ dann $B$ falsch ist."

Für eine ganze $n$ ist die Aussage "wenn $n$ ein Vielfaches von $4$ ist, dann ist $n$ gleich" gehalten. Somit ist ein Vielfaches von $4$ ausreichend, um gleich zu sein, und sogar für ein Vielfaches von $4$ notwendig, weil eine ungerade Zahl nie ein Vielfaches von $4$ ist.
:::

:::attenzione{#solo-se titolo="„Nur wenn“ und „wenn“"}
„$A$ nur dann, wenn $B$“ bedeutet *nicht* dasselbe wie „$A$, wenn $B$“. Die Aussage „Das Tor öffnet sich nur, wenn man den Ausweis einsteckt“ bedeutet „Wenn sich das Tor öffnet, wurde der Ausweis eingesteckt“. Das Einstecken ist also notwendig. Ob es ausreicht, bleibt offen. Bleibt das Tor bei einem abgelaufenen Ausweis geschlossen, so gilt die Aussage trotzdem. „Das Tor öffnet sich, wenn man den Ausweis einsteckt“ bedeutet dagegen „Wenn man den Ausweis einsteckt, öffnet sich das Tor“. Diese Implikation verläuft in die entgegengesetzte Richtung.
:::

## Notwendige und hinreichende Bedingung

:::definizione{#condizione-necessaria-e-sufficiente titolo="Notwendige und hinreichende Bedingung"}
$A$ ist **notwendige und hinreichende Bedingung** für $B$ wenn beide Auswirkungen zusammen gelten "wenn $A$, dann $B$" und "wenn $B$, dann $A$". In diesem Fall $A$ und $B$ beide sind wahr oder beide falsch, und Sie schreiben "$A$ *genau dann, wenn* $B$". Andere Formulierungen sind "wenn und nur wenn" und "alle allein."

Der Satz "Alle Mitglieder, die die Gebühr gezahlt haben, erhalten die Karte nur" enthält zwei Implikationen. Das Wort *alle* besagt, dass jeder Partner, der die Karte bezahlt hat, die Karte erhält; das Wort *soli* sagt, dass der Empfänger der Karte bezahlt hat. Ein Partner, der die Karte nicht erhalten hat, hat die Gebühr nicht bezahlt, und ein Partner, der die Karte nicht bezahlt hat, erhält die Karte nicht.
:::

:::esempio{titolo="Vielfache von 6"}
Für eine ganze positive Zahl $n$ ist Mehrfach- $6$ erforderlich und ausreichend, um sowohl $2$ als auch $3$ zu wiederholen. Wenn $n$ mehrere $6$, d.h. $n = 6k$ mit $k$ Ganzen, dann $n = 2 \cdot 3k$ und $n = 3 \cdot 2k$, dann $n$ mehr als $2$ und $3$. Wenn dagegen $n$ mehrere $2$ und $3$ beträgt, enthält die Verteilung von $n$ in den Primärfaktoren sowohl $2$ als auch $3$, so dass $n$ mehrere $2 \cdot 3 = 6$ ist.
:::

:::osservazione{#quattro-casi titolo="Die vier möglichen Fälle"}
Um festzustellen, welche Art von Zustand $A$ für $B$ ist, überprüfen Sie die beiden Implikationen jeweils nacheinander.

| wenn $A$, dann $B$ | wenn $B$, dann $A$ | $A$ zu $B$ ist Bedingung |
| --- | --- | --- |
| gilt | nicht gültig | hinreichend, aber nicht notwendig |
| nicht gültig | gilt | notwendig, aber nicht hinreichend |
| gilt | gilt | notwendig und hinreichend |
| nicht gültig | nicht gültig | weder notwendig noch hinreichend |

Um zu zeigen, dass eine Implikation nicht in sich liegt, genügt ein **Gegenbeispiel**: ein Fall, in dem das Vorgeschichtet wahr ist und das Folgebeispiel falsch ist. Für eine ganze Zahl $n$ ist "$n$ ist ein Vielfaches von $4$" eine ausreichende, aber nicht notwendige Bedingung für "$n$ ist sogar", weil jedes Vielfache von $4$ gleich ist, während $6$ gleich ist, aber kein Vielfaches von $4$ ist. Andererseits ist "$n$ ein Vielfaches von $3$" weder eine notwendige noch eine hinreichende Bedingung für "$n$ ist sogar", weil $3$ ein Vielfaches von $3$ ist und seltsam ist, und $2$ ist auch und ist kein Vielfaches von $3$.

::venn{tipo="incluso" zone="ab" nomi="pari,multipli di 4" elementi="a:2,6,10;ab:4,8,12" titolo="Alle Vielfachen von $4$ sind gerade. Die Zahlen $2$, $6$ und $10$ sind gerade, aber keine Vielfachen von $4$"}

:::

## Sätze als Implikationen formulieren

:::teorema{#tabella-delle-formulazioni titolo="Tabelle der Formulierungen"}
Die Sätze der Tabelle ergeben sich aus den Auswirkungen. In der rechten Spalte der Pfeil verkürzt "wenn... dann...", wie im Argument über die Verbindungen, Negationen und Implikationen, und reicht von der hinreichenden Bedingung bis zur notwendigen Bedingung.

| Textsatz | Implikation |
| --- | --- |
| wenn $A$, dann $B$ | $A \Rightarrow B$ |
| es genügt, dass $A$ weil $B$ | $A \Rightarrow B$ |
| jedes Mal, wenn $A$, $B$ | $A \Rightarrow B$ |
| $A$ nur, wenn $B$ | $A \Rightarrow B$ |
| für $A$ ist es notwendig, dass $B$ | $A \Rightarrow B$ |
| ohne $B$ Sie haben nicht $A$ | $A \Rightarrow B$ |
| $A$ falls $B$ | $B \Rightarrow A$ |
| $A$, es sei denn, $B$ | nicht $B \Rightarrow A$ |
| $A$ genau dann, wenn $B$ | $A \Rightarrow B$ und $B \Rightarrow A$ |

Die Regel, den Pfeil zu richten, ist nur eine. Was wird durch "wenn" eingeführt, "es genügt, dass" oder "wenn" steht am Anfang des Pfeils, während was von "nur wenn" eingeführt wird, "ist es notwendig, dass" oder "notwendig, dass" am Ende. Der Satz "Die Rückerstattung wird nur dann gezahlt, wenn die Quittung vorgelegt wird" wird dann "Rückzahlung" gefolgt von dem Pfeil und "eingereichte Empfang".
:::

:::osservazione{#a-meno-che titolo="„Es sei denn“"}
In den logischen Quizen lautet der Satz "$A$," es sei denn, $B$" mit "wenn nicht $B$, dann $A$." Der Satz "Der Zug fährt pünktlich ab, es sei denn, es gibt einen Streik" bedeutet "wenn es keinen Streik gibt, fährt der Zug pünktlich ab." Der Satz sagt nicht, was passiert, wenn der Streik stattfindet, denn dann kann der Zug zu spät oder pünktlich fahren. Das "Nicht," das "es sei denn" folgt, ist pleonastisch, d.h. es hat keinen Wert der Negation.
:::

:::teorema{#contronominale titolo="Kontraposition einer Implikation"}
Die Implikation "wenn $A$, dann $B$" entspricht seinem **Kontrapositiv**, "wenn nicht $B$, dann nicht $A$." Mit anderen Worten, die beiden Aussagen sind in den gleichen Fällen wahr und falsch in den gleichen Fällen. Tatsächlich ist der einzige Fall, in dem eine der beiden Implikationen falsch ist, der, in dem $A$ wahr ist und $B$ falsch ist. Das Kontrapositiv von "Wenn ein Kandidat die schriftliche Prüfung bestanden hat, werden sie zur mündlichen Prüfung zugelassen" lautet "Wenn ein Kandidat nicht zur mündlichen Prüfung zugelassen ist, haben sie die schriftliche Prüfung nicht bestanden."

Die anderen beiden Implikationen, die mit "wenn $A$, dann $B$" verbunden sind, nämlich das *converse*, "wenn $B$, dann $A$" und das *inverse*, "wenn nicht $A$, dann nicht $B$", sind nicht gleichbedeutend mit der ursprünglichen Implikation. Sie sind einander gleich, weil das Gegenteil das Gegenpositiv des Gegenmittels ist. Die vollständigen Wahrheitstabellen sind im Thema Bindeglieder, Negationen und Implikationen enthalten.
:::

## Gültige Schlüsse

:::teorema{#modus-ponens titolo="Modus ponens"}
Wenn die beiden Prämissen "wenn $A$, dann $B$" und "$A$" wahr sind, dann ist $B$ auch wahr. Diese Regel ist die Definition einer hinreichenden Bedingung. Aus dem Gelände "Wenn ein Kandidat die schriftliche Prüfung bestanden hat, werden sie zur mündlichen Prüfung zugelassen" und "Giorgio hat die schriftliche Prüfung bestanden", so folgt, dass Giorgio zur mündlichen Prüfung zugelassen ist.
:::

::::teorema{#modus-tollens titolo="Modus tollens"}
Wenn die beiden Prämissen "wenn $A$, dann $B$" und "nicht $B$" wahr sind, dann ist "nicht $A$" wahr. Aus dem Gelände "Wenn ein Kandidat die schriftliche Prüfung bestanden hat, werden sie zur mündlichen Prüfung zugelassen" und "Giorgio ist nicht zur mündlichen Prüfung zugelassen", so folgt, dass Giorgio nicht die schriftliche Prüfung bestanden hat. Diese Regel ist nützlich in Fragen, in denen die gegebene Tatsache die Negation des Folgerungen ist.

:::dimostrazione
Wenn $A$ wahr wären, dann wäre durch Modus ponens $B$ auch wahr, während die zweite Prämisse besagt, dass $B$ falsch ist. $A$ ist daher falsch.
:::
::::

:::osservazione{#schema-delle-deduzioni titolo="Die vier Schlussweisen im Vergleich"}
Angesichts der Prämisse "wenn $A$, dann $B$" und einer zweiten Prämisse über nur eine der beiden Aussagen, gibt es vier Fälle.

| Prämissen | Schlussfolgerung | Die Schlussfolgerung ist |
| --- | --- | --- |
| $A \Rightarrow B$ und $A$ | $B$ | gültig (modus ponans) |
| $A \Rightarrow B$ bis nicht $B$ | nicht $A$ | gültig (modus tollens) |
| $A \Rightarrow B$ und $B$ | $A$ | ungültig (Behauptung der Folge) |
| $A \Rightarrow B$ bis nicht $A$ | nicht $B$ | ungültig (Verneinung des Antezedens) |

Die gültigen Schlussfolgerungen beginnen mit einem wahren Vorgeschichte oder einem falschen Folgewert. Wenn wir stattdessen nur wissen, dass der Vorgeschichte falsch ist oder dass die Folge wahr ist, dann folgt nichts der anderen Aussage.
:::

## Ungültige Schlüsse

:::attenzione{#affermazione-del-conseguente titolo="Bejahung des Konsequens"}
Aus den Prämissen „Wenn $A$, dann $B$“ und „$B$“ folgt *nicht* $A$. Aus „Wenn es regnet, ist die Straße nass“ und „Die Straße ist nass“ lässt sich kein Regen folgern. Die Straßenreinigung könnte die Straße gewaschen haben. In der Wahrheitstafel der Implikation gibt es zwei Zeilen, in denen $B$ wahr ist. In einer ist $A$ wahr, in der anderen $A$ falsch. Die Implikation ist in beiden Zeilen wahr.
:::

:::attenzione{#negazione-dell-antecedente titolo="Verneinung des Antezedens"}
Aus „Wenn $A$, dann $B$“ und „Nicht $A$“ folgt *nicht* „Nicht $B$“. Aus „Wenn es regnet, ist die Straße nass“ und „Heute regnet es nicht“ lässt sich nicht folgern, dass die Straße trocken ist. Sie könnte gewaschen worden sein. Wer diesen Fehler macht, verwendet die Aussage „Wenn nicht $A$, dann nicht $B$“. Diese ist zur gegebenen Implikation nicht äquivalent.
:::

:::osservazione{#non-si-puo-stabilire titolo="Die Antwort „nicht entscheidbar“"}
Viele Fragen stellen sich unter den Optionen "nicht zu bestimmen." Dies ist die richtige Antwort, wenn es zwei Situationen gibt, die beide mit allen Voraussetzungen übereinstimmen, in denen die geforderte Aussage in der ersten und in der zweiten wahr ist. Unter den Voraussetzungen "Wenn es schneit, ist die Schule geschlossen" und "Heute ist die Schule geschlossen" ist es gut, einen Schneetag und einen Schneelosen Tag zu haben, an dem die Schule für die Wahl geschlossen ist. Man kann also nicht feststellen, ob heute Schneefälle auftreten.
:::

## Implikationsketten

:::teorema{#proprieta-transitiva titolo="Transitivität"}
Wenn "wenn $A$, dann $B$" und "wenn $B$, dann $C$" halten, dann "wenn $A$, dann $C$" auch. Wenn $A$ wahr ist, dann macht die erste Implikation $B$ wahr, und die zweite macht $C$ wahr. Aus den Prämissen "Wenn Franco in den Urlaub geht, füllt Maria für ihn" und "Wenn Maria für Franco ausfüllt, arbeitet Carlo auch samstags", so folgt, dass, wenn Franco in den Urlaub geht, Carlo auch samstags arbeitet. Eine Kette kann mehr Verbindungen haben, und die Regel gilt für ein Glied nach dem anderen.
:::

:::osservazione{#catene-all-indietro titolo="Eine Schlusskette rückwärts durchlaufen"}
Jedes Glied durch sein Kontrapositiv zu ersetzen lässt uns der Kette in die entgegengesetzte Richtung folgen, wobei alle Aussagen negiert werden.

| Kette nach vorn | Kette nach hinten |
| --- | --- |
| $A \Rightarrow B \Rightarrow C$ | nicht $C \Rightarrow$ nicht $B \Rightarrow$ nicht $A$ |

Wenn ein Mitarbeiter, der an dem Projekt teilnimmt, den Kurs besucht und der Kurs besucht, erhält er das Zertifikat, dann hat ein Mitarbeiter ohne Zertifikat den Kurs nicht besucht und ist deshalb nicht am Projekt beteiligt. In den Fragen ist die bekannte Zahl oft die Negation des letzten Ringes, und die Kette rückwärts führt zur Antwort mit einem wiederholten Modus Tollens.
:::

:::attenzione{#catene-spezzate titolo="Pfeile ohne Anschluss"}
Zwei Implikationen bilden nur eine Kette, wenn die Folge der ersten mit dem Antezedens der zweiten zusammenfällt. Unter den Voraussetzungen "Wenn es einen Streik gibt, arbeitet Paola von zu Hause aus" und "Wenn es schneit, dann arbeitet Paola von zu Hause aus" folgt keine Verbindung zwischen Streik und Schnee. Beide Pfeile kommen beide zu "Paola arbeitet von zu Hause aus," also wissen, dass Paola arbeitet von zu Hause aus nicht sagt, was der beiden Ursachen aufgetreten ist, und es kann sein, dass es keine von beiden gab.
:::

## Regelwerke und Ausschreibungen

:::esempio{#requisiti-necessari titolo="„Teilnehmen darf nur, wer …“"}
In dem Ausschreibungstext heißt es: "Nur Bewerber, die das Diplom und den Führerschein B besitzen, können am Wettbewerb teilnehmen." Der Satz lautet: "Wenn ein Kandidat teilnimmt, dann hat er das Diplom und hat den Führerschein B," also ist jede Anforderung eine Bedingung *notwendig*.

- Jeder, der teilnimmt, hat ein Diplom und eine Lizenz, von modus ponens.
- Wer kein Diplom hat oder keine Lizenz besitzt, nimmt nicht an modus tollens teil. Das Fehlen einer einzigen Anforderung reicht aus.
- Ob ein Kandidat, der beide Anforderungen erfüllt, teilnimmt, ist unbekannt, weil die Ankündigung nicht sagt, dass die Anforderungen zu erfüllen ausreichend ist.

Die Negation von "hat ein Diplom und hat eine Lizenz" ist "hat kein Diplom oder hat keine Lizenz", durch De Morgans Gesetze, eingeführt in das Thema über Bindemittel.
:::

:::esempio{#requisiti-sufficienti titolo="Hinreichende Voraussetzungen und „alle und nur diejenigen“"}
Zwei Regelwerke behandeln einen Kandidaten, der $18$ Punkte auf der schriftlichen Prüfung unterschiedlich erzielte.

- "Die Aufnahme von mindestens $21$ Punkten auf der schriftlichen Prüfung genügt für die Aufnahme in die mündliche Prüfung." Die Regel richtet sich nur an diejenigen, die mindestens $21$ Punkte erzielt haben, so dass wir nicht feststellen können, ob der Kandidat, der $18$ Punkte erzielte, zugelassen ist.
- "Alle und nur diejenigen Kandidaten, die mindestens $21$ Punkte in der schriftlichen Prüfung erzielen, sind zur mündlichen Prüfung zugelassen." Die Bewertung von mindestens $21$ Punkten ist notwendig und hinreichend, so dass der Kandidat, der $18$ Punkte erzielte, nicht zugelassen ist.
:::

:::osservazione{#necessariamente-vera titolo="„Notwendig wahr“, „möglicherweise wahr“, „kann nicht wahr sein“"}
Prüfungsfragen bitten Sie, eine Erklärung in Bezug auf Prämissen, die als wahr angenommen werden, zu klassifizieren.

- Eine Aussage **muss wahr sein**, wenn sie in jeder Situation im Einklang mit den Prämissen wahr ist.
- Eine Aussage **kann nicht wahr sein** wenn sie in jeder Situation falsch ist, die mit den Voraussetzungen übereinstimmt.
- Eine Aussage *kann wahr sein*, wenn es mindestens eine Situation gibt, die mit den Prämissen übereinstimmt, in denen sie wahr ist.

Angesichts der Prämisse "Wenn es regnet, nimmt Luca den Bus", kann die Aussage "es regnet und Luca nimmt den Bus nicht" nicht wahr sein, denn das ist der einzige Fall, in dem die Implikation falsch ist. Die Aussage "es regnet nicht und Luca nimmt den Bus" kann wahr sein, und die Aussage "wenn Luca den Bus nicht nimmt, dann regnet es nicht" muss wahr sein, weil es das Gegenpositiv der Prämisse ist.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Randskizze und Ausschluss von Antwortmöglichkeiten"}
Fragen zu Bedingungen und Implikationen können mit ein paar Anmerkungen am Rande gelöst werden.

- **Ränder Pfeil**: Sie schreiben die Prämisse als Pfeil, mit den Initialen der Aussagen. "Wenn", "es ist genug, dass" und "jedes Mal, wenn" stehen am Anfang des Pfeils; "nur wenn", "es muss" und "es ist notwendig, dass" am Ende.
- **Ein einziger Äquivalent**: Zwischen umgekehrt, entgegengesetzt und konnominal ist das einzige Äquivalent zu der angegebenen Implikation das Gegennominal. Die Optionen mit dem Gegenteil oder dem Gegenteil werden beseitigt, und da umgekehrt und umgekehrt sind sie gleichwertig, zwei Optionen, die das gleiche in verschiedenen Formen sagen, sind beide falsch, wenn die richtige Antwort ist eine.
- **Der verbotene Fall**: Angesichts der Prämisse "wenn $A$ dann $B$" ist die einzige unmögliche Situation "$A$ und nicht $B$." In den Fragen "kann nicht wahr sein" sucht man nach der Option, die der Vorgänger sagt und die daraus resultierenden leugnet.
- **Gegenbeispiel**: Eine Option kann nur dann verworfen werden, wenn sie mit den Voraussetzungen für eine falsche Option übereinstimmt.
- **Ketten**: Die Pfeile befinden sich in einer Reihe; wenn die bekannten Daten das letzte Glied leugnen, geht die Kette rückwärts und verneint jeden Ring.
:::
