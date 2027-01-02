---
titolo: "Auto-induction, circuits RL et énergie magnétique"
sommario: "Définir l’inductance et la calculer pour un solénoïde. Étudier l’établissement et la décroissance du courant dans un circuit RL, l’énergie stockée dans une bobine et dans le champ magnétique, puis l’induction mutuelle entre deux circuits."
---

## Auto-induction et inductance

:::osservazione{#esperimento-autoinduzione titolo="Une ampoule qui tarde à s’allumer"}
Deux ampoules identiques sont montées en parallèle aux bornes d’une même alimentation. La première est en série avec une bobine constituée de nombreuses spires enroulées autour d’un noyau de fer. La seconde est en série avec un conducteur ohmique de même résistance que la bobine. Lorsque l’interrupteur se ferme, la deuxième ampoule s’allume immédiatement. La première atteint le même éclat avec un retard perceptible. En régime permanent, les deux ampoules brillent autant l’une que l’autre, car les deux branches ont la même résistance.

Cette observation montre que, lorsque le courant augmente, une force électromotrice apparaît dans la bobine et s’oppose à cette augmentation. Le courant qui traverse la bobine crée un champ magnétique. Le flux de ce champ à travers les spires de la bobine varie avec le courant. D’après la loi d’induction de Faraday, une force électromotrice apparaît donc dans le circuit même qui produit le champ. Ce phénomène s’appelle **auto-induction**.
:::

:::richiamo{titolo="Loi d’induction de Faraday"}
Si le flux magnétique $\Phi_B$ reliant un circuit change avec le temps, une force électromotrice $\mathcal{E} = -\dfrac{d\Phi_B}{dt}$ est induite dans le circuit. Le signe moins exprime la loi de Lenz. Le courant induit s’oppose au changement de flux qui le produit.
:::

:::definizione{#induttanza titolo="Inductance"}
Un circuit transportant un courant $i$ produit un champ magnétique. Le flux de ce champ à travers le circuit lui-même est appelé sa **liaison autoflux**. Dans l’air, le champ à chaque point est proportionnel au courant, comme le montrent les formules de champ pour un fil, une boucle et un solénoïde. La liaison autoflux est donc aussi proportionnelle à $i$. L’**Inductance** du circuit, appelé aussi son coefficient d’auto-induction, est le rapport
$$
L = \frac{\Phi_B}{i} .
$$
Dans l’air, l’inductance dépend uniquement de la forme et des dimensions du circuit et est indépendante du courant. Son unité est la **herbe**, avec $1\,\mathrm{H} = 1\,\mathrm{Wb/A}$. Par exemple, si une bobine transportant $2.0\,\mathrm{A}$ a une liaison autoflux de $6.0 \cdot 10^{-3}\,\mathrm{Wb}$, son inductance est
$$
L = \frac{6.0 \cdot 10^{-3}\,\mathrm{Wb}}{2.0\,\mathrm{A}} = 3.0 \cdot 10^{-3}\,\mathrm{H} = 3.0\,\mathrm{mH} .
$$
L’inductance peut être utilisée pour calculer l’f.é.m. auto-induit, la durée des transitoires de circuit et l’énergie stockée dans une bobine.
:::

::::teorema{#fem-autoindotta titolo="Force électromotrice d’auto-induction"}
Soit $L$ soit l’inductance constante d’un circuit transportant un courant $i(t)$. Le **auto-induite** du circuit est alors
$$
\mathcal{E}_L = -L\,\frac{di}{dt} .
$$
Une henry fois une ampère par seconde égale une volt parce que $1\,\mathrm{H \cdot A/s} = 1\,\mathrm{Wb/s} = 1\,\mathrm{V}$. Si le courant change uniformément par $\Delta i$ au cours de l’intervalle de temps $\Delta t$, sa dérivée est égale au rapport $\dfrac{\Delta i}{\Delta t}$ et $\mathcal{E}_L = -L\,\dfrac{\Delta i}{\Delta t}$. Si le changement est non uniforme, le même rapport donne l’f.é.m. auto-induit moyen lorsqu’il est multiplié par l’inductance négative. Par exemple, si le courant dans une bobine avec $L = 0.20\,\mathrm{H}$ augmente uniformément de $0$ à $3.0\,\mathrm{A}$ dans $50\,\mathrm{ms}$, alors
$$
\frac{\Delta i}{\Delta t} = \frac{3.0\,\mathrm{A}}{0.050\,\mathrm{s}} = 60\,\mathrm{A/s} ,
\qquad
\mathcal{E}_L = -0.20 \cdot 60\,\mathrm{V} = -12\,\mathrm{V} .
$$
Le signe moins indique que l’f.é.m. auto-induit agit dans la direction opposée au courant dans cet exemple.

:::dimostrazione
Par la définition de l’inductance, la liaison autoflux est $\Phi_B = L\,i$. Appliquer **Loi d’induction de Faraday** et prendre la constante $L$ en dehors de la dérivée donne
$$
\mathcal{E}_L = -\frac{d\Phi_B}{dt} = -\frac{d\,(L\,i)}{dt} = -L\,\frac{di}{dt} .
$$
:::
::::

:::osservazione{#verso-fem-autoindotta titolo="Sens de la force électromotrice d’auto-induction"}
Par la loi de Lenz, l’f.é.m. auto-induit s’oppose au *changement* dans le courant.

- Si le courant augmente, $\dfrac{di}{dt} > 0$ et $\mathcal{E}_L < 0$, de sorte que l’f.é.m. auto-induit agit dans la direction opposée au courant et ralentit sa montée.
- Si le courant diminue, $\dfrac{di}{dt} < 0$ et $\mathcal{E}_L > 0$, de sorte que l’f.é.m. auto-induit agit dans la même direction que le courant et ralentit sa désintégration.
- Si le courant est constant, l’f.é.m. auto-induit est zéro.

En mécanique, la masse d’un corps résiste aux changements de vitesse. De même, l’inductance d’un circuit résiste aux changements de son courant. Cette analogie explique pourquoi l’inductance est comparée à la masse.
:::

:::esempio{titolo="Un courant qui augmente, se stabilise puis diminue"}
Dans une bobine avec $L = 20\,\mathrm{mH}$, le courant augmente uniformément de $0$ à $3.0\,\mathrm{A}$ pendant la première $5.0\,\mathrm{ms}$, reste constant pour un autre $5.0\,\mathrm{ms}$, puis diminue uniformément à $0$ dans $10\,\mathrm{ms}$. Sur chaque intervalle, la dérivée du courant est la pente du segment de ligne correspondant sur le graphique.

- Pour $0 < t < 5.0\,\mathrm{ms}$, nous avons $\dfrac{di}{dt} = \dfrac{3.0\,\mathrm{A}}{5.0 \cdot 10^{-3}\,\mathrm{s}} = 600\,\mathrm{A/s}$, donc $\mathcal{E}_L = -0.020 \cdot 600\,\mathrm{V} = -12\,\mathrm{V}$.
- Pour $5.0\,\mathrm{ms} < t < 10\,\mathrm{ms}$, le courant est constant, donc $\mathcal{E}_L = 0$.
- Pour $10\,\mathrm{ms} < t < 20\,\mathrm{ms}$, nous avons $\dfrac{di}{dt} = \dfrac{-3.0\,\mathrm{A}}{1.0 \cdot 10^{-2}\,\mathrm{s}} = -300\,\mathrm{A/s}$, donc $\mathcal{E}_L = -0.020 \cdot (-300)\,\mathrm{V} = 6.0\,\mathrm{V}$.

La f.é.m. est négative alors que le courant augmente et positif pendant qu’il tombe, comme le prévoit la loi de Lenz. Son ampleur est plus grande au cours du premier intervalle, où le courant change plus rapidement.

::grafico{f="max(0,min(0.6*x,3,3-0.3*(x-10)))+0*sqrt(x)" segmenti="5,0,5,3;10,0,10,3" xmin=-3 xmax=24 ymin=-1 ymax=4 nomi="t,i" legenda=0 titolo="Courant de bobine en ampères, avec le temps en millisecondes. L’f.é.m. auto-induit est $-12\,\mathrm{V}$ sur le segment ascendant, $0$ sur le segment horizontal et $6.0\,\mathrm{V}$ sur le segment descendant"}

:::

:::attenzione
L’f.é.m. auto-induit dépend de la rapidité avec laquelle le courant change, et *non* de la valeur du courant. Dans l’exemple avec $L = 20\,\mathrm{mH}$, le courant est presque zéro juste après l’instant initial, mais le f.é.m. est $-12\,\mathrm{V}$. Entre $5.0\,\mathrm{ms}$ et $10\,\mathrm{ms}$, le courant est $3.0\,\mathrm{A}$ et l’f.é.m. est zéro.
:::

## Inductance d’un solénoïde

:::richiamo{titolo="Champ magnétique d’un solénoïde"}
Considérer un solénoïde de la longueur $\ell$ avec des tours $N$, avec un courant $i$. Si le solénoïde est long comparé au rayon de ses tours, son champ magnétique interne est uniforme, parallèle à l’axe, et a une norme $B = \mu_0\,\dfrac{N}{\ell}\,i$. Le champ extérieur est négligeable.
:::

::::teorema{#induttanza-solenoide titolo="Inductance d’un solénoïde"}
Un solénoïde de la longueur $\ell$ de cœur d’air se compose de tours $N$ de la surface $S$. Sa longueur est grande par rapport au rayon des tours. Son inductance est alors
$$
L = \frac{\mu_0 N^2 S}{\ell} .
$$
L’inductance dépend uniquement de la géométrie du solénoïde et est proportionnelle au *carré* du nombre de tours. Pour un solénoïde de longueur $25\,\mathrm{cm}$ avec des tours $500$ de rayon $1.0\,\mathrm{cm}$, la zone d’un tour est $S = \pi \cdot (0.010\,\mathrm{m})^2 = 3.14 \cdot 10^{-4}\,\mathrm{m^2}$ et
$$
L = \frac{4\pi \cdot 10^{-7} \cdot 500^2 \cdot 3.14 \cdot 10^{-4}}{0.25}\,\mathrm{H} = 3.95 \cdot 10^{-4}\,\mathrm{H} \approx 0.39\,\mathrm{mH} .
$$

::grafico{assi=0 linee="0,1.2 6,1.2;0,-1.2 6,-1.2" vettori="0.6,0.5,2.2,0.5,B;0.6,-0.5,2.2,-0.5;3.4,0.5,5.0,0.5;3.4,-0.5,5.0,-0.5" etichette="0.25,1.2,⊙;0.75,1.2,⊙;1.25,1.2,⊙;1.75,1.2,⊙;2.25,1.2,⊙;2.75,1.2,⊙;3.25,1.2,⊙;3.75,1.2,⊙;4.25,1.2,⊙;4.75,1.2,⊙;5.25,1.2,⊙;5.75,1.2,⊙;0.25,-1.2,⊗;0.75,-1.2,⊗;1.25,-1.2,⊗;1.75,-1.2,⊗;2.25,-1.2,⊗;2.75,-1.2,⊗;3.25,-1.2,⊗;3.75,-1.2,⊗;4.25,-1.2,⊗;4.75,-1.2,⊗;5.25,-1.2,⊗;5.75,-1.2,⊗;3,-2.05,ℓ" segmenti="0,-1.75,6,-1.75;0,-1.6,0,-1.9;6,-1.6,6,-1.9" unicolore=1 xmin=-0.5 xmax=6.5 ymin=-2.4 ymax=1.9 uguale=1 titolo="Une section transversale d’un solénoïde. Le courant sort de la page en haut ($\odot$) et se dirige vers la page en bas ($\otimes$). À l’intérieur, le champ $\vec{B}$ est uniforme et parallèle à l’axe, et passe par tous les virages $N$"}

:::dimostrazione
Pour trouver l’inductance, calculez la liaison autoflux et divisez par le courant. Soit $i$ soit le courant dans le solénoïde. La formule de champ pour un solénoïde donne un champ interne uniforme de norme $B = \mu_0\,\dfrac{N}{\ell}\,i$. Le champ est perpendiculaire au plan de chaque tour, de sorte que le flux à travers un tour est le produit $B S$. Il y a des tours $N$, de sorte que la liaison du flux de l’ensemble du solénoïde est $N$ fois le flux à travers un tour :
$$
\Phi_B = N B S = N \cdot \mu_0\,\frac{N}{\ell}\,i \cdot S = \frac{\mu_0 N^2 S}{\ell}\,i .
$$
La définition de l’inductance donne alors
$$
L = \frac{\Phi_B}{i} = \frac{\mu_0 N^2 S}{\ell} .
$$
Le nombre $N$ entre deux fois, d’abord parce que le champ est proportionnel à $N$ et encore parce que le flux est résumé sur les tours $N$. Cela explique le facteur $N^2$.
:::
::::

:::osservazione{#nucleo-ferromagnetico titolo="Solénoïde à noyau de fer"}
L’insertion d’un noyau ferromagnétique avec une perméabilité magnétique relative $\mu_r$ augmente le champ interne par un facteur de $\mu_r$, comme il est indiqué dans le chapitre sur les sources de champs magnétiques et la loi d’Ampère. La liaison autoflux augmente du même facteur, de sorte que l’inductance augmente aussi :
$$
L = \frac{\mu_r \mu_0 N^2 S}{\ell} .
$$
Avec un noyau de perméabilité relative $\mu_r = 200$, l’inductance du solénoïde $500$-tour augmente de $0.39\,\mathrm{mH}$ à environ $79\,\mathrm{mH}$. Un noyau permet donc d’obtenir une grande inductance avec relativement peu de tours. Dans les matériaux ferromagnétiques $\mu_r$ dépend du champ, donc la formule ne donne qu’une estimation de l’inductance.
:::

## La bobine et le circuit RL

:::definizione{#induttore titolo="Bobine"}
Un **Inducteur** est un composant de circuit, généralement une bobine, conçu pour avoir une inductance appréciable. Son symbole de circuit est une droite enroulée. Un inducteur est *idéal* si sa résistance est nulle. Une véritable bobine avec inductance $L$ et résistance $R_b$ est représentée par un inducteur idéal $L$ en série avec une résistance $R_b$. Ce modèle permet d’appliquer les lois de circuit aux bobines réelles. Les fils de connexion et les résistances ont des inductances beaucoup plus petites qu’une bobine, de sorte que leurs inductances sont considérées comme nulles dans ces problèmes. Par exemple, une bobine avec une plaie $L = 50\,\mathrm{mH}$ du fil de résistance $4.0\,\mathrm{\Omega}$ est équivalente à un inducteur $50\,\mathrm{mH}$ idéal en série avec une résistance $4.0\,\mathrm{\Omega}$.
:::

:::osservazione{#equazione-circuito-rl titolo="L’équation du circuit RL"}
Un **Circuit RL** est une source idéale de constante f.é.m. $\mathcal{E}$, une résistance $R$ et un inducteur idéal $L$ en série avec un interrupteur. Si la bobine a sa propre résistance, $R$ est la somme des résistances du circuit. Lorsque le courant varie, deux empf agissent dans le circuit, la source f.é.m. et l’empf $-L\,\dfrac{di}{dt}$ auto-induit. Par la règle de boucle de Kirchhoff, la somme des empfs égale la chute de tension $R\,i$ sur la résistance, donc
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i .
$$
C’est l’**équation du circuit RL**. L’inconnu est la fonction $i(t)$. Sa dérivée apparaît aussi dans l’équation, donc c’est une équation différentielle. Ecrite sous la forme de $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, l’équation indique que la tension de la source est la somme de la tension $R\,i$ à travers la résistance et de la tension $L\,\dfrac{di}{dt}$ à travers l’inducteur. Par exemple, avec $\mathcal{E} = 6.0\,\mathrm{V}$ et $R = 2.0\,\mathrm{\Omega}$, à l’instant où le courant est $1.0\,\mathrm{A}$, la tension sur la résistance est $2.0\,\mathrm{V}$, de sorte que la tension sur l’inducteur est $4.0\,\mathrm{V}$.

::grafico{assi=0 curve="5+0.35*abs(sin(t)),2.1-0.3*t/pi,0,12.566" linee="0,0 0,1.4;-0.22,1.4 0.22,1.4;-0.45,1.6 0.45,1.6;0,1.6 0,3 1.0,3;1.0,3 1.6,3.35;1.7,3 2.1,3 2.2,3.2 2.4,2.8 2.6,3.2 2.8,2.8 3.0,3.2 3.2,2.8 3.3,3 5,3 5,2.1;5,0.9 5,0 0,0" punti="1.0,3,pieno;1.7,3,pieno" vettori="3.2,-0.35,1.8,-0.35,i" etichette="0.75,1.5,ℰ;-0.7,1.8,+;-0.7,1.2,−;2.7,3.6,R;5.8,1.5,L;1.3,3.75,T" xmin=-1.2 xmax=6.6 ymin=-0.8 ymax=4.1 uguale=1 titolo="Circuit RL avec une source $\mathcal{E}$, commutateur $T$, résistance $R$ et inducteur $L$ en série. Lorsque le commutateur est fermé, le courant circule dans le sens horaire."}

:::

:::richiamo{titolo="Problème de valeur initiale pour une équation linéaire avec coefficients constants"}
Que les numéros $a \neq 0$, $b$ et $y_0$ soient réels. Le problème de la valeur initiale
$$
\begin{cases}
y'(t) + a\,y(t) = b \\
y(0) = y_0
\end{cases}
$$
a exactement une solution, à savoir $y(t) = \dfrac{b}{a} + \left( y_0 - \dfrac{b}{a} \right) e^{-a t}$. Voir le chapitre sur les équations différentielles en mathématiques de cinquième année du secondaire.
:::

## Fermeture d’un circuit RL

::::teorema{#chiusura-rl titolo="Établissement du courant dans un circuit RL"}
Le commutateur d’un circuit RL se ferme au moment $t = 0$, lorsque le courant est nul. Ensuite, pour $t \geq 0$, le courant est
$$
i(t) = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) ,
\qquad
\tau = \frac{L}{R} .
$$
La quantité $\tau$ est appelée la **constante du temps** du circuit. Le courant commence à $0$ et monte vers la valeur à l’état d’équilibre $I = \dfrac{\mathcal{E}}{R}$, le courant qui se déverserait dans le circuit sans l’inducteur. Par exemple, avec $\mathcal{E} = 6.0\,\mathrm{V}$, $R = 2.0\,\mathrm{\Omega}$ et $L = 4.0\,\mathrm{mH}$, nous obtenons
$$
\tau = \frac{4.0 \cdot 10^{-3}\,\mathrm{H}}{2.0\,\mathrm{\Omega}} = 2.0 \cdot 10^{-3}\,\mathrm{s} ,
\qquad
I = \frac{6.0\,\mathrm{V}}{2.0\,\mathrm{\Omega}} = 3.0\,\mathrm{A} ,
$$
et au temps $t = \tau = 2.0\,\mathrm{ms}$, le courant est $3.0 \cdot \left( 1 - e^{-1} \right)\,\mathrm{A} = 1.9\,\mathrm{A}$.

::grafico{f="3*(1-exp(-x/2))+0*sqrt(x)" asintoti="y=3" segmenti="0,0,2,3;2,0,2,1.896" punti="2,1.896,pieno" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,i" legenda="i = 3.0 \left( 1 - e^{-\frac{t}{2.0}} \right)" titolo="Courant après activation, pour $\tau = 2.0\,\mathrm{ms}$ et $I = 3.0\,\mathrm{A}$, avec le temps en millisecondes. La tangente à l’origine croise la droite $i = 3.0\,\mathrm{A}$ au moment $t = \tau$, lorsque le courant est $1.9\,\mathrm{A}$"}

:::dimostrazione
Nous vérifions par substitution que la fonction $i(t)$ satisfait à la fois l’équation du circuit et la condition initiale, puis utilisons unicité pour le problème de valeur initiale. La division par $L$ dans l’équation du circuit RL, $\mathcal{E} - L\,\dfrac{di}{dt} = R\,i$, donne le problème
$$
\frac{di}{dt} + \frac{R}{L}\,i = \frac{\mathcal{E}}{L} , \qquad i(0) = 0 .
$$
La solution proposée peut être écrite sous la forme de $i(t) = \dfrac{\mathcal{E}}{R} - \dfrac{\mathcal{E}}{R}\,e^{-\frac{t}{\tau}}$. Par la règle de la chaîne, et depuis $\dfrac{1}{\tau} = \dfrac{R}{L}$, sa dérivée est
$$
\frac{di}{dt} = -\frac{\mathcal{E}}{R} \cdot \left( -\frac{1}{\tau} \right) e^{-\frac{t}{\tau}} = \frac{\mathcal{E}}{R} \cdot \frac{R}{L}\,e^{-\frac{t}{\tau}} = \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} .
$$
Substituer $i(t)$ et sa dérivée dans le côté gauche de l’équation donne
$$
\begin{aligned}
\frac{di}{dt} + \frac{R}{L}\,i
&= \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} + \frac{R}{L} \cdot \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) \\[6pt]
&= \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} + \frac{\mathcal{E}}{L} - \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} \\[6pt]
&= \frac{\mathcal{E}}{L} .
\end{aligned}
$$
La fonction satisfait donc l’équation. De plus, $i(0) = \dfrac{\mathcal{E}}{R} \left( 1 - e^{0} \right) = 0$, il satisfait donc aussi la condition initiale. L’équation est linéaire avec des coefficients constants, avec $a = \dfrac{R}{L} \neq 0$ et $b = \dfrac{\mathcal{E}}{L}$. Le **problème de valeur initiale** dispose ainsi d’une solution unique satisfaisant $i(0) = 0$. Le courant de circuit est donc précisément $i(t)$. La formule de solution pour le problème de valeur initiale donne la même fonction lorsque nous prenons $\dfrac{b}{a} = \dfrac{\mathcal{E}}{R}$ et $y_0 = 0$.
:::
::::

:::osservazione{#costante-di-tempo titolo="Signification de la constante de temps"}
La constante de temps est mesurée en secondes parce que $1\,\mathrm{H} = 1\,\mathrm{V \cdot s/A}$ et $1\,\mathrm{\Omega} = 1\,\mathrm{V/A}$, donc $1\,\mathrm{H/\Omega} = 1\,\mathrm{s}$. La constante de temps nous dit trois choses sur le courant juste après la fermeture du commutateur et au fur et à mesure que le courant augmente.

- Au temps $t = 0$, le courant est zéro, donc $R\,i = 0$ et l’équation de circuit donne $L\,\dfrac{di}{dt} = \mathcal{E}$. Le courant commence donc à augmenter à la vitesse $\dfrac{\mathcal{E}}{L}$, et la source complète f.é.m. apparaît à travers l’inducteur.
- Si le courant continuait à augmenter à son taux initial, il atteindrait sa valeur à l’état stable au moment $t_1$ pour lequel $\dfrac{\mathcal{E}}{L}\,t_1 = \dfrac{\mathcal{E}}{R}$, soit $t_1 = \dfrac{L}{R} = \tau$. Sur le graphique, la tangente à l’origine croise donc la droite $i = \dfrac{\mathcal{E}}{R}$ à la coordonnée horizontale $\tau$.
- Après un temps $\tau$ le courant a atteint $63\,\%$ de sa valeur en état d’équilibre parce que $1 - e^{-1} \approx 0.63$. Après $5\tau$, il dépasse $99\,\%$ parce que $1 - e^{-5} \approx 0.993$. C’est pourquoi, après plusieurs constantes de temps, le circuit est considéré comme ayant atteint l’état d’équilibre.

Dans le circuit avec $\mathcal{E} = 6.0\,\mathrm{V}$ et $L = 4.0\,\mathrm{mH}$, le courant augmente initialement à la vitesse $\dfrac{6.0\,\mathrm{V}}{4.0 \cdot 10^{-3}\,\mathrm{H}} = 1.5 \cdot 10^3\,\mathrm{A/s}$. Après $5\tau = 10\,\mathrm{ms}$, elle diffère de sa valeur à l’état stationnaire de moins de $1\,\%$.
:::

:::esempio{titolo="Tensions aux bornes de la résistance et de la bobine"}
Après la fermeture de l’interrupteur, la tension sur la résistance est $V_R = R\,i = \mathcal{E} \left( 1 - e^{-\frac{t}{\tau}} \right)$. La tension sur l’inducteur est $V_L = L\,\dfrac{di}{dt}$, et depuis $\dfrac{di}{dt} = \dfrac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}}$, nous obtenons $V_L = \mathcal{E}\,e^{-\frac{t}{\tau}}$. Les deux tensions s’additionnent à $\mathcal{E}$ à chaque instant, comme le prédit l’équation du circuit. Au début, la tension totale apparaît sur l’inducteur. En état stable, il apparaît entièrement sur la résistance. Les deux tensions sont égales lorsque $e^{-\frac{t}{\tau}} = \dfrac{1}{2}$, ou au temps $t = \tau \ln 2$. Avec $\tau = 2.0\,\mathrm{ms}$, cela se produit après $1.4\,\mathrm{ms}$.
:::

## Ouverture d’un circuit RL<span id="mise-hors-tension-dun-circuit-rl"></span>

::::teorema{#apertura-rl titolo="Décroissance du courant dans un circuit RL"}
Un circuit RL transporte un courant en état stationnaire $I_0$. À l’époque, $t = 0$ un commutateur de basculement déconnecte la source et relie l’inducteur à travers la résistance $R$, formant une boucle fermée. Ensuite, pour $t \geq 0$, le courant est
$$
i(t) = I_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{L}{R} .
$$
Le courant ne tombe pas à zéro brusquement parce que l’f.é.m. auto-induit s’oppose à la diminution. Après un temps $\tau$, le courant est tombé à $37\,\%$ de sa valeur initiale depuis $e^{-1} \approx 0.37$. Il tombe à la moitié de sa valeur initiale en un temps $\tau \ln 2$. Dans le circuit avec $I_0 = 3.0\,\mathrm{A}$, $R = 2.0\,\mathrm{\Omega}$ et $L = 4.0\,\mathrm{mH}$, le courant diminue de moitié en $2.0 \cdot 0.693\,\mathrm{ms} = 1.4\,\mathrm{ms}$. Après $4.0\,\mathrm{ms}$, ou $2\tau$, c’est
$$
i = 3.0 \cdot e^{-2}\,\mathrm{A} = 0.41\,\mathrm{A} .
$$

::grafico{f="3*exp(-x/2)+0*sqrt(x)" segmenti="0,3,2,0;2,0,2,1.104;4,0,4,0.406" punti="2,1.104,pieno;4,0.406,pieno" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,i" legenda="i = 3.0\,e^{-\frac{t}{2.0}}" titolo="Courant après extinction, pour $I_0 = 3.0\,\mathrm{A}$ et $\tau = 2.0\,\mathrm{ms}$, avec le temps en millisecondes. La tangente au début de la courbe se croise l’axe du temps à $t = \tau$, lorsque le courant est $1.1\,\mathrm{A}$. À $t = 2\tau$ le courant est $0.41\,\mathrm{A}$"}

:::dimostrazione
Une fois la source déconnectée, le seul f.é.m. dans la boucle formé par l’inducteur et la résistance est l’f.é.m. auto-induit. La règle de boucle de Kirchhoff donne donc
$$
-L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{R}{L}\,i = 0 .
$$
La condition initiale est $i(0) = I_0$ car un saut dans le courant rendrait sa dérivée $\dfrac{di}{dt}$ et donc l’f.é.m. auto-induit infini. La dérivée de la fonction $i(t) = I_0\,e^{-\frac{t}{\tau}}$ est $\dfrac{di}{dt} = -\dfrac{I_0}{\tau}\,e^{-\frac{t}{\tau}} = -\dfrac{R}{L}\,I_0\,e^{-\frac{t}{\tau}}$. La substitution dans l’équation donne
$$
\frac{di}{dt} + \frac{R}{L}\,i = -\frac{R}{L}\,I_0\,e^{-\frac{t}{\tau}} + \frac{R}{L}\,I_0\,e^{-\frac{t}{\tau}} = 0 ,
$$
et $i(0) = I_0\,e^{0} = I_0$ aussi. Le **problème de valeur initiale** avec $a = \dfrac{R}{L}$ et $b = 0$ a une solution unique, donc le courant est $i(t) = I_0\,e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#extratensione titolo="Pic de tension à l’ouverture du circuit"}
À l’instant où la source est déconnectée, le courant de l’inducteur est toujours $I_0$ et se déverse dans la résistance qui forme maintenant une boucle fermée avec l’inducteur. Si cette résistance a une résistance $R'$, la tension sur elle est $R' I_0$, qui peut être beaucoup plus grande que la source f.é.m.. Considérer le circuit avec $L = 4.0\,\mathrm{mH}$ et $I_0 = 3.0\,\mathrm{A}$ fourni par $6.0\,\mathrm{V}$. Si l’inducteur est commuté sur une résistance $200\,\mathrm{\Omega}$, la tension initiale sur la résistance est
$$
R' I_0 = 200 \cdot 3.0\,\mathrm{V} = 600\,\mathrm{V} ,
$$
cent fois la source f.é.m., et la nouvelle constante de temps est $\dfrac{L}{R'} = 2.0 \cdot 10^{-5}\,\mathrm{s}$. Cette tension est appelée **pic de tension d’arrêt**. Si un circuit contenant un inducteur est ouvert sans laisser de chemin pour le courant, la résistance entre les contacts de séparation est très élevée. La tension résultante peut faire l’air entre les contacts conducteurs, produisant une étincelle visible.
:::

## Énergie stockée dans une bobine

::::teorema{#energia-induttore titolo="Énergie stockée dans une bobine"}
Un inducteur d’inductance $L$ transportant un courant $I$ stocke l’énergie
$$
U = \frac{1}{2} L I^2 .
$$
Cette énergie est égale à l’œuvre, indiquée par $W$ parce que $L$ indique l’inductance, que la source fait contre l’f.é.m. auto-induit pour augmenter le courant de $0$ à $I$. Lorsque le courant retourne à zéro, l’inducteur retourne cette énergie au circuit. Pour l’inducteur avec $L = 4.0\,\mathrm{mH}$ portant $3.0\,\mathrm{A}$, nous obtenons
$$
U = \frac{1}{2} \cdot 4.0 \cdot 10^{-3} \cdot 3.0^2\,\mathrm{J} = 1.8 \cdot 10^{-2}\,\mathrm{J} = 18\,\mathrm{mJ} .
$$

::grafico{f="4*x+0*sqrt(x)" area="4*x;0;0;3" punti="3,12,pieno" segmenti="3,0,3,12;0,12,3,12" etichette="2.1,4,U" xmin=-1 xmax=5 ymin=-2 ymax=18 nomi="i,Φ" legenda="\Phi_B = 4.0\,i" titolo="Lier automatiquement $\Phi_B = L\,i$ en milliwebers en fonction du courant dans les ampères, pour $L = 4.0\,\mathrm{mH}$. La zone du triangle jusqu’à $I = 3.0\,\mathrm{A}$ est $\dfrac{1}{2} \cdot 3.0 \cdot 12\,\mathrm{mJ} = 18\,\mathrm{mJ}$, c’est-à-dire $\dfrac{1}{2} L I^2$"}

:::dimostrazione
Nous ajoutons le travail effectué par la source contre l’f.é.m. auto-induit sur de nombreux petits intervalles de temps. Considérer un intervalle $\Delta t$ pendant lequel le courant est d’environ $i$ et augmente de $\Delta i$. Dans cet intervalle, une charge $\Delta q = i\,\Delta t$ passe par le circuit, et l’amplitude de l’f.é.m. auto-induit est $L\,\dfrac{\Delta i}{\Delta t}$. Le travail fait pour déplacer une charge contre un f.é.m. équivaut à la charge, donc
$$
\Delta W = L\,\frac{\Delta i}{\Delta t} \cdot i\,\Delta t = L\,i\,\Delta i .
$$
Sur un graphique de $L\,i$ avec $i$ sur l’axe horizontal, le produit $L\,i\,\Delta i$ est la surface d’un étroit rectangle de largeur $\Delta i$ et de hauteur $L\,i$. Nous ajoutons ces contributions à mesure que le courant augmente de $0$ à $I$ et que les intervalles s’approchent de zéro. La somme s’approche alors de la zone sous le graphique, donnée par l’intégrale définie
$$
W = \int_0^I L\,i\,di = L \left[ \frac{i^2}{2} \right]_0^I = \frac{1}{2} L I^2 .
$$
C’est la zone d’un triangle de base $I$ et de hauteur $L I$. La source fournit également l’énergie que la résistance convertit en chaleur par Joule chauffage et les rejets dans les environs. Le travail effectué contre l’f.é.m. auto-induit est stocké dans l’inducteur, donc $U = W = \dfrac{1}{2} L I^2$.
:::
::::

:::osservazione{#bilancio-energetico-rl titolo="Bilan énergétique dans un circuit RL"}
Multiplier les deux membres de l’équation de circuit par $i$, avec l’équation écrite comme $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, donne
$$
\mathcal{E}\,i = R\,i^2 + L\,i\,\frac{di}{dt} .
$$
Le côté gauche est l’alimentation fournie par la source. Le terme $R\,i^2$ est la puissance dissipée comme chaleur dans la résistance. Par la règle de la chaîne, $L\,i\,\dfrac{di}{dt}$ est la dérivée de $\dfrac{1}{2} L i^2$, donc il donne la vitesse à laquelle l’énergie stockée dans l’inducteur augmente. Après la fermeture du commutateur, une partie de l’énergie fournie par la source est convertie en chaleur et une partie est stockée dans l’inducteur. En état stable $\dfrac{di}{dt} = 0$, et toute la puissance va à la résistance.

Lorsque la source est déconnectée, l’énergie stockée dans l’inducteur est convertie en chaleur dans la résistance. Avec $i(t) = I_0\,e^{-\frac{t}{\tau}}$, l’énergie dissipée est donnée par l’intégrale impropre
$$
\int_0^{+\infty} R\,I_0^2\,e^{-\frac{2t}{\tau}}\,dt = R\,I_0^2 \left[ -\frac{\tau}{2}\,e^{-\frac{2t}{\tau}} \right]_0^{+\infty} = R\,I_0^2\,\frac{\tau}{2} = \frac{1}{2} L I_0^2 ,
$$
où la dernière étape utilise $R\,\tau = L$. Pour $L = 4.0\,\mathrm{mH}$ et $I_0 = 3.0\,\mathrm{A}$, la résistance dissipe $18\,\mathrm{mJ}$, exactement l’énergie stockée à l’origine dans l’inducteur.
:::

## Densité énergétique d’un champ magnétique

::::teorema{#densita-energia-magnetica titolo="Densité énergétique d’un champ magnétique"}
Dans une région de vide ou d’air où le champ magnétique a une norme $B$, l’énergie par unité de volume est
$$
u_B = \frac{B^2}{2\mu_0} .
$$
L’énergie d’un inducteur est donc stockée dans le champ magnétique produit par le courant. Nous déduisons la formule d’un solénoïde et le prenons pour tenir pour tout champ magnétique. Si le champ est uniforme dans un volume $V$, l’énergie dans ce volume est $u_B\,V$. Les unités sont cohérentes parce que $\mathrm{T^2/(T \cdot m/A)} = \mathrm{T \cdot A/m}$ et $1\,\mathrm{T} = 1\,\mathrm{N/(A \cdot m)}$, donnant $\mathrm{N/m^2} = \mathrm{J/m^3}$. Par exemple, la densité d’énergie d’un champ $0.50\,\mathrm{T}$ est
$$
u_B = \frac{0.50^2}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} = 9.9 \cdot 10^4\,\mathrm{J/m^3} ,
$$
et l’énergie stockée dans un centimètre cube, ou $1.0 \cdot 10^{-6}\,\mathrm{m^3}$, est $9.9 \cdot 10^{-2}\,\mathrm{J}$.

:::dimostrazione
Considérer un solénoïde de longueur $\ell$ avec des tours $N$ de la surface $S$, portant un courant $I$. À partir des résultats pour l’**inductance d’un solénoïde** et l’**énergie stockée dans un inducteur**,
$$
U = \frac{1}{2} L I^2 = \frac{1}{2} \cdot \frac{\mu_0 N^2 S}{\ell} \cdot I^2 .
$$
Le champ interne est $B = \mu_0\,\dfrac{N}{\ell}\,I$, donc $N I = \dfrac{B \ell}{\mu_0}$ et $N^2 I^2 = \dfrac{B^2 \ell^2}{\mu_0^2}$. Substituer pour $N^2 I^2$ donne
$$
U = \frac{1}{2} \cdot \frac{\mu_0 S}{\ell} \cdot \frac{B^2 \ell^2}{\mu_0^2} = \frac{B^2}{2\mu_0}\,S \ell .
$$
Le champ est uniforme à l’intérieur du solénoïde, qui a un volume $S \ell$ et négligeable à l’extérieur. L’énergie est donc répartie uniformément dans le volume $S \ell$, et l’énergie par unité de volume est $u_B = \dfrac{U}{S \ell} = \dfrac{B^2}{2\mu_0}$.
:::
::::

:::esempio{titolo="Énergie stockée dans le solénoïde de 500 spires"}
Le solénoïde de longueur $25\,\mathrm{cm}$ a des tours $500$ de rayon $1.0\,\mathrm{cm}$, une inductance de $3.95 \cdot 10^{-4}\,\mathrm{H}$, et porte un courant $I = 4.0\,\mathrm{A}$. Le champ intérieur et la densité énergétique sont
$$
B = 4\pi \cdot 10^{-7} \cdot \frac{500}{0.25} \cdot 4.0\,\mathrm{T} = 1.0 \cdot 10^{-2}\,\mathrm{T} ,
\qquad
u_B = \frac{\left( 1.0 \cdot 10^{-2} \right)^2}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} = 40\,\mathrm{J/m^3} .
$$
Le volume interne est $S \ell = 3.14 \cdot 10^{-4} \cdot 0.25\,\mathrm{m^3} = 7.9 \cdot 10^{-5}\,\mathrm{m^3}$, donc l’énergie est $U = 40 \cdot 7.9 \cdot 10^{-5}\,\mathrm{J} = 3.2 \cdot 10^{-3}\,\mathrm{J}$. L’utilisation de l’inductance donne la même valeur, $U = \dfrac{1}{2} \cdot 3.95 \cdot 10^{-4} \cdot 4.0^2\,\mathrm{J} = 3.2 \cdot 10^{-3}\,\mathrm{J}$.
:::

:::osservazione{#confronto-energia-elettrica titolo="Comparaison avec l’énergie du champ électrique"}
Comme nous l’avons vu dans l’étude des condensateurs, la densité énergétique d’un champ électrique est de $u_E = \dfrac{1}{2} \varepsilon_0 E^2$. Dans un champ électrique de $1.0 \cdot 10^6\,\mathrm{V/m}$, en dessous de la valeur d’environ $3 \cdot 10^6\,\mathrm{V/m}$ à laquelle l’air devient conductif, la densité d’énergie est
$$
u_E = \frac{1}{2} \cdot 8.85 \cdot 10^{-12} \cdot \left( 1.0 \cdot 10^6 \right)^2\,\mathrm{J/m^3} = 4.4\,\mathrm{J/m^3} ,
$$
alors qu’un champ magnétique de $0.50\,\mathrm{T}$, accessible avec un électroaimant de laboratoire, a une densité énergétique de $9.9 \cdot 10^4\,\mathrm{J/m^3}$. Les deux densités d’énergie sont utilisées pour calculer l’énergie transportée par une onde électromagnétique, comme discuté dans le chapitre sur les équations de Maxwell et les ondes électromagnétiques.
:::

## Induction mutuelle

:::definizione{#mutua-induttanza titolo="Inductance mutuelle"}
Deux circuits stationnaires sont rapprochés, et le premier porte un courant $i_1$. Le champ magnétique produit par $i_1$ passe également par le second circuit. Le flux $\Phi_{21}$ de ce champ reliant le second circuit est proportionnel à $i_1$. La constante de proportionnalité est l’**Inductance mutuelle** $M$ des deux circuits :
$$
\Phi_{21} = M\,i_1 .
$$
Si $i_1$ change, la loi d’induction de Faraday donne l’f.é.m. induit dans le second circuit :
$$
\mathcal{E}_2 = -M\,\frac{di_1}{dt} .
$$
Ce phénomène s’appelle **Induction mutuelle**. L’inductance mutuelle est mesurée en henries et dépend de la forme des deux circuits et de leur position relative. Il a également la propriété de *réciprocité*, que nous acceptons sans preuve. Cela signifie que si le second circuit transporte un courant $i_2$, le flux reliant le premier circuit est $M\,i_2$, avec la même constante $M$. Par exemple, si $M = 2.0\,\mathrm{mH}$ et le courant du premier circuit augmentent uniformément de $50\,\mathrm{A}$ chaque seconde, l’amplitude de l’f.é.m. induite dans le second circuit est de $2.0 \cdot 10^{-3} \cdot 50\,\mathrm{V} = 0.10\,\mathrm{V}$.
:::

::::teorema{#mutua-induttanza-solenoidi titolo="Inductance mutuelle de deux solénoïdes coaxiaux"}
Un solénoïde de longueur $\ell_1$ à cœur d’air a des tours $N_1$ et est long comparé à son rayon. À l’intérieur, loin de ses extrémités, se trouve une bobine coaxiale avec des tours $N_2$ de la zone $S_2$. L’inductance mutuelle est alors
$$
M = \frac{\mu_0 N_1 N_2 S_2}{\ell_1} .
$$
Par exemple, si le solénoïde externe a des tours $2000$ par mètre, donc $\dfrac{N_1}{\ell_1} = 2000\,\mathrm{m^{-1}}$, et que la bobine intérieure a des tours $100$ de rayon $1.5\,\mathrm{cm}$, alors
$$
M = 4\pi \cdot 10^{-7} \cdot 2000 \cdot 100 \cdot \pi \cdot 0.015^2\,\mathrm{H} = 1.8 \cdot 10^{-4}\,\mathrm{H} .
$$
Si le courant dans le solénoïde externe augmente de $40\,\mathrm{A}$ chaque seconde, l’amplitude de l’f.é.m. induite dans la bobine interne est de $1.78 \cdot 10^{-4} \cdot 40\,\mathrm{V} = 7.1 \cdot 10^{-3}\,\mathrm{V}$.

::grafico{assi=0 linee="0,1.4 7,1.4;0,-1.4 7,-1.4;2.5,0.6 4.5,0.6;2.5,-0.6 4.5,-0.6" vettori="0.3,0,2.1,0,B₁;4.9,0,6.7,0" etichette="0.25,1.4,⊙;0.75,1.4,⊙;1.25,1.4,⊙;1.75,1.4,⊙;2.25,1.4,⊙;2.75,1.4,⊙;3.25,1.4,⊙;3.75,1.4,⊙;4.25,1.4,⊙;4.75,1.4,⊙;5.25,1.4,⊙;5.75,1.4,⊙;6.25,1.4,⊙;6.75,1.4,⊙;0.25,-1.4,⊗;0.75,-1.4,⊗;1.25,-1.4,⊗;1.75,-1.4,⊗;2.25,-1.4,⊗;2.75,-1.4,⊗;3.25,-1.4,⊗;3.75,-1.4,⊗;4.25,-1.4,⊗;4.75,-1.4,⊗;5.25,-1.4,⊗;5.75,-1.4,⊗;6.25,-1.4,⊗;6.75,-1.4,⊗;7.4,1.4,1;3.5,0.15,2" unicolore=1 xmin=-0.5 xmax=7.9 ymin=-2 ymax=2 uguale=1 titolo="Coupe transversale de deux solénoïdes coaxiaux. Le solénoïde externe $1$ porte un courant $i_1$ et produit un champ uniforme $\vec{B}_1$ qui passe à travers chaque tour de la bobine interne $2$"}

:::dimostrazione
Le courant $i_1$ dans le solénoïde externe produit un champ interne uniforme $B_1 = \mu_0\,\dfrac{N_1}{\ell_1}\,i_1$ parallèle à l’axe. Le champ est perpendiculaire au plan des tours de la bobine intérieure, de sorte que le flux à travers chaque tour est $B_1 S_2$ et la liaison de flux de ses tours $N_2$ est
$$
\Phi_{21} = N_2 B_1 S_2 = \frac{\mu_0 N_1 N_2 S_2}{\ell_1}\,i_1 .
$$
La définition de l’inductance mutuelle donne $M = \dfrac{\Phi_{21}}{i_1} = \dfrac{\mu_0 N_1 N_2 S_2}{\ell_1}$.
:::
::::

:::osservazione{#verso-mutua-induzione titolo="Direction du courant induit et du transformateur"}
Si la bobine intérieure forme un circuit fermé, la loi de Lenz donne la direction du courant induit. Lorsque le courant dans le solénoïde externe augmente, le flux à travers la bobine augmente. Le courant induit se déplace donc dans la direction opposée à $i_1$, et son champ s’oppose à cette augmentation. Lorsque $i_1$ diminue, le courant induit s’écoule dans la même direction que $i_1$.

Si les deux bobines sont enroulées sur le même tube et que leurs tours ont la même zone, le même flux passe par chaque tour. L’f.é.m. auto-induit dans la première bobine et l’f.é.m. induit dans la seconde sont alors proportionnels à leur nombre respectif de tours, $\dfrac{\mathcal{E}_2}{\mathcal{E}_1} = \dfrac{N_2}{N_1}$. C’est le principe de fonctionnement du transformateur, discuté dans le chapitre sur les courants alternés et les transformateurs.
:::
