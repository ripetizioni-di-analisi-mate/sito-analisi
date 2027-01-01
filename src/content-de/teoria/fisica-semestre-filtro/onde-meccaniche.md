---
titolo: "Mechanische Wellen und Akustik"
sommario: "Vom Oszillator zur Wellenausbreitung. Phase, Interferenz, Energie, Intensität und Dezibel, Schallgeschwindigkeit, Echo und Doppler-Effekt."
---

## Vom Oszillator zur Wellenquelle

:::osservazione{titolo="Lokale Bewegung und Ausbreitung"}
Man versetzt ein Ende eines gespannten Seils in Schwingung. Das erste Seilstück bewegt sich auf und ab und nimmt das benachbarte Stück mit, das wiederum das nächste in Bewegung setzt. So breitet sich entlang des Seils eine Verformung aus, die man **Welle** nennt. Dabei sind zwei Bewegungen zu unterscheiden. Jeder Punkt des Seils schwingt um seine Ruhelage, ohne sich entlang des Seils fortzubewegen. Die Welle dagegen läuft mit einer eigenen Geschwindigkeit am Seil entlang. Das Kapitel behandelt zunächst die Schwingung eines Punktes und anschließend die Ausbreitung der Welle.
:::

:::definizione{#armonico titolo="Periodendauer, Frequenz und harmonische Schwingung"}
Eine Bewegung ist **periodisch**, wenn sie in regelmäßigen Zeitintervallen identisch wiederholt. Drei Mengen beschreiben es.

- Die **Periode** $T$ ist die Dauer einer kompletten Schwingung. Es wird in Sekunden gemessen.
- Die **Frequenz** $f=\dfrac1T$ ist die Anzahl der Schwingungen in einer Sekunde. Es wird in Hertz, $1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$ gemessen. 60 Mal in der Minute schlägt ein Herz, hat $T=1\,\mathrm{s}$ und $f=1\,\mathrm{Hz}$.
- Die **Kreisfrequenz** $\omega=2\pi f$ ist die Frequenz, die in Radianten pro Sekunde angegeben wird.

Die einfachste periodische Bewegung ist **einfache harmonische Bewegung**, in der Position variiert in der Zeit wie ein Kosinus. Es ist die Bewegung einer Masse, die an einer Feder befestigt ist. Position, Geschwindigkeit und Beschleunigung sind:
$$
x(t)=A\cos(\omega t+\varphi),\qquad
v_x(t)=-A\omega\sin(\omega t+\varphi),
$$
$$
a_x(t)=-\omega^2x(t).
$$
Die **Amplitude** $A$ ist der maximale Abstand von der Gleichgewichtsposition. Die **-Anfangsphase** $\varphi$ bestimmt, wo der Körper zum Zeitpunkt $t=0$ ist. Die letzte Formel besagt, dass die Beschleunigung proportional zur Verschiebung und im Sinne entgegengesetzt ist, also immer in Richtung der Gleichgewichtsposition zeigt.

Während einer Schwingung durchläuft der Körper zwei extreme Situationen.

- Am **extremes** ($x=\pm A$) ist der Körper für einen Augenblick in Ruhe. Die Geschwindigkeit ist Null und die Beschleunigung hat ihren maximalen Wert, $a_{\max}=A\omega^2$.
- Bei der **equilibrium-Position** ($x=0$) hat die Geschwindigkeit ihren Maximalwert, $v_{\max}=A\omega$ und die Beschleunigung ist Null.

![Position, Geschwindigkeit und Beschleunigung, die über einen Zeitraum mit unterschiedlichen Phasen normalisiert wurden.](/figure/fisica-semestre-filtro/onde-meccaniche/oscillator-it.svg)
:::

:::teorema{titolo="Federpendel"}
Eine Masse $m$ wird an einer Feder der Federkonstante $K$ befestigt. Die Feder übt die Kraft $-Kx$ aus, also durch Newtons zweites Gesetz $ma=-Kx$, d. h. $a=-\dfrac Km x$. Vergleicht man mit $a=-\omega^2x$ ergibt $\omega^2=\dfrac Km$. Die Bewegung ist daher harmonisch, mit:
$$
\omega=\sqrt{\dfrac{K}{m}},\qquad
T=2\pi\sqrt{\dfrac{m}{K}},\qquad
E=\dfrac12KA^2.
$$
Die Periode nimmt mit der Masse zu und nimmt mit der Steifigkeit der Feder ab. Es hängt nicht von Amplitude ab: eine breite Schwingung und eine kleine, die gleichzeitig andauert. Eine Masse von $0{,}50\,\mathrm{kg}$ auf einer Feder mit $K=200\,\mathrm{N/m}$ hat $T=2\pi\sqrt{\dfrac{0{,}50}{200}}\simeq0{,}31\,\mathrm{s}$. Die Energie $E$ des Oszillators ist dagegen vom Quadrat der Amplitude abhängig, so dass sie bei doppelter Amplitude viermal größer ist. In diesem Kapitel wird die Federkonstante mit einem Kapital $K$ geschrieben, weil Kleinbuchstabe $k$ später die Wellenzahl bezeichnet. Das Modell vernachlässigt Reibung, die in einem echten Oszillator allmählich die Amplitude reduziert.

Wenn die Feder senkrecht ist, dehnt sich das Gewicht der Masse um $\dfrac{mg}{K}$ aus und verschiebt die Gleichgewichtsposition. Die Oszillationen über die neue Gleichgewichtsposition haben den gleichen Zeitraum.
:::

## Wellenausbreitung und Bewegung des Mediums

:::definizione{#onda titolo="Was breitet sich in einer mechanischen Welle aus?"}
Eine **mechanische Welle** Es ist eine Störung, die sich in einem materiellen Medium wie einem Seil, Wasser oder Luft verbreitet. Jeder Teil des Mediums, verdrängt von seiner Ruheposition, verdrängt den benachbarten Teil und wird durch elastische Kräfte zurückgezogen.

Eine Welle trägt Energie und keine Materie. Die Teilchen des Mediums schwingen über ihre eigene Position und kehren zu ihr zurück. Ein Korken auf einem See, wenn eine Welle vorbei, steigt und fällt und bleibt, wo er ist.

Wellen werden nach der Richtung unterschieden, in der die Teilchen im Verhältnis zur Richtung oszillieren, in der die Welle vordringt.

- In einer **transversalen** Welle oszillieren die Teilchen senkrecht zur Ausbreitungsrichtung. Ein Beispiel ist die Welle auf einer Schnur.
- In einer **längsseitigen** Welle schwingen die Partikel entlang der Ausbreitungsrichtung. Ein Beispiel ist der Schall, in dem Zonen, in denen die Luft mehr komprimiert ist, mit Zonen, in denen sie seltener ist, abwechseln.

Nur Längswellen verbreiten sich in Flüssigkeiten und Gasen. Beide Arten verbreiten sich in Feststoffen.

![Vergleich zwischen Querschwingung eines Seils und Längsverschiebungen von Teilstücken des Mediums.](/figure/fisica-semestre-filtro/onde-meccaniche/modes-it.svg)

Mechanische Wellen brauchen ein Medium, so dass sich der Klang nicht im Vakuum ausbreitet. Eine kurze isolierte Störung, wie ein Streifen, der der Schnur gegeben wird, wird **pulse** genannt. Eine Störung, die regelmäßig wiederholt, ist eine periodische Welle, und die einfachste ist die harmonische Welle, in der jeder Punkt des Mediums einfache harmonische Bewegung durchführt.
:::

## Ort, Zeit und Phase ablesen

:::teorema{#parametri-onda titolo="Zusammenhang zwischen Geschwindigkeit, Wellenlänge und Frequenz"}
Eine periodische Welle wiederholt sich in der Zeit und auch im Raum. Die **Wellenlänge** $\lambda$ ist der Abstand zwischen zwei aufeinander folgenden Kämmen, d.h. zwischen zwei aufeinander folgenden Punkten des Mediums in demselben Zustand. In einer Periode $T$ schließt jeder Punkt eine Schwingung ab und die Welle schreitet um eine Wellenlänge vor. Die Geschwindigkeit der Welle ist daher:
$$
v=\dfrac{\lambda}{T}=\lambda f.
$$
Die Geschwindigkeit $v$ hängt nur vom Medium ab. Auf einer streckten Schnur ist es:
$$
v=\sqrt{\dfrac{F_T}{\mu_\ell}},
$$
In der Formel $F_T$ ist die Spannung der Saite, in Newton, und $\mu_\ell$ ist seine Masse pro Einheit Länge, in $\mathrm{kg/m}$, erhalten durch Division der Masse der Saite durch seine Länge. Die Welle ist schneller auf einer engeren Schnur und langsamer auf einer schwereren. Auf einem Seil mit $F_T=100\,\mathrm{N}$ und $\mu_\ell=0{,}010\,\mathrm{kg/m}$ Geschwindigkeit ist $\sqrt{\dfrac{100}{0{,}010}}=100\,\mathrm{m/s}$.

Die drei Größen hängen von verschiedenen Dingen ab. Die Frequenz wird von der Quelle festgelegt. Die Geschwindigkeit wird vom Medium eingestellt. Die Wellenlänge folgt aus den beiden anderen, $\lambda=\dfrac vf$. Es folgen zwei Regeln.

- Verdoppelt die Quelle die Frequenz, bleibt die Geschwindigkeit im gleichen Medium gleich und die Wellenlänge halbiert sich.
- Wenn die Welle von einem Medium auf ein anderes übergeht, bleibt die Frequenz gleich. Die Geschwindigkeit ändert sich und, im gleichen Verhältnis, die Wellenlänge.
:::

:::definizione{#equazione-onda titolo="Gleichung einer fortschreitenden Welle"}
Eine harmonische Welle, die im positiven Richtungssinn der $x$ Achse vorrückt, wird durch eine Funktion der Position $x$ und der Zeit $t$ beschrieben, die die Verschiebung $y$ jedes Punktes des Mediums in jedem Augenblick gibt:
$$
y(x,t)=A\cos(kx-\omega t+\varphi),\qquad
k=\dfrac{2\pi}{\lambda},\qquad v=\dfrac{\omega}{k}.
$$
Die **Wellenzahl** $k$ ist für den Raum das, was die Kreisfrequenz $\omega$ für die Zeit ist. Das Argument des Kosinus, $kx-\omega t+\varphi$, wird **phase** genannt. Das Vorzeichen zwischen $kx$ und $\omega t$ zeigt die Ausbreitungsrichtung an. Mit dem Minuszeichen schreitet die Welle in Richtung positives $x$ vor, weil mit $t$ die gleiche Phase an einem Punkt mit größeren $x$ zunimmt. Mit dem Pluszeichen geht die Welle auf minus $x$ zu.

Die Funktion wird auf zwei Arten gelesen.

- Das Fixieren des Instant $t$ gibt einen Momentaufnahme der Welle, d.h. die Verschiebung als Funktion der Position. Amplitude und Wellenlänge werden von ihm gelesen.
- Die Fixierung der Position $x$ gibt die Bewegung eines einzelnen Punktes im Laufe der Zeit. Amplitude und Periode werden daraus gelesen.

Die Frequenz kann nicht allein aus dem Snapshot bezogen werden. Die Geschwindigkeit der Welle wird auch benötigt, und dann $f=\dfrac{v}{\lambda}$.

![Zwei Profile um ein Viertel von Periode und die zeitliche Aufzeichnung eines festen Punkts.](/figure/fisica-semestre-filtro/onde-meccaniche/profiles-it.svg)
:::

:::esempio{titolo="Wellenlänge von Ultraschall"}
Die Ultraschall-Echotechnik verwendet die Frequenz $f=2{,}0\,\mathrm{MHz}$. Im Weichteil bewegt sich der Klang bei etwa $v=1540\,\mathrm{m/s}$. Die Frequenz wird $2{,}0\,\mathrm{MHz}=2{,}0\cdot10^6\,\mathrm{Hz}$ konvertiert und $\lambda=\dfrac{v}{f}=\dfrac{1540}{2{,}0\cdot10^6}=7{,}7\cdot10^{-4}\,\mathrm{m}=0{,}77\,\mathrm{mm}$ berechnet. Die Wellenlänge gibt die Größe der kleinsten Details an, die das Bild unterscheiden kann. Aus diesem Grund gibt eine höhere Frequenz ein detaillierteres Bild.
:::

## Überlagerung, Phase und Interferenz

:::teorema{#interferenza titolo="Summe der Störungen in einem linearen Medium"}
Wenn zwei Wellen am gleichen Punkt aufeinandertreffen, ist die resultierende Verschiebung die Summe der beiden Verschiebungen. Dies ist das **Überlagerungsprinzip**. Nach dem Treffen bleibt jede Welle unverändert, als wäre die andere nicht da gewesen. Die Wirkung der Summe wird **Interferenz** genannt.

Für zwei harmonische Wellen derselben Frequenz hängt das Ergebnis von der **Phasendifferenz** $\Delta\varphi$ ab, d.h. davon, wie weit eine Welle relativ zur anderen verschoben wird. Die resultierende Amplitude $A_R$ wird durch folgende Angaben gegeben:
$$
A_R^2=A_1^2+A_2^2+2A_1A_2\cos\Delta\varphi.
$$
Die beiden Extremfälle sind wie folgt.

- **Konstruktive Interferenz.** Die Wellen befinden sich in Phase ($\Delta\varphi=0$): Die Wappen eines der beiden Kämme stimmen mit den Kämmen des anderen überein. Die Amplitude hinzufügen, $A_R=A_1+A_2$.
- **Zerstörungsstörung.** Die Wellen befinden sich in Antiphase ($\Delta\varphi=\pi$): Die Kamme eines Kamms stimmen mit den Trogs des anderen überein. Die Amplituden subtrahieren, $A_R=|A_1-A_2|$. Wenn die beiden Amplitude gleich sind, ist das Ergebnis Null.

Für Zwischenwerte wird die Formel verwendet. Bei gleichen Amplituden $A$ und $\Delta\varphi=\dfrac{\pi}{2}$ beträgt der Kosinus Null und $A_R=\sqrt{A^2+A^2}=\sqrt2\,A$.

![Summe von zwei Synusoiden gleicher Amplitude für drei Phasenunterschiede: Null, Pi und Pi.](/figure/fisica-semestre-filtro/onde-meccaniche/interference-it.svg)

Der Phasenunterschied entsteht oft aus einem Gangunterschied. Zwei identische Quellen, vibrieren in Phase, emittieren Wellen, die einen Punkt erreichen, nachdem sie verschiedene Entfernungen zurückgelegt haben. Wenn $\Delta\ell$ der Unterschied zwischen den beiden Entfernungen ist, halten zwei Regeln.

- Wenn $\Delta\ell$ ein ganzes Vielfaches der Wellenlänge ist ($0$, $\lambda$, $2\lambda$,...) kommen die Wellen in Phase an und Interferenzen sind konstruktiv.
- Wenn $\Delta\ell$ ein ungerades Vielfaches einer halben Wellenlänge ist ($\dfrac{\lambda}{2}$, $\dfrac{3\lambda}{2}$,...) kommen die Wellen in Antiphase an und Interferenzen sind destruktiv.

Die Interferenz wird nur beobachtet, wenn die beiden Quellen **kohärent** sind, d.h. wenn ihre Phasendifferenz über die Zeit konstant bleibt. Zwei unabhängige Quellen, wie etwa zwei Personen, die sprechen, sind nicht kohärent. In diesem Fall fügen die Intensitäten der beiden Wellen hinzu und nicht die Amplitude.
:::

:::osservazione{titolo="Knoten einer stehenden Welle"}
Zwei identische Wellen, die in entgegengesetzte Richtungen verkehren, wie eine Welle auf einer Schnur und ihre Reflexion am festen Ende, überlagern und bilden eine **stehende Welle**, $y=2A\cos(kx)\cos(\omega t)$. In einer stehenden Welle geht die Form nicht voran. Einige Punkte, genannt **nodes**, bleiben immer in Ruhe. Zwischen zwei Knoten befinden sich die Punkte, die mit maximaler Amplitude oszillieren, genannt **antinodes**. Zwei aufeinander folgende Knoten sind eine halbe Wellenlänge voneinander entfernt. Das passiert in den Saiten einer Gitarre.
:::

## Energie, Leistung und räumliche Verteilung

:::definizione{#intensita titolo="Von der Energieübertragung zur Intensität"}
Eine Welle trägt Energie. Die **Leistung** $P$ der Welle ist die Energie, die eine Oberfläche in einer Sekunde, $P=\dfrac{\Delta E}{\Delta t}$, durchquert und in Watt gemessen wird. Die **Intensität** $I$ ist die Kraft, die eine Fläche senkrecht zur Ausbreitungsrichtung durchquert, geteilt durch die Fläche $S$ der Oberfläche:
$$
I=\dfrac{P}{S}.
$$
Die Intensität wird im $\mathrm{W/m^2}$ gemessen. Die gleiche Kraft konzentriert sich auf eine kleinere Fläche gibt eine größere Intensität. Ein Ultraschallstrahl mit einer Leistung von $0{,}10\,\mathrm{W}$ auf einer Fläche von $2{,}0\,\mathrm{cm^2}=2{,}0\cdot10^{-4}\,\mathrm{m^2}$ hat eine Intensität von $\dfrac{0{,}10}{2{,}0\cdot10^{-4}}=500\,\mathrm{W/m^2}$.

Für eine harmonische Welle auf einer Schnur ist die mittlere Leistung:
$$
P_{\mathrm m}=\dfrac12\mu_\ell v\omega^2A^2.
$$
Das wichtige Ergebnis ist, dass die Kraft und damit die Intensität proportional zum Quadrat der Amplitude ist. Das gilt für alle Wellen. Eine Welle mit doppelter Amplitude trägt viermal so viel Energie. Für die gleiche Amplitude ist die Kraft auch proportional zum Quadrat der Frequenz.
:::

:::teorema{#inverso-quadrato titolo="Kugelförmige Ausbreitung ohne Absorption"}
Eine kleine Quelle, die in alle Richtungen gleichmäßig ausstrahlt, erzeugt eine kugelförmige Welle. In der Entfernung $r$ von der Quelle ist die Leistung $P$ über eine Fläche von $4\pi r^2$ verteilt. Wenn das Medium keine Energie absorbiert, ist die Intensität:
$$
I(r)=\dfrac{P}{4\pi r^2},\qquad
\dfrac{I_2}{I_1}=\left(\dfrac{r_1}{r_2}\right)^2.
$$
Das ist das **inverse-square-Gesetz**. Bei doppelter Entfernung ist die Fläche der Kugel viermal größer, so dass die Intensität ein Viertel ist. Bei drei Mal die Entfernung ist es ein neunter. Die Gesamtleistung ist gleich: sie ist über eine größere Oberfläche verteilt. Da die Intensität proportional zum Quadrat der Amplitude ist, sinkt die Amplitude als $\dfrac1r$.

![Relative Intensität in Abhängigkeit von der relativen Entfernung einer idealen sphärischen Quelle.](/figure/fisica-semestre-filtro/onde-meccaniche/spreading-it.svg)

Das Gesetz hält für eine Quelle klein im Vergleich zu der Entfernung, die in alle Richtungen, in einem Medium, das nicht absorbiert. Ein schmaler Strahl, wie der einer Ultraschallsonde, breitet sich nicht über eine Kugel aus, so dass seine Intensität mit Abstand langsamer abnimmt. In einem absorbierenden Medium, wie Gewebe, nimmt die Intensität schneller ab und die absorbierte Energie erwärmt das Medium.
:::

## Schall, Druck und Echo

:::definizione{#suono titolo="Schallausbreitung in materiellen Medien"}
**Sound** ist eine Längswelle, die sich in einem Gas, einer Flüssigkeit oder einem Feststoff ausbreitet. In der Luft wechseln sich Bereiche mit etwas höherem Druck (Verdichtungen) und solche mit etwas geringerem Druck (Verdünnungen) ab. Der Unterschied zwischen dem Druck an einem Punkt und dem normalen Druck wird als **akustischer Druck** $p'$ bezeichnet. Die Druckänderung ist bei Verdichtungen positiv und bei Verdünnungen negativ. Ihr Betrag ist gegenüber dem atmosphärischen Druck sehr klein. Die Schallgeschwindigkeit in einer Flüssigkeit ist:
$$
v=\sqrt{\dfrac{B}{\rho}},
$$
In der Formel $\rho$ ist die Dichte und $B$ ist der **bulk Modul**, der misst, wie sehr das Medium der Kompression widersteht. Der Sound ist in Medien, die schwer zu komprimieren sind, schneller. Aus diesem Grund ist es schneller in Flüssigkeiten und Feststoffen als in Gasen, obwohl sie dichter sind.

| Mittel | Schallgeschwindigkeit |
| --- | --- |
| Luft bei $20\,^\circ\mathrm{C}$ | $343\,\mathrm{m/s}$ |
| Wasser | etwa $1480\,\mathrm{m/s}$ |
| Weichgewebe | etwa $1540\,\mathrm{m/s}$ |

In der Luft steigt die Geschwindigkeit mit der Temperatur.

In einer Schallwelle schwingt jedes Luftteilchen hin und her entlang der Ausbreitungsrichtung. Bei einer Verschiebung der Partikel von $\xi=A\cos(kx-\omega t)$ ist der Schalldruck:
$$
p'=-B\dfrac{\partial\xi}{\partial x}
=BkA\sin(kx-\omega t).
$$
Die Verschiebung ist ein Kosinus und der Druck ist ein Sinus, so dass die beiden um ein Viertel einer Wellenlänge verschoben werden. Der Druck ist am größten an den Punkten, wo die Verschiebung Null ist. Der Grund ist, dass die Luft dort komprimiert wird, wo die Teilchen auf beiden Seiten näher gekommen sind, und an diesem Punkt hat sich das zentrale Teilchen nicht bewegt.

![Normalisierte Verschiebung und Druck auf einen Moment: Die maximalen Druckwerte entsprechen nicht denen der Verschiebung.](/figure/fisica-semestre-filtro/onde-meccaniche/sound-phase-it.svg)

Die physikalischen Eigenschaften des Klangs entsprechen dem, was wahrgenommen wird.

- **Frequenz** bestimmt die Ganghöhe des Klangs. Ein Hochfrequenz-Sound ist hoch-gepfiffen, ein Niederfrequenz-Sound ist niedrig-gepfiffen.
- Die **Intensität** bestimmt das Volumen. Die Empfindung hängt auch von der Frequenz ab, da das Ohr zwischen 1000 und 4000 Hz am empfindlichsten ist.

Das menschliche Ohr nimmt Frequenzgeräusche zwischen etwa $20\,\mathrm{Hz}$ und $20\,\mathrm{kHz}$ wahr. Unter $20\,\mathrm{Hz}$ spricht man von **Infraschall**und über $20\,\mathrm{kHz}$ von**ultraschall**.

Ein **echo** ist ein Klang, der nach einem Widerspiegelung durch ein Hindernis zur Quelle zurückkehrt. Der Schall bewegt die Entfernung $d$ zwischen Quelle und Hindernis zweimal, heraus und zurück, also $2d=v\,\Delta t$, wobei $\Delta t$ die Zeit zwischen Emission und Rückkehr ist:
$$
d=\dfrac{v\Delta t}{2}.
$$
Ultraschall-Scanning funktioniert so. Die Sonde sendet einen Ultraschallimpuls aus und misst, wie lange das Echo jeder Struktur dauert, um zurückzukommen. Mit $v=1540\,\mathrm{m/s}$ kommt ein Echo, das nach $\Delta t=40\,\mu\mathrm{s}=40\cdot10^{-6}\,\mathrm{s}$ zurückkehrt, aus einer Tiefe von $d=\dfrac{1540\cdot40\cdot10^{-6}}{2}=0{,}0308\,\mathrm{m}=30{,}8\,\mathrm{mm}$.

![Hin- und Rückweg zwischen Transmitter und Reflektor mit zwei getrennten Impulsen in der Zeit.](/figure/fisica-semestre-filtro/onde-meccaniche/echo-it.svg)
:::

## Schallpegel und logarithmische Skala

:::definizione{#decibel titolo="Schallintensitätspegel"}
Das Ohr nimmt sehr unterschiedliche Intensitäten wahr. Der leiseste hörbare Klang hat eine Intensität von etwa $10^{-12}\,\mathrm{W/m^2}$ und der Schmerz verursacht etwa $1\,\mathrm{W/m^2}$, eine Million mal größer. Um solche unterschiedlichen Werte mit bequemen Zahlen auszudrücken, wird eine logarithmische Skala verwendet, die **Schallintensitätspegel**$L_I$, gemessen in**Dezibel** (dB):
$$
L_I=10\log_{10}\left(\dfrac{I}{I_0}\right)\,\mathrm{dB},
\qquad I_0=10^{-12}\,\mathrm{W/m^2}.
$$
Die Bezugsintensität $I_0$ ist die des schwächsten hörbaren Klanges. Ein Sound mit $I=I_0$ hat Level $10\log_{10}1=0\,\mathrm{dB}$, also bedeutet $0\,\mathrm{dB}$ nicht, dass es keinen Sound gibt. Ein Sound mit $I=10^{-6}\,\mathrm{W/m^2}$, wie ein Gespräch, hat Ebene $10\log_{10}\dfrac{10^{-6}}{10^{-12}}=10\cdot6=60\,\mathrm{dB}$. Schmerzen erscheinen bei etwa $120\,\mathrm{dB}$.

![Gleichartige Ebenenerhöhungen entsprechen gleichen Multiplikationsfaktoren der Intensität.](/figure/fisica-semestre-filtro/onde-meccaniche/decibels-it.svg)

Die Intensität wird aus dem Level mit der inversen Formel gewonnen. Schreiben $\ell$ für die Anzahl der Dezibel:
$$
I=I_0\,10^{\dfrac{\ell}{10}},\qquad
\Delta\ell=10\log_{10}\left(\dfrac{I_2}{I_1}\right).
$$
Die zweite Formel gibt den Unterschied in der Ebene zwischen zwei Klängen. Auf einer logarithmischen Skala entspricht eine Multiplikation der Intensität einer Ergänzung des Levels.

- Eine Intensität 10 mal größer gibt $10\log_{10}10=10\,\mathrm{dB}$ mehr. Eine Intensität 100 mal größer gibt $20\,\mathrm{dB}$ mehr.
- Die doppelte Intensität gibt $10\log_{10}2\simeq3\,\mathrm{dB}$ mehr.
- Die Verdoppelung der Entfernung von einer sphärischen Quelle macht die Intensität ein Viertel, und die Ebene sinkt um $10\log_{10}4\simeq6\,\mathrm{dB}$.

Die Ebenen von zwei Quellen nicht addieren. Die Intensitäten addieren sich. Zwei Instrumente, die jeweils $60\,\mathrm{dB}$ produzieren, geben zusammen die doppelte Intensität, also ein Level von $60+3=63\,\mathrm{dB}$ und nicht $120\,\mathrm{dB}$.

Die Intensität einer Schallwelle ist proportional zum Quadrat des Schalldrucks, $I=\dfrac{p_{\mathrm{rms}}^2}{\rho v}$, wobei $p_{\mathrm{rms}}=\dfrac{p_{\max}}{\sqrt2}$ der effektive (wurzelmittel-quadrierte) Wert des Drucks ist. Wenn zwei Drücke verglichen werden, erscheint der Faktor 20 daher in der Pegelformel anstelle von 10: $\Delta\ell=20\log_{10}\left(\dfrac{p_{\mathrm{rms},2}}{p_{\mathrm{rms},1}}\right)$. Ein Schalldruck 10 mal größer entspricht $20\,\mathrm{dB}$ mehr.
:::

## Doppler-Effekt und Rolle des Mediums

:::osservazione{#doppler titolo="Die auftreffenden Wellenfronten zählen"}
Der **Doppler-Effekt** ist die Veränderung der wahrgenommenen Frequenz, wenn sich die Quelle des Klangs und der Hörer relativ zueinander bewegen. Eine Krankenwagen-Sirene klingt höher gepflückt, während sie sich nähert und niedriger gepflückt, während sie zurückgeht. Die allgemeine Regel ist, dass die wahrgenommene Frequenz steigt, wenn Quelle und Beobachter nähern und sinkt, wenn sie auseinander bewegen.

Betrachten wir zunächst einen Beobachter, der sich mit Geschwindigkeit $u$ auf eine stationäre Quelle zubewegt. Die Wellenkamme sind $\lambda=\dfrac vf$ voneinander getrennt und fahren mit Geschwindigkeit $v$. Der Beobachter bewegt sich zu ihnen, so trifft sie mit Geschwindigkeit $v+u$ und empfängt mehr von ihnen jede Sekunde:
$$
f_{\mathrm{oss}}=f\dfrac{v+u}{v}.
$$
Wenn der Beobachter sich entfernt, wird $v-u$ verwendet und die Frequenz sinkt. Die Schallgeschwindigkeit in der Luft ist immer $v$.

Betrachten wir als nächstes eine Quelle, die sich mit Geschwindigkeit $u_s$ auf einen stationären Beobachter zubewegt. Zwischen der Emission von einem Kamm und der nächsten Periode $T$ geht, während der die Quelle um $u_sT$ vorankommt. Vor der Quelle sind die Wappen daher näher zusammen, das heißt, die Wellenlänge ist kürzer und die wahrgenommene Frequenz höher:
$$
\lambda_{\mathrm{front}}=(v-u_s)T,
\qquad f_{\mathrm{oss}}=f\dfrac{v}{v-u_s}.
$$
Hinter der Quelle sind die Wappen weiter auseinander, die Wellenlänge ist $(v+u_s)T$ und die wahrgenommene Frequenz ist $f\dfrac{v}{v+u_s}$. Ein Krankenwagen mit $1000\,\mathrm{Hz}$ Sirenen, der sich $30\,\mathrm{m/s}$ nähert, mit $v=343\,\mathrm{m/s}$ wird bei $1000\cdot\dfrac{343}{343-30}\simeq1096\,\mathrm{Hz}$ wahrgenommen. Nach dem Passieren wird es bei $1000\cdot\dfrac{343}{343+30}\simeq920\,\mathrm{Hz}$ wahrgenommen. Die Formeln für die beiden Fälle, die sich bewegenden Beobachter und die bewegte Quelle, sind unterschiedlich und liefern fast gleiche Ergebnisse, wenn die Geschwindigkeiten sind viel niedriger als die Geschwindigkeit des Klangs.

![Kreislinien, die in gleichen Abständen von einer vorrückenden Quelle ausgegeben werden: weiter vorne, weiter hinten.](/figure/fisica-semestre-filtro/onde-meccaniche/doppler-it.svg)

In der Medizin wird der Doppler-Effekt zur Messung der Blutgeschwindigkeit (**Doppler-Ultraschall**) verwendet. Die Sonde sendet Ultraschall, der durch Bewegen roter Blutkörperchen reflektiert wird und mit einer anderen Frequenz zur Sonde zurückkehrt. Der Effekt tritt zweimal auf: Die Zelle empfängt die Welle als bewegter Beobachter und sendet sie als bewegte Quelle zurück. Aus der Frequenzänderung berechnet das Instrument die Blutgeschwindigkeit. Nur der Teil der Geschwindigkeit entlang der Strahlrichtung wird gemessen, so dass ein Gefäß senkrecht zum Strahl keine Frequenzänderung ergibt.
:::
