---
titolo: "Mittelwerte, Tabellen und Diagramme"
sommario: "Daten mit Häufigkeiten, Mittelwert, Median, Modalwert und Streuungsmaßen erfassen und zusammenfassen. Wir untersuchen Änderungen des Mittelwerts beim Hinzufügen oder Entfernen eines Werts und lesen Kreuztabellen, Balkendiagramme, Histogramme, Kreisdiagramme und kartesische Diagramme."
---

## Daten und Häufigkeiten

:::definizione{#dati-e-caratteri titolo="Daten und Merkmal"}
Bei einer statistischen Erhebung sammelt man Informationen über eine Gruppe von Personen oder Objekten, die **Grundgesamtheit**. Die an jeder Einheit untersuchte Eigenschaft heißt **Merkmal**, der beobachtete Wert **Beobachtungswert** oder Merkmalsausprägung. Ein Merkmal ist *quantitativ*, wenn seine Werte Zahlen sind, etwa das Alter oder die Anzahl der Familienmitglieder. Es ist *qualitativ*, wenn die Werte Kategorien wie die Lieblingsfarbe oder den Bildungsabschluss bezeichnen. Die Unterscheidung ist praktisch wichtig. Das arithmetische Mittel lässt sich nur für quantitative Merkmale berechnen, der Modalwert dagegen für beide Arten von Merkmalen.
:::

:::definizione{#frequenza-assoluta titolo="Absolute Häufigkeit"}
Die **absolute Häufigkeit** die Zahl der Zeit, in der die Daten erscheinen. Die Häufigkeiten können in einer Tabelle aufgezeichnet werden, und ihre Summe ist die Gesamtzahl $N$ der Beobachtungen. In einer Erhebung an $20$ Lösungsfamilienn wurde die Zahl der Personen in jedem Haushalt erfasst:

| Bestandteile | $1$ | $2$ | $3$ | $4$ | $5$ | Gesamtsumme |
|---|---|---|---|---|---|---|
| Lösungsfamilien | $6$ | $5$ | $4$ | $3$ | $2$ | $20$ |

Die absolute Häufigkeit des Wertes $3$ ist $4$, was bedeutet, dass $4$ Lösungsfamilien drei Mitglieder haben. Als Scheck, $6 + 5 + 4 + 3 + 2 = 20$.
:::

:::definizione{#frequenza-relativa titolo="Relative und prozentuale Häufigkeit"}
Die **relative Häufigkeit** eines Wertes ist das Verhältnis seiner absoluten Häufigkeit zur Summe $N$:
$$
f = \frac{\text{absolute Häufigkeit}}{N} .
$$
multipliziert mit $100$ ergibt **Prozentfrequenz**. Die relative Häufigkeit dient dem Vergleich von Gruppen unterschiedlicher Größe. In der Tabelle der Lösungsfamilien $1$ hat relative Häufigkeit $\dfrac{6}{20} = 0{,}3$, d.h. der $30\%$; die Daten $2$ hat relative Häufigkeit $\dfrac{5}{20} = 0{,}25$, d.h. der $25\%$. Die relativen Häufigkeiten aller Daten haben $1$ und die Prozentraten $100\%$.
:::

:::definizione{#frequenze-cumulate titolo="Kumulierte Häufigkeiten"}
Für eine quantitative Eigenschaft **kumulierte Häufigkeit** eine Zahl ist die Summe der Häufigkeiten dieser Daten und aller kleineren Daten. Es ist notwendig, Fragen wie "wie viele haben *am meisten*..." zu beantworten. Für Lösungsfamilien sind die kumulativen Häufigkeiten
$$
6, \qquad 6 + 5 = 11, \qquad 11 + 4 = 15, \qquad 15 + 3 = 18, \qquad 18 + 2 = 20 .
$$
$15$ der $20$ Lösungsfamilien, $75\%$ davon, haben also höchstens drei Mitglieder. Familien mit *mindestens* vier Komponenten sind die übrigen, $20 - 15 = 5$.

::grafico{linee="0,0 1,0 1,6 2,6 2,11 3,11 3,15 4,15 4,18 5,18 5,20 6,20" punti="1,6,pieno;2,11,pieno;3,15,pieno;4,18,pieno;5,20,pieno" etichette="1.25,7.6,6;2.25,12.6,11;3.25,16.6,15;4.25,19.6,18;5.25,21.6,20" xmin=0 xmax=7 ymin=0 ymax=23 nomi="x,F" legenda=0 titolo="Kumulierte Häufigkeit $F$ der $20$ Haushalte in Abhängigkeit von der Personenzahl $x$. Bei jedem Wert steigt sie um dessen Häufigkeit"}

:::

## Arithmetisches und gewichtetes Mittel

:::definizione{#media-aritmetica titolo="Arithmetisches Mittel"}
Das **arithmetische Mittel** von $n$ Zahlen $x_1, x_2, \ldots, x_n$ ist ihre Summe geteilt durch $n$:
$$
\bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n} .
$$
Der Durchschnitt ist der Wert, den jede Angabe haben sollte, damit die Summe gleich bleibt. Die Noten $6$, $7$, $7$, $8$, $9$, $5$ haben $42$, also sind sie durchschnittlich $\dfrac{42}{6} = 7$, und sechs Stimmen, die $7$ entsprechen, haben die gleiche Summe $42$. Der Durchschnitt liegt immer zwischen dem niedrigsten und dem höchsten Wert, was eine erste Kontrolle des Ergebnisses ermöglicht.

::grafico{poligoni="0.7,0 0.7,6 1.3,6 1.3,0;1.7,0 1.7,7 2.3,7 2.3,0;2.7,0 2.7,7 3.3,7 3.3,0;3.7,0 3.7,8 4.3,8 4.3,0;4.7,0 4.7,9 5.3,9 5.3,0;5.7,0 5.7,5 6.3,5 6.3,0" segmenti="0.4,7,6.6,7" etichette="6.9,7.5,media 7" xmin=0 xmax=7.6 ymin=0 ymax=10 nomi="i,voto" legenda=0 titolo="Die sechs Noten $6$, $7$, $7$, $8$, $9$, $5$ und ihr Mittelwert $\bar{x} = 7$. Die Balkenanteile oberhalb der gestrichelten Linie gleichen die fehlenden Abschnitte aus"}

:::

:::definizione{#media-ponderata titolo="Gewichteter Mittelwert"}
Wenn die Werte nicht alle die gleiche Bedeutung haben, ordnet jeder Wert $x_i$ a **Gewicht**$p_i$ zu und berechnet den**gewichteten Mittelwert**
$$
\bar{x} = \frac{x_1 \cdot p_1 + x_2 \cdot p_2 + \cdots + x_n \cdot p_n}{p_1 + p_2 + \cdots + p_n} .
$$
Teilen Sie sich durch die Summe der Gewichte anstatt der Anzahl der Beobachtungen. Ein Student bestand vier Prüfungen mit Noten von $24$, $28$, $30$ und $26$, im Wert von $6$, $9$, $6$ und $9$ Credits. Der kreditgewichtete Mittelwert ist
$$
\frac{24 \cdot 6 + 28 \cdot 9 + 30 \cdot 6 + 26 \cdot 9}{6 + 9 + 6 + 9} = \frac{810}{30} = 27 .
$$
Der gewichtete Mittelwert kann auch für Daten in einer Häufigkeitstabelle verwendet werden, wobei die Häufigkeiten die Gewichte sind.
:::

:::esempio{titolo="Mittelwert aus einer Häufigkeitstabelle"}
In der Tabelle der $20$ Lösungsfamilien multiplizieren Sie jede Haushaltsgröße mit ihrer Häufigkeit:
$$
\bar{x} = \frac{1 \cdot 6 + 2 \cdot 5 + 3 \cdot 4 + 4 \cdot 3 + 5 \cdot 2}{20} = \frac{50}{20} = 2{,}5 .
$$
Die durchschnittliche Familie hat somit $2{,}5$ Mitglieder. Der Mittelwert einer Variable, die nur ganze Werte benötigt, kann eine Dezimalstelle sein, da sie die Gruppe als Ganzes und nicht als einzelne Haushaltseinheit beschreibt.
:::

:::attenzione{#media-di-gruppi}
Der Durchschnitt zweier Zusammenschlüsse *nicht* ist im allgemeinen der Durchschnitt der beiden Mittelwerte. In einer Klasse von $20$ Schülern beträgt der Mittelwert $6$, in einer anderen Klasse von $30$ Schülern $7$. Der Mittelwert für alle $50$ Studenten ist der gewichtete Mittelwert mit den Gewichten $20$ und $30$:
$$
\frac{6 \cdot 20 + 7 \cdot 30}{50} = \frac{330}{50} = 6{,}6 .
$$
Der einfache Durchschnitt der Mittel, $6{,}5$, wäre nur mit zwei Gruppen von gleicher Zahl korrigiert. Das Gesamtmittel liegt näher am Mittelwert der größeren Gruppe.
:::

## Median und Modus

:::definizione{#mediana titolo="Median"}
Der **median** einer Menge numerischer Daten ist der mittlere Wert, wenn die Daten in steigender Reihenfolge angeordnet werden.

- Ist die Anzahl der Beobachtungen $n$ ungerade, so ist der Median der Wert in der mittleren Position $\dfrac{n + 1}{2}$. In steigender Reihenfolge werden die Werte $3$, $8$, $5$, $12$ und $4$ zu $3$, $4$, $5$, $8$ und $12$, so dass der Median $5$ beträgt.
- Wenn $n$ gleich ist, gibt es zwei mittlere Werte, und der Median ist ihr Mittelwert. Die Daten $2$, $9$, $4$, $7$ bestellt werden zu $2$, $4$, $7$, $9$, also ist der Median $\dfrac{4 + 7}{2} = 5{,}5$.

Der Median teilt die Daten in zwei Hälften, da mindestens die Hälfte der Daten kleiner oder gleich dem Median ist und mindestens die Hälfte größer oder gleich ist. In der Tabelle der $20$ Lösungsfamilien sind die zentralen Daten zehnt und elft; die kumulierten Häufigkeiten $6$ und $11$ zeigen, dass beide $2$ wert sind, also ist der Median $2$.
:::

:::definizione{#moda titolo="Modus"}
Der **mode** ist der Wert mit der höchsten Häufigkeit. Es wird auch nach qualitativer Qualität berechnet; wenn beispielsweise bei einer Umfrage über das Verkehrsmittel der Bus am besten ausgewählt wird, ist die Mode "Bus." In der Tabelle der Lösungsfamilien ist die Mode $1$, weil $6$ die größte Häufigkeit ist. Ein Datensatz kann mehr als einen Modus haben, wenn zwei oder mehr Werte für die höchste Häufigkeit gebunden sind. Der Modus ist ein Datenwert und unterscheidet sich von seiner Häufigkeit. Im Haushaltsbeispiel beträgt der Modus $1$, während $6$ die Zahl der Einpersonenhaushalte ist.
:::

:::osservazione{#valori-anomali titolo="Mittelwert und Median bei einem Ausreißer"}
Der Mittelwert hängt von allen Daten ab, einschließlich eines Wertes, der weit entfernt von anderen ist; der Median hängt nur von der Position der zentralen Daten ab. In einem kleinen Büro sind die monatlichen Gehälter $1500$, $1600$, $1700$, $1800$ und $9400$ Euro. Das Mittel ist
$$
\frac{1500 + 1600 + 1700 + 1800 + 9400}{5} = \frac{16\,000}{5} = 3200 \text{ Euro},
$$
während der Median $1700$ Euro beträgt. Vier der fünf Gehälter liegen unter dem Durchschnitt, so dass in diesem Fall der Median besser ein typisches Gehalt beschreibt. Bei Fragen, die den Mittelwert und den Median vergleichen, zieht ein ausreichend großer Ausreißer den Mittelwert über den Median, und ein ausreichend kleiner Ausreißer zieht ihn darunter.

::grafico{poligoni="0.7,0 0.7,1500 1.3,1500 1.3,0;1.7,0 1.7,1600 2.3,1600 2.3,0;2.7,0 2.7,1700 3.3,1700 3.3,0;3.7,0 3.7,1800 4.3,1800 4.3,0;4.7,0 4.7,9400 5.3,9400 5.3,0" segmenti="0.4,3200,5.6,3200;0.4,1700,5.6,1700" etichette="3,3700,media 3200;3,2200,mediana 1700" xmin=0 xmax=6.2 ymin=0 ymax=9600 nomi="i,€" legenda=0 titolo="Fünf Gehälter in Euro. Der Wert $9400$ erhöht den Mittelwert auf $3200$, der Median bleibt $1700$"}

:::

## Wie sich der Mittelwert ändert

:::teorema{#somma-dei-dati titolo="Summe der Werte und Mittelwert"}
Wenn $n$ Werte durchschnittliche $\bar{x}$ haben, ist ihre Summe
$$
x_1 + x_2 + \cdots + x_n = n \cdot \bar{x} .
$$
Die Formel folgt, indem beide Seiten der Definition des Mittelwerts mit $n$ multipliziert werden. Es gilt, wenn ein Wert hinzugefügt, entfernt oder fehlt, da das Hinzufügen oder Entfernen eines Werts die Summe um genau diesen Betrag ändert. Wenn $8$ Packungen ein Durchschnittsgewicht von $15$ kg haben, beträgt ihr Gesamtgewicht $8 \cdot 15 = 120$ kg.
:::

:::esempio{#aggiungere-un-dato titolo="Einen Wert hinzufügen oder entfernen"}
Zehn Beobachtungen haben $20$, also ist ihre Summe $10 \cdot 20 = 200$. Der Wert $31$ hinzukommt, bringt die Summe auf $231$ und die Anzahl der Beobachtungen auf $11$, also ist der neue Mittelwert
$$
\frac{231}{11} = 21 .
$$
Ebenso haben fünf Daten mit Durchschnitt $12$ $60$; durch die Streichung von Daten $20$ bleiben vier Daten mit Summe $40$ und Durchschnitt $10$ übrig. Eine höhere Zahl als der Durchschnitt, wenn hinzugefügt, erhöht den Durchschnitt und, wenn entfernt, verringert ihn. Eine dem Durchschnitt entsprechende Zahl bleibt in beiden Fällen unverändert.
:::

:::esempio{#dato-mancante titolo="Der fehlende Wert"}
Ein Student nahm $5$, $6$ und $7$ in den ersten drei Aufgaben und will den Durchschnitt von $6{,}5$ auf den vier Aufgaben. Die Summe der vier Punkte muss
$$
4 \cdot 6{,}5 = 26 ,
$$
und die ersten drei Punkte addieren sich zu $18$, also muss die vierte Punktzahl $26 - 18 = 8$ sein. Im Allgemeinen subtrahieren Sie die Summe der bekannten Werte von der erforderlichen Summe, d.h. die Anzahl der Beobachtungen, die mal das Ziel bedeuten, um den fehlenden Wert zu finden.
:::

:::teorema{#trasformazioni-dei-dati titolo="Mittelwert transformierter Daten"}
Wenn zu jeder Angabe die gleiche Zahl $k$ hinzugefügt wird, steigt der Durchschnitt um $k$. Wenn sich jede Zahl mit der gleichen Zahl $k$ multipliziert, multipliziert sich auch der Durchschnitt mit $k$. Im ersten Fall erhöht sich die Summe um $n \cdot k$, geteilt durch $n$, um $k$; im zweiten Fall wird die Summe mit $k$ multipliziert. Die Zahlen $5$, $7$, $8$, $9$, $11$ haben im Durchschnitt $8$; um $10$ erhöht werden, werden $15$, $17$, $18$, $19$, $21$, mit Durchschnitt $18$; multipliziert mit $3$ werden $15$, $21$, $24$, $27$, $33$, mit Durchschnitt $24$. Eine prozentuale Zunahme aller Daten ist eine Multiplikation, so dass ein Durchschnittsgehalt von $2000$ Euro um $10\%$ Euro für alle erhöht wird $2000 \cdot 1{,}1 = 2200$ Euro.
:::

## Streuungsmaße

:::definizione{#campo-di-variazione titolo="Spannweite"}
Zwei Datensätze können den gleichen Durchschnitt haben und sehr unterschiedlich sein; zum Beispiel $7$, $7$, $7$ und $1$, $7$, $13$ haben beide Durchschnitt $7$. Die Variabilitätsindizes messen, wie weit die Daten verstreut sind. Am einfachsten ist der **Varianzbereich**, d. h. die Differenz zwischen dem maximalen und dem niedrigsten Wert. Wenn die Höchsttemperaturen in einer Woche von $9$ °C bis $20$ °C reichen, beträgt der Variationsbereich $20 - 9 = 11$ °C. Das Variationsfeld hängt nur von zwei Daten ab, so dass es nur ein ungewöhnlicher Wert sehr groß macht.
:::

:::definizione{#varianza titolo="Varianz und Standardabweichung"}
Der **Abfall** einer Zahl vom Durchschnitt ist die Differenz $x_i - \bar{x}$. Die Summe der Abfälle ist immer null, weil positive und negative Abweichungen ausgeglichen werden; deshalb werden ihre Quadrate verwendet. Die **Varianz** ist das Mittel der Quadrate der Abfälle,
$$
\sigma^2 = \frac{(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \cdots + (x_n - \bar{x})^2}{n} ,
$$
und ich **Standardabweichung** (oder Standardabweichung) ist seine Quadratwurzel, $\sigma = \sqrt{\sigma^2}$, die die gleiche Maßeinheit wie die Daten hat. Für die Daten $5$, $7$, $8$, $9$, $11$, im Durchschnitt $8$, sind die Abweichungen $-3$, $-1$, $0$, $1$, $3$ und $9$, $1$, $0$, $1$, $9$. Also gilt
$$
\sigma^2 = \frac{20}{5} = 4, \qquad \sigma = 2 .
$$
Eine kleine Standardabweichung zeigt an, dass die Daten nahe am Mittelwert geclustert werden.

::grafico{punti="1,5,pieno;2,7,pieno;3,8,pieno;4,9,pieno;5,11,pieno" segmenti="0.5,8,5.5,8;1,5,1,8;2,7,2,8;4,9,4,8;5,11,5,8" etichette="5.6,8.6,media 8;1.2,6.5,-3;2.2,7.5,-1;4.2,8.5,1;5.2,9.5,3" xmin=0 xmax=6.8 ymin=0 ymax=12 nomi="i,x" legenda=0 titolo="Die Werte $5$, $7$, $8$, $9$, $11$ und ihre Abweichungen vom Mittelwert $8$. Die senkrechten Strecken messen $-3$, $-1$, $0$, $1$, $3$"}

:::

:::osservazione{#variabilita-e-trasformazioni titolo="Streuung transformierter Daten"}
Durch Hinzufügen derselben Zahl zu allen Daten ändern sich die Abweichungen vom Durchschnitt nicht, so dass die Abweichung und die mittlere Quadratabweichung gleich bleiben. Durch Multiplikation aller Daten mit $k > 0$ multiplizieren sich die Abweichungen mit $k$, so dass sich die mittlere Quadratabweichung mit $k$ und die Varianz mit $k^2$ multipliziert. Daten $5$, $7$, $8$, $9$, $11$ n $10$ haben noch $\sigma = 2$; multipliziert mit $3$ haben $\sigma = 6$ und $\sigma^2 = 36$.
:::

## Kreuztabellen

:::definizione{#tabella-doppia-entrata titolo="Kreuztabelle"}
Eine **Doppeleingabetabelle** erfasst die Häufigkeiten zweier Zeichen zusammen: Die Zeilen entsprechen den Werten eines Zeichens, die Spalten den Werten des anderen, und jedes Feld enthält die Anzahl der Elemente, die beide Werte haben. Die letzte Zeile und die letzte Spalte enthalten die marginalen **Totale**. In einem Unternehmen mit $120$ Beschäftigten sind Geschlecht und Vertragsart zu beobachten:

| | Männer | Frauen | Gesamtsumme |
|---|---|---|---|
| Vollzeit | $42$ | $48$ | $90$ |
| Teilzeit | $18$ | $12$ | $30$ |
| Gesamtsumme | $60$ | $60$ | $120$ |

Jede Zeile insgesamt ist die Summe seiner Zellen, und die gleiche hält für jede Spalte. Wenn die Summe und alle außer einer der Zellen in einer Reihe bekannt sind, subtrahieren Sie die Summe der bekannten Zellen von der Summe, um die fehlende Zelle zu finden.

::grafico{poligoni="0.6,0 0.6,42 1,42 1,0;1,0 1,48 1.4,48 1.4,0;2,0 2,18 2.4,18 2.4,0;2.4,0 2.4,12 2.8,12 2.8,0" etichette="0.8,45,U;1.2,51,D;2.2,21,U;2.6,15,D;1,-6,tempo pieno;2.4,-6,part-time" xmin=0 xmax=3.4 ymin=0 ymax=56 nomi="c,n" legenda=0 titolo="Beschäftigte nach Vertrag und Geschlecht (U Männer, D Frauen). $42$ und $48$ arbeiten in Vollzeit, $18$ und $12$ in Teilzeit"}

:::

:::osservazione{#percentuali-di-riga-e-colonna titolo="Prozentsätze mit unterschiedlichen Grundwerten"}
Die gleiche Zelle gibt verschiedene Prozentsätze an, je nachdem, welche Summe als Nenner verwendet wird. In der Tabelle der Beschäftigten enthält die Zelle für Männer, die Teilzeit arbeiten, $18$.

- Im Verhältnis zur Gesamtzahl der Männer beträgt der Anteil $\dfrac{18}{60} = 30\%$, also arbeiten $30\%$ der Männer Teilzeit.
- Im Vergleich zur Gesamtzahl der Teilzeitbeschäftigten beträgt der Anteil $\dfrac{18}{30} = 60\%$, also $60\%$ Teilzeitbeschäftigte Männer.
- Im Vergleich zu allen Beschäftigten beträgt der Anteil $\dfrac{18}{120} = 15\%$, also $15\%$ aller Beschäftigten Männer, die Teilzeit arbeiten.

Sätze wie "unter", "der" oder "von allen" identifizieren die Referenzgruppe. In dem Satz "der Anteil der Männer" *zwischen* Die Referenzsumme ist die der Teilzeit-Zeiten, d. h $30$.
:::

## Statistische Diagramme

:::definizione{#diagramma-a-barre titolo="Balkendiagramm"}
In einem **Barwarmdiagramm** wird jede Zahl durch eine Höhenleiste dargestellt, die ihrer Häufigkeit entspricht; die Balken haben die gleiche Breite und sind getrennt. Es wird für qualitative Zeichen oder quantitative Zeichen mit wenigen Werten verwendet. Die Häufigkeiten werden auf der vertikalen Achse gelesen, und die höchste Bar zeigt die Mode.

::grafico{poligoni="0.7,0 0.7,6 1.3,6 1.3,0;1.7,0 1.7,5 2.3,5 2.3,0;2.7,0 2.7,4 3.3,4 3.3,0;3.7,0 3.7,3 4.3,3 4.3,0;4.7,0 4.7,2 5.3,2 5.3,0" xmin=0 xmax=6 ymin=0 ymax=7 nomi="x,n" legenda=0 titolo="Anzahl $n$ der Haushalte mit $x$ Personen unter $20$ Haushalten. Der höchste Balken entspricht dem Modalwert von $1$ Person"}

:::

:::definizione{#istogramma titolo="Histogramm"}
Wenn ein quantitativer Charakter viele Werte hat, werden die Daten in **Klassen** zusammengefasst, d. h. in Abständen wie "$20$ bis $30$ Jahre." Das**Histogramm** steht für jede Klasse mit einem Rechteck, das den Bereich zugrunde liegt; bei Klassen gleicher Amplitude ist die Höhe die Häufigkeit der Klasse, und die Rechtecke sind ohne Leerzeichen nebeneinander angebracht. Das Histogramm zeigt das Alter der $50$ Teilnehmer an einem Kurs mit einer Breite von $10$ Jahren; jede Klasse umfasst nach Vereinbarung den linken Extrem und nicht das rechte.

::grafico{poligoni="20,0 20,10 30,10 30,0;30,0 30,16 40,16 40,0;40,0 40,12 50,12 50,0;50,0 50,8 60,8 60,0;60,0 60,4 70,4 70,0" xmin=0 xmax=91 ymin=0 ymax=18 nomi="età,n" legenda=0 titolo="Anzahl $n$ der Teilnehmenden je Altersklasse bei insgesamt $50$ Teilnehmenden. $10$ zwischen $20$ und $30$ Jahren, $16$ zwischen $30$ und $40$, $12$ zwischen $40$ und $50$, $8$ zwischen $50$ und $60$, $4$ zwischen $60$ und $70$"}

Teilnehmer mit mindestens $40$ Jahren sind $12 + 8 + 4 = 24$, das heißt $\dfrac{24}{50} = 48\%$. Bei den Daten in Klassen kann der genaue Mittelwert nicht berechnet werden; er wird als Mittelwert jeder Klasse angegeben:
$$
\frac{25 \cdot 10 + 35 \cdot 16 + 45 \cdot 12 + 55 \cdot 8 + 65 \cdot 4}{50} = \frac{2050}{50} = 41 .
$$
:::

:::definizione{#diagramma-a-torta titolo="Kreisdiagramm"}
In einem **pie-Diagramm** (oder Kreisdiagramm) wird ein Kreis in Sektoren unterteilt, einen für jeden Wert, mit Winkeln proportional zu den Häufigkeiten. Da ein Kreis mit einem Gesamtumfang von $360°$ ist, ist der Winkel jedes Sektors
$$
\text{Winkel} = \frac{\text{Häufigkeit}}{\text{gesamt}} \cdot 360° .
$$
Jeder Prozentpunkt entspricht somit $3{,}6°$. Für die $20$ Lösungsfamilien messen die Sektoren $\dfrac{6}{20} \cdot 360° = 108°$, dann $90°$, $72°$, $54°$ und $36°$; die Summe der Ecken ist $360°$. Die umgekehrte Berechnung gibt die Häufigkeit von einem Winkel: ein Sektor von $72°$ entspricht $\dfrac{72}{360} = \dfrac{1}{5}$, das heißt $20\%$ der Gesamtzahl.

::grafico{assi=0 uguale=1 curve="3*cos(t),3*sin(t),0,6.29" segmenti="0,0,0,3;0,0,2.853,-0.927;0,0,-0.927,-2.853;0,0,-3,0;0,0,-1.763,2.427" etichette="0.81,1.05,x = 1, 108°;0.19,-1.84,x = 2, 90°;-2.28,-1.25,x = 3, 72°;-2.44,0.79,x = 4, 54°;-1.30,1.75,x = 5, 36°" xmin=-3.4 xmax=3.4 ymin=-3.4 ymax=3.4 legenda=0 titolo="Kreisdiagramm der $20$ Haushalte nach Personenzahl $x$. Der Sektor eines Werts mit der Häufigkeit $f$ hat den Winkel $\dfrac{f}{20} \cdot 360°$"}

:::

:::definizione{#diagramma-cartesiano titolo="Kartesisches Diagramm"}
Ein **Kartendiagramm** (oder Liniendiagramm) stellt den Verlauf einer Größe im Laufe der Zeit dar. Auf der horizontalen Achse ist die Zeit, auf der vertikalen Achse der Wert der Größe, und die aufeinander folgenden Punkte sind durch Strecken verbunden. Ein bergaufes Segment zeigt einen Anstieg, ein abfallender Rückgang, und die Steigung zeigt an, wie viel die Größe je Zeiteinheit verändert. Die Grafik zeigt die Praktiken, die in den ersten sechs Monaten des Jahres aus einem Büro herausgebrochen sind.

::grafico{linee="1,80 2,100 3,90 4,120 5,150 6,120" punti="1,80,pieno;2,100,pieno;3,90,pieno;4,120,pieno;5,150,pieno;6,120,pieno" etichette="0.8,87,80;1.8,107,100;2.8,97,90;3.8,127,120;4.8,157,150;5.8,127,120" xmin=0 xmax=7 ymin=0 ymax=200 nomi="t,n" legenda=0 titolo="Anzahl $n$ der erledigten Vorgänge im Monat $t$ von Januar ($t = 1$) bis Juni ($t = 6$)"}

Zwischen März und April und April und Mai ist die Zunahme die gleiche, $30$ Praktiken. Die prozentuale Veränderung ist jedoch anders, da sie auf dem Ausgangswert berechnet wird: $\dfrac{30}{90} \cdot 100\% \approx 33{,}3\%$ zwischen März und April und $\dfrac{30}{120} \cdot 100\% = 25\%$ zwischen April und Mai. Die prozentuale Veränderung ist in Bezug auf die Verhältniszahlen, die Proportionen und die Prozentzahlen zu nennen.
:::

:::attenzione
Wenn die Zeitintervalle gleich sind, zeigt das steilste Segment eines Kartendiagramms die größte Veränderung *absolut* und nicht immer die größte prozentuale Veränderung. In der Praxis sind die Strecken von März bis April und April bis Mai um $30$ gestiegen, aber der größte Prozentsatz ist der erste, da er von einem niedrigeren Wert ausgeht. Aus dem gleichen Grund ist eine Erhöhung um $10$ auf einen Ausgangspunkt $20$ $50\%$, während eine Erhöhung um $30$ auf einen Ausgangspunkt $150$ $20\%$ beträgt.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Mittelwerte und Häufigkeiten schnell berechnen"}
Viele statistische Fragen zu zeitlichen Tests können mental gelöst werden.

- **Mittelwert mit einem Referenzwert**: Es wird eine Zahl in der Nähe der Daten ausgewählt, der Mittelwert der Abweichungen von dieser Zahl berechnet und hinzugefügt. Bei $998$, $1003$, $1005$, $994$, $1010$ sind die Abweichungen von $1000$ $-2$, $3$, $5$, $-6$, $10$, mit Summe $10$ und Durchschnitt $2$, also ist der Durchschnitt $1002$. Die Methode folgt der Regel über den Durchschnitt der verarbeiteten Daten.
- **Mit den Beträgen arbeiten**: Bei Fragen mit einem Zusatz, entfernt oder fehlt jeder Durchschnitt wird durch Multiplikation mit der Zahl der Daten ein Betrag, man berechnet die Summen und teilt sich erst am Ende.
- **Ergebniskontrollen**: Der Mittelwert liegt zwischen der niedrigsten und der höchsten Angabe; der gewogene Mittelwert von zwei Werten ist dem Wert mit dem größten Gewicht näher; die relativen Häufigkeiten haben $1$ und die Winkel eines Kuchendiagramms haben $360°$.

Die Wahlmöglichkeiten beinhalten oft die Summe der Beobachtungen anstelle ihres Mittelwerts, einen Median, der ohne Sortierung der Werte gefunden wird, den einfachen Mittelwert der Gruppenmittel anstelle des gewichteten Mittelwerts oder einen Prozentsatz, der mit dem falschen Nenner berechnet wird. Diese Werte zu erkennen kann Ihnen helfen, sie zu beseitigen, bevor Sie die vollständige Berechnung durchführen.
:::
