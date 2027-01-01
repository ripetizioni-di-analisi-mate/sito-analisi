---
titolo: "Reflexion, Brechung, Spiegel und Linsen"
sommario: "Das Strahlenmodell beschreibt den Übergang von Licht zwischen zwei Medien und ermöglicht die Konstruktion und Berechnung von Bildern an Spiegeln und Linsen."
---

## Lichtstrahlen und Brechungsindex

:::definizione{#indice titolo="Modell der Lichtstrahlen"}
Die **geometrische Optik** beschreibt die Ausbreitung von Licht durch Strahlen, die in die Ausbreitungsrichtung zeigen. In einem homogenen und isotropen Medium verlaufen diese Strahlen geradlinig. Das Modell eignet sich, wenn Hindernisse und Öffnungen viel größer als die Wellenlänge sind. Ist die Breite eines Spalts mit der Wellenlänge vergleichbar, braucht man zur Beschreibung der Beugung das Wellenmodell.

Der **refraktive Index** $n$ vergleicht die Lichtgeschwindigkeit im Vakuum $c$ mit der Phasegeschwindigkeit $u$ im Medium.
$$
n=\frac{c}{u},\qquad c=3{,}00\cdot10^8\,\mathrm{m/s}.
$$
Der Index ist ein Verhältnis von zwei Geschwindigkeiten, also ist er dimensionslos. Ein Glas mit $n=1{,}50$ hat eine Geschwindigkeit von $u=\dfrac{c}{1{,}50}=2{,}00\cdot10^8\,\mathrm{m/s}$. Unterschiedliche Indizes bei unterschiedlichen Frequenzen erklären, warum ein Prisma Farben trennt. In der Luft $n=1{,}0003$, Wert, der in den Problemen ergibt sich aus $1{,}00$.
:::

:::esempio{titolo="Frequenz und Wellenlänge"}
An einer stationären Schnittstelle haben die Schwingungen auf beiden Seiten die gleiche Frequenz $\nu$. Da $u=\lambda\nu$ und $c=\lambda_0\nu$ im Vakuum beträgt die Wellenlänge im Medium $\lambda=\dfrac{\lambda_0}{n}$.

Ein $600\,\mathrm{nm}$ Wellenlängenlicht im Vakuum hat $400\,\mathrm{nm}$ Wellenlänge im $1{,}50$-Indexglas. Die Frequenz ist in beiden Mitteln $5{,}00\cdot10^{14}\,\mathrm{Hz}$ wert.
:::

## Reflexion

:::teorema{#riflessione titolo="Reflexionsgesetz"}
Die **normale** ist die senkrecht zur Oberfläche verlaufende Linie am Einfallspunkt. Der einfallende Strahl, der reflektierte Strahl und der normale liegen in derselben Ebene. Vom Normalen gemessen sind der Reflexionswinkel $\theta_r$ und der Einfallswinkel $\theta_i$ gleich.
$$
\theta_r=\theta_i.
$$
Ein Strahl bei $30^\circ$ zum Spiegel ist bei $60^\circ$ zum Normalen. Der reflektierte Strahl ist also auch bei $60^\circ$ auf der anderen Seite der Normale. Der Winkel zwischen den beiden Strahlensegmenten über der Oberfläche ist $120^\circ$.

::grafico{assi=0 uguale=1 linee="-3.7,0 3.7,0" segmenti="0,-0.4,0,3.1" vettori="-2.6,1.5,0,0;0,0,2.6,1.5" etichette="-2.45,2.05,incidente;2.35,2.05,riflesso;0.55,2.7,normale;-2.65,-0.5,specchio;-0.95,0.9,60°;0.95,0.9,60°" xmin=-4 xmax=4 ymin=-0.9 ymax=3.25 titolo="Einfalls- und Reflexionswinkel betragen beide $60^\circ$. Sie werden vom gestrichelten Lot aus gemessen."}
:::

:::esempio{titolo="Bild im ebenen Spiegel"}
Die Rückwärtsstrecken der Strahlen, die von einem Planspiegel reflektiert werden, treffen sich am symmetrischen Punkt zum Objekt über den Spiegel. Das Bild eines Objekts mit $0{,}80\,\mathrm m$ vor dem Spiegel erscheint dann $0{,}80\,\mathrm m$ hinter. Es ist virtuell, aufrecht und die gleiche Höhe wie das Objekt.

Wenn das Objekt $x_O$ entlang einer Achse senkrecht zu einem Spiegel bei $x_S$, dann $x_I-x_S=x_S-x_O$ koordiniert hat. Also gilt $x_I=2x_S-x_O$. Mit dem fixierten Objekt bewegt sich der Spiegel um $10\,\mathrm{cm}$, das Bild um $20\,\mathrm{cm}$ in die gleiche Richtung im Laborrahmen.
:::

:::esempio{titolo="Zwei zueinander senkrechte Spiegel"}
Zwei Spiegel bilden einen Winkel von $90^\circ$ und der Strahl liegt in einer Ebene senkrecht zur Linie, wo sie sich treffen. Der Strahl trifft den ersten Spiegel in Winkel $\theta$ vom Normalen und wird im gleichen Winkel reflektiert. Die Normale zu den beiden Spiegeln sind senkrecht, so dass am zweiten Spiegel der Einfallswinkel $90^\circ-\theta$ ist. Nach der zweiten Reflexion hat der Strahl die Richtung des Anfangsstrahls und den entgegengesetzten Sinn, was immer $\theta$ ist.

Bei $\theta=30^\circ$ sind die beiden Reflexionswinkel $30^\circ$ und $60^\circ$ und die Gesamtabweichung $180^\circ$. Aus diesem Grund senden drei an einer Würfelecke angeordnete, sich senkrecht zueinander rechtwinklig verlaufende Spiegel Licht zurück in die Richtung, von der es kam, wie es ein Retroreflektor tut.
:::

## Brechung und snelliussches Gesetz

:::teorema{#snell titolo="Übergang zwischen zwei transparenten Medien"}
Wenn ein übertragener Strahl zwischen zwei homogenen, isotropen Medien bewegt, liegen der einfallende Strahl, der gebrochene Strahl und der normale in der gleichen Ebene. Die **Snelliussches Brechungsgesetz** bindet die Ecken $\theta_1$ und $\theta_2$ beide vom normalen Typ gemessen.
$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$
Da Sinus zwischen $0^\circ$ und $90^\circ$ zunimmt, ergibt schräge Inzidenz in ein höheres Indexmedium $\theta_2<\theta_1$. In einem unteren Indexmedium biegt sich der übertragene Strahl von der Normalen ab, wenn eine Übertragung möglich ist. Bei normaler Inzidenz $\theta_1=\theta_2=0^\circ$ sogar bei unterschiedlichen Indizes.
:::

:::esempio{titolo="Von Luft in Glas"}
Ein Strahl fließt von der Indexluft $n_1=1{,}00$ auf das Indexglas $n_2=1{,}50$, mit $\theta_1=30^\circ$. Zuerst $\sin\theta_2$ isolieren, dann den inversen Sinus in Grad verwenden.
$$
\begin{aligned}
\sin\theta_2 &= \frac{1{,}00}{1{,}50}\sin30^\circ
             =\frac{1}{3}\\[6pt]
\theta_2 &= \arcsin\left(\frac{1}{3}\right)\simeq19{,}5^\circ.
\end{aligned}
$$
Das Ergebnis liegt wie erwartet unter $30^\circ$, wenn man ein höheres Index-Medium eingibt. Der refraktierte Radius bildet mit der Oberfläche einen Winkel von etwa $70{,}5^\circ$.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-3.2,0,3.2" vettori="-1.6,2.77,0,0;0,0,1.025,-2.9" etichette="-2.4,2.85,aria;2.55,-2.6,vetro;0.55,2.7,normale;-0.78,1.88,30°;0.22,-1.75,θ₂" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 titolo="Im Glas sinkt der Winkel zum Lot von $30^\circ$ auf etwa $19{,}5^\circ$."}
:::

:::esempio{titolo="Von Wasser in Glas"}
Snells Gesetz gilt für zwei Medien. Ein Strahl fließt von Wasser ($n_1=1{,}33$) in Glas ($n_2=1{,}50$) mit $\theta_1=40^\circ$.
$$
\begin{aligned}
\sin\theta_2&=\frac{1{,}33}{1{,}50}\sin40^\circ\simeq0{,}570\\[6pt]
\theta_2&\simeq34{,}7^\circ.
\end{aligned}
$$
Glas hat einen höheren Index als Wasser, also $\theta_2<\theta_1$. Der Radius nähert sich dem Normalen weniger als durch die Luft, denn das Verhältnis $\dfrac{n_1}{n_2}\simeq0{,}887$ ist näher an $1$ als $\dfrac{1}{1{,}50}$.
:::

:::attenzione
Snells Gesetz beinhaltet Winkel, die vom Normalen gemessen werden. Ein Radius, der $30^\circ$ mit der Oberfläche eines Indexglases $1{,}50$ bildet, hat $\theta_1=60^\circ$, dann $\sin\theta_2=\dfrac{\sin60^\circ}{1{,}50}\simeq0{,}577$ und $\theta_2\simeq35{,}3^\circ$. Wenn man $30^\circ$ anstelle von $60^\circ$ einfügt, ergibt man $\theta_2\simeq19{,}5^\circ$, einen falschen Wert von fast $16^\circ$.
:::

:::esempio{titolo="Zwei Farben im selben Glas"}
Der Index eines Crown-Glases ist etwa $1{,}51$ für rotes Licht und $1{,}53$ für violettes Licht. Ein Strahl weißer Licht ist ein Vorfall aus der Luft mit $\theta_1=40^\circ$.
$$
\begin{aligned}
\theta_{2,\text{Rot}}&=\arcsin\left(\frac{\sin40^\circ}{1{,}51}\right)\simeq25{,}2^\circ\\[6pt]
\theta_{2,\text{Violett}}&=\arcsin\left(\frac{\sin40^\circ}{1{,}53}\right)\simeq24{,}8^\circ.
\end{aligned}
$$
Die Violett-Spur nähert sich dem normalen Rot und die beiden Strahlen trennen sich von etwa $0{,}35^\circ$. Diese Winkeltrennung ist der Ursprung der Farben, die mit einem Prisma gesehen werden.
:::

:::osservazione{#lastra titolo="Planparallele Platte"}
Wenn das Medium vor und nach einer Platte den gleichen Index $n_1$ hat, tritt an beiden Schnittstellen derselbe Innenwinkel $\theta_2$ auf, da die Normale parallel sind. Die erste Brechung ergibt $n_1\sin\theta_1=n_2\sin\theta_2$, die zweite $n_2\sin\theta_2=n_1\sin\theta_3$. Also gilt $\theta_3=\theta_1$. Bei schräger Inzidenz, nicht Nulldicke und verschiedenen Indizes ist der neu entstehende Strahl parallel zum einfallenden Strahl und verschoben seitwärts.
:::

::::teorema{#spostamento-lastra titolo="Seitlicher Versatz in einer Platte"}
Eine parallele Platte mit der Dicke $t$ und dem Index $n$, umgeben von Luft, wird von einem Strahl mit einem Einfallswinkel $\theta_1$ und einem inneren Winkel $\theta_2$ durchzogen. Der neu entstehende Strahl ist parallel zum Zwischenfall und der Abstand zwischen den beiden Geraden ist
$$
d=\frac{t\,\sin(\theta_1-\theta_2)}{\cos\theta_2},\qquad \sin\theta_2=\frac{\sin\theta_1}{n}.
$$
Die Formel gibt die Menge an, um die ein Strahl, der ein flaches Stück Glas durchquert, verschoben wird, z.B. ein Mikroskop-Schiebe.

::grafico{assi=0 uguale=1 poligoni="-3.2,0 3.6,0 3.6,-2 -3.2,-2" segmenti="0,1.7,0,-2.2;1.069,-1,1.069,-3.2;2.6,-2.6,0,0;1.069,-2,1.5345,-1.5345" vettori="-2.2,2.2,0,0;0,0,1.069,-2;1.069,-2,3.069,-4" etichette="-2.9,1.9,aria;-2.9,-1.6,vetro;-0.45,1.3,θ₁;0.2,-0.7,θ₂;1.85,-1.45,d;3,-0.4,t = 2 cm" xmin=-3.4 xmax=3.9 ymin=-4.3 ymax=2.7 titolo="Der austretende Strahl ist parallel zum einfallenden Strahl. Für $t=2{,}0\,\mathrm{cm}$, $n=1{,}50$ und $\theta_1=45^\circ$ beträgt die Verschiebung $d$ etwa $0{,}66\,\mathrm{cm}$."}

:::dimostrazione
$A$ sei der Punkt, an dem der Strahl in die Platte eindringt, und $B$ der Punkt, an dem er abfährt. In der Platte bildet der Strahl Winkel $\theta_2$ mit dem normalen, senkrecht zu den Streben, und überquert die Dicke $t$, also $\overline{AB}=\dfrac{t}{\cos\theta_2}$. Die Verlängerung des einfallenden Strahls durchläuft $A$ und macht Winkel $\theta_1$ mit dem Normalen. Das Segment $AB$ stellt stattdessen Winkel $\theta_2$ in der gleichen Richtung dar, so dass der Winkel zwischen $AB$ und der Verlängerung $\theta_1-\theta_2$ ist.

An der zweiten Schnittstelle Snells Gesetz gibt $n\sin\theta_2=\sin\theta_3$ mit $\sin\theta_2=\dfrac{\sin\theta_1}{n}$, so $\theta_3=\theta_1$ und der neu entstehende Strahl ist parallel zur Erweiterung des Zwischenlichts. Der Abstand zwischen den beiden parallelen Geradenn ist der Abstand von $B$ von der Verlängerung, das heißt $d=\overline{AB}\,\sin(\theta_1-\theta_2)$. Der Ausdruck für $\overline{AB}$ wird ersetzt.
:::
::::

:::esempio{titolo="Strahl durch eine ebene Glasscheibe"}
Eine Glasplatte mit $n=1{,}50$ und $t=2{,}0\,\mathrm{cm}$ wird mit $\theta_1=45^\circ$.
$$
\begin{aligned}
\sin\theta_2&=\frac{\sin45^\circ}{1{,}50}\simeq0{,}471
\quad\Rightarrow\quad\theta_2\simeq28{,}1^\circ\\[6pt]
d&=\frac{2{,}0\,\mathrm{cm}\cdot\sin(45^\circ-28{,}1^\circ)}{\cos28{,}1^\circ}
 \simeq0{,}66\,\mathrm{cm}.
\end{aligned}
$$
Bei normaler Inzidenz $\theta_1=\theta_2=0^\circ$ und $d=0$. Bei $\theta_1=45^\circ$ liegt die Verdrängung bei etwa einem Drittel der Dicke.
:::

## Totalreflexion

::::teorema{#angolo-limite titolo="Bedingung für die Totalreflexion"}
Für Licht, das von einem Medium des Index $n_1$ in Richtung eines von Index $n_2<n_1$ bewegt, erfüllt der **kritische Winkel** $\theta_c$
$$
\theta_c=\arcsin\left(\frac{n_2}{n_1}\right).
$$
Für $\theta_1<\theta_c$ gibt es einen übertragenen Radius, für $\theta_1=\theta_c$ ist die Grenzrichtung strahlend und für $\theta_1>\theta_c$ wird im Modell ohne Absorption eine vollständige interne Reflexion durchgeführt.

:::dimostrazione
Snells Gesetz verlangt $\sin\theta_2=\dfrac{n_1}{n_2}\sin\theta_1$. Bei $n_1>n_2$ steigt die rechte Seite über $1$ hinaus. Die Grenze wird erreicht, wenn $\theta_2=90^\circ$, was $n_1\sin\theta_c=n_2$ ergibt. Der Sinus eines realen Winkels kann $1$ nicht überschreiten, also jenseits von $\theta_c$ gibt es keinen übertragenen Strahl.
:::
::::

:::esempio{titolo="Glas, Luft und Lichtwellenleiter"}
Für das Glas mit einem Index $1{,}50$ und die Luft mit einem Index $1{,}00$, wird $\theta_c=\arcsin\left(\dfrac{1}{1{,}50}\right)\simeq41{,}8^\circ$. Bei $45^\circ$ Fällen ist die Reflexion total. Für eine Inzidenz von $30^\circ$ der übertragene Radius existiert und bildet etwa $48{,}6^\circ$ mit dem normalen.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-1.2,0,3" vettori="-2.4,2.4,0,0;0,0,2.4,2.4" etichette="-2.55,2.85,vetro;-2.55,-0.55,aria;0.45,2.66,normale;-0.9,1.4,45°;0.9,1.4,45°" xmin=-4 xmax=4 ymin=-1.4 ymax=3.4 titolo="Beim Übergang von Glas zu Luft unter $45^\circ$ bleiben der einfallende und der reflektierte Strahl im Glas."}

In einer optischen Faser hat der Kern einen höheren Brechungsindex als der Mantel. Ein Lichtstrahl bleibt im Kern, solange sein Einfallswinkel an der Grenzfläche größer als der Grenzwinkel ist. Die Winkel werden stets zum Lot auf die Grenzfläche gemessen.
:::

:::esempio{titolo="Lichtkreis an der Wasseroberfläche"}
Eine Punktquelle befindet sich in der Tiefe $h=1{,}0\,\mathrm m$ unter der festen Oberfläche eines Pools ($n=1{,}33$). Licht verlässt die Oberfläche von Strahlen mit $\theta_1\le\theta_c$, wo
$$
\theta_c=\arcsin\left(\frac{1}{1{,}33}\right)\simeq48{,}8^\circ.
$$
Der Strahl mit Einfalls $\theta_c$ trifft die Oberfläche im Abstand $r=h\tan\theta_c$ von der Vertikalen durch die Quelle, so
$$
r=1{,}0\,\mathrm m\cdot\tan48{,}8^\circ\simeq1{,}14\,\mathrm m.
$$
Von außen ist die Quelle nur durch einen Kreis mit Radius $1{,}14\,\mathrm m$ sichtbar. Steil geneigtere Strahlen werden vollständig nach unten reflektiert.

::grafico{assi=0 uguale=1 poligoni="-3.2,0 3.8,0 3.8,-2.1 -3.2,-2.1" vettori="0,-1,1.14,0;0,-1,-1.14,0;1.14,0,2.4,0;-1.14,0,-2.4,0;0,-1,1.8,0;1.8,0,3.6,-1" segmenti="0,0,0,-1;0,0.12,1.14,0.12" punti="0,-1,pieno,S" etichette="-2.9,0.45,aria;-2.9,-1.8,acqua;-0.45,-0.5,h;0.5,0.3,r" xmin=-3.4 xmax=4 ymin=-2.3 ymax=0.8 titolo="Die Grenzstrahlen treten streifend an der Oberfläche aus. Der stärker geneigte Strahl wird zum Boden reflektiert."}
:::

:::attenzione
Der kritische Winkel existiert nur für den Durchgang in ein Medium mit niedrigerem Index. Von der Luft bis zum Glas, auch bei $\theta_1=89^\circ$ hat man $\sin\theta_2=\dfrac{\sin89^\circ}{1{,}50}\simeq0{,}667$, dann $\theta_2\simeq41{,}8^\circ$ und der Strahl kommt immer in das Glas.
:::

## Bilder und Strahlenkonstruktion

:::definizione{#immagini titolo="Reelles und virtuelles Bild"}
Ein Bild ist **real**, wenn sich neu entstehende Strahlen aus dem gleichen Objektpunkt treffen. Ein Schirm, der an ihrem Schnittpunkt platziert ist, fängt das Licht dort ab. Das Bild ist **virtuell**, wenn die rückwärts liegenden Verlängerungen der Strahlen aufeinandertreffen. Das Licht kann ein Auge erreichen, das den divergierenden Strahlen einen scheinbaren Ursprung zuweist.

In einer dünnen Sammellinse wird ein parallel zur Achse einfallender Strahl zum Brennpunkt auf der Austrittsseite abgelenkt. Ein Strahl durch das optische Zentrum geht ungefähr geradeaus weiter. Diese beiden Strahlen von der Spitze des Objekts zu verfolgen, lokalisiert die Spitze des Bildes. In einer Zerstreuungslinse entsteht ein Strahl, der parallel zur Achse eintritt, als käme er vom Brennpunkt auf der Eingangsseite.

Diese Konstruktionen verwenden die **paraxial** Annäherung, gültig für Strahlen in der Nähe der Achse und in kleinen Winkeln.
:::

:::esempio{#profondita-apparente titolo="Scheinbare Tiefe"}
Ein Objekt unter einer flachen Oberfläche kann einem Beobachter in der Luft flacher erscheinen. Die Flüssigkeit hat den Index $n_1$ und die Luft $n_2$. $d$ sei die tatsächliche Tiefe und $x$ die horizontale Entfernung, die der Strahl vor der Überquerung der Oberfläche zurückgelegt habe. In der Flüssigkeit erfüllt der Strahl $x=d\tan\theta_1$. Die Ausdehnung des Strahls in Luft nach hinten erreicht die vertikale Linie des Objekts in der Tiefe $d'$ und erfüllt $x=d'\tan\theta_2$.

$\tan\theta$ ist in kleinen Winkeln nahe $\sin\theta$. Snell's Gesetz gibt daher
$$
d'=d\frac{\tan\theta_1}{\tan\theta_2}\simeq d\frac{n_2}{n_1}.
$$
Eine Münze von $12\,\mathrm{cm}$ in einer Flüssigkeit mit einem Index von $1{,}50$, die fast über die normale Luft beobachtet wird, erscheint also bei etwa $8\,\mathrm{cm}$. Die Annäherung gilt, wenn die Sichtrichtung senkrecht zur Oberfläche liegt.

::grafico{assi=0 uguale=1 poligoni="-2.5,0 3.5,0 3.5,-3.6 -2.5,-3.6" vettori="0,-3,1.092,0;1.092,0,2.133,1.74" segmenti="1.092,0,0,-1.827;0,0.6,0,-3.4;-0.7,0,-0.7,-1.827;-1.3,0,-1.3,-3" punti="0,-3,pieno,O;0,-1.827,vuoto,O′" etichette="-2.2,0.5,aria;-2.2,-3.4,liquido;-0.55,-1,d′;-1.15,-1.5,d;1.5,0.3,θ₂;0.3,-0.9,θ₁" xmin=-2.7 xmax=3.7 ymin=-3.8 ymax=2.3 titolo="Die rückwärtige Verlängerung des austretenden Strahls reicht bis $O'$ in der Tiefe $d'<d$. Für kleine Winkel gilt $\dfrac{d'}{d}\simeq\dfrac{n_2}{n_1}$."}
:::

## Dünne Linsen

::::teorema{#lenti titolo="Linsengleichung und Vergrößerung"}
Für eine dünne Linse in Luft mit einem realen Objekt, nehmen Sie $p>0$. Die Bildweite $q$ ist positiv für ein reelles Bild auf der Ausgangsseite und negativ für ein virtuelles Bild auf der Objektseite. Die Brennweite $f$ ist positiv für eine Sammellinse und negativ für eine Zerstreuungslinse. Wenn $p\ne f$, dann
$$
\begin{aligned}
\frac{1}{f}&=\frac{1}{p}+\frac{1}{q}\\[6pt]
q&=\frac{fp}{p-f}\\[6pt]
M&=\frac{h'}{h}=-\frac{q}{p}.
\end{aligned}
$$
Die Objekt- und Bildhöhen sind $h$ und $h'$, gemessen von derselben Achse. Positive Quervergrößerung $M$ zeigt ein aufrechtes Bild an, und negative Vergrößerung zeigt ein umgekehrtes Bild an. Die Magnitude $|M|$ ist das Verhältnis der Größen.

:::dimostrazione
Für eine Sammellinse und ein reelles Bild bildet der Strahl durch das optische Zentrum zwei ähnliche Dreiecke mit Basen $p$ und $q$. Ihre signierten Höhen geben daher $M=-\dfrac{q}{p}$. Der parallel zur Achse einlaufende Strahl beginnt in der Höhe $h$ auf der Linse und passiert den Brennpunkt im Abstand $f$. In der Entfernung $q$ ist seine Höhe $h'=h\left(1-\dfrac{q}{f}\right)$. Die beiden Ausdrücke für $M$ und die Teilung durch $q$ ergibt
$$
-\frac{1}{p}=\frac{1}{q}-\frac{1}{f}.
$$
Die Signated-Distanz-Gleichung gilt auch, wenn die Kreuzung durch rückwärts Verlängerungen gebildet wird.
:::
::::

:::esempio{titolo="Ein auf dem Schirm aufgefangenes Bild"}
Mit $f=10\,\mathrm{cm}$ und $p=30\,\mathrm{cm}$ bekommen wir
$$
q=\frac{10\cdot30}{30-10}\,\mathrm{cm}=15\,\mathrm{cm},
\qquad
M=-\frac{15}{30}=-0{,}50.
$$
Der Schirm gehört $15\,\mathrm{cm}$ entfernt auf der Ausgangsseite. Das Bild ist umgekehrt und seine Höhe im Betrag ist die Hälfte der Gegenstandshöhe.

::grafico{assi=0 uguale=1 linee="-6.8,0 4.3,0;0,-2 0,2.1" unicolore=1 vettori="-6,0,-6,1.5;3,0,3,-0.75;-6,1.5,0,1.5;0,1.5,3,-0.75;-6,1.5,0,0;0,0,3,-0.75" punti="-2,0,pieno,F₁;2,0,pieno,F₂" etichette="-5.6,2,oggetto;3.15,0.5,schermo" xmin=-7.3 xmax=4.6 ymin=-2.2 ymax=2.6 titolo="Die beiden Strahlen gehen von der Gegenstandsspitze aus und treffen sich unter der Achse. Die Gegenstandsweite ist $3f$ und die Bildweite $\dfrac{3}{2}f$."}
:::

:::osservazione{titolo="Lage und Abmessungen des Bildes"}
$p>f$ gibt in einer Sammellinse $q>0$. Wenn $p=2f$, erhalten wir $q=2f$ und $M=-1$. Für $f<p<2f$ wird das reelle Bild vergrößert und für $p>2f$ reduziert. Wenn sich das Objekt von außen dem Fokus nähert, sinkt der Nenner $p-f$ auf Null und $q$ steigt. A $p=f$ Strahlen entstehen parallel und das Bild ist unendlich.

::grafico{f="10*x/(x-10)" xmin=0 xmax=50 ymin=0 ymax=50 nomi="p,q (cm)" asintoti="x=10;y=10" punti="20,20,pieno;30,15,pieno" titolo="Bildweite als Funktion der Gegenstandsweite für $f=10\,\mathrm{cm}$. Bei $p=20\,\mathrm{cm}$ gilt $q=20\,\mathrm{cm}$. Für $p\to\infty$ strebt die Entfernung $q$ gegen $f$."}

Für $0<p<f$ ergibt die Gleichung $q<0$ und $M>1$. Mit $p=5{,}0\,\mathrm{cm}$ und $f=10\,\mathrm{cm}$ erhalten $q=-10\,\mathrm{cm}$ und $M=+2{,}0$. Für eine Zerstreuungslinse können wir $f=-|f|$, also $q=-\dfrac{|f|p}{p+|f|}$ und $M=\dfrac{|f|}{p+|f|}$ schreiben. Das Bild eines realen Objekts ist immer virtuell, aufrecht und reduziert, mit $|q|<|f|$.
:::

:::esempio{titolo="Zerstreuungslinse"}
Eine Zerstreuungslinse mit $f=-3{,}0\,\mathrm{cm}$ und ein Objekt $1{,}2\,\mathrm{cm}$ bis $p=6{,}0\,\mathrm{cm}$ Schaden
$$
q=\frac{(-3{,}0)\cdot6{,}0}{6{,}0-(-3{,}0)}\,\mathrm{cm}=-2{,}0\,\mathrm{cm},
\qquad
M=-\frac{-2{,}0}{6{,}0}=+\frac{1}{3}.
$$
Das Bild ist virtuell, gerade und hoch $0{,}40\,\mathrm{cm}$. Sie befindet sich auf der Objektseite, zwischen der Linse und dem Brennpunkt $F$. Der parallel zur Achse verlaufende Strahl tritt divergierend auf und seine Ausdehnung geht durch $F$.

::grafico{assi=0 uguale=1 linee="-6.8,0 4,0;0,-2 0,2" unicolore=1 vettori="-6,0,-6,1.2;-6,1.2,0,1.2;0,1.2,3,2.4;-6,1.2,3,-0.6" segmenti="0,1.2,-3,0;-2,0,-2,0.4" punti="-3,0,pieno,F;3,0,pieno,F′;-2,0.4,vuoto" etichette="-5.6,1.7,oggetto;-3.6,-0.5,immagine virtuale" xmin=-7.2 xmax=4.3 ymin=-1.4 ymax=2.8 titolo="Der achsenparallele Strahl wird nach außen abgelenkt. Seine gestrichelte Verlängerung geht durch $F$. Der Mittelpunktstrahl bleibt unabgelenkt. Die Verlängerungen treffen sich im virtuellen Bild."}
:::

:::esempio{titolo="Zwei Linsenpositionen"}
Ein Objekt und ein Schirm sind $D=80\,\mathrm{cm}$ voneinander entfernt. Ein konvergierendes Objektiv mit $f=15\,\mathrm{cm}$ bildet das Bild auf dem Schirm, wenn $p+q=D$. $q=\dfrac{fp}{p-f}$ ersetzen und mit $p-f$ multiplizieren.
$$
\begin{aligned}
p+\frac{fp}{p-f}&=D\\[6pt]
p^2-Dp+Df&=0\\[6pt]
p&=\frac{D\pm\sqrt{D^2-4Df}}{2}
 =\frac{80\pm\sqrt{6400-4800}}{2}\,\mathrm{cm}
 =\frac{80\pm40}{2}\,\mathrm{cm}.
\end{aligned}
$$
Die Lösungen sind $p=60\,\mathrm{cm}$ mit $q=20\,\mathrm{cm}$ und $M=-\dfrac{1}{3}$ oder $p=20\,\mathrm{cm}$ mit $q=60\,\mathrm{cm}$ und $M=-3$. Es gibt also zwei Objektivpositionen, eine mit reduziertem Bild und eine mit vergrößertem Bild. Der Diskriminant $D^2-4Df$ ist nur für $D\ge4f$ nicht negativ, so dass der minimale Abstand zwischen Objekt und Schirm $4f=60\,\mathrm{cm}$ beträgt.
:::

:::attenzione
Das Vorzeichen $M$ und seine Größe haben unterschiedliche Bedeutungen. Das Vorzeichen sagt, ob das Bild aufrecht oder invertiert ist, die Größe sagt, um welchen Faktor sich die Größe ändert. Mit $M=-3$ ist das Bild umgedreht und dreimal größer, mit $M=+\dfrac{1}{3}$ ist es aufrecht und dreimal kleiner. Ein negativer Wert bedeutet also kein reduziertes Bild.
:::

## Sphärische Spiegel

::::teorema{#specchi titolo="Hohl- und Wölbspiegel"}
Für einen paraxialen sphärischen Spiegel ist die Brennweite der Größe halb so groß wie der Radius der Krümmung $R$. Mit dieser Konvention $f>0$ für einen konkaven Spiegel und $f<0$ für einen konvexen Spiegel. Ein echtes Objekt vor dem Spiegel hat $p>0$. Die Entfernung $q$ ist positiv für ein reelles Bild vor dem Spiegel und negativ für ein virtuelles Bild dahinter.
$$
|f|=\frac{R}{2},\qquad
\frac{1}{f}=\frac{1}{p}+\frac{1}{q},\qquad
M=-\frac{q}{p}.
$$
Ein positives $q$ identifiziert die Seite, auf der die ausgehenden Strahlen verkehren. Für einen Spiegel ist dies die Seite vor der Oberfläche, da Licht reflektiert wird. Für eine Linse ist sie die Seite jenseits der Linse, da Licht übertragen wird.

:::dimostrazione
Betrachten Sie einen konkaven Spiegel mit Vertex $V$ und Zentrum der Krümmung $C$, mit $R=\overline{VC}$, und ein Objekt $O$ auf der Achse mit $p>R$. Ein Strahl, der $O$ verlässt, trifft den Spiegel bei $P$, in einer kleinen Höhe $y$ von der Achse, und der reflektierte Strahl trifft auf die Achse bei $I$. $\alpha$, $\beta$, $\gamma$ sind die Winkel, die die Geraden $PO$, $PC$, $PI$ mit der Achse und $\theta$ mit dem Einfallswinkel machen, gleich dem Reflexionswinkel, weil die normale bei $P$ die Gerade $PC$ ist.

Im Dreieck $OPC$ ist der Winkel $\beta$ außen, also $\beta=\alpha+\theta$. Im Dreieck $CPI$ ist der Winkel $\gamma$ außen, also $\gamma=\beta+\theta$. $\theta$ zu beseitigen, ergibt $\alpha+\gamma=2\beta$.

Bei Strahlen nahe der Achse sind die Winkel klein, also $\alpha\simeq\dfrac{y}{p}$, $\beta\simeq\dfrac{y}{R}$, und $\gamma\simeq\dfrac{y}{q}$. Ersatz und Teilung durch $y$
$$
\frac{1}{p}+\frac{1}{q}=\frac{2}{R}.
$$
Bei sehr großen $p$ sind die einfallenden Strahlen parallel zur Achse und $q=\dfrac{R}{2}$. Dieser Abstand ist die Brennweite, also $f=\dfrac{R}{2}$ und $\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{q}$. Die Fälle mit $p<R$ werden auf die gleiche Weise behandelt, mit signierten Entfernungen.

Der Strahl, der den Wirbel trifft, findet den Normalen entlang der Achse, so dass er den gleichen Winkel mit der Achse vor und nach der Reflexion bildet. Wenn das Objekt Höhe $h$ hat und das reelle Bild Höhe $h'<0$, die rechten Dreiecke mit Beinen $p$, $h$ und $q$, $-h'$ sind ähnlich, so $\dfrac{h'}{h}=-\dfrac{q}{p}$.
:::
::::

:::esempio{titolo="Von der Oberfläche zum Bild"}
Ein konkaves Spiegel mit $R=40\,\mathrm{cm}$ hat Brennweite $f=20\,\mathrm{cm}$. Bei $p=60\,\mathrm{cm}$ sind die Ausdrücke $q=30\,\mathrm{cm}$ und $M=-0{,}50$. Das Bild ist daher vor dem Spiegel, invertiert und reduziert. Für einen konvexen Spiegel mit demselben Radius, $f=-20\,\mathrm{cm}$. Für das gleiche Objekt erhalten Sie $q=-15\,\mathrm{cm}$ und $M=+0{,}25$, so dass das Bild hinter dem Spiegel, gerade und reduziert. Für ein reales Objekt gibt ein konvexer Spiegel immer ein Bild mit diesen Eigenschaften und $|q|<|f|$, und das reduzierte Bild ermöglicht es, eine größere Region zu sehen, wie in einem Rückspiegel.

::grafico{assi=0 uguale=1 linee="-1,0 7.4,0" curve="4-4*cos(t),4*sin(t),-0.4,0.4" unicolore=1 vettori="6,0,6,0.8;0,0.8,3,-0.4;6,0.8,0,0;0,0,3,-0.4;3,0,3,-0.4" segmenti="6,0.8,0,0.8" punti="2,0,pieno,F;4,0,pieno,C" etichette="6.2,0.9,oggetto;3.1,-0.75,immagine" xmin=-1 xmax=7.6 ymin=-1.2 ymax=1.5 titolo="Hohlspiegel mit $R=40\,\mathrm{cm}$ und Gegenstandsweite $60\,\mathrm{cm}$. Das reelle umgekehrte Bild entsteht im Abstand $30\,\mathrm{cm}$ vor dem Spiegel zwischen $F$ und $C$. Die Höhen sind im Verhältnis zu den Entfernungen vergrößert."}
:::

:::esempio{titolo="Kosmetikspiegel"}
Ein konkaven Spiegel mit $R=60\,\mathrm{cm}$ hat $f=30\,\mathrm{cm}$. Ein Seitenfläche bei $p=10\,\mathrm{cm}$, das heißt, innerhalb der Brennweite, produziert
$$
q=\frac{30\cdot10}{10-30}\,\mathrm{cm}=-15\,\mathrm{cm},
\qquad
M=-\frac{-15}{10}=+1{,}5.
$$
Das Bild ist virtuell, $15\,\mathrm{cm}$ hinter dem Spiegel, aufrecht und um eineinhalb Faktor vergrößert.
:::

## Brechkraft und optische Instrumente

:::definizione{#diottrie titolo="Brechkraft einer Linse"}
Die **Diortrhagische Kraft** ist der Kehrwert der Brennweite in Metern. Es wird in Dioptern gemessen, die mit $\mathrm D$ bezeichnet werden, wobei ein Diopter $1\,\mathrm{m^{-1}}$ entspricht.
$$
D=\frac{1}{f}.
$$
Eine $f=25\,\mathrm{cm}=0{,}25\,\mathrm m$ Konvergenzlinse hat $D=+4{,}0\,\mathrm D$. Eine Zerstreuungslinse von $f=-0{,}50\,\mathrm m$ hat $D=-2{,}0\,\mathrm D$ Macht. Für zwei dünne Linsen in Kontakt in demselben Medium, die Kräfte hinzufügen. Die Kombination dieser beiden Linsen hat Leistung $+2{,}0\,\mathrm D$ und Fokus $0{,}50\,\mathrm m$. Wenn die Summe Null ist, ist das System im dünnen Linsenmodell afokal.
:::

:::richiamo{titolo="Linsengleichung"}
Eine dünne Linse der Brennweite $f$ bildet, für ein Objekt in der Entfernung $p$, ein Bild in der Entfernung $q$ so dass $\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{q}$. Wenn das Objekt virtuell ist, d.h. wenn die einfallenden Strahlen zu einem Punkt über der Linse hinaus zusammenlaufen, verwenden wir $p<0$.
:::

::::teorema{#lenti-a-contatto titolo="Summe der Brechkräfte aneinanderliegender Linsen"}
Zwei dünne Linsen in Kontakt, mit den Kräften $D_1=\dfrac{1}{f_1}$ und $D_2=\dfrac{1}{f_2}$, sind gleich einer dünnen Linse der Leistung
$$
D=D_1+D_2.
$$
Das Ergebnis ermöglicht es, ein Paar Objektive durch ein einziges Objektiv zu ersetzen und die Kräfte zu addieren, ohne die Zwischenbilder zu berechnen. Zwei Linsen von $+4{,}0\,\mathrm D$ und $+1{,}0\,\mathrm D$ sind gleich einer Linse von $+5{,}0\,\mathrm D$, d.h. in einem Brennpunkt von $0{,}20\,\mathrm m$.

:::dimostrazione
Das erste Objektiv bildet, für ein Objekt in der Entfernung $p$, ein Bild in der Entfernung $q_1$, mit $\dfrac{1}{f_1}=\dfrac{1}{p}+\dfrac{1}{q_1}$. Die Linsen sind dünn und in Kontakt, so dass die Entfernungen von der ersten Linse und von der zweiten Linse zusammenfallen. Das Bild der ersten Linse fungiert als Objekt für die zweite, mit $p_2=-q_1$: wenn $q_1>0$ die Strahlen über die zweite Linse konvergieren und das Objekt virtuell ist, wenn $q_1<0$ das Objekt real ist.

Für das zweite Objektiv, $\dfrac{1}{f_2}=\dfrac{1}{p_2}+\dfrac{1}{q}=-\dfrac{1}{q_1}+\dfrac{1}{q}$, wo $q$ die endgültige Bildweite ist. Die beiden Gleichungen nebeneinander hinzufügen, die Terme in $q_1$ absagen und
$$
\frac{1}{f_1}+\frac{1}{f_2}=\frac{1}{p}+\frac{1}{q}.
$$
Das ist die Gleichung einer Linse mit $\dfrac{1}{f}=\dfrac{1}{f_1}+\dfrac{1}{f_2}$, das heißt $D=D_1+D_2$.
:::
::::

:::esempio{titolo="Korrekturlinsen"}
Der Abstand zwischen Linse und Auge wird vernachlässigt. Ein kurzsichtiges Auge sieht bis zu $0{,}50\,\mathrm m$. Die fernen Objekte mit $\dfrac{1}{p}\simeq0$ müssen ein virtuelles Bild von $0{,}50\,\mathrm m$, dann $q=-0{,}50\,\mathrm m$ und
$$
D=\frac{1}{p}+\frac{1}{q}\simeq-\frac{1}{0{,}50\,\mathrm m}=-2{,}0\,\mathrm D.
$$
Ein hypermetropes Auge hat einen Punkt nahe bei $1{,}00\,\mathrm m$ und muss bei $p=0{,}25\,\mathrm m$, mit virtuellem Bild bei $q=-1{,}00\,\mathrm m$ lesen.
$$
D=\frac{1}{0{,}25\,\mathrm m}-\frac{1}{1{,}00\,\mathrm m}=+3{,}0\,\mathrm D.
$$
Die Linse für das kurzsichtige Auge ist auseinander und die für das weitsichtige Auge konvergiert.
:::

:::osservazione
In einer Kamera bildet die Linse ein echtes Bild auf dem Sensor. Wenn das Objekt weit entfernt ist, ist $\dfrac{1}{p}$ klein und der Bildweite ist nahe $f$. Um sich auf ein näheres Objekt zu konzentrieren, benötigt ein Objektiv mit fester Brennweite einen größeren Bildweite. Im Auge ist die Netzhaut fixiert, so dass die Unterkunft die Leistung des optischen Systems verändert. In einer Lupe befindet sich das Objekt innerhalb der Brennweite und das Bild ist virtuell.
:::
