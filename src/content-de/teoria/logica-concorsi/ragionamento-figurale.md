---
titolo: "Figurales und räumliches Denken"
sommario: "Veränderungen von Figuren anhand von Drehung, Spiegelung, Füllung, Anzahl und Position beschreiben. Wir bearbeiten Figurenreihen und -matrizen, erkennen unpassende, gedrehte oder gespiegelte Figuren, falten Würfelnetze und zählen Dreiecke, Quadrate und kleine Würfel."
---

## Veränderungen einer Figur

:::definizione{#caratteristiche-di-una-figura titolo="Zelle und Merkmale einer Figur"}
Bei Aufgaben zum figuralen Denken befindet sich jede Zeichnung in einem Feld, der sogenannten **Zelle**. Den Inhalt einer Zelle beschreibt man anhand weniger **Merkmale**:

- die *Form* der Figuren (Kreis, Quadrat, Dreieck, Pfeil oder Buchstabe);
- *Füll* (ungefüllt, grau, fest oder gestreift);
- die *Anzahl* der Kopien einer Figur;
- die *Position* der Figur in der Zelle (Mitte, oben links, rechts,...);
- *ausrichtung* oder die Richtung, in die die Figur gedreht wird (ein Pfeil nach oben oder rechts).

Der Übergang von einer Zelle in die nächste verändert eine oder mehrere Merkmale und lässt die anderen unverändert. In der Reihe hier in Form bleiben die Zahl und die Füllung gleich und ändert nur die Ausrichtung des Pfeils.

::figura{tipo="serie" celle="freccia pieno | freccia pieno r90 | freccia pieno r180" titolo="Drei Felder, in denen sich nur die Pfeilrichtung ändert"}
:::

:::definizione{#rotazione titolo="Drehung"}
Eine **Drehung** dreht die Abbildung um die Mitte der Zelle eines bestimmten Winkels, ohne die Form zu ändern. Die Richtung ist *im Uhrzeigersinn* wenn sich die Figur in die gleiche Richtung dreht wie die Zeiger einer Uhr und *im Uhrzeigersinn* wenn sie sich in die entgegengesetzte Richtung dreht. Die Winkel in diesen Fragen sind fast immer $45°$, $90°$, und $180°$.

::figura{tipo="serie" celle="freccia pieno | freccia pieno r45 | freccia pieno r90 | freccia pieno r180 | freccia pieno r-90" titolo="Ausgangspfeil und Drehungen um $45°$, $90°$ und $180°$ im Uhrzeigersinn sowie um $90°$ gegen den Uhrzeigersinn"}

Zwei Rotationen durch denselben Winkel in entgegengesetzte Richtungen stornieren, und eine Rotation durch $360°$ gibt eine Figur an ihre ursprüngliche Position zurück. Daher ergibt das Drehen von $90°$ gegen den Uhrzeigersinn dasselbe Ergebnis wie das Drehen von $270°$ im Uhrzeigersinn, und eine Drehung durch $180°$ ergibt das gleiche Ergebnis in beiden Richtungen. Ein nach oben gerichteter Pfeil drehte $90°$ Gegenzeigersinnpunkte nach links, so als wäre er im Uhrzeigersinn dreimal bis $90°$ gedreht worden.
:::

:::definizione{#simmetria-assiale titolo="Spiegelung an einer Achse"}
Die **Symmetrie gegenüber einer Achse** erzeugt das Bild *im Spiegel* der Abbildung. Mit der vertikalen Achse tauschen sie die rechte und die linke Achse, mit der horizontalen Achse die obere und die untere.

::figura{tipo="serie" celle="lettera:F | lettera:F specchio | lettera:F specchio-o" titolo="Der Buchstabe F und seine Spiegelbilder an der senkrechten und der waagerechten Achse"}

In Buchstabe F beginnen die beiden horizontalen Abschnitte von der Auktion nach rechts. Im Bild von der vertikalen Achse gehen sie nach links, während im Bild von der horizontalen Achse die Stange links bleibt und die Striche unten liegen.
:::

:::definizione{#riempimento-numero-posizione titolo="Füllung, Anzahl und Position"}
Drei weitere Transformationen treten häufig auf.

- Die **Füllwechsel** hinterlässt die Form und ändert die innere Farbe, oft in einer Reihenfolge, die sich wiederholt (leer, grau, voll, leer,...).
- Die **Nummer ändern** fügt Kopien der Abbildung hinzu oder entfernt sie, oft einmal nach dem anderen.
- Die **Bewegung** bringt eine Abbildung von einer Position der Zelle in eine andere; sie geht gewöhnlich an den Rand der Zelle im Uhrzeigersinn oder gegen den Uhrzeigersinn, einen Schritt nach dem anderen.

::figura{tipo="serie" celle="stella | stella grigio | stella pieno | stella righe" titolo="Vier Füllungen derselben Form. Leer, grau, ausgefüllt und gestreift"}

::figura{tipo="serie" celle="punto no | punto n | punto ne | punto e | punto se" titolo="Der Punkt bewegt sich im Uhrzeigersinn jeweils um eine Stelle am Feldrand weiter"}
:::

:::osservazione{#descrivere-la-trasformazione titolo="Den Übergang von einer Zelle zur nächsten in Worten beschreiben"}
Um die Regel zu finden, vergleichen Sie zwei Zellen in der Nähe eines Merkmals nach dem anderen, in der Reihenfolge Form, Füllung, Zahl, Position, Ausrichtung. Für jedes Feature wird in Wörtern geschrieben, wie es sich ändert, und die Regel ist die Liste der Änderungen. In der Reihe hier unter Form und Füllung bleiben gleich, die Ausrichtung ändert sich um $90°$ im Uhrzeigersinn bei jedem Schritt und die Position bleibt das Zentrum. Die Regel ist also "das Rad-Team von $90°$ im Uhrzeigersinn," und die vierte Zelle enthält das $270°$-Team im Uhrzeigersinn gegenüber dem ersten, d. h. $90°$ gegen den Uhrzeigersinn.

::figura{tipo="serie" celle="squadra grigio | squadra grigio r90 | squadra grigio r180 | squadra grigio r-90" titolo="Der Winkel dreht sich von einem Feld zum nächsten um $90°$ im Uhrzeigersinn"}
:::

## Figurenfolgen

:::definizione{#serie-di-figure titolo="Figurenfolgen"}
Eine **Reihe von Abbildungen** ist eine Reihe von Zellen, die mit einer Regel gebaut wurden, die jede Zelle in die nächste bringt. Die Frage zeigt die ersten Zellen und eine Zelle mit einem Fragezeichen und fragt, welche Option die Sequenz fortsetzt. Die Antwort ist die Zelle, die durch Anwendung der Regel auf die letzte angezeigte Zelle erhalten wird.

::figura{tipo="serie" celle="cerchio piccolo x1 | cerchio piccolo x2 | cerchio piccolo x3 | cerchio piccolo x4 | ?" titolo="Bei jedem Schritt kommt ein Kreis hinzu. Das fünfte Feld enthält daher $5$ Kreise"}

Die Form und die Füllung bleiben während der gesamten Sequenz gleich, während die Anzahl der Kreise bei jedem Schritt um einen zunimmt. Die fehlende Zelle enthält daher fünf ungefüllte Kreise.
:::

:::teorema{#regole-indipendenti titolo="Mehrere gleichzeitig wirkende Regeln"}
Wenn sich mehrere Merkmale ändern, folgt jedes seiner Regel, unabhängig von den anderen. Die fehlende Zelle kann dann ein Feature zu einem Zeitpunkt konstruiert werden, indem die entsprechende Regel auf jedes Feature angewendet wird. Dies funktioniert, weil die Regeln verschiedene Merkmale betreffen, und der für ein Feature gewählte Wert hat keine Auswirkungen auf die anderen.

::figura{tipo="serie" celle="freccia pieno; punto no | freccia pieno r90; punto no; punto ne | freccia pieno r180; punto no; punto ne; punto se | ?" titolo="Der Pfeil dreht sich um $90°$ im Uhrzeigersinn und die Zahl der Punkte nimmt um eins zu"}

In der Sequenz dreht sich der Pfeil $90°$ im Uhrzeigersinn bei jedem Schritt, so dass er in der vierten Zelle links zeigt. Die Anzahl der Punkte steigt um einen Punkt, und die Punkte erscheinen in den Ecken im Uhrzeigersinn, beginnend oben links. Die vierte Zelle enthält daher einen Pfeil mit der linken Maustaste und vier Punkte, einen in jeder Ecke.
:::

:::osservazione{#cicli titolo="Zyklische Regeln"}
Viele Regeln wiederholen sich nach einer Reihe von Schritten, die *Zeit* genannt werden. Eine Füllung, die der leeren, grauen, vollen Reihenfolge folgt, hat Periode $3$; ein Punkt, der die vier Ecken der Zelle durchläuft, hat Periode $4$. Um zu wissen, was eine entfernte Zelle enthält, wird der Rest der Division für die Zeit verwendet. Wenn die erste Zelle den Punkt oben links hat und der Punkt im Uhrzeigersinn in die nächste Ecke zu jeder Zelle wechselt, hat der Punkt in der zehnten Zelle $9$ Schritte gemacht. Da $9 = 2 \cdot 4 + 1$, der Punkt hat zwei komplette Runden und einen Schritt weiter, so ist es oben rechts.
:::

:::attenzione{#rotazioni-invisibili titolo="Nicht erkennbare Drehungen"}
Eine Rotation *nicht* verändert immer das Aussehen einer Figur. Ein Quadrat, das durch $90°$ gedreht wurde und ein Kreuz, das durch $90°$ gedreht wurde, stimmen mit ihren ursprünglichen Figuren überein, so dass eine Rotation durch $90°$ nicht in einer Quadratfolge erkannt werden kann. Aus diesem Grund verwenden Rotationssequenzen Figuren, deren Orientierung sichtbar ist, wie einen Pfeil, ein rechtes Dreieck oder eine Figur mit einem Punkt in der Nähe einer Seite.
:::

## Figurenmatrizen

:::definizione{#matrice-di-figure titolo="Figurenmatrix"}
Eine **Matrix von Figuren** ist ein Gitter von Zellen, in der Regel $3 \times 3$, wo die letzte Zelle unten rechts fehlt. Die Zellen folgen einer Regel entlang der Reihen, der Spalten oder in beide Richtungen. Da die ersten beiden Zeilen vollständig sind, kann die Regel von ihnen abgeleitet und auf die dritte Reihe angewendet werden.
:::

:::teorema{#regola-per-riga titolo="Zeilen- und Spaltenregeln"}
Zwei Arten von Regeln sind besonders in Matrizen üblich.

- **Drei Werte in jeder Zeile.** Jede Zeile enthält jeweils drei Werte eines Merkmals genau einmal, wie die drei Formen Kreis, Quadrat und Dreieck. Der fehlende Wert in der dritten Zeile ist der, der noch nicht erschienen ist.
- **Progression entlang einer Reihe.** Von einer Zelle zur nächsten ändert sich das Feature immer auf die gleiche Weise, wie durch eine Rotation durch $90°$ oder durch die Zugabe eines Elements. Manchmal wird die dritte Zelle aus den ersten beiden durch eine Operation wie das Hinzufügen ihrer Anzahl von Elementen erhalten.

Beide Regeln können gleichzeitig auf verschiedene Merkmale, eine über die Zeilen und die andere über die Spalten, angewendet werden.

::figura{tipo="matrice" celle="cerchio | quadrato grigio | triangolo pieno | quadrato | triangolo grigio | cerchio pieno | triangolo | cerchio grigio | ?" titolo="Jede Zeile enthält einen Kreis, ein Quadrat und ein Dreieck. Jede Spalte hat eine eigene Füllung"}

Die dritte Zeile fehlt ein Quadrat, und die Füllung in der dritten Spalte ist solide. Die fehlende Zelle enthält daher ein ausgefülltes Quadrat.
:::

:::definizione{#sovrapposizione titolo="Überlagerung durch Vereinigung und symmetrische Differenz"}
In **Superposition** Matrizen wird die dritte Zelle jeder Reihe durch Überlagerung der ersten beiden gebildet.

- Für die **Vereinigung** enthält die dritte Zelle jedes Element, das in mindestens einer der ersten beiden Zellen vorhanden ist.
- In der symmetrischen **Differenz** enthält die dritte Zelle nur die Elemente, die in einem der beiden ersten vorhanden sind; die gemeinsamen Elemente werden gelöscht.

Dies sind die gleichen beiden Operationen, die in das Thema auf Sätze und Venn Diagramme eingeführt, auf die Sätze von Segmenten oder Punkte in den Zellen gezeichnet.

::figura{tipo="serie" celle="linea; linea r45 | linea; linea r90 | linea; linea r45; linea r90" titolo="Bei der Vereinigung erscheint die gemeinsame senkrechte Strecke genau einmal zusammen mit den beiden anderen"}

::figura{tipo="serie" celle="linea; linea r45 | linea; linea r90 | linea r45; linea r90" titolo="Bei der symmetrischen Differenz entfällt die gemeinsame senkrechte Strecke"}
:::

:::attenzione{#unione-o-differenza titolo="Die Operation an zwei Zeilen prüfen"}
Die Union und die symmetrische Differenz geben das gleiche Ergebnis nur dann, wenn die ersten beiden Zellen *nicht* gemeinsame Elemente haben. Um sie zu unterscheiden, wird in den vollständigen Zeilen nach einem Element gesucht, das sowohl in der ersten als auch in der zweiten Zelle vorhanden ist. Wenn das Element in der dritten Zelle erscheint, ist die Operation die Verbindung; wenn es fehlt, ist es die symmetrische Differenz.
:::

## Unpassende Figur

:::definizione{#figura-estranea titolo="Unpassende Figur"}
In den Fragen von **Figur fremd** werden fünf Abbildungen dargestellt, von denen vier einer Regel folgen und die eine nicht, und die Antwort ist die, die nicht folgt. Die Regel wird durch einen Vergleich der Abbildungen nach und nach, wie in den Serien, gesucht.

::figura{tipo="opzioni" celle="triangolo | quadrato grigio | pentagono | esagono pieno | stella" titolo="Vier Figuren sind konvexe Vielecke. Beim Stern verläuft der Rand stellenweise zur Mitte hin"}

In den fünf Abbildungen ändern sich Füllung und Anzahl der Seiten ohne Auftrag. Das Dreieck, das Quadrat, das Pentagon und das Exegon haben alle nach außen gerichteten Winkel, der Stern dagegen fünf nach innen gerichtete Winkel. Die Fremde ist also E.
:::

:::osservazione{#relazioni-interne titolo="Regeln für die Beziehungen zwischen den Teilen"}
Oft ist die Regel eine Beziehung zwischen zwei Teilen der Zelle. Drei Beziehungen sind besonders häufig.

- Eine Zahl entspricht einer anderen, wie wenn die Anzahl der Punkte der Anzahl der Seiten des Polygons entspricht.
- Eine Richtung, wie wenn ein Pfeil auf einen Punkt zeigt.
- Eine Symmetrie, wie wenn die Figur eine Achse hat, über die sie mit ihrer eigenen Reflexion zusammenfällt.

::figura{tipo="opzioni" celle="freccia r45; punto ne | freccia r180; punto s | freccia r90; punto o | freccia r-90; punto o | freccia; punto n" titolo="In vier Feldern zeigt der Pfeil auf den Punkt, in Feld C in die entgegengesetzte Richtung"}

In den Zellen A, B, D und E zeigt der Pfeil auf den Punkt. In Zelle C zeigt der Pfeil nach rechts und der Punkt ist auf der linken Seite, also C ist die ungerade Figur heraus.
:::

:::attenzione{#una-sola-regola titolo="Eine Regel, die genau eine Figur abgrenzt"}
Ein Merkmal, das eine Figur heraushebt, ist *nicht* genug, um sie als das ungerade heraus zu identifizieren. Die Regel muss für alle vier anderen Zahlen gelten. Wenn im Polygon-Beispiel die Regel "ungefüllte Figur" gewählt würde, wären zwei Zahlen ausgeschlossen, das graue Quadrat und das feste Sechseck, so dass die Regel die Frage nicht beantwortet.
:::

## Drehungen und Spiegelungen ebener Figuren

:::teorema{#rotazione-o-specchio titolo="Gedrehte und gespiegelte Figur"}
Es wird eine Abbildung gegeben, die keine Symmetrieachsen hat, wie die Buchstaben F, R, G und L. Drehungen verwandeln die Abbildung nie in das Spiegelbild, während zwei aufeinanderfolgende Symmetrien in Bezug auf die vertikale und horizontale Achse einer Drehung von $180°$ entsprechen.

::figura{tipo="opzioni" celle="lettera:F r90 | lettera:F r180 | lettera:F specchio | lettera:F specchio r90 | lettera:F r-90" titolo="A, B und E zeigen das gedrehte F, C und D sein Spiegelbild, bei D zusätzlich gedreht"}

Der Grund dafür ist der Kontur des Briefes zu folgen. Die beiden horizontalen Abschnitte befinden sich rechts vom Fuß der Stange nach oben, die Drehung dreht sich den ganzen Buchstaben, und die Striche bleiben rechts von den Stangefahrern. Im Spiegelbild hingegen befinden sich die Striche links von denen, die die Auktion durchqueren, und keine Drehung führt sie nach rechts zurück.
:::

:::osservazione{#riconoscere-lo-specchio titolo="Ein Spiegelbild erkennen"}
Um zu entscheiden, ob eine Abbildung gedreht wird oder ob sie im Spiegel steht, wird ein Bezugspunkt wie die F-Stange oder das R-Fußbein ausgewählt und mit dem Gedanken in die ursprüngliche Position gebracht, indem man die Abbildung dreht. Wenn nach der Rotation auch der Rest der Abbildung mit dem Original übereinstimmt, wird die Abbildung gedreht; wenn der Rest auf der anderen Seite befindet, ist die Abbildung im Spiegel. In Abbildung D des Beispiels ist die Auktion horizontal. Wenn man die Abbildung von $90°$ gegen den Uhrzeigersinn dreht, kehrt die Stange vertikal zurück und die Striche werden links angezeigt, so dass die Abbildung D ein Spiegelbild ist.
:::

:::attenzione{#figure-simmetriche titolo="Figuren mit einer Symmetrieachse"}
Für eine Figur mit Symmetrieachse kann ein Spiegelbild *nicht* von einer Rotation unterschieden werden. Ein Pfeil nach oben fällt mit seiner eigenen Reflexion über die vertikale Achse zusammen, und seine Reflexion über die horizontale Achse ist ein Pfeil nach unten, der der ursprüngliche Pfeil ist, der durch $180°$ gedreht wird. Deshalb verwenden Fragen nach Rotationen und Reflexionen Buchstaben oder zusammengesetzte Figuren ohne Symmetrieachsen, wie einen Pfeil mit einem Punkt daneben.
:::

## Würfelnetze

:::definizione{#sviluppo-del-cubo titolo="Würfelnetz"}
Die **Entwicklung** eines Würfels ist die flache Figur, die man erhält, indem man den Würfel entlang einiger Kanten öffnet und die sechs Seiten auf einer Ebene ausstreckt. Es besteht aus sechs Quadraten entlang der Seiten, und durch das Falten der Quadrate entlang der gemeinsamen Seiten wird der Würfel wieder aufgebaut. Es gibt $11$ verschiedene Entwicklungen des Würfels, und das bekannteste ist das lateinische Kreuz.

::figura{tipo="sviluppo" schema=".x..|xxxx|.x.." celle="punto | cerchio | croce pieno | anello | quadrato grigio | x" titolo="Würfelnetz in Form eines lateinischen Kreuzes mit einem Symbol auf jeder Fläche"}

In Fragen tragen die Gesichter Symbole, die durch Drehen um $90°$ gleich bleiben, wie Kreis, Kreuz oder Quadrat. Auf diese Weise zählt nur, welches Gesicht nahe ist, und der Vers des Designs auf dem Gesicht ist nicht wichtig.
:::

:::teorema{#facce-opposte titolo="Gegenüberliegende Flächen"}
Zwei Regeln halten für ein Netz, das in einen Würfel faltet.

- Liegen drei Gesichter nacheinander in einer geraden Linie, so sind die ersten und dritten **gegenüber**, weil die mittlere Seite sich zwischen ihnen wie der Boden eines Kastens zwischen zwei Wänden zusammenfaltet.
- Wenn vier Gesichter ein Z bilden, mit zwei Gesichtern in einer geraden Linie gefolgt von einem anderen Paar in einer parallelen Linie einen Schritt über, sind die ersten und letzten gegenüber.

In der lateinischen Kreuzentwicklung enthält die horizontale Reihe den Kreis, das volle Kreuz, den Ring und das graue Quadrat. Der Kreis und der Ring sind das erste und dritte Gesicht einer Reihe von drei Reihen, so dass sie einander gegenüberstehen; aus demselben Grund sind das volle Kreuz und das graue Quadrat gegeneinander. In der vertikalen Spalte sind der Punkt, das volle Kreuz und das schräge Kreuz in Linie, so dass der Punkt und das schräge Kreuz einander gegenüberstehen. Zwei gegenüberliegende Seiten erscheinen nie zusammen in einem Würfel-Design, und das reicht aus, um viele Optionen zu verwerfen.
:::

:::teorema{#sviluppi-che-non-si-chiudono titolo="Netze, die sich nicht zu einem Würfel falten lassen"}
Sechs Quadrate entlang der Seiten *nicht* bilden immer die Entwicklung eines Würfels. Drei gemeinsame Arrangements falten sich nicht in einen Würfel:

- vier Quadrate bilden einen $2 \times 2$ Block;
- fünf Quadrate in einer geraden Reihe liegen;
- vier Quadrate liegen in einer geraden Reihe und die anderen zwei sind an der gleichen Seite der Reihe befestigt.

Im ersten Fall treffen sich vier Gesichter am gleichen Punkt, während sich nur drei an jedem Scheitel eines Würfels treffen. Im zweiten Fall wickeln vier Gesichter in einer Reihe den ganzen Weg um den Würfel, und die fünfte überlappt die erste. Im dritten Fall enden die beiden Quadrate, die an derselben Seite angebracht sind, auf derselben Seite, so dass das andere Gesicht unbedeckt bleibt.

::figura{tipo="sviluppo" schema="xx..|xxxx" celle="- | - | - | - | - | -" titolo="Dieses Netz lässt sich nicht schließen. Die beiden oberen Flächen liegen auf derselben Seite der Viererreihe"}

::figura{tipo="sviluppo" schema="x...|xxxx|..x." celle="- | - | - | - | - | -" titolo="Dieses Netz lässt sich schließen. Die beiden Flächen außerhalb der Reihe liegen auf gegenüberliegenden Seiten"}
:::

:::teorema{#facce-attorno-a-un-vertice titolo="Flächen mit einer gemeinsamen Ecke"}
Wenn sich drei Gesichter in der Entwicklung an einem Punkt berühren, treffen sich die drei Gesichter im geschlossenen Würfel an einem Gipfel und behalten ihre Ordnung, die im Uhrzeigersinn gelesen wird, indem sie den Würfel von außen betrachten. Im Würfeldesign sind die sichtbaren Gesichter die oberen, die vorderen und die rechten Gesichter, und um den Gipfel am nächsten des Beobachters geht der Uhrzeigersinn von oben nach rechts und dann vor.

Im Würfelnetz in Form eines lateinischen Kreuzes treffen die Flächen mit Punkt, Kreis und Kreuz an der oberen linken Ecke der Kreuzfläche zusammen. Im Uhrzeigersinn lautet die Reihenfolge Kreis, Punkt, Kreuz. Liegt der Punkt oben, kann das Kreuz rechts und der Kreis vorn liegen. Ein Würfel mit dem Punkt oben, dem Kreuz vorn und dem Kreis rechts lässt sich aus diesem Netz *nicht* falten.

::figura{tipo="cubi" celle="punto / cerchio / croce pieno | punto / croce pieno / cerchio" etichette="sì,no" titolo="Der erste Würfel entsteht aus dem Netz in Kreuzform. Der zweite zeigt dieselben drei Flächen in umgekehrter Reihenfolge"}
:::

:::osservazione{#metodo-per-i-cubi titolo="Methode für Würfelaufgaben"}
Fragen, die fragen, welcher Würfel aus einem Netz gebildet werden kann, können in zwei Schritten geprüft werden.

1. Schreiben Sie die drei Paare von gegenüberliegenden Gesichtern in den Rand und beseitigen Sie Würfel, die beide Gesichter jedes gegenüberliegenden Paares zeigen.
2. Für die restlichen Würfel, überprüfen Sie die Reihenfolge der drei sichtbaren Gesichter um den Scheitel. Wenn diese Gesichter sich an einem Punkt im Netz treffen, lesen Sie dort ihre Reihenfolge. Andernfalls folgen Sie den Gesichtern, wie Sie das Netz mental falten, bis sie sich treffen.
:::

## Figuren zählen

:::teorema{#contare-triangoli titolo="Dreiecke mit einem gemeinsamen Eckpunkt"}
Betrachten wir ein Dreieck, in dem Segmente aus dem oberen Vertex die Basis in $k$ Teile teilen. Jedes Dreieck in der Figur hat den oberen Vertex und zwei Endpunkte auf der Basis, die aus den $k + 1$ Divisionspunkten gewählt werden. Die Anzahl der Punktepaare ist
$$
\frac{k\,(k + 1)}{2},
$$
also ist dies die Anzahl der Dreiecke. Mit drei Innensegmenten ist die Basis in $k = 4$ Teile unterteilt und es gibt $\dfrac{4 \cdot 5}{2} = 10$ Dreiecke.

::figura{tipo="linee" segmenti="0,10,10,10;0,10,5,0;10,10,5,0;5,0,2.5,10;5,0,5,10;5,0,7.5,10" titolo="Drei Strecken von der Spitze aus teilen die Grundseite in $4$ Abschnitte. Insgesamt gibt es $10$ Dreiecke"}

Die Anzahl der Teile kann auch überprüft werden. Es gibt $4$ Dreiecke, bestehend aus einem einzigen Teil, $3$ bestehend aus zwei benachbarten Teilen, $2$ bestehend aus drei Teilen und dem gesamten Dreieck, für insgesamt $4 + 3 + 2 + 1 = 10$.
:::

:::teorema{#contare-quadrati titolo="Quadrate in einem Raster"}
In einem quadratischen Gitter von $n \times n$ Quadraten sind die Quadrate der Seite $1$ $n^2$, die Quadrate der Seite $2$ sind $(n-1)^2$, und so weiter bis zum ganzen Quadrat. Die Gesamtzahl der Quadrate ist
$$
1^2 + 2^2 + \dots + n^2 .
$$
Die Regel gilt, weil ein Quadrat von Seite $\ell$ die obere linke Ecke in $n - \ell + 1$ Positionen pro Zeile und in ebenso vielen Positionen pro Spalte hat. In einem Gitter $3 \times 3$ sind es $9 + 4 + 1 = 14$, und wer nur die Quadrate zählt, antwortet $9$.

::figura{tipo="linee" segmenti="1,1,10,1;1,4,10,4;1,7,10,7;1,10,10,10;1,1,1,10;4,1,4,10;7,1,7,10;10,1,10,10" titolo="Gitter $3 \times 3$ mit $9$ Quadraten der Seitenlänge $1$, $4$ der Seitenlänge $2$ und $1$ der Seitenlänge $3$"}
:::

:::osservazione{#conteggio-ordinato titolo="Systematisches Zählen"}
Wenn es kein reguläres Muster gibt, zählen Sie die Zahlen nach Größe, beginnend mit dem kleinsten, und erfassen Sie die Subtotals in der Marge. In einem Quadrat mit beiden Diagonalen sind $4$ kleine Dreiecke, die jeweils eine Seite des Quadrats enthalten, und $4$ Dreiecke, die aus zwei benachbarten kleinen Dreiecken bestehen, die jeweils die Hälfte des Quadrats abdecken. Die Gesamtzahl der Dreiecke ist daher $8$.

::figura{tipo="linee" segmenti="1,1,10,1;10,1,10,10;10,10,1,10;1,10,1,1;1,1,10,10;10,1,1,10" titolo="Im Quadrat mit Diagonalen gibt es $4$ kleine Dreiecke und $4$ Dreiecke mit je der halben Quadratfläche"}
:::

:::definizione{#costruzioni-di-cubetti titolo="Schichtweise Bauten aus kleinen Würfeln"}
Eine Struktur aus identischen Würfeln kann durch eine **top-Ansicht** beschrieben werden: ein Raster, dessen Einträge die Anzahl der in jeder Spalte gestapelten Würfel angeben. Jeder Würfel ruht auf dem Tisch oder auf einem anderen Würfel, so dass die Zahl in jedem Quadrat die Höhe seines Stapels ist. Die Gesamtzahl der Würfel ist die Summe der Zahlen im Raster.

::figura{tipo="matrice" celle="lettera:2 | lettera:1 | lettera:3 | lettera:1 | lettera:0 | lettera:2 | lettera:3 | lettera:2 | lettera:1" titolo="Draufsicht auf einen Aufbau mit Grundfläche $3 \times 3$. Die Zahl in jedem Feld gibt die Stapelhöhe an"}

Die abgebildete Struktur enthält $2 + 1 + 3 + 1 + 0 + 2 + 3 + 2 + 1 = 15$ Stück Würfel. Um einen $3 \times 3 \times 3$ Würfel, der $27$ Stück Würfel enthält, zu vervollständigen, werden $27 - 15 = 12$ weitere benötigt. Die gleiche Zahl wird durch Hinzufügen, für jedes Quadrat, der Unterschied zwischen $3$ und die Zahl angezeigt.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Randskizze und Ausschluss von Antwortmöglichkeiten"}
Einige konsequente Gewohnheiten machen figürliche Argumentationsfragen schneller zu lösen.

- **Eine Eigenschaft nach der anderen**: Die Zellen werden zuerst nach Form, dann nach Füllung, Anzahl, Position und Ausrichtung verglichen und am Rand die Regel jedes einzelnen notiert.
- **Elimination**: Für jedes Feature, eliminieren Sie Optionen, die nicht den erforderlichen Wert haben. Normalerweise bleibt nur eine Option nach zwei Features.
- **Period**: Für zyklische Regeln, finden Sie die Periode und verwenden Sie den Rest nach der Teilung, um zu bestimmen, wo die Figur in einer entfernten Zelle sein wird.
- **Matrizen**: Die Regel wird aus den ersten beiden Zeilen abgeleitet und auch auf den Spalten überprüft; bei Überschneidungen wird das Ende der gemeinsamen Elemente betrachtet.
- **Spiegelbilder**: Bringen Sie einen Referenzteil in die ursprüngliche Position zurück und überprüfen Sie, auf welcher Seite die Restfigur steht.
- **Cubes**: Prüfen Sie zunächst die entgegengesetzten Gesichterpaare, dann die im Uhrzeigersinn angeordnete Reihenfolge der Gesichter um einen Wirbel.
- **Zähne**: Die Zahlen sind nach Größe oder Anzahl der Teile zu zählen, und die Quadrate werden in den Gittern verwendet.
:::
