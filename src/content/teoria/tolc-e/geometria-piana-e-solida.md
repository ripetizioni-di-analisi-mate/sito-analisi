---
titolo: "Geometria piana e solida"
sommario: "Angoli, triangoli, teorema di Pitagora, similitudine, poligoni, circonferenza e cerchio, perimetri e aree, superfici e volumi dei solidi."
---

## Segmenti e angoli

:::definizione{#segmenti-e-angoli titolo="Segmenti, angoli e loro misura"}
Un **segmento** è la parte di retta compresa tra due punti, detti estremi. Il segmento di estremi $A$ e $B$ si indica con $AB$, e la stessa scrittura indica la sua lunghezza. Il **punto medio** di un segmento è il punto che lo divide in due parti uguali.

Un **angolo** è la parte di piano compresa tra due semirette che partono dallo stesso punto, detto **vertice**. L'angolo di vertice $O$ i cui lati passano per i punti $A$ e $B$ si indica con $A\widehat{O}B$. L'ampiezza di un angolo si misura in **gradi**, indicati con il simbolo $^\circ$. L'angolo che corrisponde a un giro completo attorno al vertice misura $360^\circ$.

| Angolo | Ampiezza |
|---|---|
| giro | $360^\circ$ |
| piatto | $180^\circ$ |
| retto | $90^\circ$ |
| acuto | minore di $90^\circ$ |
| ottuso | compresa tra $90^\circ$ e $180^\circ$ |

Due rette che formano un angolo retto si dicono **perpendicolari**. Due angoli sono **complementari** se la somma delle loro ampiezze è $90^\circ$ e sono **supplementari** se la somma è $180^\circ$. Il complementare di un angolo di $28^\circ$ misura $90^\circ - 28^\circ = 62^\circ$, il suo supplementare misura $180^\circ - 28^\circ = 152^\circ$.

In un diagramma a torta l'angolo giro rappresenta il totale, quindi una voce che vale il $25\%$ del totale occupa un angolo di $0{,}25 \cdot 360^\circ = 90^\circ$.
:::

:::teorema{#angoli-tra-rette titolo="Angoli opposti al vertice e rette parallele"}
Due rette che si incontrano in un punto formano quattro angoli. Due di essi che si trovano uno di fronte all'altro si dicono **opposti al vertice** e hanno la stessa ampiezza, perché sono supplementari dello stesso angolo.

Due rette del piano sono **parallele** quando non hanno punti in comune. Una retta che le incontra entrambe si chiama **trasversale** e forma con esse otto angoli. Le due parallele hanno la stessa direzione, quindi formano con la trasversale angoli uguali.

- Gli angoli **corrispondenti**, che occupano la stessa posizione rispetto alle due parallele, sono uguali.
- Gli angoli **alterni interni**, compresi tra le parallele e situati da parti opposte della trasversale, sono uguali.
- Gli angoli **coniugati interni**, compresi tra le parallele e situati dalla stessa parte della trasversale, sono supplementari.

Se uno degli otto angoli misura $58^\circ$, i quattro angoli acuti misurano $58^\circ$ e i quattro angoli ottusi misurano $180^\circ - 58^\circ = 122^\circ$.
:::

::grafico{assi=0 uguale=1 linee="-3,0 4.4,0;-3,2 4.4,2;-0.79,-1.27 2.07,3.31;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.43 0.37,0.47 0.32,0.51;1.85,2 1.85,2.07 1.83,2.13 1.82,2.2 1.79,2.26 1.76,2.32 1.72,2.37 1.67,2.43 1.62,2.47 1.57,2.51;0.65,2 0.65,1.93 0.66,1.87 0.68,1.8 0.71,1.74 0.74,1.68 0.78,1.63 0.83,1.57 0.88,1.53 0.93,1.49;1.01,1.62 1.05,1.6 1.1,1.58 1.14,1.56 1.19,1.55 1.24,1.55 1.29,1.55 1.33,1.56 1.38,1.57 1.42,1.59 1.47,1.61 1.51,1.63 1.55,1.66 1.58,1.69 1.61,1.73 1.64,1.77 1.66,1.81 1.68,1.86 1.69,1.9 1.7,1.95 1.7,2" etichette="0.72,0.22,58°;1.97,2.22,58°;-0.2,1.55,58°;1.7,1.35,122°;4.55,-0.1,r;4.55,1.9,s;2.22,3.31,t" xmin=-3.4 xmax=5.2 ymin=-1.6 ymax=3.7 legenda=0 titolo="Due rette parallele $r$ e $s$ tagliate da una trasversale $t$: i quattro angoli acuti misurano $58^\circ$ e i quattro angoli ottusi misurano $122^\circ$"}

## Triangoli

:::definizione{#classificazione-triangoli titolo="Classificazione dei triangoli"}
Un **triangolo** è la figura piana delimitata da tre segmenti, i **lati**, che uniscono a due a due tre punti non allineati, i **vertici**. Rispetto ai lati un triangolo è

- **equilatero** se ha i tre lati uguali;
- **isoscele** se ha due lati uguali. Il terzo lato si chiama **base** e i due angoli che hanno la base come lato, detti angoli alla base, sono uguali;
- **scaleno** se ha i tre lati diversi.

Rispetto agli angoli un triangolo è **acutangolo** se ha tre angoli acuti, **rettangolo** se ha un angolo retto, **ottusangolo** se ha un angolo ottuso.

L'**altezza** relativa a un lato è il segmento che parte dal vertice opposto ed è perpendicolare al lato o al suo prolungamento. In un triangolo isoscele l'altezza relativa alla base passa per il punto medio della base, quindi divide il triangolo in due triangoli rettangoli uguali.

In ogni triangolo ciascun lato è minore della somma degli altri due. Tre segmenti lunghi $3$, $4$ e $9$ non sono i lati di un triangolo, perché $9 > 3 + 4$.
:::

:::teorema{#somma-angoli-triangolo titolo="Somma degli angoli interni di un triangolo"}
La somma degli angoli interni di ogni triangolo è $180^\circ$. Indicando le ampiezze dei tre angoli con le lettere greche $\alpha$, $\beta$ e $\gamma$ (alfa, beta e gamma), si scrive
$$
\alpha + \beta + \gamma = 180^\circ.
$$
La proprietà si ottiene tracciando per un vertice la parallela al lato opposto. In quel vertice si formano tre angoli che compongono un angolo piatto: uno è un angolo del triangolo e gli altri due sono uguali ai due angoli rimanenti, perché sono alterni interni.

Noti due angoli, il terzo si ricava per differenza. Se $\alpha = 52^\circ$ e $\beta = 71^\circ$, allora $\gamma = 180^\circ - 52^\circ - 71^\circ = 57^\circ$. Dalla proprietà seguono tre fatti.

- In un triangolo equilatero i tre angoli sono uguali, quindi ciascuno misura $60^\circ$.
- In un triangolo rettangolo i due angoli acuti sono complementari.
- L'**angolo esterno** di un vertice è l'angolo compreso tra un lato e il prolungamento dell'altro lato che esce da quel vertice. È supplementare dell'angolo interno, quindi è uguale alla somma dei due angoli interni che non hanno quel vertice. Nell'esempio l'angolo esterno relativo a $\gamma$ misura $180^\circ - 57^\circ = 123^\circ$, cioè $52^\circ + 71^\circ$.
:::

:::teorema{#criteri-di-congruenza titolo="Criteri di congruenza"}
Due triangoli sono **congruenti** quando si possono sovrapporre punto per punto, e in questo caso hanno uguali i tre lati e i tre angoli. Due triangoli sono congruenti se hanno uguali

- due lati e l'angolo compreso tra essi (primo criterio);
- un lato e i due angoli che hanno quel lato in comune (secondo criterio);
- i tre lati (terzo criterio).

La diagonale di un rettangolo, cioè il segmento che unisce due vertici opposti, lo divide in due triangoli che hanno i tre lati uguali. I due triangoli sono congruenti per il terzo criterio, quindi l'area di ciascuno è la metà dell'area del rettangolo.
:::

:::teorema{#teorema-di-pitagora titolo="Teorema di Pitagora"}
In un triangolo rettangolo i due lati che formano l'angolo retto si chiamano **cateti** e il lato opposto all'angolo retto si chiama **ipotenusa**. L'ipotenusa è il lato maggiore. Indicando con $a$ e $b$ le lunghezze dei cateti e con $c$ la lunghezza dell'ipotenusa, vale
$$
a^2 + b^2 = c^2.
$$
La relazione permette di calcolare un lato quando sono noti gli altri due.

- Con cateti di $6$ e $8$ si ottiene $c^2 = 36 + 64 = 100$, quindi $c = \sqrt{100} = 10$.
- Con ipotenusa $26$ e un cateto $10$ si ottiene $b^2 = 26^2 - 10^2 = 676 - 100 = 576$, quindi $b = 24$.

Vale anche l'implicazione inversa: se i lati di un triangolo soddisfano $a^2 + b^2 = c^2$, il triangolo è rettangolo e l'angolo retto è opposto al lato $c$. Un triangolo con lati $20$, $21$ e $29$ è rettangolo, perché $400 + 441 = 841 = 29^2$.

Tre numeri interi che soddisfano la relazione formano una **terna pitagorica**. Le terne più frequenti sono $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ e $(7, 24, 25)$. Moltiplicando i tre numeri di una terna per uno stesso numero si ottiene un'altra terna: da $(3, 4, 5)$ si ottengono $(6, 8, 10)$ e $(9, 12, 15)$.
:::

:::teorema{#triangoli-notevoli titolo="Triangoli con angoli di 45°, 30° e 60°"}
La diagonale divide un quadrato di lato $l$ in due triangoli rettangoli isosceli, che hanno gli angoli acuti di $45^\circ$. Per il teorema di Pitagora la diagonale $d$ soddisfa $d^2 = l^2 + l^2 = 2l^2$, quindi
$$
d = l\sqrt{2}.
$$
L'altezza divide un triangolo equilatero di lato $l$ in due triangoli rettangoli con gli angoli acuti di $30^\circ$ e $60^\circ$. In ciascuno l'ipotenusa è $l$ e il cateto opposto all'angolo di $30^\circ$ è $\dfrac{l}{2}$. L'altezza $h$ soddisfa $h^2 = l^2 - \left(\dfrac{l}{2}\right)^2 = \dfrac{3}{4}\,l^2$, quindi
$$
h = \frac{l\sqrt{3}}{2}.
$$
In un triangolo rettangolo con angoli di $30^\circ$ e $60^\circ$ il cateto minore è perciò la metà dell'ipotenusa, e il cateto maggiore è il cateto minore moltiplicato per $\sqrt{3}$. Con ipotenusa $10$ i cateti misurano $5$ e $5\sqrt{3}$. Un quadrato di lato $7$ ha diagonale $7\sqrt{2}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 2.6,2.6;5,0 7,0 7,3.46" linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;0,0 2.6,2.6;5,0 9,0 7,3.46 5,0;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.42;5.6,0 5.6,0.06 5.59,0.12 5.57,0.19 5.55,0.24 5.52,0.3 5.49,0.35 5.45,0.4 5.4,0.45 5.35,0.49 5.3,0.52;6.62,2.81 6.68,2.78 6.74,2.76 6.81,2.74 6.87,2.73 6.93,2.72 7,2.71;2.35,0 2.35,0.25 2.6,0.25;6.75,0 6.75,0.25 7,0.25" segmenti="7,0,7,3.46" etichette="1.2,-0.45,1;2.75,1.2,1;0.55,1.4,√2;0.75,0.16,45°;5.9,-0.45,1;5.45,1.83,2;7.15,1.53,√3;5.72,0.2,60°;6.38,2.26,30°" xmin=-0.7 xmax=9.8 ymin=-0.8 ymax=4.1 legenda=0 titolo="A sinistra un quadrato di lato $1$: la diagonale misura $\sqrt{2}$. A destra un triangolo equilatero di lato $2$: l'altezza lo divide in due triangoli rettangoli con cateti $1$ e $\sqrt{3}$"}

## Similitudine e teorema di Talete

:::definizione{#triangoli-simili titolo="Triangoli simili"}
Due triangoli sono **simili** quando hanno gli angoli ordinatamente uguali. I lati opposti ad angoli uguali si dicono corrispondenti. In due triangoli simili il rapporto tra due lati corrispondenti è lo stesso per le tre coppie di lati e si chiama **rapporto di similitudine**, indicato con $k$.

Viceversa, due triangoli che hanno i lati in proporzione sono simili. Il triangolo con lati $2$, $3$ e $4$ e il triangolo con lati $5$, $7{,}5$ e $10$ sono simili, perché i tre rapporti sono uguali:
$$
\frac{5}{2} = \frac{7{,}5}{3} = \frac{10}{4} = 2{,}5.
$$
La somma degli angoli di un triangolo è $180^\circ$, quindi due triangoli che hanno due angoli uguali hanno uguale anche il terzo e sono simili. Con questo criterio si calcolano lunghezze che non si possono misurare direttamente. In uno stesso momento i raggi del sole formano con il suolo lo stesso angolo, quindi un palo verticale e un edificio formano con le loro ombre due triangoli rettangoli simili. Se un palo di $3\,\mathrm{m}$ ha un'ombra di $2\,\mathrm{m}$ e l'edificio ha un'ombra di $14\,\mathrm{m}$, l'altezza $x$ dell'edificio soddisfa la proporzione $x : 14 = 3 : 2$, da cui $x = \dfrac{3 \cdot 14}{2} = 21\,\mathrm{m}$.
:::

:::teorema{#teorema-di-talete titolo="Teorema di Talete"}
Tre o più rette parallele staccano su due trasversali segmenti proporzionali: il rapporto tra due segmenti di una trasversale è uguale al rapporto tra i segmenti corrispondenti dell'altra. Se le parallele incontrano la prima trasversale nei punti $A$, $B$, $C$ e la seconda nei punti $A'$, $B'$, $C'$, vale
$$
\frac{AB}{BC} = \frac{A'B'}{B'C'}.
$$
Con $AB = 2$, $BC = 3$ e $A'B' = 4$ si ottiene $\dfrac{2}{3} = \dfrac{4}{B'C'}$, quindi $B'C' = 6$.

Nel triangolo $ABC$ una retta parallela al lato $BC$ incontra il lato $AB$ in $D$ e il lato $AC$ in $E$. Il triangolo $ADE$ ha gli stessi angoli di $ABC$, perché gli angoli in $D$ e in $B$ sono corrispondenti, quindi i due triangoli sono simili:
$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}.
$$
Con $AD = 2$, $AB = 8$ e $BC = 12$ si ottiene $DE = \dfrac{2}{8} \cdot 12 = 3$.
:::

::grafico{assi=0 uguale=1 linee="-1.2,0 13,0;-1.2,2.94 13,2.94;-1.2,4.9 13,4.9;-0.13,-0.64 1.11,5.54;12.73,-0.34 2.79,5.24" punti="0.98,4.9,pieno;0.59,2.94,pieno;0,0,pieno;3.4,4.9,pieno;6.89,2.94,pieno;12.12,0,pieno" etichette="0.43,5.15,A;-0.01,3.19,B;-0.6,0.25,C;3.7,5.15,A′;7.19,3.19,B′;12.42,0.25,C′;0.98,3.82,2;0.49,1.37,3;5.39,3.97,4;9.75,1.52,6" xmin=-1.6 xmax=13.6 ymin=-1 ymax=5.9 legenda=0 titolo="Tre rette parallele tagliano due trasversali: i segmenti $AB = 2$ e $BC = 3$ sono in proporzione con i segmenti corrispondenti $A'B' = 4$ e $B'C' = 6$"}

:::attenzione
Nella similitudine tra $ADE$ e $ABC$ al lato $AD$ corrisponde l'intero lato $AB$. Con $AD = 2$ e $DB = 6$ il rapporto è $\dfrac{DE}{BC} = \dfrac{2}{8}$. Il rapporto $\dfrac{2}{6}$ è invece $\dfrac{AE}{EC}$, per il teorema di Talete.
:::

## Quadrilateri e poligoni regolari

:::definizione{#quadrilateri titolo="Quadrilateri"}
Un **poligono** è la figura piana delimitata da una linea spezzata chiusa, i cui segmenti sono i lati. Una **diagonale** è un segmento che unisce due vertici non consecutivi. Un **quadrilatero** è un poligono con quattro lati.

| Quadrilatero | Definizione | Proprietà |
|---|---|---|
| Trapezio | due lati paralleli, detti basi | l'altezza è la distanza tra le basi |
| Parallelogramma | lati opposti paralleli | lati opposti uguali, angoli opposti uguali, diagonali che si dividono a metà |
| Rettangolo | quattro angoli retti | diagonali uguali |
| Rombo | quattro lati uguali | diagonali perpendicolari |
| Quadrato | quattro angoli retti e quattro lati uguali | diagonali uguali e perpendicolari |

Rettangolo, rombo e quadrato sono parallelogrammi, quindi ne hanno tutte le proprietà. In un parallelogramma due angoli con un lato in comune sono coniugati interni rispetto a due lati paralleli, perciò sono supplementari. Se un angolo misura $70^\circ$, gli altri tre misurano $110^\circ$, $70^\circ$ e $110^\circ$.

Le diagonali di un rombo lo dividono in quattro triangoli rettangoli uguali, che hanno per cateti le due mezze diagonali e per ipotenusa il lato. Un rombo con diagonali $6$ e $8$ ha lato $\sqrt{3^2 + 4^2} = 5$.
:::

:::teorema{#somma-angoli-poligono titolo="Somma degli angoli interni di un poligono"}
Un poligono è **convesso** se tutti i suoi angoli interni sono minori di $180^\circ$. La somma degli angoli interni di un poligono convesso con $n$ lati è
$$
(n - 2) \cdot 180^\circ.
$$
Infatti le diagonali che escono da un vertice dividono il poligono in $n - 2$ triangoli, e la somma degli angoli di ciascun triangolo è $180^\circ$. Per un quadrilatero la somma è $2 \cdot 180^\circ = 360^\circ$, per un esagono è $4 \cdot 180^\circ = 720^\circ$.

Un **poligono regolare** ha tutti i lati uguali e tutti gli angoli uguali, quindi ciascun angolo interno si ottiene dividendo la somma per $n$. In un esagono regolare ciascun angolo misura $\dfrac{720^\circ}{6} = 120^\circ$.

In un poligono convesso la somma degli angoli esterni, uno per ogni vertice, è $360^\circ$ per qualunque numero di lati. In un poligono regolare ciascun angolo esterno misura perciò $\dfrac{360^\circ}{n}$. Questa relazione dà il numero dei lati quando è noto un angolo: un poligono regolare con angoli esterni di $40^\circ$ ha $\dfrac{360}{40} = 9$ lati.
:::

::grafico{assi=0 uguale=1 poligoni="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2" linee="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2 0,2.4" segmenti="0,2.4,-2.08,-1.2;0,2.4,0,-2.4;0,2.4,2.08,-1.2" etichette="-1.6,0.75,1;-0.75,-0.55,2;0.55,-0.55,3;1.4,0.75,4" xmin=-4.4 xmax=4.4 ymin=-2.8 ymax=2.9 legenda=0 titolo="Le diagonali uscenti da un vertice dividono l'esagono in $6 - 2 = 4$ triangoli, quindi la somma degli angoli interni è $4 \cdot 180^\circ = 720^\circ$"}

## Perimetri e aree

:::teorema{#aree-poligoni titolo="Perimetro e area dei poligoni"}
Il **perimetro** di un poligono è la somma delle lunghezze dei suoi lati. L'**area** misura l'estensione della superficie: un quadrato di lato $1\,\mathrm{cm}$ ha area $1\,\mathrm{cm}^2$, che si legge «un centimetro quadrato».

| Figura | Area | Esempio |
|---|---|---|
| Rettangolo di base $b$ e altezza $h$ | $b \cdot h$ | $7 \cdot 4 = 28$ |
| Quadrato di lato $l$ | $l^2$ | $5^2 = 25$ |
| Parallelogramma di base $b$ e altezza $h$ | $b \cdot h$ | $8 \cdot 5 = 40$ |
| Triangolo di base $b$ e altezza $h$ | $\dfrac{b \cdot h}{2}$ | $\dfrac{10 \cdot 6}{2} = 30$ |
| Rombo di diagonali $d_1$ e $d_2$ | $\dfrac{d_1 \cdot d_2}{2}$ | $\dfrac{8 \cdot 6}{2} = 24$ |
| Trapezio di basi $B$ e $b$ e altezza $h$ | $\dfrac{(B + b) \cdot h}{2}$ | $\dfrac{(9 + 5) \cdot 4}{2} = 28$ |

In tutte le formule l'altezza è perpendicolare alla base. Un parallelogramma ha la stessa area del rettangolo con la stessa base e la stessa altezza, perché il triangolo che sporge da un lato è uguale a quello che manca dall'altro. Una diagonale divide il parallelogramma in due triangoli uguali, quindi l'area di un triangolo è la metà del prodotto della base per l'altezza. In un triangolo rettangolo un cateto è la base e l'altro è l'altezza, perciò l'area è la metà del prodotto dei cateti.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.2,2.5 1.2,2.5;7,0 12.2,0 10.6,2.5 8,2.5" linee="0,0 4,0 5.2,2.5 1.2,2.5 0,0;7,0 12.2,0 10.6,2.5 8,2.5 7,0;1.2,0.25 1.45,0.25 1.45,0;8,0.25 8.25,0.25 8.25,0" segmenti="1.2,2.5,1.2,0;8,2.5,8,0" etichette="2.4,-0.5,b;1.35,1.15,h;9.5,-0.5,B;9.2,2.7,b;8.15,1.15,h" xmin=-0.6 xmax=12.8 ymin=-0.9 ymax=3.3 legenda=0 titolo="A sinistra un parallelogramma di base $b$ e altezza $h$, con area $b \cdot h$; a destra un trapezio di basi $B$ e $b$ e altezza $h$, con area $\dfrac{(B + b) \cdot h}{2}$"}

:::esempio{titolo="Area del triangolo equilatero e dell'esagono regolare"}
Un triangolo equilatero di lato $l$ ha altezza $\dfrac{l\sqrt{3}}{2}$, quindi la sua area è
$$
\frac{1}{2} \cdot l \cdot \frac{l\sqrt{3}}{2} = \frac{l^2\sqrt{3}}{4}.
$$
Per $l = 4$ l'area è $4\sqrt{3}$. Un esagono regolare è formato da sei triangoli equilateri con il lato uguale al suo, quindi un esagono regolare di lato $4$ ha area $6 \cdot 4\sqrt{3} = 24\sqrt{3}$.
:::

## Circonferenza e cerchio

:::definizione{#circonferenza-e-cerchio titolo="Circonferenza e cerchio"}
La **circonferenza** di centro $O$ e raggio $r$ è l'insieme dei punti del piano che hanno distanza $r$ dal punto $O$. Il **cerchio** è la parte di piano delimitata dalla circonferenza. Una **corda** è un segmento con gli estremi sulla circonferenza. Una corda che passa per il centro è un **diametro** ed è lunga $2r$. Un **arco** è la parte di circonferenza compresa tra due suoi punti.

Il rapporto tra la lunghezza di una circonferenza e il suo diametro è lo stesso per tutte le circonferenze. Questo numero si indica con la lettera greca $\pi$ (pi greco) ed è irrazionale: $\pi = 3{,}14159\dots$ Nei calcoli numerici si usa il valore approssimato $\pi \approx 3{,}14$, dove il simbolo $\approx$ si legge «circa uguale a». La lunghezza $C$ della circonferenza e l'area $A$ del cerchio sono
$$
C = 2\pi r, \qquad A = \pi r^2.
$$
Per $r = 4\,\mathrm{cm}$ si ottiene $C = 8\pi \approx 25{,}12\,\mathrm{cm}$ e $A = 16\pi \approx 50{,}24\,\mathrm{cm}^2$.

La regione compresa tra due circonferenze con lo stesso centro e raggi $R > r$ si chiama **corona circolare**. La sua area si calcola per differenza tra le aree dei due cerchi: con $R = 5$ e $r = 3$ è $25\pi - 9\pi = 16\pi$.
:::

:::teorema{#arco-e-settore titolo="Lunghezza di un arco e area di un settore"}
Un **angolo al centro** è un angolo che ha il vertice nel centro della circonferenza. Il **settore circolare** è la parte di cerchio compresa tra i due raggi che formano l'angolo. La lunghezza dell'arco e l'area del settore sono direttamente proporzionali all'ampiezza $\alpha$ dell'angolo al centro, e all'angolo giro corrispondono l'intera circonferenza e l'intero cerchio. Quindi
$$
\text{arco} = \frac{\alpha}{360^\circ} \cdot 2\pi r, \qquad \text{settore} = \frac{\alpha}{360^\circ} \cdot \pi r^2.
$$
Con $r = 6$ e $\alpha = 60^\circ$ la frazione è $\dfrac{60}{360} = \dfrac{1}{6}$. L'arco è lungo $\dfrac{1}{6} \cdot 12\pi = 2\pi$ e il settore ha area $\dfrac{1}{6} \cdot 36\pi = 6\pi$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 5.98,0.52 5.91,1.04 5.8,1.55 5.64,2.05 5.44,2.54 5.2,3 4.91,3.44 4.6,3.86 4.24,4.24 3.86,4.6 3.44,4.91 3,5.2" linee="6,0 5.99,0.42 5.94,0.84 5.87,1.25 5.77,1.65 5.64,2.05 5.48,2.44 5.3,2.82 5.09,3.18 4.85,3.53 4.6,3.86 4.32,4.17 4.01,4.46 3.69,4.73 3.36,4.97 3,5.2 2.63,5.39 2.25,5.56 1.85,5.71 1.45,5.82 1.04,5.91 0.63,5.97 0.21,6 -0.21,6 -0.63,5.97 -1.04,5.91 -1.45,5.82 -1.85,5.71 -2.25,5.56 -2.63,5.39 -3,5.2 -3.36,4.97 -3.69,4.73 -4.01,4.46 -4.32,4.17 -4.6,3.86 -4.85,3.53 -5.09,3.18 -5.3,2.82 -5.48,2.44 -5.64,2.05 -5.77,1.65 -5.87,1.25 -5.94,0.84 -5.99,0.42 -6,0 -5.99,-0.42 -5.94,-0.84 -5.87,-1.25 -5.77,-1.65 -5.64,-2.05 -5.48,-2.44 -5.3,-2.82 -5.09,-3.18 -4.85,-3.53 -4.6,-3.86 -4.32,-4.17 -4.01,-4.46 -3.69,-4.73 -3.36,-4.97 -3,-5.2 -2.63,-5.39 -2.25,-5.56 -1.85,-5.71 -1.45,-5.82 -1.04,-5.91 -0.63,-5.97 -0.21,-6 0.21,-6 0.63,-5.97 1.04,-5.91 1.45,-5.82 1.85,-5.71 2.25,-5.56 2.63,-5.39 3,-5.2 3.36,-4.97 3.69,-4.73 4.01,-4.46 4.32,-4.17 4.6,-3.86 4.85,-3.53 5.09,-3.18 5.3,-2.82 5.48,-2.44 5.64,-2.05 5.77,-1.65 5.87,-1.25 5.94,-0.84 5.99,-0.42 6,0;0,0 6,0;0,0 3,5.2;1.3,0 1.29,0.14 1.27,0.27 1.24,0.4 1.19,0.53 1.13,0.65 1.05,0.76 0.97,0.87 0.87,0.97 0.76,1.05 0.65,1.13" punti="0,0,pieno" etichette="-0.75,-0.75,O;2.8,-0.75,6;1.6,0.55,60°;5.6,3.4,arco" xmin=-10.5 xmax=10.5 ymin=-6.9 ymax=6.9 legenda=0 titolo="Con raggio $6$ e angolo al centro di $60^\circ$ il settore colorato è $\dfrac{1}{6}$ del cerchio e l'arco che lo delimita è $\dfrac{1}{6}$ della circonferenza"}

:::teorema{#angoli-al-centro-e-alla-circonferenza titolo="Angoli al centro e alla circonferenza"}
Un **angolo alla circonferenza** ha il vertice su un punto della circonferenza e i lati che la incontrano in altri due punti. L'arco compreso tra questi due punti è l'arco su cui l'angolo *insiste*. Un angolo alla circonferenza è la metà dell'angolo al centro che insiste sullo stesso arco. Se l'angolo al centro misura $100^\circ$, l'angolo alla circonferenza misura $50^\circ$.

- Gli angoli alla circonferenza che insistono sullo stesso arco sono uguali, perché sono la metà dello stesso angolo al centro.
- Un angolo alla circonferenza che insiste su una semicirconferenza è retto, perché l'angolo al centro corrispondente è piatto. Un triangolo che ha per lato un diametro e il terzo vertice sulla circonferenza è quindi rettangolo, e il diametro è la sua ipotenusa.
:::

::grafico{assi=0 uguale=1 linee="3,0 2.99,0.21 2.97,0.42 2.93,0.62 2.88,0.83 2.82,1.03 2.74,1.22 2.65,1.41 2.54,1.59 2.43,1.76 2.3,1.93 2.16,2.08 2.01,2.23 1.85,2.36 1.68,2.49 1.5,2.6 1.32,2.7 1.12,2.78 0.93,2.85 0.73,2.91 0.52,2.95 0.31,2.98 0.1,3 -0.1,3 -0.31,2.98 -0.52,2.95 -0.73,2.91 -0.93,2.85 -1.12,2.78 -1.32,2.7 -1.5,2.6 -1.68,2.49 -1.85,2.36 -2.01,2.23 -2.16,2.08 -2.3,1.93 -2.43,1.76 -2.54,1.59 -2.65,1.41 -2.74,1.22 -2.82,1.03 -2.88,0.83 -2.93,0.62 -2.97,0.42 -2.99,0.21 -3,0 -2.99,-0.21 -2.97,-0.42 -2.93,-0.62 -2.88,-0.83 -2.82,-1.03 -2.74,-1.22 -2.65,-1.41 -2.54,-1.59 -2.43,-1.76 -2.3,-1.93 -2.16,-2.08 -2.01,-2.23 -1.85,-2.36 -1.68,-2.49 -1.5,-2.6 -1.32,-2.7 -1.12,-2.78 -0.93,-2.85 -0.73,-2.91 -0.52,-2.95 -0.31,-2.98 -0.1,-3 0.1,-3 0.31,-2.98 0.52,-2.95 0.73,-2.91 0.93,-2.85 1.12,-2.78 1.32,-2.7 1.5,-2.6 1.68,-2.49 1.85,-2.36 2.01,-2.23 2.16,-2.08 2.3,-1.93 2.43,-1.76 2.54,-1.59 2.65,-1.41 2.74,-1.22 2.82,-1.03 2.88,-0.83 2.93,-0.62 2.97,-0.42 2.99,-0.21 3,0;2.6,-1.5 0,0 1.03,2.82;2.6,-1.5 -2.82,-1.03 1.03,2.82;0.48,-0.27 0.5,-0.22 0.52,-0.17 0.54,-0.11 0.55,-0.05 0.55,0.01 0.55,0.07 0.53,0.13 0.52,0.19 0.49,0.24 0.46,0.3 0.43,0.34 0.39,0.39 0.34,0.43 0.3,0.46 0.24,0.49 0.19,0.52;-1.92,-1.1 -1.92,-1.01 -1.93,-0.91 -1.94,-0.81 -1.97,-0.72 -2.01,-0.63 -2.06,-0.54 -2.12,-0.46 -2.18,-0.39" punti="0,0,pieno;2.6,-1.5,pieno;1.03,2.82,pieno;-2.82,-1.03,pieno" etichette="-0.45,-0.55,O;2.8,-1.85,A;1.13,3.07,B;-3.37,-1.23,C;0.7,0.25,100°;-1.72,-0.73,50°" xmin=-5 xmax=5.2 ymin=-3.6 ymax=3.6 legenda=0 titolo="L'angolo al centro $A\widehat{O}B$ misura $100^\circ$; l'angolo alla circonferenza $A\widehat{C}B$ insiste sullo stesso arco $AB$ e misura $50^\circ$"}

## Solidi

:::definizione{#prismi titolo="Cubo, parallelepipedo e prisma"}
Un **prisma retto** è il solido delimitato da due poligoni uguali e paralleli, le **basi**, e da tanti rettangoli quanti sono i lati della base, le **facce laterali**. La distanza tra le basi è l'**altezza**. I lati delle facce si chiamano **spigoli**. Il **parallelepipedo rettangolo** è il prisma retto che ha per base un rettangolo: ha sei facce rettangolari e tre dimensioni $a$, $b$ e $c$. Il **cubo** è il parallelepipedo con le tre dimensioni uguali, quindi ha per facce sei quadrati.

Il **volume** misura lo spazio occupato da un solido: un cubo di spigolo $1\,\mathrm{cm}$ ha volume $1\,\mathrm{cm}^3$, che si legge «un centimetro cubo». La **superficie laterale** $S_l$ è la somma delle aree delle facce laterali, la **superficie totale** $S_t$ comprende anche le due basi. Indicando con $A_b$ l'area di base, con $p$ il perimetro di base e con $h$ l'altezza, per ogni prisma retto vale
$$
V = A_b \cdot h, \qquad S_l = p \cdot h, \qquad S_t = S_l + 2A_b.
$$
Il prisma si divide in strati alti una unità e ogni strato contiene tanti cubi unitari quante sono le unità di area della base, quindi il volume è $A_b \cdot h$. Le facce laterali, messe una accanto all'altra, formano un rettangolo di base $p$ e altezza $h$.

- Un parallelepipedo con dimensioni $2$, $3$ e $6$ ha volume $2 \cdot 3 \cdot 6 = 36$ e superficie totale $2 \cdot (2 \cdot 3 + 2 \cdot 6 + 3 \cdot 6) = 72$.
- Un cubo di spigolo $l$ ha volume $l^3$ e superficie totale $6l^2$. Per $l = 3$ si ottengono $27$ e $54$.
- Un prisma alto $10$ che ha per base un triangolo rettangolo con cateti $3$ e $4$ ha area di base $6$ e volume $6 \cdot 10 = 60$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Diagonale del parallelepipedo e del cubo"}
La diagonale di un parallelepipedo rettangolo è il segmento che unisce due vertici che non appartengono a una stessa faccia. Per un parallelepipedo di dimensioni $a$, $b$ e $c$ la sua lunghezza è
$$
d = \sqrt{a^2 + b^2 + c^2}.
$$
La formula si ottiene applicando due volte il teorema di Pitagora. La diagonale $e$ della base soddisfa $e^2 = a^2 + b^2$, e insieme allo spigolo verticale $c$ forma i cateti di un triangolo rettangolo con ipotenusa $d$, quindi $d^2 = e^2 + c^2$. Con dimensioni $6$, $3$ e $2$ si ottiene $d = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$. In un cubo di spigolo $l$ la diagonale è $\sqrt{3l^2} = l\sqrt{3}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 7.7,1.2 7.7,3.2" linee="0,0 6,0 6,2 0,2 0,0;0,2 1.7,3.2 7.7,3.2 6,2;6,0 7.7,1.2 7.7,3.2;0,0 7.7,3.2" segmenti="0,0,1.7,1.2;1.7,1.2,7.7,1.2;1.7,1.2,1.7,3.2;0,0,7.7,1.2" etichette="2.9,-0.5,6;7.05,0.25,3;7.85,2.05,2;3.3,1.65,d;4.6,0.35,e" xmin=-0.7 xmax=8.6 ymin=-0.8 ymax=3.8 legenda=0 titolo="Parallelepipedo rettangolo di dimensioni $6$, $3$ e $2$: la diagonale $e$ della base e lo spigolo verticale sono i cateti di un triangolo rettangolo che ha per ipotenusa la diagonale $d$"}

:::definizione{#cilindro titolo="Cilindro"}
Il **cilindro** è il solido che si ottiene facendo ruotare un rettangolo attorno a un suo lato. Ha per basi due cerchi uguali di raggio $r$, e la distanza tra le basi è l'altezza $h$. Come per il prisma, il volume è il prodotto dell'area di base per l'altezza:
$$
V = \pi r^2 h, \qquad S_l = 2\pi r h, \qquad S_t = 2\pi r h + 2\pi r^2.
$$
La superficie laterale, tagliata lungo un segmento verticale e distesa su un piano, è un rettangolo che ha per base la circonferenza di base $2\pi r$ e per altezza $h$. Un cilindro con $r = 3$ e $h = 5$ ha volume $9\pi \cdot 5 = 45\pi$, superficie laterale $6\pi \cdot 5 = 30\pi$ e superficie totale $30\pi + 18\pi = 48\pi$.
:::

:::definizione{#piramide-e-cono titolo="Piramide e cono"}
Una **piramide** ha per base un poligono e per facce laterali triangoli con un vertice in comune, il vertice della piramide. L'altezza è la distanza del vertice dal piano della base. In una **piramide regolare** la base è un poligono regolare e le facce laterali sono triangoli isosceli uguali. L'altezza di ciascuna faccia laterale si chiama **apotema**. Il **cono** è il solido che si ottiene facendo ruotare un triangolo rettangolo attorno a un cateto. La base è un cerchio di raggio $r$, e l'apotema del cono è l'ipotenusa del triangolo.

Il volume di una piramide e di un cono è un terzo del prodotto dell'area di base per l'altezza:
$$
V = \frac{1}{3}\,A_b \cdot h, \qquad V_{\text{cono}} = \frac{1}{3}\,\pi r^2 h.
$$
Un cubo di spigolo $l$, per esempio, è formato da tre piramidi uguali che hanno per basi tre sue facce e per altezza lo spigolo, quindi ciascuna ha volume $\dfrac{1}{3}\,l^3$.

Indicando con $a$ l'apotema e con $p$ il perimetro di base, la superficie laterale è
$$
S_l = \frac{p \cdot a}{2} \ \text{ per la piramide regolare}, \qquad S_l = \pi r a \ \text{ per il cono}.
$$
L'apotema è l'ipotenusa di un triangolo rettangolo. Nel cono i cateti sono l'altezza e il raggio, in una piramide regolare a base quadrata sono l'altezza e la metà del lato di base.

- Un cono con $r = 3$ e $h = 4$ ha apotema $\sqrt{9 + 16} = 5$, volume $\dfrac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$ e superficie laterale $\pi \cdot 3 \cdot 5 = 15\pi$.
- Una piramide regolare con base quadrata di lato $10$ e altezza $12$ ha apotema $\sqrt{12^2 + 5^2} = 13$, volume $\dfrac{1}{3} \cdot 100 \cdot 12 = 400$ e superficie laterale $\dfrac{40 \cdot 13}{2} = 260$.
:::

::grafico{assi=0 uguale=1 poligoni="6.2,0 8,0 6.2,2.4" linee="-1.8,0 -1.78,-0.07 -1.74,-0.13 -1.66,-0.19 -1.56,-0.25 -1.43,-0.3 -1.27,-0.35 -1.1,-0.4 -0.9,-0.43 -0.69,-0.46 -0.47,-0.48 -0.23,-0.5 0,-0.5 0.23,-0.5 0.47,-0.48 0.69,-0.46 0.9,-0.43 1.1,-0.4 1.27,-0.35 1.43,-0.3 1.56,-0.25 1.66,-0.19 1.74,-0.13 1.78,-0.07 1.8,0;1.8,3 1.78,3.07 1.74,3.13 1.66,3.19 1.56,3.25 1.43,3.3 1.27,3.35 1.1,3.4 0.9,3.43 0.69,3.46 0.47,3.48 0.23,3.5 0,3.5 -0.23,3.5 -0.47,3.48 -0.69,3.46 -0.9,3.43 -1.1,3.4 -1.27,3.35 -1.43,3.3 -1.56,3.25 -1.66,3.19 -1.74,3.13 -1.78,3.07 -1.8,3 -1.78,2.93 -1.74,2.87 -1.66,2.81 -1.56,2.75 -1.43,2.7 -1.27,2.65 -1.1,2.6 -0.9,2.57 -0.69,2.54 -0.47,2.52 -0.23,2.5 0,2.5 0.23,2.5 0.47,2.52 0.69,2.54 0.9,2.57 1.1,2.6 1.27,2.65 1.43,2.7 1.56,2.75 1.66,2.81 1.74,2.87 1.78,2.93 1.8,3;-1.8,0 -1.8,3;1.8,0 1.8,3;4.4,0 4.42,-0.07 4.46,-0.13 4.54,-0.19 4.64,-0.25 4.77,-0.3 4.93,-0.35 5.1,-0.4 5.3,-0.43 5.51,-0.46 5.73,-0.48 5.97,-0.5 6.2,-0.5 6.43,-0.5 6.67,-0.48 6.89,-0.46 7.1,-0.43 7.3,-0.4 7.47,-0.35 7.63,-0.3 7.76,-0.25 7.86,-0.19 7.94,-0.13 7.98,-0.07 8,0;4.4,0 6.2,2.4 8,0" segmenti="1.8,0,1.74,0.13;1.74,0.13,1.56,0.25;1.56,0.25,1.27,0.35;1.27,0.35,0.9,0.43;0.9,0.43,0.47,0.48;0.47,0.48,0,0.5;0,0.5,-0.47,0.48;-0.47,0.48,-0.9,0.43;-0.9,0.43,-1.27,0.35;-1.27,0.35,-1.56,0.25;-1.56,0.25,-1.74,0.13;-1.74,0.13,-1.8,0;8,0,7.94,0.13;7.94,0.13,7.76,0.25;7.76,0.25,7.47,0.35;7.47,0.35,7.1,0.43;7.1,0.43,6.67,0.48;6.67,0.48,6.2,0.5;6.2,0.5,5.73,0.48;5.73,0.48,5.3,0.43;5.3,0.43,4.93,0.35;4.93,0.35,4.64,0.25;4.64,0.25,4.46,0.13;4.46,0.13,4.4,0;0,0,0,3;0,0,1.8,0;6.2,0,6.2,2.4;6.2,0,8,0" etichette="0.7,0.08,r;-0.4,1.5,h;6.9,0.08,r;5.8,1,h;7.3,1.35,a" xmin=-2.5 xmax=8.7 ymin=-0.9 ymax=3.8 legenda=0 titolo="Un cilindro e un cono con raggio di base $r$ e altezza $h$; nel cono l'apotema $a$ è l'ipotenusa del triangolo rettangolo di cateti $r$ e $h$"}

:::definizione{#sfera titolo="Sfera"}
La **sfera** di centro $O$ e raggio $r$ è il solido formato dai punti dello spazio che hanno da $O$ distanza minore o uguale a $r$. La sua superficie e il suo volume sono
$$
S = 4\pi r^2, \qquad V = \frac{4}{3}\,\pi r^3.
$$
La superficie è quattro volte l'area di un cerchio di raggio $r$. Una sfera di raggio $6$ ha superficie $4\pi \cdot 36 = 144\pi$ e volume $\dfrac{4}{3}\,\pi \cdot 216 = 288\pi$.
:::

:::definizione{#unita-di-misura titolo="Unità di misura di aree e volumi"}
Nel passaggio da un'unità di misura a un'altra, il fattore che converte le lunghezze si eleva al quadrato per le aree e al cubo per i volumi. Poiché $1\,\mathrm{m} = 100\,\mathrm{cm}$, risulta
$$
1\,\mathrm{m}^2 = 100^2\,\mathrm{cm}^2 = 10\,000\,\mathrm{cm}^2, \qquad 1\,\mathrm{m}^3 = 100^3\,\mathrm{cm}^3 = 1\,000\,000\,\mathrm{cm}^3.
$$
Un quadrato di lato $1\,\mathrm{m}$ contiene infatti $100$ file di $100$ quadrati di lato $1\,\mathrm{cm}$. Una superficie di $4500\,\mathrm{cm}^2$ è quindi $\dfrac{4500}{10\,000} = 0{,}45\,\mathrm{m}^2$.

Il **litro** è il volume di un cubo con lo spigolo di un decimetro, cioè di $10\,\mathrm{cm}$. Un metro contiene $10$ decimetri, quindi un metro cubo contiene $10^3 = 1000$ litri.
:::

## Figure simili: aree e volumi

:::teorema{#rapporto-aree-volumi titolo="Rapporto tra aree e tra volumi di figure simili"}
Due figure, piane o solide, sono **simili** quando una è l'ingrandimento o la riduzione in scala dell'altra: tutte le lunghezze della seconda si ottengono da quelle della prima moltiplicandole per uno stesso numero $k$, il rapporto di similitudine. In due figure simili

- le lunghezze corrispondenti (lati, altezze, raggi, perimetri) hanno rapporto $k$;
- le aree hanno rapporto $k^2$;
- i volumi hanno rapporto $k^3$.

Un'area si calcola infatti con il prodotto di due lunghezze e un volume con il prodotto di tre lunghezze, e ogni lunghezza è moltiplicata per $k$. Due cubi con spigoli $2$ e $6$ hanno rapporto di similitudine $k = 3$. Le superfici totali sono $24$ e $216 = 24 \cdot 9$, i volumi sono $8$ e $216 = 8 \cdot 27$.

In una carta in scala $1 : 1000$ ogni lunghezza reale è $1000$ volte la lunghezza sulla carta. A $1\,\mathrm{cm}$ sulla carta corrispondono $1000\,\mathrm{cm} = 10\,\mathrm{m}$, e a $1\,\mathrm{cm}^2$ corrispondono $1000^2\,\mathrm{cm}^2 = 1\,000\,000\,\mathrm{cm}^2$, cioè $100\,\mathrm{m}^2$.
:::

## Metodi rapidi per i quiz

:::esempio{titolo="Terne pitagoriche e loro multipli"}
Quando due lati di un triangolo rettangolo sono multipli dei numeri di una terna pitagorica secondo lo stesso fattore, il terzo lato si ottiene senza calcolare quadrati e radici. I cateti $21$ e $28$ sono $7 \cdot 3$ e $7 \cdot 4$, quindi l'ipotenusa è $7 \cdot 5 = 35$.
:::

:::esempio{titolo="Stima con il valore approssimato di pi greco"}
Con $\pi \approx 3$ si ottiene un valore di poco inferiore al risultato. Quando le risposte sono lontane tra loro, questo valore è sufficiente per scegliere. L'area di un cerchio di raggio $10$ è vicina a $3 \cdot 100 = 300$. Tra le risposte $31{,}4$, $62{,}8$, $314$ e $628$ solo $314$ è vicina alla stima.
:::

:::esempio{titolo="Controllo dell'unità di misura"}
L'unità di misura di una risposta indica quante lunghezze sono state moltiplicate tra loro. Per un cerchio di raggio $5\,\mathrm{cm}$ la quantità $10\pi\,\mathrm{cm}$ è la lunghezza della circonferenza e la quantità $25\pi\,\mathrm{cm}^2$ è l'area. Quando i dati sono in unità diverse, la conversione si esegue prima del calcolo: un rettangolo di $50\,\mathrm{cm}$ per $2\,\mathrm{m}$ ha area $0{,}5 \cdot 2 = 1\,\mathrm{m}^2$.
:::

:::esempio{titolo="Raddoppio delle dimensioni"}
Quando tutte le lunghezze di una figura raddoppiano, le aree diventano $2^2 = 4$ volte quelle iniziali e i volumi diventano $2^3 = 8$ volte quelli iniziali. Un cerchio con il raggio doppio ha quindi area quadrupla, e una sfera con il raggio doppio ha volume $8$ volte maggiore.
:::
