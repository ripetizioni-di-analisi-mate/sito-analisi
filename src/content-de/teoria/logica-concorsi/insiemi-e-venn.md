---
titolo: "Mengen und Venn-Diagramme"
sommario: "Mengen und Elemente, Vereinigung, Schnittmenge, Differenz und Komplement in Venn-Diagrammen. Wir wählen passende Diagramme für drei Kategorien aus und zählen Elemente bei Aufgaben mit zwei und drei Mengen."
---

## Mengen und Elemente

:::definizione{#insieme titolo="Menge und Element"}
Eine **Menge** ist eine Sammlung von Objekten, bei der man für jedes beliebige Objekt eindeutig entscheiden kann, ob es dazugehört oder nicht. Die Objekte der Menge heißen ihre **Elemente**. Mengen bezeichnet man mit Großbuchstaben wie $A$, $B$ und $C$. Ist $x$ ein Element von $A$, so schreibt man $x \in A$ und liest „$x$ gehört zu $A$“. Andernfalls schreibt man $x \notin A$.

Die Tage der Woche bilden einen Satz $G$, also Dienstag $\in G$ und Januar $\notin G$. Die "schönsten Städte Italiens" bilden keine Menge, weil es kein vereinbartes Kriterium für die Entscheidung gibt, ob eine Stadt dazu gehört.
:::

:::definizione{#rappresentazione-insiemi titolo="Aufzählung und charakteristische Eigenschaft"}
Eine Menge lässt sich auf zwei Arten beschreiben.

- In **Roster Notation** werden die Elemente zwischen Klammern aufgelistet, die durch Kommata getrennt sind. Die Menge der Vokale ist $V = \{a, e, i, o, u\}$.
- In **set-builder notation** geben wir eine Eigenschaft, die für alle Elemente des Sets und für keine anderen hält. Der Satz $P = \{x \mid x \text{ ist eine gerade Zahl zwischen } 1 \text{ und } 9\}$ wird als "der Satz von allen $x$ so gelesen, dass $x$ eine gerade Zahl zwischen $1$ und $9$ ist."

Das gleiche zusammen gibt die beiden Beschreibungen zu, da $P = \{2, 4, 6, 8\}$. Die Liste wird verwendet, wenn die Elemente sind wenige, die Eigenschaft, wenn sie viele, wie für Vielfache von $3$ unter $1000$. In einer Liste zählt die Reihenfolge nicht, und ein wiederholtes Element zählt nur einmal, also $\{1, 2, 3\}$ und $\{3, 1, 2, 1\}$ Ich bin derselbe.
:::

:::definizione{#numero-di-elementi titolo="Anzahl der Elemente"}
Die **Anzahl der Elemente** in einem endlichen Satz $A$ wird durch $|A|$ bezeichnet. Für die Vokale, $|V| = 5$, und für die Zahl der geraden Zahlen zwischen $1$ und $9$, $|P| = 4$. Probleme bei öffentlichen Prüfungen zu zählen, fragt sich, wie viele Elemente zu einem Set gehören, das aus anderen Sets besteht, wie die Zahl der Mitarbeiter, die zwei Sprachen sprechen oder die Zahl der Studenten, die keinen Sport treiben.
:::

## Teilmengen, leere Menge und Grundmenge

:::definizione{#sottoinsieme titolo="Teilmenge"}
Ein Ganzes $B$ ist ein **Teilmenge** von $A$, und Sie schreiben $B \subseteq A$, wenn *jeder* Element $B$ auch $A$. Es wird auch gesagt, dass $B$ **Inhalt** in $A$ ist. Die Gesamtheit der Hunde ist in allen Säugetieren enthalten, weil jeder Hund ein Säugetier ist. Die Gesamtheit $\{2, 4\}$ ist in $\{1, 2, 3, 4\}$; die Gesamtheit $\{2, 5\}$ dagegen ist nicht in $\{1, 2, 3, 4\}$ enthalten, weil $5$ nicht zu ihnen gehört.

::venn{tipo="incluso" nomi="Mammiferi,Cani" zone="ab" titolo="Die Menge der Hunde ist in der Menge der Säugetiere enthalten. Der Kreis der Hunde liegt daher vollständig im Kreis der Säugetiere"}

Die Aufnahme übersetzt die Sätze des Typs "alle... sind...". Der Satz "alle Hunde sind Säugetiere" besagt, dass alle Hunde in dem von Säugetieren enthalten sind; die Sätze mit "alle", "einige" und "keine" werden im Thema Syllogismus untersucht.
:::

:::definizione{#insieme-vuoto titolo="Leere Menge"}
Der **leere Satz** ist der Satz, der keine Elemente hat. Es wird durch $\emptyset$ und $|\emptyset| = 0$ bezeichnet. Zum Beispiel ist die Menge der Monate mit $32$ Tagen leer. Das leere Set drückt die Tatsache aus, dass eine Region eines Diagramms keine Elemente enthält, wie in der Region für Hunde, die keine Säugetiere sind.
:::

:::definizione{#insieme-universo titolo="Grundmenge"}
Das **Universum Satz**, gekennzeichnet mit $U$, ist die Gesamtheit aller Elemente, von denen ein Problem spricht; die anderen Sätze des Problems sind seine Untergruppen. In einer Frage über die $40$ Mitarbeiter eines Büros besteht das Universum aus $40$ Mitarbeitern, und die Gesamtheit der Mitarbeiter, die Englisch sprechen, ist eine Untermenge. In den Diagrammen zeichnet sich das Universum als Rechteck aus, das auch Elemente enthält, die keinem der anderen Sätze angehören, wie Mitarbeiter, die keine Fremdsprache sprechen.
:::

:::definizione{#diagramma-di-venn titolo="Venn-Diagramm"}
Ein **Venn** Diagramm stellt die Sätze mit geschlossenen Linien dar, die normalerweise Kreise, die innerhalb des Rechtecks des Universums-Steams gezeichnet werden. Jedes Element wird in der Region platziert, die den Sätzen entspricht, zu denen es gehört. Zwei überlappende Kreise teilen das Rechteck in vier Regionen: Elemente im ersten Satz, Elemente in beiden Sätzen, Elemente im zweiten Satz und Elemente in beiden Sätzen.

Betrachten wir $U = \{1, 2, \ldots, 10\}$, den Satz $A$ der geraden Zahlen und den Satz $B$ der Vielfachen von $3$. Die Zahl $6$ ist gleich und ist ein Vielfaches von $3$, also geht es in die Region, die den beiden Kreisen gemeinsam ist. Die Zahlen $1$, $5$ und $7$ sind weder gleich noch Vielfache von $3$, also gehen sie innerhalb des Rechtecks, sondern außerhalb beider Kreise.

::venn{nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Zahlen von $1$ bis $10$. Dabei ist $A$ die Menge der geraden Zahlen und $B$ die Menge der Vielfachen von $3$"}

:::

## Mengenoperationen

:::definizione{#unione titolo="Vereinigung"}
Die**Vereinigung** von $A$ und $B$, angegeben mit $A \cup B$, ist die Gesamtheit der Elemente, die gehören zu $A$ *oder* zu $B$, einschließlich derer, die beide gehören. Das "oder" bei der Vereinigung ist daher inklusiv. Mit Zahlen von $1$ zu $10$, die gleichen und die Mehrfache $3$, Sie haben
$$
A \cup B = \{2, 3, 4, 6, 8, 9, 10\},
$$
und $6$ wird nur einmal geschrieben. Wenn $A$ die gesamte Gruppe der Mitarbeiter ist, die Englisch sprechen, und $B$ die Gruppe der Mitarbeiter, die Französisch sprechen, ist $A \cup B$ die Gruppe der Mitarbeiter, die *mindestens eine* der beiden Sprachen sprechen.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Die Vereinigung $A \cup B$ umfasst alle drei Bereiche der beiden Kreise"}

:::

:::definizione{#intersezione titolo="Schnittmenge"}
Der **Schnitt**von $A$ und $B$, angegeben mit $A \cap B$, ist die Gesamtheit der Elemente, die*sia*zu $A$*sia* zu $B$ gehören. Für die geraden Zahlen und die Vielfache von $3$ zwischen $1$ und $10$, $A \cap B = \{6\}$. Im Büro ist $A \cap B$ die Gesamtheit der Mitarbeiter, die Englisch und Französisch sprechen. Zwei Sätze werden **ungebunden** gesagt, wenn sie nicht gemeinsam sind, d. h. wenn $A \cap B = \emptyset$; die gleichen Zahlen und ungerade Zahlen zwei voneinander getrennte Sätze bilden.

::venn{zone="ab" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Die Schnittmenge $A \cap B$ ist der gemeinsame Bereich beider Kreise"}

:::

:::definizione{#differenza titolo="Differenz"}
Die **Differenzmenge** von $A$ und $B$, geschrieben $A \setminus B$, enthält alle Elemente, die zu $A$, aber *nicht* zu $B$ gehören. Für die geraden Zahlen und die Vielfachen von $3$ zwischen $1$ und $10$ gilt $A \setminus B = \{2, 4, 8, 10\}$. Im Büro-Beispiel umfasst $A \setminus B$ die Beschäftigten, die Englisch, aber kein Französisch sprechen, von den beiden Sprachen also *nur Englisch*. Die Reihenfolge der Mengen ist wichtig, denn $B \setminus A = \{3, 9\}$ unterscheidet sich von $A \setminus B$.

::venn{zone="a" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Die Differenz $A \setminus B$ ist der Teil des Kreises $A$ außerhalb des Kreises $B$"}

:::

:::definizione{#complementare titolo="Komplement"}
Das **Komplementar** von $A$, angegeben durch $\overline{A}$, ist die Gesamtheit der Elemente des Universums, die nicht zu $A$ gehören. Mit $U = \{1, 2, \ldots, 10\}$ und $A$ Die Gesamtheit der Gleichen ist vorhanden $\overline{A} = \{1, 3, 5, 7, 9\}$. Das Ergänzungselement hängt von der Universumsstruktur ab; denn jedes Element von $U$ ist in $A$ oder $\overline{A}$, und es ist
$$
|\overline{A}| = |U| - |A| .
$$
In einem Büro mit $40$ Mitarbeitern, von denen $26$ Englisch sprechen, ist die Zahl, die kein Englisch sprechen, $40 - 26 = 14$.

::venn{zone="b,u" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Das Komplement $\overline{A}$ umfasst alles innerhalb des Rechtecks und außerhalb des Kreises $A$"}

:::

:::teorema{#complementare-unione titolo="Komplement von Vereinigung und Schnittmenge"}
Für zwei Sätze $A$ und $B$, **De Morgans Gesetze** erklären, dass
$$
\overline{A \cup B} = \overline{A} \cap \overline{B},
\qquad
\overline{A \cap B} = \overline{A} \cup \overline{B} .
$$
Ein Element ist außerhalb der Vereinigung, wenn es weder zu $A$ noch $B$ gehört, also zu $\overline{A}$ und $\overline{B}$. Ein Element liegt außerhalb der Schnittmenge, wenn es in mindestens einer der beiden Mengen fehlt. Also gehört es zu $\overline{A}$ oder zu $\overline{B}$. Das erste Gesetz gilt für Fragen wie "Wie viele spielen *weder*Fußball*noch* Tennis?", weil die betreffenden Menschen das Komplement der Vereinigung bilden. Unter den Zahlen von $1$ bis $10$ sind die Elemente, die weder gleich noch Vielfache von $3$ sind $1$, $5$ und $7$. Die entsprechenden Gesetze für Aussagen sind im Kapitel über Bindemittel und Negationen enthalten.

::venn{zone="u" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Das Komplement der Vereinigung $\overline{A \cup B} = \overline{A} \cap \overline{B}$ ist der Bereich außerhalb beider Kreise"}

:::

## Beziehungen zwischen Kategorien

:::definizione{#relazioni-tra-due-categorie titolo="Inklusion, Überschneidung und Disjunktheit"}
Zwei Kategorien von Personen oder Objekten, die als Sets betrachtet werden, haben eine der folgenden Beziehungen.

- Eine Kategorie ist **in der anderen Kategorie** enthalten, wenn jedes seiner Elemente der anderen gehört, wie bei Italienern und Europäern. Im Diagramm liegt ein Kreis im anderen.
- Die beiden Kategorien **überlappen**, wenn sie einige Elemente gemeinsam haben und jede hat auch Elemente, die nicht zu den anderen gehören, wie bei Ärzten und Frauen. Im Diagramm überschneiden sich die beiden Kreise teilweise.
- Die beiden Kategorien sind **abgekoppelt**, wenn sie keine Elemente gemeinsam haben, wie bei Fischen und Vögeln. Im Diagramm sind die beiden Kreise getrennt.

In solchen Fragen wird die Beziehung durch die gewöhnlichen Bedeutungen der Worte bestimmt.

::venn{tipo="incluso" nomi="Europei,Italiani" titolo="Teilmengenbeziehung am Beispiel der Italiener, die alle Europäer sind"}

::venn{nomi="Medici,Donne" zone="ab" titolo="Überschneidung zwischen Frauen und Ärzten. Es gibt Ärztinnen, männliche Ärzte und Frauen, die keine Ärztinnen sind"}

::venn{tipo="disgiunti" nomi="Pesci,Uccelli" titolo="Disjunkte Mengen am Beispiel von Fischen und Vögeln. Kein Fisch ist ein Vogel"}

:::

:::osservazione{#come-si-stabilisce-la-relazione titolo="Wie sich die Beziehung bestimmen lässt"}
Die Beziehung zwischen zwei Kategorien wird anhand eines konkreten Beispiels für jede Zone des Diagramms ermittelt. Für Hunde und Säugetiere gibt es keinen Hund, der kein Säugetier ist, also ist der Bereich der Hunde außerhalb der Säugetiere leer und der Kreis der Hunde zeichnet sich in dem Bereich der Säugetiere.
:::

:::definizione{#tre-categorie titolo="Diagramme mit drei Kategorien"}
Mit drei Kategorien, untersuchen Sie die drei Paare eins nach dem anderen und kombinieren ihre Beziehungen in einem einzigen Diagramm. Ein Diagramm stellt die drei Kategorien korrekt dar, wenn es eine Region für jede Kombination enthält, die tatsächlich auftritt und keine für unmögliche Kombinationen. Sechs Fälle treten am häufigsten auf Prüfungen auf.

- Tiere, Säugetiere, Hunde: Jeder Hund ist ein Säugetier und jedes Säugetier ist ein Tier, so dass die drei Kreise verschachtelt sind.
- Säugetiere, Hunde, Katzen: Hunde und Katzen bilden ein Gelenk, und beide sind Säugetiere, so dass zwei getrennte Kreise innerhalb eines Drittels liegen.
- Musiker, Pianisten, Geiger: Pianisten und Geiger sind Musiker, und manche spielen beide Instrumente, so dass zwei sich überschneidende Kreise innerhalb eines Drittels liegen.
- Ärzte, Männer, Italiener: Jedes Paar überschneidet sich, und es gibt italienische Männer, die Ärzte sind, so dass die drei Kreise überlappen sich zu sieben Regionen bilden.
- Hunde, Katzen, weiße Tiere: Hunde und Katzen bilden ein disjunkt Set, und es gibt weiße Hunde, weiße Katzen und weiße Tiere, die weder Hunde noch Katzen sind, so dass der Kreis für weiße Tiere überlappen die anderen beiden, die getrennt bleiben.
- Fische, Vögel, Reptilien: Die drei Kategorien sind paarweise voneinander getrennt, so dass die drei Kreise getrennt sind.

::grafico{assi=0 uguale=1 legenda=0 curve="5.0+4.3*cos(t),16+4.3*sin(t),0,6.29;5.5+2.9*cos(t),15.6+2.9*sin(t),0,6.29;6.0+1.5*cos(t),15.3+1.5*sin(t),0,6.29;16.0+4.3*cos(t),16+4.3*sin(t),0,6.29;14.4+1.4*cos(t),16+1.4*sin(t),0,6.29;17.6+1.4*cos(t),16+1.4*sin(t),0,6.29;27.0+4.3*cos(t),16+4.3*sin(t),0,6.29;26.0+1.9*cos(t),16+1.9*sin(t),0,6.29;28.0+1.9*cos(t),16+1.9*sin(t),0,6.29;3.9+2.4*cos(t),5.9+2.4*sin(t),0,6.29;6.1+2.4*cos(t),5.9+2.4*sin(t),0,6.29;5.0+2.4*cos(t),4+2.4*sin(t),0,6.29;13.6+2.2*cos(t),5+2.2*sin(t),0,6.29;18.4+2.2*cos(t),5+2.2*sin(t),0,6.29;16.0+1.6*cos(t),5+1.6*sin(t),0,6.29;24.6+1.7*cos(t),6.7+1.7*sin(t),0,6.29;29.4+1.7*cos(t),6.7+1.7*sin(t),0,6.29;27.0+1.7*cos(t),2.9+1.7*sin(t),0,6.29" etichette="0.1,20.4,1;11.1,20.4,2;22.1,20.4,3;0.1,9.4,4;11.1,9.4,5;22.1,9.4,6" xmin=-0.5 xmax=32.5 ymin=-0.5 ymax=21.5 titolo="Die sechs Diagramme in der Reihenfolge der Liste. 1 Tiere, Säugetiere, Hunde. 2 Säugetiere, Hunde, Katzen. 3 Musiker, Pianisten, Geiger. 4 Ärzte, Männer, Italiener. 5 Hunde, Katzen, weiße Tiere. 6 Fische, Vögel, Reptilien"}

:::

:::esempio{#scelta-del-diagramma titolo="Früchte, Äpfel und rote Gegenstände"}
Welches Diagramm stellt die Kategorien "Frucht", "Apfel" und "rote Objekte" dar? Jeder Apfel ist eine Frucht, so dass der Kreis für Äpfel im Kreis für Früchte liegt. Einige Äpfel sind rot und andere grün, so dass der Kreis für rote Objekte überlappt Teil des Kreises für Äpfel. Erdbeeren sind rote Früchte, aber keine Äpfel, so dass der Kreis für rote Objekte erstreckt sich auch in den Teil der Fruchtkreis außerhalb des Apfelkreises. Schließlich ist ein roter Stift keine Frucht, so dass der Kreis für rote Objekte außerhalb des Fruchtkreises erstreckt. Das richtige Diagramm hat daher einen Kreis im Inneren eines anderen und einen dritten Kreis, der sich über beide überschneidet und sich außerhalb davon erstreckt.
:::

:::attenzione
Zwei miteinander verbundene Kategorien im Alltag können getrennt werden. Unter "Ärzten, Krankenhäusern, Patienten" schneiden sich Ärzte und Patienten ab, weil ein Arzt ins Krankenhaus gebracht werden kann; Krankenhäuser sind Gebäude und nicht Personen, so dass ihr Kreis von den anderen beiden getrennt ist.
:::

## Die Elemente zweier Mengen zählen

::::teorema{#principio-inclusione-esclusione titolo="Anzahl der Elemente der Vereinigung"}
Für zwei endliche Sätze $A$ und $B$ haben wir
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
$18$ Mitarbeiter sprechen Englisch, $12$ Französisch und $5$ sprechen beide Sprachen. Die Zahl der Beschäftigten, die mindestens eine dieser Sprachen sprechen, ist
$$
18 + 12 - 5 = 25 .
$$
Wenn $A$ und $B$ disjunkt sind, $|A \cap B| = 0$ und die Anzahl der Elemente in der Vereinigung ist die Summe $|A| + |B|$.

::venn{zone="a,ab,b" nomi="I,F" elementi="a:13;ab:5;b:7" titolo="Beschäftigte mit Englisch- ($I$) und Französischkenntnissen ($F$). $13$ sprechen nur Englisch, $5$ beide Sprachen, $7$ nur Französisch, insgesamt $25$"}

:::dimostrazione
In der Summe $|A| + |B|$ werden die Elemente von $A \cap B$ zweimal gezählt, einmal als Elemente von $A$ und einmal als Elemente von $B$. $|A \cap B|$ zu subtrahieren bedeutet, dass jedes Element der Vereinigung genau einmal gezählt wird.
:::
::::

:::esempio{#nessuno-dei-due titolo="Wie viele betreiben keine der beiden Sportarten?"}
In einer Klasse von $30$ Schülern spielen $17$ Fußball, $14$ Tennis und $6$ beide Sportarten. Die Zahl, die mindestens einen der beiden Sportarten spielen, ist
$$
17 + 14 - 6 = 25,
$$
$30 - 25 = 5$ Studenten spielen also weder Sport. Diese Studenten bilden das Komplement der Vereinigung. Zu den $17$ Fußballern gehören die $6$, die auch Tennis spielen, so dass $17 - 6 = 11$ nur Fußball spielen und $14 - 6 = 8$ nur Tennis spielen.

::venn{zone="u" nomi="C,T" elementi="a:11;ab:6;b:8;u:5" titolo="Schüler, die Fußball ($C$) oder Tennis ($T$) spielen. Der farbige Bereich enthält die $5$ Schüler, die keine der beiden Sportarten betreiben"}

:::

:::osservazione{#zone-due-insiemi titolo="Die vier Bereiche und die fehlende Angabe"}
Bei zwei Mengen verteilen sich die Elemente in vier Bereiche: nur $A$, beide, nur $B$, keines von beiden. Die Summe der vier Zonen beträgt $|U|$. Eine Frage stellt einige Zahlen und fragt nach der fehlenden; normalerweise wird zuerst die Nummer des gemeinsamen Gebiets geschrieben und dann die anderen durch Differenz. In einem Büro mit $50$ Mitarbeitern gehen $32$ mit dem Auto zur Arbeit, $25$ mit öffentlichen Verkehrsmitteln und $4$ mit keinem der beiden Verkehrsmittel. Die Arbeitnehmer, die mindestens ein Mittel verwenden, sind $50 - 4 = 46$, dann aus der Formel der Vereinigung
$$
|A \cap B| = 32 + 25 - 46 = 11
$$
Mitarbeiter, die sowohl ein Auto als auch öffentliche Verkehrsmittel nutzen.
:::

:::osservazione{#tabella-doppia-entrata titolo="Kreuztabelle"}
Die vier Regionen für zwei Sätze können in einer **Zweiwegetabelle** erfasst werden. Die Zeilen geben an, ob ein Element zu $A$ gehört, die Spalten geben an, ob es zu $B$ gehört, und die letzte Zeile und Spalte geben die Summen an. Die Tabelle für die Klasse der $30$ Studenten ist unten dargestellt.

| | Tennis | nicht Tennis | Insgesamt |
| --- | --- | --- | --- |
| Calcium | $6$ | $11$ | $17$ |
| Nicht Calcium | $8$ | $5$ | $13$ |
| Insgesamt | $14$ | $16$ | $30$ |

Jede Zeile und Spalte addiert sich zu der am Ende angezeigten Summe, so dass ein fehlender Eintrag durch Subtraktion gefunden werden kann. Eine solche Tabelle dient der Kreuzklassifizierung von Personen durch zwei Merkmale, beispielsweise Männer und Frauen durch Vollzeit- oder Teilzeitbeschäftigung.
:::

:::attenzione
Die Angabe "$17$ Fußball spielen" schließt auch Tennisspieler ein, es sei denn, der Text sagt "* nur* Fußball." Wenn man $17$ und $14$ zusammenzählt, ohne die $6$ Schüler zu entfernen, erhält man $31$, eine größere Anzahl von Schülern der Klasse, weil die $6$ Schüler der Klasse zweimal gezählt werden. Dieser Fehler wird als **Doppelzähle** bezeichnet.
:::

## Die Elemente dreier Mengen zählen

:::teorema{#unione-di-tre-insiemi titolo="Anzahl der Elemente der Vereinigung dreier Mengen"}
Für drei endliche Sätze $A$, $B$ und $C$ haben wir
$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| .
$$
Ein Element, das zu allen drei Sätzen gehört, wird dreimal in der Summe $|A| + |B| + |C|$ gezählt und dreimal mit den drei zwei-zu-zwei-Schritten abgezogen, so dass es einmal mit dem letzten Begriff hinzugefügt werden muss. Die Formel gibt die Anzahl der Elemente der Verbindung ohne Diagramm zeichnen, und sie dient, wenn die Frage fragt, wie viele nicht zu einer der drei Sätze gehören oder wie viele zu allen drei gehören.
:::

:::osservazione{#dal-centro-verso-esterno titolo="Von innen nach außen ausfüllen"}
Im vollen drei-Set Venn-Diagramm bilden die Kreise sieben Regionen in ihnen, plus die Region außerhalb. Das Diagramm wird von der Mitte nach außen ausgefüllt.

- Schreib $|A \cap B \cap C|$ in die Mitte.
- In der Zone von $A$ und $B$ ohne $C$ wird $|A \cap B| - |A \cap B \cap C|$ und in den beiden anderen Zonen mit zwei einzigen Sätzen ebenfalls geschrieben.
- In der Zone "nur $A$" wird $|A|$ abzüglich der drei bereits im Kreis $A$ geschriebenen Zahlen und $B$ und $C$ geschrieben.
- Außerhalb der Kreise, schreiben $|U|$ minus die Summe der Zählungen in den sieben Regionen.

Das Zentrum ist zunächst ausgefüllt, weil die Zahlen für "$A$ und $B$" Elemente enthalten, die zu allen drei Sätzen gehören.
:::

:::esempio{titolo="Drei Sprachen in einem Büro"}
In einem Büro mit $60$ Mitarbeitern sprechen $30$ Englisch, $20$ Französisch und $15$ Deutsch; $10$ Englisch und Französisch, $6$ Englisch und Deutsch, $5$ Französisch und Deutsch, und $3$ Sprachen alle drei Sprachen. Das Zentrum enthält $3$ Mitarbeiter. Die Zonen in zwei Sprachen enthalten
$$
10 - 3 = 7,
\qquad
6 - 3 = 3,
\qquad
5 - 3 = 2
$$
Arbeitnehmer. Die Regionen für genau eine Sprache enthalten
$$
30 - 7 - 3 - 3 = 17,
\qquad
20 - 7 - 2 - 3 = 8,
\qquad
15 - 3 - 2 - 3 = 7
$$
Arbeitnehmer, für Englisch, Französisch und Deutsch. Die Zahl der Beschäftigten in den sieben Regionen beträgt $47$, so dass $60 - 47 = 13$ Arbeitnehmer keine der drei Sprachen sprechen. Die Formel für die Mächtigkeit der Vereinigung gibt die gleiche Zahl, weil $30 + 20 + 15 - 10 - 6 - 5 + 3 = 47$.

::venn{tipo="tre" nomi="I,F,T" elementi="a:17;b:8;c:7;ab:7;ac:3;bc:2;abc:3;u:13" titolo="Beschäftigte mit Kenntnissen in Englisch ($I$), Französisch ($F$) und Deutsch ($T$). Die Bereiche werden von innen nach außen ausgefüllt"}

:::

:::definizione{#esattamente-uno-esattamente-due titolo="Mindestens eines, genau eines, genau zwei"}
In Fragen, die drei Sätze betreffen, beziehen sich die folgenden Ausdrücke auf verschiedene Gruppen von Regionen.

- **Mindestens eine** der drei Mengen verweist auf die Vereinigung, d. h. alle sieben Bereiche innerhalb der Kreise. Im Büro sind $47$ Mitarbeiter beschäftigt.
- **Genau eins** bedeutet die drei Zonen "nur $A$," "nur $B$" und "nur $C$." Im Büro sind $17 + 8 + 7 = 32$ Mitarbeiter beschäftigt.
- Die Mitgliedschaft in **genau zwei** bezieht sich auf die drei Regionen, die durch genau zwei Sätze geteilt werden, ohne das Zentrum. Im Büro sind $7 + 3 + 2 = 12$ Mitarbeiter beschäftigt.

Die drei zählen für "genau eins", "genau zwei" und "alle drei" addieren sich bis zur Mächtigkeit der Vereinigung, seit $32 + 12 + 3 = 47$. In der Summe $|A| + |B| + |C|$ wird jedes Element, das zu "genau zwei" gehört, zweimal gezählt, und jedes Element, das zu "alle drei" gehört, wird dreimal gezählt, so dass
$$
|A| + |B| + |C| = (\text{genau eins}) + 2 \cdot (\text{genau zwei}) + 3 \cdot (\text{alle drei}) .
$$
Tatsächlich haben wir im Büro $30 + 20 + 15 = 65$ und $32 + 2 \cdot 12 + 3 \cdot 3 = 65$. Diese Beziehung ist nützlich, wenn eine Frage die Summen für die drei Sätze gibt und fragt, wie viele Elemente genau zwei von ihnen gehören.
:::

:::attenzione
Der Satz "$10$ sprechen Englisch und Französisch" bedeutet $|I \cap F|$, der auch Deutsch sprechende Personen einschließt. Der Satz "$10$ sprechen *nur* "Die Region ohne Zentrum ist in Englisch und Französisch gekennzeichnet. Im ersten Fall in der Zone wird $10 - 3 = 7$ geschrieben, im zweiten Fall $10$.
:::

## Kleinste und größte mögliche Anzahl von Elementen der Schnittmenge

::::teorema{#intersezione-minima-massima titolo="Kleinste und größte Anzahl gemeinsamer Elemente"}
$A$ und $B$ seien Teilmengen eines endlichen Universalsatzes $U$. Die Anzahl der Elemente, die sie gemeinsam haben, erfüllt
$$
|A| + |B| - |U| \leq |A \cap B| \leq \min\big(|A|, |B|\big),
$$
wobei $\min$ das kleinste der beiden Zahlen anzeigt; wenn $|A| + |B| - |U|$ negativ ist, ist das Minimum $0$. In einer Klasse von $30$ Studenten bevorzugen $20$ Mathematik und $18$ Geschichte, die mehr als eine davon zeigen können. Die Schüler, die beide Fächer bevorzugen, sind mindestens $20 + 18 - 30 = 8$ und höchstens $18$.

:::dimostrazione
Die Vereinigung ist in $U$, also $|A| + |B| - |A \cap B| \leq |U|$, die der Ungleichheit auf der linken Seite entspricht. Die Kreuzung ist in $A$ und $B$ enthalten, so dass sie nicht mehr Elemente als die kleineren der beiden hat.
:::
::::

:::esempio{titolo="Minimum bei Prozentangaben"}
In einem Unternehmen nutzen $75\%$ der Mitarbeiter einen Computer und $45\%$ einen Drucker. $U$ auf $100\%$ entfallen, ist der Anteil der Arbeitnehmer, die beides nutzen, mindestens
$$
75\% + 45\% - 100\% = 20\% .
$$
Der Mindestwert ist, wenn kein Mitarbeiter ohne beide Werkzeuge ist; der Höchstwert $45\%$ ist, wenn der Drucker auch den Computer benutzt.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Randskizze für Zählaufgaben"}
Ein Diagramm, das in der Rand skizziert wird, lässt Sie ein Zählproblem in wenigen Schritten lösen.

- Ziehen Sie zwei oder drei Kreise in einem Rechteck und geben Sie zuerst die Anzahl für die zentrale Region ein.
- Füllen Sie die anderen Regionen durch Subtraktion, arbeiten von der Mitte nach außen.
- Überprüfen Sie, ob die Anzahl der Elemente für alle Regionen, einschließlich der Außenregion, die Gesamtzahl der Elemente addiert.

Falsche Fragenoptionen entstehen gewöhnlich aus erkennbaren Fehlern. Eine Option von $|U| - |A| - |B|$ ergibt sich aus dem doppelten Schnitt von $|A|$ anstelle von $|A| - |A \cap B|$, indem man "Fußballspieler" mit "Spieler nur Fußball" verwechseln. Ein negatives oder höheres Ergebnis der Gesamtanzahl bedeutet einen Fehler, der durch eine Doppelzählung verursacht werden kann.
:::

:::osservazione{#metodi-rapidi-diagrammi titolo="Antworten bei der Diagrammauswahl ausschließen"}
Um das Diagramm auszuwählen, das drei Kategorien repräsentiert, überprüfen Sie die drei Paare jeweils eins nach dem anderen.

- Wenn eine Kategorie in einer anderen enthalten ist, eliminieren Sie Diagramme, in denen ihr Kreis außerhalb des anderen Kreises erstreckt.
- Wenn zwei Kategorien disjunkt sind, beseitigen Diagramme, in denen ihre Kreise überlappen.
- Wenn ein Element zu allen drei Kategorien gehört, eliminieren Sie Diagramme ohne eine Region, die allen drei Kreisen gemeinsam ist.

Ein konkretes Beispiel reicht aus, um ein Diagramm auszuschließen. Die Existenz eines italienischen Mannes, der zum Beispiel Arzt ist, schließt jedes Diagramm ohne eine Region aus, die Ärzten, Männern und Italienern gemeinsam ist. Nach zwei oder drei Kontrollen bleibt in der Regel nur noch eine Wahl übrig.
:::
