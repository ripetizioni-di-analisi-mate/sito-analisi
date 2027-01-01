---
titolo: "Deduktives Schließen mit Tabellen"
sommario: "Aus Hinweisen erschließen, wer was tut. Wir nutzen Zuordnungstabellen und lösen Aufgaben zu Reihenfolgen, Sitzordnungen am Tisch, Dienstplänen, ehrlichen und lügenden Personen sowie zu einer vorgegebenen Anzahl wahrer Aussagen."
---

## Was ist eine Deduktionsaufgabe?

:::definizione{#problema-di-deduzione titolo="Deduktionsaufgabe"}
Bei einer **Deduktionsaufgabe** sind mehrere Personen, die ihnen zuzuordnenden Merkmale und eine Reihe von **Hinweisen** oder Bedingungen gegeben. Die Merkmale können zum Beispiel ein Beruf, ein Wohnort, ein Platz in einer Reihe oder ein Diensttag sein. Gesucht sind alle Zuordnungen, die jeden Hinweis erfüllen. Fast immer gibt die Aufgabe vor, dass alle Merkmale verschieden sind. Dann erhält jede Person genau ein Merkmal, und keine zwei Personen haben dasselbe Merkmal.

Wenn Anna, Bruno und Carla in drei verschiedenen Büros arbeiten, in der Zivilregister, in der Kasse und in der Steuerbehörde, genau eines von ihnen arbeitet in jedem Büro. Der Hinweis "Carla arbeitet weder in der Zivilregister- noch in der Steuerbehörde" lässt ihr nur ein mögliches Büro, so dass Carla im Archivamt arbeitet.
:::

:::osservazione{#soluzione-unica titolo="Eine oder mehrere Lösungen"}
Die Hinweise auf eine gut konstruierte Frage können eine mögliche Aufgabe oder mehrere verlassen. Im ersten Fall ist die Frage direkt ("Wer arbeitet im Finanzamt?"). In der zweiten Frage fragt sie, was in jeder Lösung steckt, oder welche weiteren Informationen eine einzige bestimmen würden. Zwei Lösungen können auch nur in Details unterscheiden, die Frage nicht fragen: Wenn Luca und Nicola den Saft und das Wasser austauschen können, "Wer hat den Kaffee?" kann noch nur eine Antwort haben.
:::

## Logikraster

:::definizione{#griglia-di-deduzione titolo="Logikraster"}
Ein **Logikgitter** ist eine Kreuztabelle mit Personen in den Zeilen und Werten einer Eigenschaft auf den Spalten. In jedes Feld schreibt man ein ✗, wenn die Hinweise die Zuordnung ausschließen, und ein ✓, wenn die Zuordnung sicher ist. Das Netz zeichnet auf, was bereits abgeleitet wurde, damit nicht alle im Auge behalten werden müssen.

Drei Freunde, Davide, Elisa und Fabio, besitzen jeweils ein anderes Haustier: eine Katze, einen Hund oder einen Papagei. Davide hat die Katze nicht, und Fabio hat weder die Katze noch den Hund. Nach Eingabe dieser Hinweise sieht das Gitter wie folgt aus.

| | Katze | Hund | Papageien |
| --- | --- | --- | --- |
| David | ✗ | | |
| Elisa | | | |
| Fabio | ✗ | ✗ | |
:::

::::teorema{#caselle-escluse-e-certe titolo="Zeilen- und Spaltenregel"}
Wenn jede Person genau einen Wert hat und jeder Wert genau einer Person gehört, gelten zwei Regeln für ein Logikgitter.

- Wenn in einer Zeile oder Spalte alle Felder mit Ausnahme eines Feldes.
- Steht in einem Feld ein ✓, werden alle anderen Felder derselben Zeile und Spalte mit ✗ markiert.

Im Tiergrill hat Fabios Linie zwei silbern, also hat Fabio einen Papagei. Darum wird die Kolonne des Papagei in den Reihen Davids und Elisas empfangen.

:::dimostrazione
In jeder Zeile steht genau ein ✓, da jeder Person genau ein Wert zugeordnet ist. Sind alle anderen Werte ausgeschlossen, bleibt dieser eine übrig. Ebenso enthält jede Spalte nur ein ✓, da jeder Wert genau einer Person zugeordnet ist. Ein ✓ schließt also alle anderen Felder derselben Zeile und Spalte aus.
:::
::::

:::esempio{#propagazione-dei-vincoli titolo="Folgerungen aus den Bedingungen übertragen"}
Die Anwendung einer Regel führt zu einem neuen. Dieser Prozess wird **constraint propagation** genannt. Im Haustierproblem, nachdem Fabio für den Papagei ✓ markiert ist, hat Davide eine Reihe für die Katze und den Papagei, also hat Davide den Hund. Und die Katze hat nun in den Reihen Davids und Fabioss, und die Katze ist Elisa.

| | Katze | Hund | Papageien |
| --- | --- | --- | --- |
| David | ✗ | ✓ | ✗ |
| Elisa | ✓ | ✗ | ✗ |
| Fabio | ✗ | ✗ | ✓ |

Jeder Schritt verwendet einen einzigen Hinweis oder eine Regel. Das Raster ist abgeschlossen, sobald jede Zeile eine ✓ enthält.
:::

:::definizione{#griglie-con-piu-categorie titolo="Raster mit zwei Merkmalen"}
Mit zwei Eigenschaften, wie Beruf und Stadt, verwenden Sie eine Tabelle mit einer Reihe pro Person und einer Spalte pro Merkmal. Die Hinweise, die zwei Merkmale miteinander verbinden, wie "der Lehrer lebt in Rom," werden in beiden Versen verwendet. Ein Hinweis, der Merkmale wie "der Lehrer lebt in Rom" verbindet, kann Informationen über die eine oder andere Charakteristik mit der anderen verbinden. Dieser Schritt ist die **conconnominale** des Hinweises: "Wenn eine Person der Lehrer ist, dann lebt sie in Rom" bedeutet "wenn eine Person nicht in Rom lebt, dann ist sie nicht der Lehrer." Die Gleichwertigkeit einer Implikation mit ihrer Gegenbezeichnung wird auf das Thema "Verbindungen, Ablehnungen und Auswirkungen" verwiesen.
:::

:::attenzione
Aus dem Hinweis „Die Lehrkraft lebt in Rom“ folgt *nicht*, dass jede in Rom lebende Person die Lehrkraft ist, sofern der Text nicht genau eine Person je Stadt vorsieht. Wohnen drei Personen in drei verschiedenen Städten, sind beide Aussagen gleichbedeutend. Verteilen sich aber vier Personen auf nur zwei Städte, darunter Rom, kann dort auch jemand wohnen, der nicht unterrichtet.
:::

## Anordnungen in einer Reihe

:::definizione{#disposizioni-in-fila titolo="Anordnungen in einer Reihe"}
In einer **Ausstellung in einer Reihe** nehmen die Menschen Positionen $1, 2, 3, \ldots$: in einer Warteschlange ist die Position $1$ derer, die zuerst bedient werden, in einer Reihe von Stühlen oder Parkplätzen die Position $1$ die links. Jeder Hinweis wird zu einer Bedingung auf die Nummern der Positionen.

| Hinweis | Bedingung |
| --- | --- |
| Bea ist gleich hinter Ciro | Lage von Bea $=$ Lage von Cyrus $+ 1$ |
| "Dina ist hinter Ezio" | Position von Dina größer als Ezio Position |
| "Ilda ist neben Gianni" | Die beiden Positionen unterscheiden sich von $1$ |
| "Lino ist an einem Ende" | Lein ist in der ersten oder letzten Position |

Die Tabelle drückt alle Hinweise in der gleichen Form aus, so dass sie verglichen werden können.
:::

:::esempio{titolo="Vier Personen in einer Warteschlange"}
Gianni, Ilda, Lino und Mia stehen am Schalter Schlange. Lino steht an einem Ende der Warteschlange und vor Mia. Ilda steht direkt hinter Gianni. Mia steht nicht neben Lino.

Da Lino vor Mia steht, ist Lino nicht der letzte, also der erste. Mia ist nicht neben Lino, also ist Mia in Position $3$ oder $4$. Wäre Mia in Position $3$, würden Gianni und Ilda $2$ und $4$ bleiben, die nicht aufeinander folgen. Also Mia ist vierte, Gianni zweite und Ilda dritte, und die Reihenfolge ist
$$
\text{Lino},\ \text{Gianni},\ \text{Ilda},\ \text{Mia}.
$$
:::

:::attenzione
„Hinter“ und „direkt hinter“ sind unterschiedliche Hinweise. „Dina steht hinter Ezio“ gilt auch, wenn zwischen beiden andere Personen stehen. Bei „Dina steht direkt hinter Ezio“ müssen beide Plätze unmittelbar aufeinanderfolgen. In der Reihenfolge Ezio, Aldo, Dina ist die erste Aussage wahr und die zweite falsch.
:::

## Sitzordnungen an einem Tisch

:::definizione{#tavolo-rotondo titolo="Sitzordnungen an einem runden Tisch"}
In Fragen mit einem runden Tisch sind die Plätze gleich weit entfernt und die Menschen sind in Richtung Zentrum gerichtet. Wenn man den Tisch von oben betrachtet, folgt der Tisch einer Person **rechts** dem, der ihr gegen den Uhrzeigersinn folgt, und der Tisch **rechts** folgt dem Tisch im Uhrzeigersinn. Wenn die Plätze gleich sind, ist die Person *gegenüber* die Person, die man erreicht, indem man die Hälfte der Plätze bewegt; mit sechs Plätzen kommen Sie um drei.

Alle Menschen mit der gleichen Anzahl von Plätzen zu drehen ändert nicht, wer neben wem ist, so können Sie den Platz einer Person zu setzen und die anderen in Bezug auf sie. Die Plätze $0, 1, 2, \ldots$ werden gegen den Uhrzeigersinn von dieser Person aus nummeriert. Mit dieser Nummerierung ist die rechte Stelle von Platz $k$ Platz $k + 1$, die linke Stelle $k - 1$ Platz und wenn man den letzten Platz überschreitet, beginnt man von $0$.
:::

:::esempio{titolo="Sechs Personen an einem Tisch"}
Carlo, Dafne, Ennio, Fulvia, Gino und Ilda sitzen um einen runden Tisch mit sechs Sitzen, die in Richtung Zentrum gerichtet sind. Fulvia ist vor Carlo; Dafne ist rechts von Carlo; Gino ist gegenüber Dafne; Ilda ist nicht neben Fulvia.

Carlo setzt sich an Platz $0$. Fulvia ist also gegenüber an Platz $3$ und Dafne, rechts von Carlo, an Platz $1$. Gino ist gegenüber von Dafne, also ist er an Platz $1 + 3 = 4$. Es bleiben die Plätze $2$ und $5$; Platz $2$ ist neben Platz $3$ von Fulvia, daher ist Ilda auf Platz $5$ und Ennio auf Platz $2$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" punti="0,-2,pieno;1.732,-1,pieno;1.732,1,pieno;0,2,pieno;-1.732,1,pieno;-1.732,-1,pieno" segmenti="0,-2,0,2;1.732,-1,-1.732,1;1.732,1,-1.732,-1" etichette="-0.4,-2.65,Carlo;2.05,-1.3,Dafne;2.05,1.15,Ennio;-0.45,2.4,Fulvia;-2.95,1.15,Gino;-2.75,-1.3,Ilda" xmin=-3.6 xmax=3.6 ymin=-3.1 ymax=2.9 legenda=0 titolo="Tisch von oben. Von Carlo aus folgen gegen den Uhrzeigersinn Dafne, Ennio, Fulvia, Gino und Ilda. Die gestrichelten Strecken verbinden die jeweils gegenüber sitzenden Personen"}

:::

:::attenzione
In der oberen Ansicht erscheint die rechte Seite eines Tisches oben links des Lesers. Im Sechssitz-Diagramm ist Fulvias rechte Nachbarin Gino, der sich nach Fulvias Linkem zieht, weil er ihr gegen den Uhrzeigersinn folgt. Aus diesem Grund, bestimmen Sie rechts und links mit der gegen den Uhrzeigersinn Konvention statt der Positionen auf der Seite.
:::

## Schichten und Arbeitspläne

:::definizione{#turni-e-calendari titolo="Schichten und Arbeitspläne"}
In einem Schichtproblem haben Tage oder Zeitnischen eine feste Reihenfolge und werden wie Positionen in einer Reihe behandelt, so dass Montag die Position $1$ ist Dienstag die $2$ und so weiter. "Am nächsten Tag" steht für "unmittelbar hinten" und "zwei aufeinander folgende Tage" für "zwei nebeneinander liegende Positionen." Wenn eine Person mehrere Schichten erhält, wird eine Tabelle mit den Tagen auf den Spalten verwendet und in jeder Spalte die Schichtmitglieder.

Wenn Aldo, Bruno und Ciro sechs Nächte abdecken, zwei Nächte, und keiner zwei Nächte aufeinanderfolgenden, kann der Montagsschichter nicht Dienstags sein. Ein solcher Hinweis schließt also eine Person vom Vortag bis zum nächsten Tag aus.
:::

:::esempio{titolo="Vier Kollegen an vier Tagen"}
Ornella, Piero, Teresa und Ugo sind jeden Tag im Büro, von Montag bis Donnerstag. Ornella arbeitet weder am Montag noch am Donnerstag; Piero arbeitet am Tag nach Ornella; Teresa arbeitet nach Ugo; Teresa arbeitet nicht am Dienstag.

Ornella arbeitet am Dienstag oder Mittwoch. Wenn er am Mittwoch arbeitete, würde Piero am Donnerstag arbeiten, und in Ugo und Teresa würden sie am Montag und Dienstag bei Teresa am Dienstag bleiben, weil er nach Ugo arbeitet; das widerspricht dem letzten Hinweis. Ornella arbeitet also am Dienstag und Piero am Mittwoch. Da Teresa nach Ugo arbeitet, arbeitet Ugo am Montag und am Donnerstag.
:::

## Wahrheitssager und Lügner

:::definizione{#veri-e-bugiardi titolo="Wahrheitssager und Lügner"}
In **Wahrheits- und Lügner-**-Problemen ist jede Person eine von zwei Arten: Ein **Wahrheits-Teller** sagt immer etwas Wahres und ein **Liar** sagt immer etwas Falsches. Daraus folgt, dass eine Aussage wahr ist, wenn und nur, wenn ihr Sprecher ein Wahrheitsvermittler ist. Diese Regel erlaubt das Überlegen von den Aussagen zu den Typen der Sprecher und umgekehrt.

Wenn Lucio ein Wahrheitshändler ist und sagt: "Mirta ist eine Lügnerin", dann ist Mirta eine Lügnerin. Wenn Lucio ein Lügner ist, ist seine Aussage falsch, also ist Mirta eine Wahrhaftige.
:::

::::teorema{#metodo-per-ipotesi titolo="Methode der Annahme und des Widerspruchs"}
Um den Typ einer Person zu bestimmen, nehmen Sie an, die Person sei ein Wahrheitshändler und folgere die Konsequenzen der Aussagen. Wenn dies zu einem Widerspruch führt, mit jemandem, der sowohl ein Wahrheitsverkäufer als auch ein Lügner sein muss, ist die Annahme falsch und die ursprüngliche Person ein Lügner. Wenn es keinen Widerspruch gibt, testen Sie auch die entgegengesetzte Annahme. Wenn nur eine Annahme eine konsistente Zuordnung erlaubt, wird der Typ dieser Person bestimmt. Die Komplettlösung ist einzigartig, wenn es genau eine konsistente Zuordnung von Typen für alle gibt.

:::dimostrazione
Jeder Mensch ist ehrlich oder lügt und kann nicht beides sein. Wenn die Hypothese "echt" einen Widerspruch erzeugt, kann diese Hypothese nicht wahr sein, also bleibt nur die andere.
:::
::::

:::esempio{titolo="Zwei miteinander verknüpfte Aussagen"}
Marco sagt: "Nadia ist eine Lügnerin." Nadia sagt: "Marco und ich sind gleich."

Angenommen, Marco ist ein Lügner. Seine Aussage ist dann falsch, so dass Nadia eine Wahrheitsverkäuferin ist. Ihre Aussage muss daher wahr sein, was Marco zu einem Wahrheitshändler wie sie machen würde, der der Annahme widerspricht. Also ist Marco **sinzero** und Nadia **lugida**. Als Check ist Nadias Aussage falsch, weil die beiden unterschiedliche Typen sind, die mit Nadias Lügen übereinstimmen.
:::

:::osservazione{#frasi-ricorrenti titolo="Drei wiederkehrende Aussagen"}
Einige Behauptungen erscheinen oft und haben eine feste Folge, die man durch die Prüfung der beiden Arten von Sprechern erhält.

- Niemand kann sagen: "Ich bin ein Lügner." Ein aufrichtiger Mann würde den Falschen sagen und ein Lügner würde die Wahrheit sagen, und keiner von beiden Fällen ist möglich.
- Wenn $X$ sagt "$Y$ ist ehrlich," dann sind $X$ und $Y$ gleich, wenn $X$ sagt "$Y$ ist Lügner," dann sind sie anders. Ein aufrichtiger Mensch beschreibt $Y$, wie er ist, während ein Lügner ihm den anderen zuschreibt.
- Wenn $X$ sagt "$Y$ und ich sind gleich" dann ist $Y$ ehrlich, was auch immer die Art von $X$ ist. Wenn $X$ aufrichtig ist, ist $Y$ seiner Art, dh aufrichtig; wenn $X$ ist ein Lügner, $Y$ ist eine andere Art als $X$, das heißt, immer noch ehrlich.

Diese Folgen stellen oft jemandes Typ fest, ohne Annahmen zu testen.
:::

## Wer war es? Widersprüchliche Aussagen

:::definizione{#affermazioni-contraddittorie titolo="Widersprüchliche Aussagen"}
Zwei Behauptungen sind **contraddktori**, wenn eine die Negation der anderen ist, dann ist eine der beiden wahr und die andere ist falsch. Sie sind widersprüchlich: "Es war Bruno" und "Es war nicht Bruno." Auch die Behauptung einer Person und der Satz einer anderen, die "diese Person lügt" sagt, sind widersprüchlich, weil die zweite besagt, dass die erste falsch ist. Zur Ablehnung von Satzsätzen wird auf das Thema "Verbindungen, Ablehnungen und Auswirkungen" verwiesen.
:::

:::teorema{#chi-e-stato titolo="Aufgaben mit einer festen Anzahl wahrer Aussagen"}
In vielen Fragen hat nur eine Person gehandelt, manche Leute machen eine Aussage, und der Text sagt, wie viele Aussagen wahr sind, zum Beispiel "genau eine ist falsch." Wenn es ein widersprüchliches Paar gibt, dann enthält das Paar genau eine wahre und eine falsche Aussage, dann ist die Anzahl der wahren Aussagen unter den übrigen bestimmt. Wenn es keine widersprüchlichen Paare gibt, dann ist jeder mögliche Schuldige zu spüren und man zählt die wahren Behauptungen. Der Täter ist derjenige, für den die Zählung mit der Zahl im Text übereinstimmt.

Diese Methode funktioniert, weil jede Aussage entweder wahr oder falsch ist und, sobald der Täter fixiert ist, der Wahrheitswert jeder Aussage bestimmt wird.
:::

:::esempio{titolo="Genau eine falsche Aussage"}
Nur einer zwischen Aldo, Bruno, Carlo und Dino hat das Bürofenster geöffnet. Aldo sagt "Es war Bruno"; Bruno sagt "Es war Carlo"; Carlo sagt "Bruno lügt"; Dino sagt: "Ich war es nicht." Genau eine der vier Behauptungen ist falsch.

Brunos und Carlos Aussagen sind widersprüchlich, eine davon ist die einzige falsche. Aldo und Dino sagen daher die Wahrheit, und Aldos Aussage impliziert, dass **Bruno** es tat. Als Check, wenn Bruno es getan hat, ist seine eigene Aussage falsch und die anderen drei sind wahr.

| Täter | Aldo | Bruno | Carlo | Dino | falsch |
| --- | --- | --- | --- | --- | --- |
| Aldo | F | F | W | W | $2$ |
| Bruno | W | F | W | W | $1$ |
| Carlo | F | W | F | W | $2$ |
| Dino | F | F | W | F | $3$ |
:::

## Fragen zu den Antwortmöglichkeiten

:::definizione{#necessariamente-vera titolo="Notwendig wahr, möglich, unmöglich"}
Wenn die Hinweise mehrere Lösungen zulassen, verwenden Fragen drei Ausdrücke mit präziser Bedeutung.

- Eine Aussage ist **notwendig wahr**, wenn sie in *jeder* Lösung wahr ist.
- Eine Aussage *kann wahr sein*, wenn sie in mindestens einer Lösung wahr ist.
- Eine Aussage *kann nicht wahr sein* wenn sie in jeder Lösung falsch ist.

Alfio, Bruna und Cora stehen auf der Warteschlange; Alfio ist nicht der erste und Bruna ist vor Cora. Die Lösungen sind zwei: Bruna, Alfio, Cora und Bruna, Cora und Alfio. Also "Brünette ist die erste" ist notwendigerweise wahr, "Alfius ist die letzte" kann wahr sein und "Cora ist die erste" kann nicht wahr sein.
:::

:::osservazione{#informazione-aggiuntiva titolo="Zusatzinformation"}
Eine weitere häufig gestellte Frage ist: "Welche Informationen, die den Daten hinzugefügt werden, ermöglichen die Lösung?" Alle Datenlösungen werden geschrieben und die Anzahl der verbleibenden Daten mit jeder Option überprüft. Die richtige Antwort ist die Option, die genau eine gibt. Eine echte Option in allen Lösungen fügt nichts hinzu. In der Warteschlange von Alfio, Bruna und Cora gibt die Information "Cora ist die zweite" nur eine Lösung, während "Bruna ist die erste" bereits eine Folge der Daten ist und beide hinterlässt.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#vincolo-piu-forte titolo="Mit der stärksten Bedingung beginnen"}
Lesen Sie alle Hinweise und wenden Sie sie in einer bestimmten Reihenfolge an.

- Zunächst Hinweise zur Wertfestsetzung anwenden: "Gina ist der dritte", "Ugo ist im ersten Stock", oder "der Manager ist im vierten Stock."
- Dann die, die zwei Menschen fest miteinander verbinden: "Hinter", "Vor", "Nach". Ein Paar aufeinander folgende Positionen haben nur wenige mögliche Positionen, die alle aufgeführt werden.
- Schließlich verwenden Ausschlüsse ("ist nicht zuerst", "ist nicht neben"), um die verbleibenden Platzierungen, die sie verletzen zu beseitigen.

In runden Tischproblemen wird die Person mehrmals erwähnt; in den Problemen der wahren und Lügner beginnt man mit den wiederkehrenden Sätzen, die einen Typ ohne Hypothese geben.
:::

:::osservazione{#provare-le-opzioni titolo="Antwortmöglichkeiten einzeln prüfen"}
Die Antwortwahl reduziert die Zahl der zu prüfenden Fälle. In einer Frage "Wer hat es getan?" gibt jede Option einen möglichen Schuldigen, also zählen Sie die wahren Aussagen für jeden. In einer "Wer ist Dritter?" Frage, setzen Sie die Person, die von jeder Option auf den dritten Platz und überprüfen, ob die Hinweise zufrieden sein können. Um eine "notwendige wahre" Option auszuschließen, genügt eine Lösung, in der die Aussage falsch ist: sie ist ein Gegenbeispiel.

Falsche Optionen ergeben sich oft aus wiederkehrenden Fehlern: Rechts und links an einem Tisch austauschen, "hinter" als "unmittelbar zurück" lesen oder einen Hinweis umkehren. Eine Option wie "Es gibt keine ausreichenden Informationen" ist nur dann richtig, wenn zwei Lösungen gefunden wurden, die unterschiedliche Antworten geben.
:::

:::osservazione{#schema-a-margine titolo="Die Skizze am Rand"}
Jede Art von Problem hat ein Diagramm, das ein paar Sekunden dauert, um in den Rand zu zeichnen.

- Um Personen und Eigenschaften zu kombinieren, das Gitter mit.
- Für Linien und Rankings, verwenden Sie eine Reihe von nummerierten Boxen.
- Bei Tischen einen Kreis mit den Sitzen und einen Pfeil mit Gegenuhrzeigersinn zeichnen, was der Rechten der sitzenden Person entspricht.
- Für Schichtungen eine Tabelle mit einem Tag pro Spalte verwenden.
- Für Wahrheits-Teller- und Lügner-Probleme und "Wer hat es getan?" Fragen, verwenden Sie eine Tabelle mit einer Annahme oder Täter pro Zeile und der Wahrheitswert T oder F für jede Aussage.

Überprüfen Sie die Lösung gegen das Diagramm, indem Sie jeden Hinweis wiederum überprüfen.
:::
