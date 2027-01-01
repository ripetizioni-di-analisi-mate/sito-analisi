---
titolo: "Daten und beschreibende Statistik"
sommario: "Daten erheben und Häufigkeiten bestimmen, Diagramme und Histogramme lesen sowie Mittelwert, Median, Modalwert und Streuungsmaße berechnen."
---

## Was wird beobachtet?

:::definizione{#dati titolo="Grundgesamtheit, Stichprobe und Merkmal"}
Bei einer statistischen Erhebung sammelt man Informationen über eine Gruppe von Personen oder Gegenständen, um sie mit Zahlen zu beschreiben. Jede einzelne Person oder jeder Gegenstand, über die oder den man Informationen sammelt, ist eine **statistische Einheit**.

Die **Bevölkerung** ist die Menge aller Einheiten, auf die sich die Erhebung bezieht. Wird nur ein Teil der Bevölkerung beobachtet, so bilden die beobachteten Einheiten die **Stichprobe**. Das **Zeichen**, auch "variable" genannt, ist die Eigenschaft, die für jede Einheit gemessen oder registriert wird. **Modalität** sind die Werte oder Kategorien, die das Konvergenzverhalten annehmen kann. Für den Buchstaben "Transportmittel" sind die Modi, zum Beispiel, Fahrrad, Bus und Zug.

Sie wollen die Heim-Schule-Fahrt der Teilnehmer an einer Einrichtung im Oktober zu studieren. Die Bevölkerung besteht aus allen Abonnenten, und die statistische Einheit ist der Student. Für jeden Schüler werden drei Zeichen eingetragen:

- das übliche Mittel;
- Anzahl der Wechsel,
- die Reisezeit in Minuten.

Wenn die Zeiten jeden Morgen gemessen werden, liefert derselbe Student mehr Beobachtungen, eine für jede Reise. Für die Endzählung wird also angegeben, ob sie sich auf Reisen oder Studenten bezieht.
:::

:::esempio{titolo="Messen und Erfassen"}
Die Zeichen sind zwei Arten.

- Ein **qualitatives Zeichen** hat als Wort- oder Kategorienmodus. Es ist **nominal**, wenn die Kategorien keinen Auftrag haben, **nordnlich** wenn sie ihn haben.
- Ein **quantitatives** Zeichen hat den Modus der Zahlen. Es ist **diskret**, wenn es einzelne Werte wie die ganzen Zahlen, die Sie durch Zählen erhalten. Es ist **stetig**, wenn es einen Wert eines Bereichs, wie eine Dauer oder eine Länge annehmen kann.

In der Erhebung über die Flugreisen:

- Das übliche Fahrzeug ist **nominal qualitativ**, da Fahrräder, Busse und Zug Kategorien ohne Bestellung sind.
- ein Urteil, das als schlecht, angemessen und gut ausgedrückt wird, ist ordinär, weil es vor der Angemessenheit und der Angemessenheit vor dem Guten fehlt;
- die Anzahl der Wechselkurse ist diskret, da sie ganzwertig ist: $0$, $1$, $2$,...;
- Die Dauer der Fahrt ist stetig quantitativ, da sie in einem Zeitraum von einem beliebigen positiven Wert sein kann, selbst wenn der Fragebogen sie in der ganzen Minute erfassen lässt.

Eine Zeit, die als $12$ Minuten registriert wird, auf die nächste Minute gerundet, entspricht einer Dauer von $11{,}5$ Minuten, einschließlich $12{,}5$ Minuten, ausgenommen. Die Minuten werden nach oben aufgerundet, so dass $11{,}5$ $12$ und $12{,}5$ $13$ wird.
:::

:::attenzione
Um die Daten schneller zu erfassen, können Sie den Code-Mitteln zuweisen: $1$ auf das Fahrrad, $2$ auf den Bus, $3$ auf den Zug. Diese Zahlen sind Etiketten. Code-Wechsel $1$ und $3$ Die Fahrten bleiben gleich, während sich der Durchschnitt der Codes ändert. Mit zwei Fahrradfahrten und einem Zug ist der Durchschnitt der Codes
$$
\frac{1+1+3}{3}=\frac53,
$$
und mit den ausgetauschten Codes wird
$$
\frac{3+3+1}{3}=\frac73.
$$
Der durchschnittliche Code hängt daher von der gewählten Kodierung ab. Die Zählungen oder Quoten jedes Mediums bleiben bedeutend.
:::

## Häufigkeiten und Bezugsgrößen

:::definizione{#frequenze titolo="Absolute und relative Häufigkeiten"}
Die **absolute Häufigkeit** In einem Modus ist die Anzahl der Male, in denen der Modus in den Daten erscheint. Es wird mit $n_i$ angegeben, wobei der Index $i$ die Modi nummeriert: $n_1$ für die erste, $n_2$ für die zweite und so weiter. **Insgesamt** $N$ ist die Anzahl aller Beobachtungen. Die **relative Häufigkeit** $f_i$ die absolute Häufigkeit, geteilt durch die Gesamtzahl $N>0$, das heißt, der Anteil der Summe, die diese Art und Weise hat.

Die Modi sind **unzufrieden**, d. h. keine Beobachtung ist in zwei Modi, und **ausreichend**, d. h. jede Beobachtung ist in einem Modi. Unter diesen beiden Bedingungen wird jede Beobachtung nur einmal gezählt.

Das Symbol $\sum$ (Großbuchstaben, ein griechischer Buchstabe) gibt einen Betrag an. Schreiben $\sum_i n_i$ heißt "Summe der $n_i$" und ist $n_1+n_2+\cdots$ bis zum letzten Modus.

$$
N=\sum_i n_i,\qquad
f_i=\frac{n_i}{N},\qquad
\sum_i f_i=\frac{\sum_i n_i}{N}=1.
$$

Der **%** wird durch Berechnung von $100f_i$ und durch Hinzufügen des Symbols $\%$ errechnet. Zum Beispiel entspricht $f_i=0{,}4$ $40\%$. Wenn die Gesamtzahl null ist, kann keine relative Häufigkeit berechnet werden, da die Teilung durch Null nicht definiert ist.

Die **kumulative Häufigkeit** ein Wert ist die Anzahl der Beobachtungen, die kleiner oder gleich diesem Wert sind. Die Häufigkeit dieses Wertes und die Häufigkeit aller vor ihm liegenden Werte werden addiert. Kumuliert ergibt Sinn, wenn Werte eine Reihenfolge haben. Man kann sich fragen, wie viele Schüler höchstens zwei Bücher gelesen haben oder wie viele Bewertungen zumindest angemessen sind. Die Verkehrsmittel haben keine Bestellung, also würde die erste Verwendung des Fahrrads oder des Buss die Ergebnisse der Kumulierung willkürlich verändern.
:::

:::esempio{titolo="Eine Häufigkeitstabelle lesen"}
Viele Studenten haben die Anzahl der gelesenen Bücher in einem Monat registriert, also $N=20$. Die Zählzeile sagt, dass $8$ Schüler genau zwei Bücher gelesen haben. Ihre relative Häufigkeit beträgt $\dfrac{8}{20}=0{,}4=40\%$. Die kumulative Zeile besagt, dass $16$ Schüler höchstens zwei gelesen haben. Die entsprechende Quote beträgt $\dfrac{16}{20}=80\%$.

| Gelesene Bücher | $0$ | $1$ | $2$ | $3$ |
|---|---:|---:|---:|---:|
| Absolute Häufigkeit | $3$ | $5$ | $8$ | $4$ |
| Relative Häufigkeit | $15\%$ | $25\%$ | $40\%$ | $20\%$ |
| Absolute Kumulierte | $3$ | $8$ | $16$ | $20$ |

Im Strichdiagramm ist die horizontale Achse die Zahl $x$ Bücher und die Höhe jedes Stabes die Zahl $n$ Studenten mit diesem Wert.

::grafico{assi=0 xmin=-1.2 xmax=4.15 ymin=-1.3 ymax=10 vettori="-0.62,0,3.95,0;-0.62,0,-0.62,9.5" poligoni="-0.19,0 0.19,0 0.19,3 -0.19,3;0.81,0 1.19,0 1.19,5 0.81,5;1.81,0 2.19,0 2.19,8 1.81,8;2.81,0 3.19,0 3.19,4 2.81,4" etichette="-0.10,3.55,3;0.9,5.55,5;1.9,8.55,8;2.9,4.55,4;-0.1,-0.75,0;0.9,-0.75,1;1.9,-0.75,2;2.9,-0.75,3;3.78,-0.75,x;-0.93,9.45,n" titolo="$x$ bezeichnet die Anzahl der Bücher und $n$ die Anzahl der Schüler mit diesem Wert"}

Die kumulierte Zahl wächst, indem die nächste Spalte jedes Mal gezählt wird:
$$
\begin{aligned}
&\text{bis } 0: && 3,\\[3pt]
&\text{bis } 1: && 3+5=8,\\[3pt]
&\text{bis } 2: && 8+8=16,\\[3pt]
&\text{bis } 3: && 16+4=20.
\end{aligned}
$$
Die kumulierte Summe bis zum Wert $x$ ergibt sich aus $N(x)$, $N(1)=8$ und $N(2)=16$. Wenn man nur die kumulierte Zeile hätte, würde die Häufigkeit von $2$ mit der Differenz $N(2)-N(1)=16-8=8$ übereinstimmen. Die letzte Kumulierung entspricht der Summe $N=20$.

Im zweiten Diagramm bleibt die Kumulierung $N(x)$ konstant zwischen zwei beobachteten Werten und steigt mit einem Sprung in deren jeweiligem Abstand. Die Höhe des Sprungs ist die Häufigkeit dieses Wertes. Der volle Ball zeigt den Wert der Kumulierung am Sprungpunkt an, der leere Ball den Wert, den die Kumulierung unmittelbar vor dem Sprung hatte.

::grafico{xmin=-0.55 xmax=4.2 ymin=-0.65 ymax=22 nomi="x,N(x)" linee="-0.48,0 0,0;0,3 1,3;1,8 2,8;2,16 3,16;3,20 3.9,20" punti="0,0,vuoto;0,3,pieno;1,3,vuoto;1,8,pieno;2,8,vuoto;2,16,pieno;3,16,vuoto;3,20,pieno" etichette="0.23,4.3,3;1.25,9.4,8;2.24,17.4,16;3.30,20.7,20" titolo="Beim Sprung in $x=2$ kommen die Schüler mit genau zwei Büchern hinzu"}
:::

:::osservazione
Zwei Schichten von Studenten werden verglichen:

- In der ersten Runde werden $9$ Schüler von $18$ Fahrräder benutzt.
- In der zweiten Runde $12$ von $30$ Schülern benutzen Fahrräder.

Die zweite Runde hat mehr Radfahrer, weil $12>9$. Die Radfahrer haben jedoch einen Anteil von
$$
\frac{9}{18}=\frac12=0{,}5,\qquad \frac{12}{30}=\frac25=0{,}4,
$$
Also ist der Anteil in der ersten Runde höher. Um die Verbreitung des Fahrrads in zwei Gruppen unterschiedlicher Größe zu vergleichen, werden die Quoten verglichen, die jeweils auf der Gesamtbasis der eigenen Gruppe berechnet werden.
:::

## Balken- und Kreisdiagramme und Skalen

:::osservazione{#grafici titolo="Die senkrechte Achse ablesen"}
Ein **Bargeld-Diagramm** ist ein Diagramm, das für jeden Modus eine separate Balkenleiste zeichnet. Die Modi liegen auf der horizontalen Achse. Die Höhe der Bar ist die Häufigkeit des Modus, absolut (eine Zählung) oder relativ (eine Höhe), und es wird auf der vertikalen Achse. Bevor man eine Höhe liest, schaut man sich den Namen der vertikalen Achse, die Maßeinheit und den numerischen Abstand zwischen zwei Kerben, d. h. zwischen zwei nummerierten Bindestrichen der Achse, an. Diese Kontrolle unterscheidet einen Wert des Buchstabens, der auf der horizontalen Achse gelesen wird, von der Häufigkeit, mit der es beobachtet wurde, auf der vertikalen Achse gelesen.
:::

:::esempio{titolo="Dieselben Daten auf zwei Skalen"}
Eine Bibliothek leiht $48$ Bücher in einer Woche und $54$ in der nächsten. Im ersten Diagramm $s$ zeigt die Woche, $n$ die Zahl der Kredite, und die vertikale Skala beginnt bei Null. Vergleich gibt
$$
54-48=6\ \text{zusätzliche Ausleihen},\qquad \frac{54}{48}=\frac{54\div6}{48\div6}=\frac98.
$$

::grafico{xmin=-0.3 xmax=3.3 ymin=0 ymax=60 nomi="s,n" poligoni="0.73,0 1.27,0 1.27,48 0.73,48;1.73,0 2.27,0 2.27,54 1.73,54" etichette="0.87,51,48;1.87,57,54" titolo="Zahl der Ausleihen pro Woche $s$ mit Nullpunkt bei null"}

Im zweiten Diagramm beginnt die vertikale Achse mit $45$. Von den beiden Stäben sehen Sie nur die hohen Teile
$$
48-45=3,\qquad 54-45=9.
$$
Der zweite sichtbare Teil ist $\dfrac93=3$ mal höher als der erste, während das Verhältnis der Zählungen weiterhin $\dfrac98$. Das zweite Diagramm macht den Abstand deutlicher, weil es den gleichen vertikalen Raum für einen kleineren Bereich behält.

::grafico{xmin=-0.3 xmax=3.3 ymin=45 ymax=56.5 nomi="s,n" poligoni="0.73,45 1.27,45 1.27,48 0.73,48;1.73,45 2.27,45 2.27,54 1.73,54" etichette="0.87,48.55,48;1.87,54.65,54" titolo="Dieselben Zahlen mit sichtbarem Skalenbeginn bei 45 Ausleihen"}
:::

:::esempio{titolo="Von der Anzahl zum Winkel"}
Ein **kreisförmiges Diagramm**, auch Kuchendiagramm genannt, teilt einen Kreis in Sektoren, eins für jede Modi. Ein Bereich ist der Teil des Kreises zwischen zwei Strahlen. Der Winkel des Sektors wird mit $\alpha_i$ (alpha, ein griechischer Buchstabe) bezeichnet und gilt
$$
\alpha_i=360^\circ\cdot f_i,
$$
weil die gesamte Runde $360^\circ$ und jede Art und Weise nimmt die gleiche Seite wie die Anmerkungen.

Vier Studenten wählen eine der drei Aktivitäten $A$, $B$ und $C$, mit $20$, $10$ und $10$ Vorlieben.
$$
\begin{aligned}
A:&\quad f=\frac{20}{40}=\frac12, && \alpha=360^\circ\cdot\frac12=180^\circ,\\[5pt]
B:&\quad f=\frac{10}{40}=\frac14, && \alpha=360^\circ\cdot\frac14=90^\circ,\\[5pt]
C:&\quad f=\frac{10}{40}=\frac14, && \alpha=360^\circ\cdot\frac14=90^\circ.
\end{aligned}
$$
Die Summe der drei Ecken ist $180^\circ+90^\circ+90^\circ=360^\circ$, die gesamte Runde. In der Abbildung $A$ nimmt die obere Hälfte des Kreises, $B$ und $C$ ein Viertel jedes in der unteren Hälfte.

::grafico{assi=0 uguale=1 xmin=-1.3 xmax=1.3 ymin=-1.22 ymax=1.22 curve="cos(t),sin(t),0,6.2832" poligoni="-1,0 -0.966,0.259 -0.866,0.5 -0.707,0.707 -0.5,0.866 -0.259,0.966 0,1 0.259,0.966 0.5,0.866 0.707,0.707 0.866,0.5 0.966,0.259 1,0" linee="-1,0 1,0;0,0 0,-1" etichette="-0.25,0.43,A 180°;-0.65,-0.45,B 90°;0.18,-0.45,C 90°" titolo="Der Winkel jedes Sektors ist proportional zur Anzahl der Stimmen"}
:::

## Klassen und Histogramme

:::definizione{#istogrammi titolo="Warum der Flächeninhalt des Rechtecks zählt"}
Ein stetiger Charakter wie eine Dauer, nimmt viele verschiedene Werte an. Zur Zusammenfassung werden sie in **Klassen** zusammengefasst, d. h. in aufeinander folgenden Werten. Das Schreiben $[a_i,b_i)$ zeigt die Werte $x$ mit $a_i\le x<b_i$ an. Das Vorzeichen $[$ bedeutet, dass das letzte $a_i$ enthalten ist, das Vorzeichen $)$ bedeutet, dass das letzte $b_i$ ausgeschlossen ist. Zum Beispiel enthält die Klasse $[0,3)$ $0$ und $2{,}9$, während der Wert $3$ zur nächsten Klasse $[3,9)$ gehört. Mit dieser Vereinbarung gehört jeder Grenzwert zu einer Klasse.

Ein **Histogramm** stellt die Klassen mit gebogenen Rechtecken dar. Die Basis jedes Rechtecks ist die**Breite** der Klasse, d. h. die Differenz $h_i=b_i-a_i$ zwischen den beiden Extremen. Die Zahl $n_i$ Die Gruppe der Bemerkungen der Gruppe ist vertreten durch**Flächeninhalt** Das Rechteck ist zu schneiden. Die Fläche ist die Basis für die Höhe, so dass die Höhe ist die **absolute Häufigkeitdichte** $d_i$, d.h. die Anzahl der Beobachtungen je Amplitude.

$$
h_i d_i=n_i,\qquad d_i=\frac{n_i}{h_i}.
$$

Wenn die Basis in Minuten gemessen wird, wird die Dichte in der Minute gemessen. Das Minutenprodukt für Beobachtungen pro Minute gibt dann eine Zählung zurück. Es kann auch ein Histogramm mit relativer Dichte mit $\dfrac{f_i}{h_i}$ als Höhe gebaut werden. In diesem Fall ist die Fläche jedes Rechtecks die relative Häufigkeit der Klasse, also ist die Summe der Bereiche eins wert.
:::

:::esempio{titolo="Der höchste Balken und die größte Klasse"}
Es werden $30$ Wartezeiten in Minuten aufgezeichnet. Die Zeit $3$ fällt in die zweite Klasse, weil die erste Klasse $[0,3)$ $3$ ausgeschlossen ist.

| Dauer (min) | Breite (min) | Erwartete | Dichte (Warte/Minuten) |
|---|---:|---:|---:|
| $[0,3)$ | $3$ | $12$ | $4$ |
| $[3,9)$ | $6$ | $18$ | $3$ |

Die Höhen der Rechtecke sind die Dichten, die sich durch die Teilung der Erwartungen durch die Breite ergeben:
$$
d_1=\frac{12}{3}=4,\qquad d_2=\frac{18}{6}=3.
$$

::grafico{xmin=-0.8 xmax=10.2 ymin=-0.35 ymax=5.45 nomi="t,d" poligoni="0,0 3,0 3,4 0,4;3,0 9,0 9,3 3,3" linee="0,4 3,4 3,0;3,3 9,3 9,0" etichette="0.74,2.18,12 attese;4.55,1.48,18 attese" titolo="$t$ wird in Minuten und $d$ in Wartefällen pro Minute angegeben"}

Das linke Rechteck ist größer, hat aber $3\cdot4=12$ Fläche. Der rechte Bereich hat $6\cdot3=18$, also ist es mehr erwartet. Die größte Klasse ist die zweite, obwohl ihr Rechteck niedriger ist.

Mit Zählungen als Höhen würden stattdessen Flächen $3\cdot12=36$ und $6\cdot18=108$ gezeichnet. Das Sichtverhältnis wäre $\dfrac{108}{36}=3$, während das richtige Verhältnis zwischen den Erwartungen $\dfrac{18}{12}=1{,}5$ beträgt. Mit gleichen Grundlagen würde der Vergleich von Höhe und Fläche das gleiche Verhältnis ergeben, da die gleichen Grundlagen vereinfacht würden.
:::

:::osservazione{titolo="Schwellenwerte innerhalb und außerhalb der Klassen"}
Aus der Tabelle ist bekannt, dass genau $12$ Erwartungen weniger als drei Minuten dauern, da die Schwelle $3$ mit dem Rand zwischen den beiden Klassen zusammenfällt. Die Schwelle von fünf Minuten fällt in die zweite Klasse $[3,9)$. Die $12$ Erwartungen ersten Grades dauern sicherlich weniger als fünf Minuten. Von den $18$ Erwartungen zweiten Grades kann es weniger als fünf Minuten dauern, von keiner bis zu allen. Ohne individuelle Werte kann die Zählung von $12$ auf $12+18=30$ gehen. Das Histogramm gruppiert die Beobachtungen, und das Rechteck, das über die gesamte Klasse gleich hoch ist, stellt eine Gesamtdichte der Klasse dar.

Auch die Summe der Erwartungen hängt von den Daten innerhalb der Klassen ab. Die Wertegruppen $1,1,4,4$ und $2,2,8,8$ Sie würden dasselbe Histogramm mit den beiden Klassen der Tabelle geben, weil jede Klasse zwei Erwartungen hätte. Die Mittel wären jedoch
$$
\frac{1+1+4+4}{4}=\frac{10}{4},\qquad \frac{2+2+8+8}{4}=\frac{20}{4}
$$
Minuten. Wenn nur noch die Klassenfrequenzen übrig sind, kann der genaue Mittelwert verloren gehen.
:::

## Arithmetisches und gewichtetes Mittel

::::teorema{#media titolo="Von der Summe der Werte zum Mittelwert"}
Die **arithmetisches Mittel** von $N>0$ numerische Beobachtungen ist ihre Summe geteilt durch $N$. Die Beobachtungen sind mit $x_1,x_2,\ldots,x_N$ und Durchschnitt mit $\bar x$, die heißt "$x$ markiert." Für die Daten $3,5,10$ ist der Durchschnitt $\bar x=\dfrac{3+5+10}{3}=\dfrac{18}{3}=6$.

Wenn sich ein Wert wiederholt, wird die Summe durch Multiplikation verkürzt. Für die Daten $2,2,2,5$ ist die Summe $2+2+2+5$ $2\cdot3+5\cdot1=11$ wert. In einer Häufigkeitstabelle entspricht jeder andere Wert $v_i$ seiner Häufigkeit $n_i$ und der Wert trägt zur Summe mit dem Produkt $v_i n_i$ bei. Die Berechnung, die Sie erhalten, wird **Mittelgewicht** genannt, weil jeder Wert so viel zählt wie seine Häufigkeit, auch Gewicht genannt.

$$
\bar x=\frac{x_1+\cdots+x_N}{N}
=\frac{\sum_i v_i n_i}{\sum_i n_i}.
$$

:::dimostrazione
Die **addends** sind die Zahlen, die hinzugefügt werden. In der Summe $x_1+\cdots+x_N$ Wert $v_i$ erscheint in $n_i$ Ja, lass mich.

Durch die Gruppierung dieser gleichen Zuschläge trägt der Wert $v_i$ zu der Summe von $v_i n_i$ bei.

Die Summe der Beiträge aller einzelnen Werte ergibt den Zähler $\sum_i v_i n_i$.

Jede Beobachtung wird in einer einzigen Häufigkeit gezählt, so dass die Anzahl der Addenden $\sum_i n_i=N$ beträgt.

Der Zähler und der Nenner bleiben also gleich wie die mit der vollständigen Liste berechneten, so dass die beiden Brüche gleich sind.
:::
::::

:::esempio{titolo="Der Mittelwert als Gleichgewichtspunkt"}
Die Daten $1,1,4,4,4,7$ enthalten den Wert $1$ zweimal, den Wert $4$ dreimal und den Wert $7$ einmal. Der durchschnittliche Wägungsgrad ist
$$
\bar x=\frac{1\cdot2+4\cdot3+7\cdot1}{6}=\frac{2+12+7}{6}=\frac{21}{6}=\frac72=3{,}5.
$$
Das Ergebnis liegt zwischen $1$ und $7$, obwohl es nicht unter den Beobachtungen zu finden ist.

Der **Scarto** einer Beobachtung vom Durchschnitt ist der Unterschied zwischen Beobachtung und Mittelwert. Wenn die Werte auf der Geraden liegen, messen die Abweichungen die Entfernungen von $3{,}5$ mit dem minus-linken Zeichen.

- Auf der linken Seite von $3{,}5$ gibt es die beiden Beobachtungen gleich $1$, jede im Abstand $2{,}5$. Der Beitrag beläuft sich auf $2\cdot2{,}5=5$.
- Auf der rechten Seite befinden sich die drei Beobachtungen gleich $4$, in der Entfernung $0{,}5$ und die Beobachtung $7$, in der Entfernung $3{,}5$. Die Beiträge belaufen sich auf $3\cdot0{,}5=1{,}5$ und $3{,}5$, mit $5$.

Die beiden Beiträge sind gleich, so dass die Summe der Abweichungen $-5+5=0$ beträgt. In der Grafik ist jeder Punkt eine Beobachtung und die gestrichelte Linie markiert den Durchschnitt.

::grafico{xmin=-0.7 xmax=8.2 ymin=-0.4 ymax=4.2 nomi="x," punti="1,1;1,2;4,1;4,2;4,3;7,1" segmenti="3.5,0,3.5,3.35" etichette="2.55,3.55,3,5" titolo="Jeder Punkt steht für eine Beobachtung. Die Abweichungen rechts und links von $3{,}5$ gleichen sich aus."}
:::

:::esempio{titolo="Zwei Gruppen zusammenfassen"}
Acht Jungs brauchen durchschnittlich $12$ Minuten, um zum Sportplatz zu gelangen, zwölf weitere nehmen durchschnittlich $7$ Minuten. Die beiden Gruppen sind getrennt, das heißt, kein Junge gehört beiden. Die Zahl der Jungen in der Gruppe ist in der Summe der durchschnittlichen Dauern:
$$
\begin{aligned}
\text{erste Gruppe:}&\quad 8\cdot12=96\ \text{Minuten},\\[5pt]
\text{zweite Gruppe:}&\quad 12\cdot7=84\ \text{Minuten},\\[5pt]
\text{alle:}&\quad \frac{96+84}{8+12}=\frac{180}{20}=9\ \text{Minuten}.
\end{aligned}
$$
Der einfache Durchschnitt der beiden Mittel, $\dfrac{12+7}{2}=9{,}5$, würde jeder Gruppe das gleiche Gewicht zuschreiben, während die zweite Gruppe mehrere Beobachtungen enthält. Deshalb liegt der Durchschnitt aller Menschen näher bei $7$.
:::

:::osservazione
Die Multiplikation mit $N$ der beiden $\bar x=\dfrac{\sum_i x_i}{N}$ Mitglieder ergibt $N\bar x=\sum_i x_i$. Diese Gleichheit ist eine **Identität**, d. h. sie gilt für jede Datengruppe. Mit ihr kehrt man vom Durchschnitt zur Summe zurück, wenn eine Zahl fehlt. Wenn drei Daten durchschnittlich $10$ sind, dann sind es $3\cdot10=30$. Wenn zwei von ihnen $18$ addieren, ist das dritte $30-18=12$ wert.

Aus der Identität folgt auch, dass die Summe der Abweichungen vom Durchschnitt Null ist:
$$
\sum_i (x_i-\bar x)=\sum_i x_i-N\bar x=0.
$$

Wenn man zu jeder Zahl $b$ hinzufügt, wächst jeder der $N$ Summanden um $b$. Die Summe steigt also um $Nb$, und der Durchschnitt steigt um $b$. Wenn jeder Wert mit $a$ multipliziert wird, wird auch die Summe mit $a$ multipliziert und der Durchschnitt wiederum. Die Daten $2,5,11$ haben einen Durchschnitt von $6$. Hinzufügen $3$ Jede Angabe wird mit der Angabe " $5,8,14$, im Durchschnitt $\dfrac{27}{3}=9=6+3$. Die Verdoppelung jeder Zahl ergibt $4,10,22$, im Durchschnitt $\dfrac{36}{3}=12=2\cdot6$.

Wenn jede Zahl zwischen einem Minimum von $m$ und einem Maximum von $M$ liegt, beträgt jeder der $N$ Addendent $m$ bis $M$. Die Summe liegt also zwischen $Nm$ und $NM$. Durch die Teilung durch $N>0$ erhalten Sie $m\le \bar x\le M$. Der Durchschnitt bleibt also im Datenbereich, und ein Ergebnis außerhalb dieses Bereichs zeigt einen Rechenfehler, zum Beispiel einen falschen Nenner.
:::

## Median und Modus

:::definizione{#mediana-moda titolo="Mittlere Position und größte Häufigkeit"}
Die **median** numerischen Daten ist der Wert, der die zentrale Position einnimmt, wenn die Daten in wachsender Reihenfolge angeordnet werden. Es zeigt sich mit $\operatorname{Med}$. In der Sortierung zählen Wiederholungen, so dass in den Daten $4,4,6$ der Wert $4$ die erste und die zweite Position einnimmt. Die Zahl der Positionen $k$ ist mit $x_{(k)}$ angegeben.

- Wenn die Anzahl der Daten ungerade ist, $N=2k+1$, nehmen Sie den Wert in Position $k+1$. Mit $5$ Daten hat man $k=2$ und die zentrale Position ist die dritte: die Daten $3,8,5,1,9$, bestellt, werden $1,3,5,8,9$, und der Median ist $5$.
- Wenn die Zahl der Daten gleich ist, $N=2k>0$, wird der Mittelwert der Werte in den Positionen $k$ und $k+1$ gebildet. Mit $6$ Daten hat man $k=3$ und die zentralen Positionen sind die dritte und vierte.

In einer Häufigkeitstabelle können diese Positionen mit dem kombinierten gefunden werden. Ein Wert mit einer Häufigkeit von $n$, der von einer kumulierten Zahl von $c$ vorangestellt wird, nimmt die Positionen $c+1$ bis $c+n$ ein.

Die **moda** ist ein maximaler Häufigkeitmodus, d. h. ein Modus, der mehrmals erscheint als jeder andere. Mehr Modi sind Modes, wenn sie die gleiche maximale Häufigkeit teilen. Man kann auch eine Mode für qualitative Zeichen finden, weil man nur die Zählungen vergleicht: Wenn $5$ Schüler Fahrrad benutzen, $8$ Bus und $2$ Zug, ist die Mode der Bus.
:::

:::esempio{titolo="Median zwischen zwei Werten und zwei Modalwerte"}
Die Daten $2,2,4,7,7,9$ haben sechs Anmerkungen, so dass $N=6=2\cdot3$ und die zentralen Positionen die dritte und die vierte sind. Die Positionen sind durch die kumulative:

- Wert $2$ kumuliert $2$ und nimmt die Positionen erste und zweite;
- Die kumulative Umstellung von $2$ zu $3$ bei $4$, also $4$ ist der dritte Wert;
- Wert $7$ nimmt die Positionen von der vierten bis der fünften, so dass der vierte Wert ist $7$;
- Der Wert $9$ ist auf der sechsten Position.

Der Median ist
$$
\operatorname{Med}=\frac{x_{(3)}+x_{(4)}}{2}=\frac{4+7}{2}=5{,}5.
$$
Die maximale Häufigkeit ist zwei, erreicht durch $2$ und $7$ Modus, so dass die Daten haben zwei Mode.

::grafico{xmin=-0.7 xmax=10.2 ymin=-0.4 ymax=3.4 nomi="x," punti="2,1;2,2;4,1;7,1;7,2;9,1" segmenti="5.5,0,5.5,2.2" etichette="4.64,2.43,5,5" titolo="Die beiden mittleren Werte $4$ und $7$ liegen auf beiden Seiten des Medians"}

Ersetzt nun den Wert $9$ durch $21$. Der Wert $21$ ist immer noch die sechste Position, so dass die beiden mittleren Werte und die beiden maximalen Häufigkeiten gleich bleiben, und mit ihnen Median und Mode. Die Summe der Daten steigt um $21-9=12$, so dass der Durchschnitt um $\dfrac{21-9}{6}=2$ steigt. Ein extremer Wert kann den Mittelwert also wesentlich mehr als der Median ändern, wenn seine Position in der Reihenfolge gleich bleibt.
:::

## Streuung und Extremwerte

:::definizione{#dispersione titolo="Spannweite"}
Die **Dispersion** einer Datengruppe zeigt, wie weit die Werte verstreut sind, d. h. weit voneinander entfernt. Die **Änderungsbereich**, angegeben mit $R$, ist das Maximum weniger als das Minimum: für Daten $3,8,5$ gilt $R=8-3=5$. Es wird in der gleichen Einheit wie die Daten ausgedrückt, also für Zeit in Minuten ist es in Minuten.

Der Variationsbereich hängt nur von zwei Beobachtungen ab, von dem Minimum und dem Maximum. Es ändert sich also sofort, wenn ein Extrem bewegt wird, und es kann bei einer Änderung der internen Beobachtungen gleich bleiben. Daten $3,4,8$ und $3,7,8$ beide $R=8-3=5$.
:::

:::esempio{titolo="Gleicher Mittelwert, unterschiedliche Streuung"}
Daten $6,7,8$ und $2,7,12$ beide mittel- und mittel- $7$. Die erste Gruppe ist im Amplitudebereich $8-6=2$ enthalten, die zweite nimmt den Amplitudebereich $12-2=10$ ein. Im Diagramm verwenden die beiden Zeilen die gleiche Achse wie die Werte, so dass die Entfernungen vergleichbar sind, und die gestrichelte Linie markiert das gemeinsame Zentrum $7$.

::grafico{xmin=-0.8 xmax=13.2 ymin=-0.35 ymax=3.3 nomi="x," punti="6,2;7,2;8,2;2,1;7,1;12,1" linee="6,2 8,2;2,1 12,1" segmenti="7,0,7,2.6" etichette="2.55,2.2,primo;2.55,1.2,secondo;6.47,2.77,7" titolo="Die gestrichelte Linie markiert dieselbe Mitte bei unterschiedlichen Spannweiten"}

Die Daten sind jedoch nicht $2,3,3,3,12$ und $2,7,10,11,12$ haben den gleichen Variationsbereich $12-2=10$, aber median $3$ und $10$. Eine Datengruppe wird daher besser durch einen zentralen Wert und einen Streuungsindex und, wenn möglich, durch die Daten selbst oder durch ihre Grafik beschrieben.
:::

## Wie Daten erhoben werden

:::osservazione{#rilevazione titolo="Wer kann in die Stichprobe gelangen?"}
Der Ort, an dem die Daten gesammelt werden, entscheidet, wer in die Stichprobe einsteigen kann. Eine Umfrage über die Fahrten, die nur an der Fahrradrasse der Schule durchgeführt wurde, wird den Fahrradfahrern leichter zugänglich. Durch die Erhöhung der Zahl der Interviews an der gleichen Stelle bleiben die Befragten in der Mehrheit der Radfahrer, so dass die Präferenz bei der Auswahl unverändert bleibt. Um alle Schüler zu beschreiben, können Sie eine Gruppe von Schülern aus der Klassenliste auswählen und auch die Schüler auf andere Weise kontaktieren.

Auch der Zeitpunkt der Erfassung beeinflusst die Daten. Wenn man die Zahl der Schüler, die normalerweise zu Fuß gehen, schätzen möchte, beschreibt ein Regentag nur die Fahrten an diesem Tag. Die Erfassung der Daten in mehreren Tagen zu unterschiedlichen Bedingungen beantwortet die Frage nach dem üblichen Verhalten. Schließlich bietet die Frage des Fragebogens eine Antwort für jeden Schüler, wenn er alle relevanten Antworten enthält, z. B. wenn er "nur Busse" von "Bus und Zug" unterscheidet.
:::

:::esempio{titolo="Gültige und fehlende Antworten"}
Von den $50$ Studenten, die zu einer Umfrage eingeladen wurden, antworten $32$ und $50-32=18$ nicht. Die **Antwortrate** ist der Anteil der Befragten, die geantwortet haben, also $\dfrac{32}{50}=64\%$. Von den Antworten, $16$ sagen, zu Fuß zu gehen. Die Zahl der Befragten ist also $50\%$, weil
$$
\frac{16}{32}=\frac12=50\%
$$
Nenner $32$. Für die $18$ fehlenden Personen ist das Transportmittel unbekannt, so dass man unter allen Gästen nur zwei Extreme kennt:
$$
\begin{aligned}
\text{keine abwesende Person geht zu Fuß:}&\quad \frac{16}{50}=32\%,\\[5pt]
\text{alle Abwesenden gehen zu Fuß:}&\quad \frac{16+18}{50}=\frac{34}{50}=68\%.
\end{aligned}
$$
Das Rechteck stellt die $50$ Gäste dar: auf der linken Seite die $32$ Antworten, geteilt zwischen $16$ zu Fuß und $16$ mit anderen Mitteln, auf der rechten Seite die $18$ nicht antworten.

::grafico{assi=0 xmin=-1.0 xmax=51.0 ymin=-0.35 ymax=3.65 linee="0,0 50,0 50,2 0,2 0,0;16,0 16,2;32,0 32,2" poligoni="0,0 16,0 16,2 0,2" etichette="3.4,0.95,16 a piedi;18.0,0.95,16 altri mezzi;34.1,0.97,18 mancanti;1.1,2.65,32 risposte;34.1,2.65,non rispondenti" titolo="Das Verkehrsmittel ist nur für diejenigen bekannt, die geantwortet haben"}
:::

:::osservazione{#controlli titolo="Welche Frage beantwortet die Zusammenfassung?"}
Die gleiche Datengruppe ist je nach Nachfrage unterschiedlich zusammengefasst.

- Bei der Vorbereitung der Plätze in einem Bus zählt die Zahl der Schüler, die sie nehmen, d.h. eine absolute Häufigkeit.
- Die Verbreitung des Buss in zwei Einrichtungen mit einer anderen Anzahl von Mitgliedern wird mit Quoten, d. h. mit relativen Häufigkeiten, verglichen.
- Zur Beschreibung einer typischen Fahrtdauer wird der Median mit dem Durchschnitt verglichen und festgestellt, ob nur wenige sehr lange Strecken den Unterschied erklären.

Der Nenner, die Maßeinheit und die Art der Erhebung der Beobachtungen sind zusammen mit dem Ergebnis zu lesen.
:::
