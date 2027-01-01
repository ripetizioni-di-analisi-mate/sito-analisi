---
titolo: "Numerisches Denken mit Uhrzeiten, Kalendern und Reihenfolgen"
sommario: "Zeigerwinkel, Anzeigen vor- oder nachgehender Uhren, Zeitspannen, Zeitzonen und Wochentage nach einer bestimmten Zahl von Tagen berechnen. Weitere Themen sind Positionen in Reihen und Ranglisten, Altersverhältnisse, Mindestzahlen von Ziehungen nach dem Schubfachprinzip und Verwandtschaftsbeziehungen."
---

## Uhren und Winkel zwischen den Zeigern

:::definizione{#quadrante-orologio titolo="Zifferblatt"}
Das Zifferblatt einer analogen Uhr ist ein Kreis mit $12$ Stundenabschnitten. Jeder Stundenabschnitt ist in $5$ Minutenstriche unterteilt. Insgesamt gibt es also $60$ Minutenstriche. Ein Vollwinkel misst $360°$. Daher entspricht jeder Stundenabschnitt einem Winkel von
$$
\frac{360°}{12} = 30°
$$
und jede Minutemarke entspricht $\dfrac{360°}{60} = 6°$. Die Position einer Hand wird ab $12$ im Uhrzeigersinn in Grad gemessen.

- Die **Minute Hand** macht eine volle Runde in $60$ Minuten, so dass es $6°$ pro Minute bewegt.
- Der **hour Hand** macht eine volle Runde in $12$ Stunden, so dass er $30°$ pro Stunde bewegt. Da eine Stunde $60$ Minuten dauert, steigt sie um $\dfrac{30°}{60} = 0{,}5°$ pro Minute.

Bei 3:00 ist der Stundenzeiger bei $90°$ und der Minutenzeiger bei $0°$. Zwanzig Minuten nach dem Minutenzeiger ist a $20 \cdot 6° = 120°$, während die Stundenzahl stieg auf $90° + 20 \cdot 0{,}5° = 100°$.
:::

::::teorema{#angolo-lancette titolo="Winkel zwischen den Uhrzeigern"}
Um $h$ und $m$ Minuten, mit $h$ auf dem Zifferblatt, $0$ bis $11$, ist der Stundenzeiger bei $30h + 0{,}5m$ Grad und der Minutenzeiger bei $6m$ Grad. Die Winkeltrennung ist daher
$$
\alpha = \left| \, 30h - 5{,}5\,m \, \right| .
$$
Wenn $\alpha$ $180°$ übersteigt, ist der kleinere Winkel zwischen den Zeigern $360° - \alpha$. Die Formel dient dazu, Fragen wie "Welche Ecke die Zeiger um..." bilden, ohne die Uhr zu zeichnen. 15:40 Uhr wird $h = 3$, weil die 15 $3$ des Zifferblatts entspricht und $\alpha = |90 - 220| = 130°$.

::grafico{assi=0 uguale=1 curve="3*cos(t),3*sin(t),0,6.29" linee="0,2.75 0,3;1.375,2.382 1.5,2.598;2.382,1.375 2.598,1.5;2.75,0 3,0;2.382,-1.375 2.598,-1.5;1.375,-2.382 1.5,-2.598;0,-2.75 0,-3;-1.375,-2.382 -1.5,-2.598;-2.382,-1.375 -2.598,-1.5;-2.75,0 -3,0;-2.382,1.375 -2.598,1.5;-1.375,2.382 -1.5,2.598" vettori="0,0,1.597,-0.581;0,0,-2.252,-1.3" punti="0,0,pieno" etichette="-0.2,2.25,12;2.05,-0.1,3;-0.08,-2.45,6;-2.3,-0.1,9;-0.3,-1.15,130°;0.9,0.05,ore;-2.2,-0.6,minuti" xmin=-3.4 xmax=3.4 ymin=-3.4 ymax=3.4 legenda=0 titolo="Um 15:40 Uhr steht der Stundenzeiger bei $90° + 40 \cdot 0{,}5° = 110°$ von der $12$ aus und der Minutenzeiger bei $40 \cdot 6° = 240°$. Der Winkel zwischen beiden beträgt $130°$"}

:::dimostrazione
In $h$ Stunden und $m$ Minuten geht der Stundenzeiger $30h$ Grad für ganze Stunden und $0{,}5m$ Grad für Minuten, während der Minutenzeiger $6m$ Grad für jede Minute geht. Der Unterschied zwischen den beiden Positionen ist $30h + 0{,}5m - 6m = 30h - 5{,}5m$, und der Winkel ist sein absoluter Wert.
:::
::::

:::attenzione
Zwischen exakten Stunden ist der Stundenzeiger *nicht* auf der Stundenzahl. Bei 3:30 ist der Winkel zwischen den Händen $|90 - 165| = 75°$, weil der Stundenzeiger halb zwischen $3$ und $4$ liegt. Bei $3$ verlassen, ergibt $90°$, der Winkel bei 3:00 und ein gemeinsamer Ablenker.
:::

:::osservazione{#sovrapposizioni titolo="Übereinanderliegende Zeiger"}
Der Minutenzeiger dauert $6°$ pro Minute und der $0{,}5°$ Uhr, also der erste gewinnt auf der zweiten $5{,}5°$ pro Minute. Nach einer Überlappung, die nächste ist, wenn der Minutenzeiger eine ganze Runde gewonnen, dh nach
$$
\frac{360}{5{,}5} = \frac{720}{11} = 65 + \frac{5}{11} \ \text{Minuten}.
$$
Die Zeiger überlappen sich daher $11$ Mal in $12$ Stunden und $22$ Mal an einem Tag. Nach Mittag fällt die erste Überlappung kurz nach 13:05, und keine fällt zwischen 11:00 und 12:00.
:::

## Vor- und nachgehende Uhren

:::definizione{#orologio-avanti-indietro titolo="Eine vor- oder nachgehende Uhr"}
Eine Uhr ****$a$ Minuten pro Stunde, wenn ihre Zeiger während einer Stunde $60 + a$ Minuten lang laufen;**$a$ Minuten pro Stunde zurück** $60 - a$ Minuten pro Stunde. In den Fragen geht die Uhr ständig voran, so dass der Fehler, der angesammelt wurde, proportional zur Zeit ist. Eine 8:00 Uhr, die $3$ Minuten pro Stunde läuft, um 14:00 Uhr, hat $6 \cdot 3 = 18$ Minuten im Voraus angesammelt, also 14:18 Uhr.
:::

:::esempio{titolo="Die tatsächliche Uhrzeit bestimmen"}
Eine Uhr, die bei 9:00 korrekt eingestellt wird, gewinnt $4$ Minuten pro Stunde und liest jetzt 12:12. Jede tatsächliche Stunde entspricht $64$ Minuten auf der Uhr. Seit 9:00 hat die Uhr $192$ Minuten markiert, also sind die tatsächlichen Stunden, die wir verbracht haben,
$$
\frac{192}{64} = 3 ,
$$
und die tatsächliche Zeit ist 12:00. Wer $4$ Minuten pro Stunde * markiert* auf der Uhr, d.h. $3{,}2 \cdot 4 = 12{,}8$ Minuten, nimmt, bekommt ein nahes, aber anderes Ergebnis. Für die genaue Berechnung teilen Sie die abgelaufene Zeit durch die Anzahl der Minuten, die die Uhr in einer tatsächlichen Stunde vorrückt.
:::

:::teorema{#ora-esatta-di-nuovo titolo="Wann eine Uhr wieder die genaue Zeit anzeigt"}
Eine analoge Uhr, die mit konstanter Geschwindigkeit die Zeit gewinnt oder verliert, zeigt die richtige Zeit, wenn der angesammelte Fehler $12$ Stunden oder $720$ Minuten erreicht, weil die Hände ihre Positionen alle $12$ Stunden wiederholen. Eine Uhr, die $2$ Minuten am Tag verliert, zeigt die richtige Zeit nach
$$
\frac{720}{2} = 360 \ \text{Tage}.
$$
Für eine digitale Uhr, die die Stunden von 00:00 bis 23:59 anzeigt, muss der Fehler $24$ Stunden oder $1440$ Minuten erreichen. Ein gestoppter analoger Takt ist ein begrenzender Fall. Seine Hände zeigen immer die gleiche Zeit, die zweimal am Tag korrekt ist.
:::

## Zeitspannen, Mitternacht und Zeitzonen

:::definizione{#durate-mezzanotte titolo="Dauer eines Zeitintervalls"}
Die **Dauer** zwischen zwei Stunden ist die Zeit, die von der ersten auf die zweite Zeit. Die Stunden sind $60$ Minuten, also ist das Darlehen bei der Subtraktion $60$ Minuten und nicht $100$. Von 9:45 bis 14:10 vergehen $4$ Stunden und $25$ Minuten, denn von 9:45 bis 10:00 vergehen $15$ Minuten, von 10:00 bis 14:00 $4$ Stunden und es bleiben $10$ Minuten. Wenn der Intervall mit Mitternacht reicht, wird die Zeit bis 24:00 berechnet und nach 00:00 auf die Zeit addiert. Eine Nachtschicht von 22:45 bis 6:20 dauert
$$
1\ \text{h}\ 15\ \text{min} + 6\ \text{h}\ 20\ \text{min} = 7\ \text{h}\ 35\ \text{min}.
$$
:::

:::attenzione
Uhrzeiten werden *nicht* wie Dezimalzahlen subtrahiert. Aus $14{,}10 - 9{,}45 = 4{,}65$ würde man „$4$ Stunden und $65$ Minuten“ ablesen, also $5$ Stunden und $5$ Minuten. Die tatsächliche Dauer beträgt aber $4$ Stunden und $25$ Minuten. Derselbe Fehler führt dazu, $1{,}5$ Stunden als „$1$ Stunde und $50$ Minuten“ zu lesen. Tatsächlich entsprechen $1{,}5$ Stunden genau $1$ Stunde und $30$ Minuten.
:::

:::definizione{#fusi-orari titolo="Zeitzonen"}
Zwei Orte in **fuses Stunden** haben gleichzeitig unterschiedliche Stundenzeiten, die in der Textstelle angegeben sind. Für eine Reise wird die Dauer der Abfahrt, die in der Ausgangszone gelesen wird, addiert und dann die Differenz der Abfahrtszone hinzugefügt oder entfernt, um die lokale Ankunftszeit zu erhalten. Man sollte annehmen, dass es in New York $6$ Stunden weniger als in Rom sind. Ein Flug, der um 10:30 Uhr von Rom aus abfährt und $9$ Stunden und $15$ Minuten dauert, erreicht 19:45 Stunden in Rom, das heißt 13:45 Stunden in New York. Auf der Rückfahrt wird der Unterschied hinzugefügt, weil Sie zu einer geschmolzenen, wo es später ist.
:::

## Kalender, Monate und Schaltjahre

:::definizione{#giorni-dei-mesi titolo="Anzahl der Tage in Monaten und Jahren"}
Im Kalender, der in Italien verwendet wird, haben Monate unterschiedliche Längen.

- Januar, März, Mai, Juli, August, Oktober und Dezember haben jeweils $31$ Tage.
- April, Juni, September und November haben jeweils $30$ Tage.
- Der Februar hat $28$ Tage oder $29$ in einem Schaltjahr.

Ein gemeinsames Jahr hat $365$ Tage und ein Schaltjahr hat $366$. Seit $365 = 52 \cdot 7 + 1$, ein gemeinsames Jahr enthält $52$ volle Wochen und einen zusätzlichen Tag. Juli und August sind aufeinander folgende Monate, die beide $31$ Tage haben, wie Dezember und Januar.
:::

:::teorema{#anno-bisestile titolo="Schaltjahrregel"}
Ein Jahr ist ein **lappjahr**, wenn seine Zahl eine der folgenden Bedingungen erfüllt.

- Es ist durch $4$ teilbar und nicht durch $100$ teilbar, wie in 2028 und 2032.
- Es ist durch $400$ teilbar, wie in 2000.

Jahrhunderte alte Jahre wie 1900 und 2100 sind durch $4$, aber nicht durch $400$ teilbar, also sind sie nicht biestil. Die Regel besteht, weil das Kalenderjahr etwa $365{,}2422$ Tage dauert. Ein Tag mehr alle $4$ Jahre fügt durchschnittlich $0{,}25$ Tage im Jahr hinzu, die etwas zu viel sind, also nehmen sie $3$ Tage alle $400$ Jahre und springen drei Jahrhunderte von vier Jahren.
:::

:::osservazione{#stesso-giorno-anno-dopo titolo="Dasselbe Datum ein Jahr später"}
Da $365$ Tage $52$ Wochen und einen zusätzlichen Tag ausmachen, fällt das gleiche Datum normalerweise einen Wochentag später im folgenden Jahr. Wenn Februar 29 fällt innerhalb des Intervalls, gibt es $366$ Tage und der Wochentag Vorschüsse von zwei. Juni 15, 2026 ist ein Montag, so Juni 15, 2027 ist ein Dienstag. Juni 15, 2028 ist ein Donnerstag, weil Februar 29, 2028 fällt zwischen diesen beiden Daten.
:::

## Wochentag nach n Tagen

::::teorema{#resto-per-sette titolo="Regel für den Rest bei Division durch 7"}
Nach $n$ Tagen, der Wochentag vorrückt um $r$ Stellen, wo $r$ der Rest ist, wenn $n$ durch $7$ geteilt wird. Wenn heute Mittwoch ist, dann $100$ Tage ab jetzt wird es Freitag sein, da
$$
100 = 14 \cdot 7 + 2
$$
und Vorbeischreiten $2$ Plätze ab Mittwoch gibt Freitag. Ebenso, $100$ Tage vor war es Montag, weil der Wochentag zurück $2$ Plätze bewegt.

:::dimostrazione
Jeder Block von $7$ Tagen bringt zum gleichen Tag der Woche zurück. Wenn man $n = 7q + r$ mit $0 \le r \le 6$ schreibt, ändert sich der Tag nicht durch $q$ Blöcke einer Woche, und es bleiben $r$ Tage, um einen nach dem anderen zu zählen.
:::
::::

:::esempio{#contare-giorni titolo="Tage zwischen zwei Daten"}
März 10, 2027 ist ein Mittwoch. Um den Tag der Woche am Mai 4, 2027 zu finden, zählen die Tage, die die beiden Daten trennen, einen Monat nach dem anderen:
$$
(31 - 10) + 30 + 4 = 21 + 30 + 4 = 55 .
$$
Die $21$ Tage sind diejenigen, die nach 10 März bleiben, die $30$ sind die April und die $4$ Tage Mai bis einschließlich 4. Seit $55 = 7 \cdot 7 + 6$, der Wochentag Fortschritte von $6$ Plätzen, so Mai 4, 2027 ist ein Dienstag. Vorwärts $6$ Plätze gibt das gleiche Ergebnis wie zurück $1$.
:::

:::attenzione
Von Tag 3 bis Tag 10 eines Monats vergehen $10 - 3 = 7$ Tage, aber die Tage der Periode, zählen sowohl 3 als auch 10, sind $8$. Ein Kurs, der täglich von 3 bis 10 einschließlich abgehalten wird, hat daher $8$ Lektionen. Die Optionen, die sich von der richtigen Antwort um einen Tag unterscheiden, entstehen oft aus dieser Verwirrung.
:::

:::definizione{#ricorrenze titolo="Wiederkehrende Ereignisse"}
Ein Ereignis wird wiederholt mit **Zeitraum** von $a$ Tagen, wenn es alle $a$ Tage auftritt. Zwei Ereignisse mit Perioden $a$ und $b$, die an einem bestimmten Tag zusammen auftreten, treten nach $\operatorname{mcm}(a, b)$ Tagen wieder zusammen, wobei $\operatorname{mcm}$ das kleinste gemeinsame Mehrfach, das im Thema "Zahlen, Fraktionen und Berechnung" der Mathematik für Wettbewerbe. Eine Apotheke ist alle $6$ Tage und ein Markt wird alle $8$ Tage. Wenn Montag zusammen Captain, das nächste Mal ist nach $24$ Tagen, und da $24 = 3 \cdot 7 + 3$ dieser Tag ist ein Donnerstag.
:::

:::esempio{titolo="Wie oft kommt ein Wochentag im Jahr vor?"}
Das Jahr 2027 ist ein gemeinsames Jahr, und Januar 1, 2027 ist ein Freitag. Die $52$ kompletten Wochen enthalten $52$ Freitage, und der zusätzliche Tag ist Dezember 31, auch ein Freitag. 2027 hat also $53$ Freitage und $52$ Vorkommen von jeweils anderen Wochentagen. In einem Schaltjahr treten jeweils $53$ mal zwei Wochentage auf, der Wochentag Januar 1 und der unmittelbar darauf folgende.
:::

## Reihenfolgen und Vergleiche

:::definizione{#confronti-transitivi titolo="Vergleiche und Transitivität"}
Die Beziehungen "ist größer als", "ist älter als" und "anerifziert vorher" haben die **transitive Eigenschaft**. Wenn Anna größer ist als Bruno und Bruno größer als Carlo, dann ist Anna größer als Carlo. Um mehrere Personen zu bestellen, stellen Sie Namen auf einer Linie, vom Major zum Minderjährigen, Hinzufügen eines Vergleichs nach dem anderen. Aus den Sätzen "Elena ist höher als Dario", "Dario ist höher als Franco" und "Gina ist höher als Elena" erhalten Sie die Bestellung Gina, Elena, Dario, Franco, so dass die höchste ist Gina.
:::

:::attenzione
Zwei Vergleiche mit einem gemeinsamen Begriff *nicht* bestellen immer die drei Namen. Von den Sätzen "Anna ist höher als Bruno" und "Carlo ist höher als Bruno" folgt nur, dass Bruno der niedrigste von drei ist. Die beiden Situationen "Herz von Carlo" und "Herz von Anna" sind beide kompatibel mit den Sätzen, so dass die richtige Antwort auf "Wer ist der Höchste?" ist "Sie können nicht".
:::

:::teorema{#posizioni-in-fila titolo="Positionen in einer Reihe"}
In einer Linie von $n$ Personen, wenn eine Person in Position $k$ von links und Position $h$ von rechts ist, dann
$$
n = k + h - 1 .
$$
Mit $k$ und $h$ zählt jeder in der Zeile, wobei die betreffende Person zweimal gezählt wird. Jemand, der der dritte von links und der fünfte von rechts ist, ist in einer Linie von $3 + 5 - 1 = 7$ Menschen. Zwischen den Menschen in den Positionen $p$ und $q$, wo $p < q$, es $q - p - 1$ Menschen.

::grafico{assi=0 uguale=1 punti="1,0,vuoto;2,0,vuoto;3,0,pieno;4,0,vuoto;5,0,vuoto;6,0,vuoto;7,0,vuoto" etichette="-1.6,0.4,da sinistra;0.85,0.45,1°;1.85,0.45,2°;2.85,0.45,3°;2.85,-0.7,5°;3.85,-0.7,4°;4.85,-0.7,3°;5.85,-0.7,2°;6.85,-0.7,1°;7.4,-0.75,da destra" xmin=-1.8 xmax=9.2 ymin=-1.1 ymax=0.9 titolo="Der ausgefüllte Punkt steht an dritter Stelle von links und fünfter von rechts. Es sind also $3 + 5 - 1 = 7$ Personen"}

:::

:::osservazione{#posizioni-classifica titolo="Ranglisten und Überholvorgänge"}
In einer unvergleichlichen Rangliste wird jede Position von einer einzigen Person besetzt. Wer den zweiten überwindet, nimmt seinen Platz ein und wird zum zweiten, während der zweite auf den dritten Platz fällt. Wenn in einem Rennen von $20$ Konkurrenten Luca $8$° ab dem ersten, die Wettbewerber folgen $20 - 8 = 12$, und Luca ist $13$° ab dem letzten, in Übereinstimmung mit der Formel $n = k + h - 1$.
:::

:::definizione{#eta-relative titolo="Altersverhältnisse"}
Der Altersunterschied zwischen zwei Personen bleibt ihr Leben lang gleich, weil jedes Jahr ein Jahr älter wird. Das Verhältnis ihrer Altersklassen ändert sich. Marta ist $30$ Jahre alt und ihre Tochter $6$, so dass Marta derzeit fünf Mal so alt ist wie ihre Tochter. In $x$ Jahren wird das Alter der Mutter dreimal so groß sein wie das der Tochter
$$
30 + x = 3\,(6 + x)
\iff
30 + x = 18 + 3x
\iff
x = 6 ,
$$
und in der Tat, in $6$ Jahren werden sie $36$ und $12$ Jahre alt sein. Der Unterschied beträgt immer noch $24$ Jahre.
:::

## Schubfachprinzip und ungünstigster Fall

::::teorema{#principio-dei-cassetti titolo="Schubfachprinzip"}
Wenn $n + 1$ Objekte in $n$ Kisten platziert werden, enthält mindestens eine Kiste mindestens $2$ Objekte. Im Allgemeinen, wenn $k \cdot n + 1$ Objekte in $n$ Kisten platziert werden, enthält mindestens einer mindestens $k + 1$. Das Prinzip garantiert einen Zufall, ohne zu erkennen, wo es auftritt. In einer Gruppe von $13$ Personen wurden mindestens zwei im selben Monat geboren, weil es $12$ Monate gibt. In einer Gruppe von $25$ Personen wurden mindestens $3$ im selben Monat geboren, seit $25 = 2 \cdot 12 + 1$.

:::dimostrazione
Wenn jede Box höchstens $k$ Objekte hält, gäbe es insgesamt höchstens $k \cdot n$ Objekte, weniger als $k \cdot n + 1$. Das widerspricht der angegebenen Summe, so dass mindestens eine Box mindestens $k + 1$ Objekte enthält.
:::
::::

:::definizione{#caso-peggiore titolo="Methode des ungünstigsten Falls"}
Fragen zu "Wie viele Artikel müssen Sie zeichnen, ohne zu suchen, *sicher* von...?" fordern die am wenigsten günstige Reihenfolge der Ziehungen, der **schlechteste Fall**. Die erforderliche Anzahl von Ziehungen muss auch in diesem Fall die Bedingung erfüllen. Angenommen, eine Schublade enthält $10$ schwarze Socken und $10$ blaue Socken.

- Um zwei Socken derselben Farbe sicher zu haben, reichen $3$ Extraktionen, denn im schlimmsten Fall sind die ersten beiden in verschiedenen Farben und die dritte wiederholt eine der beiden Farben.
- Um zwei schwarze Socken zu garantieren, sind $12$ Ziehungen nötig, da alle $10$ blauen Socken vor den $2$ schwarzen herauskommen könnten.

Im Allgemeinen sind mit $c$ Farben $c + 1$ Extraktionen erforderlich, um zwei Objekte der gleichen Farbe zu haben, und es ist das Prinzip der Schubladen mit Farben anstelle der Schubladen.
:::

:::attenzione
"Zwei der gleichen Farbe" und "zwei einer bestimmten Farbe" geben verschiedene Antworten. $5$ rote Handschuhe, $4$ grüne Handschuhe und $3$ gelbe Handschuhe, $4$ zieht für zwei Handschuhe in der gleichen Farbe, während garantiert zwei gelbe Handschuhe dauert $5 + 4 + 2 = 11$.
:::

## Verwandtschaftsbeziehungen

:::definizione{#parentele titolo="Verwandtschaftsbeziehungen"}
Probleme mit der Verwandtschaft beschreiben eine Person durch eine Kette von familiären Beziehungen. Beginnen Sie mit der Person, die Sie kennen und arbeiten durch eine Beziehung nach dem anderen, Skizze eines kleinen Stammbaum mit Eltern über ihren Kindern.

- Die **Brüder** haben die gleichen Eltern; die **Cousine** sind die Kinder von Brüdern.
- **tzi** sind Geschwister eines Elternteils und ihre Ehepartner.
- Das italienische Wort **nipote** kann einen Enkel (der Sohn eines Sohnes oder einer Tochter) oder einen Neffen (der Sohn eines Bruders oder einer Schwester) bedeuten.
- **Schwimmschwester** und**Schwimmmutter**sind die Eltern des Ehepartners;**Schwimmschwester** ist der Bruder des Ehepartners oder der Ehemann einer Schwester.

"Der Sohn des einzigen Bruders meines Vaters" beschreibt meinen Cousin, weil der Bruder meines Vaters mein Onkel ist und sein Sohn mein Cousin ist.
:::

:::esempio{titolo="Eine Kette von Beziehungen auflösen"}
Paolo zeigt auf ein Foto und sagt: "Ich habe keine Brüder oder Schwestern, und der Vater dieses Mannes ist der Sohn meines Vaters." Paolo hat keine Geschwister, also ist er selbst der einzige Sohn seines Vaters. Die Aussage sagt daher, dass Paolo der Vater des Mannes auf dem Foto ist. Der Satz sagt dann, dass der Vater des Mannes der Fotografie Paulus ist, also der Mann der Fotografie ist der Sohn des Paulus. Auf "It's Paolo" antwortend, behandelt "den Sohn meines Vaters" eher als eine Beschreibung des Mannes auf dem Foto als seines Vaters.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Antwortmöglichkeiten schnell prüfen"}
Kontrollen, die nur wenige Sekunden dauern, können viele Optionen beseitigen, bevor eine Berechnung abgeschlossen ist.

- **Zeigerwinkel**: Winkel $|30h - 5{,}5m|$ hat Dezimalstelle $0{,}5$, wenn die Minuten ungerade sind, und ist eine ganze Zahl, wenn sie gleich sind. Um 7:25 Uhr ist der Winkel $|210 - 137{,}5| = 72{,}5°$, also schließen sich die ganzen Optionen sofort aus.
- **Weiter für 7**: $7$, $14$, $70$, $700$ Tage zurück an den gleichen Tag der Woche, so dass das nächste Vielfache von $7$ aus der Anzahl Tage entfernt wird. Nach $73$ Tagen sind es $3$ Plätze, weil $73 = 70 + 3$.
- **Kalender**: Es wird geprüft, ob in der Zeit ein 29 Februar fällt und ob der Text die Extreme zählt. Die Optionen, die sich von der Antwort um einen Tag unterscheiden, entstehen aus diesen beiden Fehlern.
- **Schlechter Fall**: Das Ergebnis ist die maximale Anzahl von Objekten, die ohne Erfüllung der Anforderung extrahiert werden können, erhöht um $1$ und hängt nicht von der Wahrscheinlichkeit ab.
:::

:::osservazione{#schemi-a-margine titolo="Skizzen am Rand"}
Für jede Frage können Sie mit einer kurzen Skizze die Antwort ablesen.

- Für die Ordnungen wird eine vertikale Linie mit den Namen von Major zu Minderjährigen gezogen, und unvollständige Vergleiche bleiben auf separaten Zweigen.
- Für die Dateien wird eine Zeile mit nummerierten Feldern und für die Rangliste eine Spalte mit Positionen geschrieben.
- Für Kalender schreiben Sie die sieben Wochentage, um mit dem bekannten zu beginnen, mit Resten von $0$ bis $6$ darunter.
- Für Familienbeziehungen, ziehen Sie einen Stammbaum mit Ehepartnern auf der gleichen Linie und Kinder unten.

Eine Skizze ermöglicht es Ihnen auch, eine Antwortwahl zu überprüfen, indem Sie sie in die Informationen einbauen und alle Bedingungen im Problem testen.
:::
