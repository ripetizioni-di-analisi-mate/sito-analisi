---
titolo: "Interferenz und Beugung von Licht"
sommario: "Phasendifferenzen bestimmen das Interferenzmuster beim Youngschen Doppelspaltversuch, die Beugungsminima und die Beugungsordnungen eines Gitters."
---

## Licht als Welle

:::definizione{#luce-onda titolo="Frequenz und Wellenlänge"}
Die **Wellenlänge** ist der Abstand zwischen zwei aufeinanderfolgenden Punkten gleicher Phase in Ausbreitungsrichtung. Die Frequenz $f$ gibt die Anzahl der Schwingungen pro Sekunde an. In einem Medium, in dem das Licht die Phasengeschwindigkeit $u$ hat, gilt $u=f\lambda$. Im Vakuum gilt $u=c$ und man bezeichnet die Wellenlänge mit $\lambda_0$.
$$
c=f\lambda_0,\qquad c=3{,}00\cdot10^8\,\mathrm{m/s}.
$$
Eine Strahlung mit $\lambda_0=600\,\mathrm{nm}=6{,}00\cdot10^{-7}\,\mathrm m$ hat $f=5{,}00\cdot10^{14}\,\mathrm{Hz}$. An einer stationären Schnittstelle bleibt die Frequenz gleich. In einem Medium des Index $n$, $u=\dfrac cn$, also $\lambda=\dfrac{\lambda_0}{n}$. Für $n=1{,}50$ hat die Strahlung des Beispiels $\lambda=400\,\mathrm{nm}$.
:::

:::esempio{titolo="Frequenzen des sichtbaren Lichts"}
Im Vakuum verläuft der sichtbare Bereich von etwa $380\,\mathrm{nm}$ (violett) bis etwa $750\,\mathrm{nm}$ (rot). Für $\lambda_0=750\,\mathrm{nm}$ ist es $f=\dfrac{3{,}00\cdot10^8}{7{,}50\cdot10^{-7}}\,\mathrm{Hz}=4{,}00\cdot10^{14}\,\mathrm{Hz}$ und für $\lambda_0=380\,\mathrm{nm}$ ist es $f=7{,}89\cdot10^{14}\,\mathrm{Hz}$. Die Frequenz von Veilchen ist daher fast doppelt so hoch wie bei Rot.
:::

:::attenzione
Die Farbe des Lichts ist mit seiner Frequenz verbunden, die sich an der Schnittstelle nicht ändert. Eine rote Strahlung mit $\lambda_0=700\,\mathrm{nm}$, die in ein Glas mit $n=1{,}50$ hat $\lambda=\dfrac{700}{1{,}50}\,\mathrm{nm}=467\,\mathrm{nm}$, ein Wert, der im Vakuum entspricht dem Blau. Das Licht im Glas bleibt rot, weil seine Frequenz $f=4{,}29\cdot10^{14}\,\mathrm{Hz}$ die gleiche ist.
:::

:::osservazione
Im geometrischen Modell erzeugt eine Öffnung eine durch die Strahlenpfade bestimmte beleuchtete Region. Licht kann auch außerhalb dieser Region erreichen. Die Breite der Öffnung im Verhältnis zu $\lambda$ bestimmt, wie spürbar diese Ausbreitung ist. Die Ermittlung der Intensitätsverteilung erfordert eine Überlagerung der Welle und eine Phase.
:::

## Überlagerung und Kohärenz

:::definizione{#coerenza titolo="Kohärente Quellen"}
Zwei Wellen sind **kohärent**, wenn sie während der Beobachtung einen stabilen Phasenunterschied beibehalten. Zwei unabhängige Lampen derselben Nennfarbe haben in der Regel Phasen, die unabhängig voneinander variieren. In Youngs Experiment beleuchtet eine Quelle beide Schlitze, so dass eine stabile Phasenbeziehung erreicht werden kann.

Im linearen Regime fügen die elektrischen Felder hinzu. Bei Wellen gleicher Frequenz und Polarisation ist die mittlere Intensität proportional zum Quadrat der resultierenden Feldamplitude. Mit individuellen Intensitäten $I_1$ und $I_2$ und Phasendifferenz $\Delta\varphi$ ergibt sich daraus
$$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.
$$
Der Querbegriff kommt von der Summe der Felder. Wenn die Phase schnell und zufällig variiert, ist der durchschnittliche Kosinus gleich Null, so dass $I_1+I_2$.
:::

::::teorema{#intensita-sovrapposizione titolo="Intensität bei Überlagerung zweier Wellen"}
Zwei Wellen derselben Kreisfrequenz $\omega$ und dieselbe Polarisation kommen an einem Punkt, mit Feldern $E_1=E_{01}\cos\omega t$ und $E_2=E_{02}\cos(\omega t+\Delta\varphi)$. Die durchschnittliche Intensität ist proportional zum Zeitdurchschnitt von $(E_1+E_2)^2$. Mit $I_1=k\dfrac{E_{01}^2}{2}$ und $I_2=k\dfrac{E_{02}^2}{2}$ der individuellen Intensitäten, wo $k$ eine Konstante der Verhältnismäßigkeit ist, erhalten wir
$$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.
$$
Mit $I_1=I_2$ variiert die Intensität zwischen $0$ und $4I_1$, da sich die Amplitude in der Phase verdoppelt und die Intensität, proportional zu ihrem Quadrat, viermal so groß wird.

:::dimostrazione
Erweitern Sie das Quadrat der Summe:
$$
(E_1+E_2)^2=E_{01}^2\cos^2\omega t+E_{02}^2\cos^2(\omega t+\Delta\varphi)+2E_{01}E_{02}\cos\omega t\cos(\omega t+\Delta\varphi).
$$
Über einen Zeitraum beträgt der Durchschnitt von $\cos^2$ jeweils $\dfrac12$. Für den dritten Begriff verwenden wir $\cos\alpha\cos\beta=\dfrac12\left[\cos(\alpha-\beta)+\cos(\alpha+\beta)\right]$, also
$$
\cos\omega t\cos(\omega t+\Delta\varphi)=\frac12\left[\cos\Delta\varphi+\cos(2\omega t+\Delta\varphi)\right].
$$
Der Begriff $\cos(2\omega t+\Delta\varphi)$ hat über einen Zeitraum einen Durchschnitt von Null, der Durchschnitt des Produkts liegt also bei $\dfrac12\cos\Delta\varphi$. Der Durchschnitt des Quadrats ist
$$
\left\langle(E_1+E_2)^2\right\rangle=\frac{E_{01}^2}{2}+\frac{E_{02}^2}{2}+E_{01}E_{02}\cos\Delta\varphi.
$$
Die ersten beiden Terme werden um $k$ vervielfacht und $I_1$ und $I_2$. Aus den Definitionen von $I_1$ und $I_2$ haben wir $E_{01}E_{02}=\dfrac{2}{k}\sqrt{I_1I_2}$, also ist der dritte Begriff mit $k$ gleich $2\sqrt{I_1I_2}\cos\Delta\varphi$ multipliziert.
:::
::::

:::esempio{titolo="Dunkle Streifen bei Quellen unterschiedlicher Intensität"}
Mit $I_1=I_2=I_s$ haben die in Phase-Beiträge die doppelte Amplitude und Intensität $4I_s$. In der Antiphase werden die Felder abgebrochen. Mit $I_1=9\,\mathrm{W/m^2}$ und $I_2=4\,\mathrm{W/m^2}$ unterscheiden sich die Amplitude. Das Maximum ist $(3+2)^2\,\mathrm{W/m^2}=25\,\mathrm{W/m^2}$ und das Minimum ist $(3-2)^2\,\mathrm{W/m^2}=1\,\mathrm{W/m^2}$. Das Minimum ist noch eine dunklere Region, aber es hat eine positive Intensität. Interferenz verteilt die Intensität zwischen hellen und dunklen Regionen neu.
:::

:::osservazione
Mit $I_1=I_2=I_s$ ist es $I=2I_s(1+\cos\Delta\varphi)=4I_s\cos^2\dfrac{\Delta\varphi}{2}$ wert. In einem Intervall von $\Delta\varphi$ gleich $2\pi$ ist der Durchschnitt von $\cos\Delta\varphi$ gleich Null, also ist die durchschnittliche Intensität $2I_s$, das heißt $I_1+I_2$. Die Maxima entspricht dem doppelten der mittleren Intensität und die Minima sind Null, so dass Energie zwischen hellen und dunklen Regionen umverteilt wird und die Summe konserviert wird.
:::

## Gangunterschied und Phase

:::teorema{#cammino-fase titolo="Interferenzbedingungen"}
Wenn die Quellen in der Phase beginnen und die Wellen durch dasselbe Medium reisen, fügt ein um $\lambda$ verlängerter Pfad einen ganzen Zyklus hinzu. Eine Wegdifferenz $\delta$ entspricht daher
$$
\Delta\varphi=\frac{2\pi\delta}{\lambda}.
$$
Ein Maximum tritt auf, wenn $\delta=m\lambda$, mit ganze $m$ auftritt. Ein Minimum tritt auf, wenn $\delta=\left(m+\dfrac12\right)\lambda$. Damit das Minimum eine Nullintensität hat, müssen auch die Feldamplitude übereinstimmen. Mit $\lambda=600\,\mathrm{nm}$ und $\delta=1{,}20\,\mathrm{\mu m}=1200\,\mathrm{nm}$, die Verspannung ist $4\pi$ und die Wellen sind in der Phase. A $\delta=300\,\mathrm{nm}$ bekommt $\Delta\varphi=\pi$ und die Wellen sind im Gegensatz.

::grafico{f="cos(x);cos(x+pi)" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 nomi="φ,E" legenda="E=\cos\varphi;E=\cos(\varphi+\pi)" titolo="Bei Gegenphasigkeit entspricht jedem Wert der einen Welle der entgegengesetzte Wert der anderen."}
:::

:::esempio{titolo="Interferenzordnung an einem Punkt des Schirms"}
Zwei kohärente Wellen in der Phase mit $\lambda=500\,\mathrm{nm}$ kommen an einem Punkt mit Gehwegen, die sich von $\delta=1{,}50\,\mathrm{\mu m}$ unterscheiden. Da $\dfrac{\delta}{\lambda}=\dfrac{1500}{500}=3$ ist der Punkt maximal in Ordnung $m=3$. Mit $\lambda=600\,\mathrm{nm}$ ist es $\dfrac{\delta}{\lambda}=2{,}5$, also ist der gleiche Punkt ein Minimum. Die Art des Punktes hängt vom Verhältnis $\dfrac{\delta}{\lambda}$ und somit von der Farbe des Lichts ab.
:::

:::osservazione{#cammino-ottico titolo="Optischer Weg"}
Entlang der Segmente Länge $\ell_j$ und Index $n_j$ ist die Gesamtzahl der Zyklen die Summe von $\dfrac{n_j\ell_j}{\lambda_0}$. Die **optische Bahnlänge** ist die Summe der Produkte $n_j\ell_j$. Vergleichen Sie die beiden optischen Pfadlängen und konvertieren Sie den Unterschied in Phase mit der Vakuum-Wellenlänge $\lambda_0$. Wenn es eine anfängliche Phasendifferenz gibt, fügen Sie sie zur Ausbreitungsphasedifferenz hinzu.

Eine normalerweise durchbrochene Platte mit einem Index von $1{,}50$ und einer Dicke von $600\,\mathrm{nm}$, ersetzt die gleiche Luftdicke. Die Zunahme des optischen Weges ist $(1{,}50-1)\cdot600\,\mathrm{nm}=300\,\mathrm{nm}$. Bei Licht mit $\lambda_0=600\,\mathrm{nm}$ entspricht dies einer Phasenverschiebung von $\pi$.
:::

:::esempio{titolo="Plättchen vor einem Spalt"}
In der Young-Einrichtung mit $\lambda=500\,\mathrm{nm}$, $L=2{,}0\,\mathrm m$ und $d=0{,}25\,\mathrm{mm}$ wird ein Bruch mit einer Platte mit $1{,}50$ und $2{,}0\,\mathrm{\mu m}$ Dicke bedeckt. Der optische Weg dieses Zweiges steigt um $(1{,}50-1)\cdot2{,}0\,\mathrm{\mu m}=1{,}0\,\mathrm{\mu m}$, das heißt um $\dfrac{1{,}0\,\mathrm{\mu m}}{0{,}50\,\mathrm{\mu m}}=2$ Wellenlängen. Das Maximum liegt jetzt, wo die Differenz der geometrischen Weg diese Zunahme ausgleicht, dh wo $d\dfrac{y}{L}=1{,}0\,\mathrm{\mu m}$. Die
$$
y=\frac{1{,}0\cdot10^{-6}\cdot2{,}0}{0{,}25\cdot10^{-3}}\,\mathrm m=8{,}0\,\mathrm{mm},
$$
auf der Seite des überdachten Schlitzes. Die Fransen sind $\dfrac{\lambda L}{d}=4{,}0\,\mathrm{mm}$, also hat sich die Figur um zwei Fransen bewegt.
:::

## Youngscher Doppelspalt

::::teorema{#young titolo="Lage der Maxima und Streifenabstand"}
Zwei schmale Schlitze, die durch $d$ getrennt sind, werden in Phase beleuchtet. Im Fernfeld erfüllt die Interferenzmaxima $d\sin\theta_m=m\lambda$. Der Winkel $\theta_m$ wird von der Normal- zur Spaltebene gemessen. Der Schirm ist parallel zur Spaltebene im Abstand $L$, und die Koordinaten $y$ werden von dem Punkt gemessen, an dem die Normale durch die Mitte auf den Schirm trifft. Schirmgeometrie ergibt $y=L\tan\theta$. Für kleine $\theta$, $\tan\theta\simeq\sin\theta$. Dies gibt die Position des Bestellwerts-$m$ Maximum und den **Kreuzung Abstand** $\Delta y$ zwischen aufeinander folgenden Maxima.
$$
y_m\simeq\frac{m\lambda L}{d},\qquad
\Delta y\simeq\frac{\lambda L}{d}.
$$
Die Minima für zwei Schlitze gleicher Amplitude erfüllen $d\sin\theta=\left(m+\dfrac{1}{2}\right)\lambda$. Das erste positive Minimum liegt somit auf halbem Weg zwischen dem Zentrum und dem ersten Off-Center-Maximum im Kleinwinkelmodell.

:::dimostrazione
$r_-$ und $r_+$ werden die Entfernungen vom Schirmpunkt zu den Schlitzen bei vertikalen Koordinaten $-\dfrac d2$ und $+\dfrac d2$. Durch das Pythagorean Theorem, $r_-^2=L^2+\left(y+\dfrac d2\right)^2$ und $r_+^2=L^2+\left(y-\dfrac d2\right)^2$. Die Quadrate zu subtrahieren gibt
$$
r_- - r_+=\frac{r_-^2-r_+^2}{r_-+r_+}=\frac{2dy}{r_-+r_+}.
$$
Im Fernfeld sind beide Entfernungen fast $\sqrt{L^2+y^2}$. Das ergibt $r_--r_+\simeq\dfrac{dy}{\sqrt{L^2+y^2}}=d\sin\theta$. Set $r_--r_+=m\lambda$. Bei kleinen Winkeln ergibt dies $y_m\simeq\dfrac{m\lambda L}{d}$, und die Differenz zwischen aufeinander folgenden Aufträgen ergibt $\Delta y$.
:::
::::

:::esempio{titolo="Streifen auf dem Schirm"}
::grafico{assi=0 linee="0,-2.7 0,-1.45;0,-1.2 0,1.2;0,1.45 0,2.7;6,-2.7 6,3.25" segmenti="-0.6,0,6.2,0;0,0,6,2.25" vettori="0,1.325,6,2.25;0,-1.325,6,2.25" punti="6,0,pieno,O;6,2.25,pieno,P" etichette="-0.9,1.47,S₊;-0.9,-1.18,S₋;2.85,-0.48,L;6.2,0.9,y;4.45,2.95,schermo" xmin=-1.15 xmax=7.35 ymin=-3 ymax=3.5 titolo="Die Wege von den beiden Spalten nach P sind unterschiedlich lang. Der Spaltabstand ist überhöht dargestellt."}

Mit $\lambda=600\,\mathrm{nm}$, $L=2{,}0\,\mathrm m$ und $d=0{,}30\,\mathrm{mm}$ erhalten Sie $\Delta y=4{,}0\,\mathrm{mm}$. Die ersten Seitenspitzen sind bei $y=\pm4{,}0\,\mathrm{mm}$ und die ersten bei $y\simeq\pm2{,}0\,\mathrm{mm}$. Das Verhältnis $\dfrac{|y|}{L}$ ist in Ordnung $10^{-3}$, also stimmt die Winkelannäherung mit dem Ergebnis überein.

::grafico{f="cos(pi*x)^2" xmin=-3 xmax=3 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="I/I_{\max}=\cos^2\left(\pi\dfrac{y}{\Delta y}\right)" punti="-1.5,0;-0.5,0;0.5,0;1.5,0" titolo="$u=\dfrac{y}{\Delta y}$ ist die Schirmkoordinate in Einheiten des Streifenabstands. Im Modell zweier schmaler Spalte liegen die Maxima jeweils einen Streifenabstand auseinander. Die ersten dunklen Stellen liegen auf halbem Weg zwischen den Maxima."}
:::

:::esempio{titolo="Weißes Licht"}
Mit $d=0{,}30\,\mathrm{mm}$ und $L=2{,}0\,\mathrm m$ Die erste maximale Seitenlänge fällt auf $y=\dfrac{\lambda L}{d}$. Für Violett ($400\,\mathrm{nm}$) ist $y=2{,}7\,\mathrm{mm}$ und für Rot ($700\,\mathrm{nm}$) $y=4{,}7\,\mathrm{mm}$. Das zentrale Maximum hat $\delta=0$ für jede Farbe, so dass in der Mitte das Licht weiß ist, während an den Seiten die Maxima der verschiedenen Farben an verschiedenen Positionen sind.

::grafico{f="cos(pi*x/2.667)^2;cos(pi*x/4.667)^2" xmin=-6 xmax=6 ymin=0 ymax=1.25 nomi="y,I/Imax" legenda="\lambda_0=400\,\mathrm{nm};\lambda_0=700\,\mathrm{nm}" titolo="Die Koordinate $y$ ist in Millimetern angegeben. Die beiden Kurven haben im Ursprung ein gemeinsames Maximum und verschiedene Perioden $\dfrac{\lambda L}{d}$."}
:::

:::attenzione
Das Verhältnis $y_m\simeq\dfrac{m\lambda L}{d}$ hält für kleine $\theta$. Mit $d=2{,}0\,\mathrm{\mu m}$ und $\lambda=500\,\mathrm{nm}$ die dritte Ordnung ha $\sin\theta_3=0{,}75$, also $\theta_3=48{,}6^\circ$ und $y_3=L\tan\theta_3=1{,}13\,L$, während die Formel geben würde $y_3=0{,}75\,L$.
:::

:::esempio{titolo="Messung einer Wellenlänge"}
Mit $d=0{,}30\,\mathrm{mm}$ und $L=1{,}50\,\mathrm m$, zehn aufeinander folgenden Interfransen besetzt $24\,\mathrm{mm}$ auf dem Schirm. Also gilt $\Delta y=2{,}4\,\mathrm{mm}$ und $\Delta y=\dfrac{\lambda L}{d}$ daraus folgt
$$
\lambda=\frac{\Delta y\,d}{L}=\frac{2{,}4\cdot10^{-3}\cdot0{,}30\cdot10^{-3}}{1{,}50}\,\mathrm m=4{,}8\cdot10^{-7}\,\mathrm m=480\,\mathrm{nm}.
$$
Ein Lesefehler von $1\,\mathrm{mm}$ in der gemessenen Länge beeinflusst die Spannweite von zehn Fransenabstanden um etwa $4\%$ und einen einzelnen Fransenabstand um etwa $42\%$.
:::

## Beugung am Einzelspalt

:::teorema{#diffrazione titolo="Lage der Minima"}
Ein Schlitz der Breite $a$ wird bei normaler Einwirkung gleichmäßig beleuchtet. Im fernen Bereich erfüllen die Beugungsminimen
$$
a\sin\theta_m=m\lambda,\qquad m=\pm1,\pm2,\ldots
$$
Im Zentrum kommen alle Beiträge in Phase, was das Hauptmaximum. Um zu sehen, warum das erste Minimum auftritt, teilen Sie den Schlitz in zwei Hälften. Paaren Sie jeden Punkt in der ersten Hälfte mit einem Punkt in der zweiten einen Abstand $\dfrac a2$ entfernt. In Richtung $\theta_1$ unterscheiden sich die Wellen im Pfad um $\dfrac a2\sin\theta_1=\dfrac{\lambda}{2}$ und brechen ab. Für positive Reihenfolge $m$ können benachbarte Intervalle zwischen den $2m$ gleichen Intervallen über den Schlitz gekoppelt werden. Ihre Trennung ist $\dfrac{a}{2m}$, was wiederum einen Gangunterschied von $\dfrac{\lambda}{2}$ ergibt.

::grafico{assi=0 uguale=1 linee="0,-3 0,-2;0,2 0,3" segmenti="0,-2,0,2;0,1,0.8,-0.6;-0.82,-2,-0.82,2" vettori="0,-1,4.6,1.3;0,1,4.6,3.3" punti="0,-1,pieno,A;0,1,pieno,B;0.8,-0.6,pieno,H" etichette="-1.18,0,a;1.2,-0.65,Δs;2.35,3.45,primo minimo" xmin=-1.55 xmax=5.35 ymin=-3.15 ymax=3.8 titolo="Die von A und B im Abstand $\dfrac a2$ ausgehenden Wellen laufen fast parallel. Die Projektion AH stellt den Gangunterschied $\Delta s=\dfrac a2\sin\theta_1$ dar."}
:::

:::esempio{titolo="Minimum zweiter Ordnung"}
Ein $a=0{,}10\,\mathrm{mm}$ breiter Bruch ist mit $\lambda=500\,\mathrm{nm}$ beleuchtet. Für $m=2$ gilt
$$
\sin\theta_2=\frac{2\lambda}{a}=\frac{2\cdot5{,}0\cdot10^{-7}}{1{,}0\cdot10^{-4}}=0{,}010.
$$
Der Winkel ist klein, also auf einem Schirm bei $L=2{,}0\,\mathrm m$ ist das Minimum $y_2\simeq L\sin\theta_2=20\,\mathrm{mm}$ von der Mitte, das Doppelte von $y_1=10\,\mathrm{mm}$.
:::

:::teorema{#massimo-centrale titolo="Breite des zentralen Maximums"}
Im Fernfeld bei kleinen Winkeln liegt das erste positive Minimum bei $y_1\simeq\dfrac{\lambda L}{a}$. Das zentrale Maximum beträgt $-y_1$ bis $+y_1$. Seine Breite ist daher
$$
w\simeq\frac{2\lambda L}{a}.
$$
Mit $a=0{,}20\,\mathrm{mm}$, $\lambda=600\,\mathrm{nm}$ und $L=2{,}0\,\mathrm m$ ist die Lösung $y_1=6{,}0\,\mathrm{mm}$ und $w=12\,\mathrm{mm}$. Mit Abstand und Wellenlänge fixiert, halbiert die Öffnung verdoppelt die Breite des zentralen Musters. Bei größeren Winkeln, wenn das erste Minimum in endlicher Entfernung ist, verwenden Sie $y_1=L\tan\left(\arcsin\left(\dfrac{\lambda}{a}\right)\right)$. Wenn $\dfrac{\lambda}{a}\geq1$, das erste Minimum ist bei der Weideeinwirkung oder fehlt, so zeigt eine Ebeneschirm vor dem Schlitz nicht.

::grafico{f="(sin(pi*x)/(pi*x))^2" punti="-1,0,pieno;0,1,pieno;1,0,pieno" xmin=-3 xmax=3 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="I/I_{\max}" titolo="$u=\dfrac{y}{y_1}$ ist die Koordinate in Einheiten des Abstands zum ersten Minimum. Das Hauptmaximum reicht vom ersten negativen bis zum ersten positiven Minimum. Der Wert bei $y=0$ ergibt sich als Grenzwert der Formel."}
:::

:::osservazione
Zwischen zwei aufeinander folgenden Minima gibt es ein Seitenmaximum der Breite $\dfrac{\lambda L}{a}$, das heißt die Hälfte des zentralen Maximums. Die Intensität der seitlichen Höchstsätze ist sehr viel geringer: die erste beträgt etwa $4{,}7\%$ der mittleren Höchstintensität und die zweite etwa $1{,}6\%$. Etwa $90\%$ des Lichts, das durch den Schlitz hindurchgeht, erreicht das zentrale Maximum.
:::

:::attenzione
Der Wert $y_1=\dfrac{\lambda L}{a}$ ist der Abstand eines Minimums vom Zentrum. Für $a=0{,}20\,\mathrm{mm}$, $\lambda=600\,\mathrm{nm}$ und $L=2{,}0\,\mathrm m$ ist es $y_1=6{,}0\,\mathrm{mm}$, während die Breite der maximalen Zentrale $w=12\,\mathrm{mm}$. Wird die auf dem Schirm gemessene Breite $w$ anstelle von $y_1$ verwendet, so wird die berechnete Breite $a$ halbiert.
:::

:::esempio{titolo="Erstes Minimum bei großem Winkel"}
Mit $a=1{,}0\,\mathrm{\mu m}$ und $\lambda=500\,\mathrm{nm}$, haben wir $\sin\theta_1=\dfrac{\lambda}{a}=0{,}50$, also $\theta_1=30^\circ$. Auf einem Schirm bei $L=2{,}0\,\mathrm m$ ist das erste Minimum bei $y_1=L\tan30^\circ=1{,}15\,\mathrm m$, während die Formel der kleinen Ecken würde $\dfrac{\lambda L}{a}=1{,}00\,\mathrm m$ geben. Das zweite Minimum würde $\sin\theta_2=1$ erfordern, so dass es nicht auf einer Ebenebildschirm erscheint.
:::

## Beugungsgitter

:::teorema{#reticolo titolo="Maxima eines Gitters"}
Ein Gitter hat viele parallele Schlitze mit Abstand $d$. Der Abstand ist der Abstand zwischen den angrenzenden Schlitzen. Bei normaler Inzidenz tritt ein Hauptmaximum auf, wenn Wellen aus benachbarten Schlitzen eine ganze Anzahl von Zyklen voneinander unterscheiden. Daher gilt
$$
d\sin\theta_m=m\lambda.
$$

::grafico{assi=0 uguale=1 segmenti="0,0,4,0;0,1,0.433,0.25" vettori="0,0,3.6,2.078;0,1,3.6,3.078;0,2,3.6,4.078" punti="0,0,pieno,F₁;0,1,pieno,F₂;0,2,pieno,F₃;0.433,0.25,pieno,H" etichette="-0.45,0.5,d;1.7,0.15,θ;0.75,0.75,Δs" xmin=-1 xmax=4.2 ymin=-0.5 ymax=4.5 titolo="Die aus zwei benachbarten Spalten in Richtung $\theta$ austretenden Wellen haben den Gangunterschied $\Delta s=d\sin\theta$, der der Länge von $F_1H$ entspricht."}

Die Erhöhung der Anzahl der beleuchteten Schlitze bei festem Abstand macht mehr Beiträge in der Phase auf dem Maximum. Nur weg von dieser Richtung, reduziert die Phase zwischen entfernten Schlitzen angesammelt die Summe. Die Hauptmaxima sind schmaler als für zwei Schlitze.

Ein $500$ Zeilen-Raster pro Millimeter hat $d=\dfrac{1}{500}\,\mathrm{mm}=2{,}0\,\mathrm{\mu m}$. Mit $\lambda=500\,\mathrm{nm}=0{,}50\,\mathrm{\mu m}$ haben wir $\sin\theta_1=0{,}25$, also $\theta_1\simeq14{,}5^\circ$. Die $m=4$ Ordnung ist weidend, weil $4\lambda=d$. Nur $m=0,\pm1,\pm2,\pm3$ erreichen einen Flugzeugschirm vor dem Gitter. Für $|m|\lambda>d$ wäre der erforderliche Sinus größer als ein Sinus in der Größenordnung.

::grafico{f="cos(pi*x)^2;pow(sin(6*pi*(x+0.0000001))/(6*sin(pi*(x+0.0000001))),2)" xmin=-2 xmax=2 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="N=2;N=6" titolo="$u=\dfrac{d\sin\theta}{\lambda}$. Für alle $N$ liegen die Hauptmaxima bei ganzen Zahlen. Für $N=6$ sind sie schmaler und zwischen zwei benachbarten Hauptmaxima liegen fünf Minima."}
:::

:::attenzione
Die Winkel der Hauptmaxima hängen von $d$ und $\lambda$ ab und bleiben bei mehr Geraden gleich. Mit $d=2{,}0\,\mathrm{\mu m}$ und $\lambda=500\,\mathrm{nm}$ Die erste Obergrenze ist a $14{,}5^\circ$ und $N=100$ und $N=10\,000$ beleuchtete Zeilen. Mit größeren $N$ wird die Maxima schmaler.
:::

:::esempio{titolo="Zusammenfallen zweier Ordnungen"}
Auf dem gleichen Gitter können zwei Farben ein Maximum im gleichen Winkel haben, wenn ihre Produkte $m\lambda$ passen. Der dritte Auftrag für $\lambda=400\,\mathrm{nm}$ und der zweite Auftrag für $\lambda=600\,\mathrm{nm}$ ergibt $m\lambda=1200\,\mathrm{nm}$. Mit $d=2{,}0\,\mathrm{\mu m}$ geben sie $\sin\theta=0{,}60$ und nehmen die gleichen Punkte wie der Beobachtungsplan.
:::

:::esempio{titolo="Weißes Licht an einem Gitter"}
Mit $d=2{,}0\,\mathrm{\mu m}$ und Licht von $400\,\mathrm{nm}$ bis $700\,\mathrm{nm}$, in der ersten Reihenfolge $\sin\theta$ von $0{,}20$ bis $0{,}35$, dh $11{,}5^\circ$ bis $20{,}5^\circ$. In der zweiten Reihenfolge von $0{,}40$ bis $0{,}70$, das heißt von $23{,}6^\circ$ bis $44{,}4^\circ$. Erste und zweite Ordnung überlappen sich nicht, weil $20{,}5^\circ<23{,}6^\circ$. Die dritte Ordnung beginnt bei $\sin\theta=0{,}60$, das heißt bei $36{,}9^\circ$, wo auch das Licht von $600\,\mathrm{nm}$ der zweiten Ordnung fällt, denn $3\cdot400\,\mathrm{nm}=2\cdot600\,\mathrm{nm}$.
:::

::::teorema{#larghezza-massimi-reticolo titolo="Breite der Gittermaxima"}
Ein Gitter von $N$ identischen Geraden, mit $N$ Gleich- und Abstands $d$, wird bei normaler Einwirkung mit $\lambda$ beleuchtet. Nahe dem Maximum der Ordnung $m$, in Richtung $\theta_m$ mit $\cos\theta_m\neq0$, liegt das erste Minimum in der Winkeldistanz
$$
\Delta\theta\simeq\frac{\lambda}{Nd\cos\theta_m}.
$$
Mit $d=2{,}0\,\mathrm{\mu m}$ und $N=10\,000$ beleuchteten Zeilen, d.h. $2{,}0\,\mathrm{cm}$ Gitter, hat die erste Reihenfolge für $\lambda=500\,\mathrm{nm}$ $\theta_1=14{,}5^\circ$ und $\Delta\theta=\dfrac{5{,}0\cdot10^{-7}}{10^4\cdot2{,}0\cdot10^{-6}\cdot0{,}968}\,\mathrm{rad}=2{,}6\cdot10^{-5}\,\mathrm{rad}$.

:::dimostrazione
Die Wellenamplitude ist gleich. In Richtung $\theta$ nahe $\theta_m$ ist der Phasenunterschied zwischen zwei benachbarten Geraden
$$
\frac{2\pi d\sin\theta}{\lambda}=2\pi m+\varepsilon,
$$
mit $\varepsilon$ klein. Der Begriff $2\pi m$ ändert die Phase nicht, also spielt nur $\varepsilon$ eine Rolle. Teilen Sie das Gitter in zwei Hälften von $\dfrac{N}{2}$ Geraden. Die Gerade $j$ der ersten Hälfte und die Gerade $j+\dfrac{N}{2}$ der zweiten Hälfte haben Phasendifferenz $\dfrac{N}{2}\varepsilon$. Wenn $\dfrac{N}{2}\varepsilon=\pi$, die Wellen jedes Paares sind in Antiphase und die Summe ist Null. Für kleinere $\varepsilon$ sind die Paare noch nicht in der Antiphase, so dass das erste Minimum für $\varepsilon=\dfrac{2\pi}{N}$ auftritt. Aus der Definition von $\varepsilon$ ergibt sich, dass
$$
\frac{2\pi d}{\lambda}\left(\sin\theta-\sin\theta_m\right)=\frac{2\pi}{N},
\qquad
\sin\theta-\sin\theta_m=\frac{\lambda}{Nd}.
$$
Für $\Delta\theta=\theta-\theta_m$ klein ist es $\sin\theta-\sin\theta_m\simeq\Delta\theta\cos\theta_m$. Also gilt $\Delta\theta\simeq\dfrac{\lambda}{Nd\cos\theta_m}$.
:::
::::

:::richiamo{titolo="Breite der Gittermaxima"}
Ein Gitter von $N$ Geraden mit Abstand $d$, bei normaler Einwirkung mit Licht der Wellenlänge $\lambda$ beleuchtet, hat etwa das Maximum von Ordnung $m$ das erste Minimum bei Winkelabstand $\Delta\theta\simeq\dfrac{\lambda}{Nd\cos\theta_m}$.
:::

::::teorema{#potere-risolutivo titolo="Auflösungsvermögen eines Gitters"}
Zwei Spektrallinien der Wellenlängen $\lambda$ und $\lambda+\Delta\lambda$ sind nach dem Rayleigh-Kriterium in der Reihenfolge $m$ eines Gitters mit $N$ beleuchteten Geraden zu unterscheiden, wenn
$$
mN\ge\frac{\lambda}{\Delta\lambda}.
$$
Das Natriumdoppelt ($589{,}0\,\mathrm{nm}$ und $589{,}6\,\mathrm{nm}$) hat $\dfrac{\lambda}{\Delta\lambda}=\dfrac{589{,}0}{0{,}6}\simeq982$. In der ersten Reihenfolge werden mindestens $982$ beleuchtete Geraden benötigt, in der zweiten $491$ genügt.

:::dimostrazione
Die Reihenfolge-$m$ der beiden Wellenlängen wird durch $d\sin\theta_m=m\lambda$ und $d\sin\theta_m'=m(\lambda+\Delta\lambda)$ angegeben. Subtrahierende ergibt $d\left(\sin\theta_m'-\sin\theta_m\right)=m\Delta\lambda$. Mit der gleichen Näherung wie im vorherigen Beweis, erfüllt die Winkeltrennung $\delta\theta=\theta_m'-\theta_m$ $\sin\theta_m'-\sin\theta_m\simeq\delta\theta\cos\theta_m$, also $\delta\theta=\dfrac{m\Delta\lambda}{d\cos\theta_m}$. Nach dem Rayleigh-Kriterium sind die beiden Maxima unterscheidbar, wenn das Maximum einer Geraden mindestens auf das erste Minimum der anderen fällt, d.h. wenn $\delta\theta\ge\Delta\theta$, bei $\Delta\theta$ in der obigen Box angegeben. Dann gilt
$$
\frac{m\Delta\lambda}{d\cos\theta_m}\ge\frac{\lambda}{Nd\cos\theta_m},
$$
$mN\Delta\lambda\ge\lambda$ und damit $mN\ge\dfrac{\lambda}{\Delta\lambda}$.
:::
::::

## Vergleich der Muster und Auflösungsvermögen

:::osservazione{titolo="Spaltabstand und Spaltbreite"}
Die Trennung $d$ eines Doppelschlitzes setzt den Abstand der Interferenzfransen. Die Breite $a$ jedes Schlitzes bestimmt die Beugungshülle. Die Zunahme nur $d$ verpackt die Fransen näher zusammen und lässt den Umschlag unverändert. Die Erhöhung nur $a$ verengt den Umschlag und lässt die Rand-spacing Formel unverändert.

Für $d=3a$ fällt das prognostizierte Interferenzmaximum bei $m=3$ mit dem ersten Beugungsminimum zusammen, weil $\dfrac{3\lambda}{d}=\dfrac{\lambda}{a}$. Das gibt einen fehlenden Befehl. In der Grafik zeigt die gestrichelte Kurve die maximale Intensität, die der Umschlag erlaubt.

::grafico{f="(sin(pi*x/3)/(pi*x/3))^2*cos(pi*x)^2;(sin(pi*x/3)/(pi*x/3))^2" punti="-3,0;0,1;3,0" xmin=-4 xmax=4 ymin=0 ymax=1.15 nomi="u,I/Imax" legenda="I/I_{\max};\text{Einhüllende}" titolo="$u=\dfrac{y}{\Delta y}$ ist die Schirmkoordinate in Einheiten des Streifenabstands. Für $d=3a$ verschwindet das erwartete Maximum der Ordnung $m=\pm3$ im ersten Minimum der Einhüllenden."}
:::

:::osservazione{#risoluzione titolo="Rayleigh-Kriterium"}
Eine kreisförmige Öffnung mit Durchmesser $D$ bildet selbst für eine Punktquelle ein Beugungsmuster. Bei zwei inkohärenten Quellen mit vergleichbaren Bildern setzt das Rayleigh-Kriterium eine Begrenzungsabtrennung, bei der das Maximum eines Musters auf das erste Minimum des anderen fällt. Für eine ideale kreisförmige Öffnung, in Radianten, verwenden
$$
\theta_{\min}\simeq1{,}22\frac{\lambda}{D}.
$$
Mit $\lambda=500\,\mathrm{nm}$ und $D=50\,\mathrm{mm}$ Der Wert ist etwa $1{,}22\cdot10^{-5}\,\mathrm{rad}$. Die Verdoppelung des Durchmessers Hälften der vorhergesagten Begrenzung Trennung, wenn Beugung ist die dominierende Wirkung. Die Formel verwendet den Durchmesser der runden Öffnung und den Koeffizienten $1{,}22$. Die Bedingung $a\sin\theta=\lambda$ betrifft stattdessen das erste Minimum eines geraden Schlitzes.
:::

:::esempio{titolo="Kleinster mit bloßem Auge erkennbarer Abstand"}
Mit $D=4{,}0\,\mathrm{mm}$ und $\lambda=550\,\mathrm{nm}$ haben wir
$$
\theta_{\min}=1{,}22\,\frac{550\cdot10^{-9}}{4{,}0\cdot10^{-3}}\,\mathrm{rad}=1{,}7\cdot10^{-4}\,\mathrm{rad}.
$$
Wenn Beugung die einzige Grenze ist, sind zwei helle Punkte bei $10\,\mathrm m$ zu unterscheiden, wenn sie mindestens $10\,\mathrm m\cdot1{,}7\cdot10^{-4}=1{,}7\,\mathrm{mm}$ entfernt sind.

::grafico{f="pow(sin(pi*(x+0.0000001))/(pi*(x+0.0000001)),2);pow(sin(pi*(x-1+0.0000001))/(pi*(x-1+0.0000001)),2)" xmin=-3 xmax=4 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="\text{Quelle 1};\text{Quelle 2}" titolo="Zwei gleiche Beugungsmuster, bei denen nach dem Rayleigh-Kriterium das Maximum des zweiten auf dem ersten Minimum des ersten liegt. Zur Veranschaulichung dient das Profil eines geraden Spalts."}
:::
