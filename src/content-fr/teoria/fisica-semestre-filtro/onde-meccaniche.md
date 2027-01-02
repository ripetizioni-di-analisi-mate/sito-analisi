---
titolo: "Ondes mécaniques et acoustique"
sommario: "De l’oscillation à la propagation. Phase et interférences, énergie, intensité et décibels, célérité du son, échos et effet Doppler."
---

## De l’oscillateur à la source d’ondes

:::osservazione{titolo="Mouvement local et propagation"}
On fait vibrer l’une des extrémités d’une corde tendue. La première portion de corde monte et descend et entraîne la portion voisine, qui entraîne à son tour la suivante. Une déformation, appelée **onde**, se propage ainsi le long de la corde. Le phénomène comporte deux mouvements distincts. Chaque point de la corde oscille autour de sa position de repos sans se déplacer le long de la corde. L’onde, elle, se propage le long de la corde à une vitesse qui lui est propre. Ce chapitre décrit d’abord l’oscillation d’un point, puis la propagation de l’onde.
:::

:::definizione{#armonico titolo="Période, fréquence et mouvement harmonique"}
Un mouvement est **périodique** s’il se reproduit à l’identique à intervalles de temps réguliers. Trois grandeurs le caractérisent.

- La **période** $T$ est la durée d’une oscillation complète. Elle se mesure en secondes.
- La **fréquence** $f=\dfrac1T$ est le nombre d’oscillations par seconde. Elle se mesure en hertz, $1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$. Si le cœur bat 60 fois par minute, on a $T=1\,\mathrm{s}$ et $f=1\,\mathrm{Hz}$.
- La **pulsation** $\omega=2\pi f$ est la fréquence angulaire exprimée en radians par seconde.

Le mouvement périodique le plus simple est le **mouvement harmonique simple**, dans lequel la position varie avec le temps suivant une loi en cosinus. C’est le mouvement d’une masse fixée à un ressort. La position, la vitesse et l’accélération s’écrivent
$$
x(t)=A\cos(\omega t+\varphi),\qquad
v_x(t)=-A\omega\sin(\omega t+\varphi),
$$
$$
a_x(t)=-\omega^2x(t).
$$
L’**amplitude** $A$ est la distance maximale à la position d’équilibre. La **phase initiale** $\varphi$ détermine où se trouve le corps au moment $t=0$. La dernière formule dit que l’accélération est proportionnelle au déplacement et inversement en sens, donc elle pointe toujours vers la position d’équilibre.

Pendant une oscillation, le corps traverse deux situations extrêmes.

- Aux **positions extrêmes** ($x=\pm A$), le corps est au repos pendant un instant. La vitesse est nulle et l’accélération a sa valeur maximale, $a_{\max}=A\omega^2$.
- À la **position d’équilibre** ($x=0$), la vitesse a sa valeur maximale, $v_{\max}=A\omega$, et l’accélération est nulle.

![Position, vitesse et accélération normalisées sur une période, montrant leurs différentes phases.](/figure/fisica-semestre-filtro/onde-meccaniche/oscillator-fr.svg)
:::

:::teorema{titolo="Oscillateur masse-ressort"}
Une masse $m$ est fixée à un ressort de la constante $K$ du ressort. Le ressort exerce la force $-Kx$, donc par Newton, la deuxième loi $ma=-Kx$, c’est-à-dire $a=-\dfrac Km x$. La comparaison avec $a=-\omega^2x$ donne $\omega^2=\dfrac Km$. Le mouvement est donc harmonique, avec :
$$
\omega=\sqrt{\dfrac{K}{m}},\qquad
T=2\pi\sqrt{\dfrac{m}{K}},\qquad
E=\dfrac12KA^2.
$$
La période augmente avec la masse et diminue avec la rigidité du ressort. Elle ne dépend pas de l’amplitude : une oscillation large et une petite durent la même fois. Une masse de $0.50\,\mathrm{kg}$ sur un ressort avec $K=200\,\mathrm{N/m}$ a $T=2\pi\sqrt{\dfrac{0.50}{200}}\simeq0.31\,\mathrm{s}$. L’énergie $E$ de l’oscillateur, par contre, dépend du carré de l’amplitude, donc avec le double de l’amplitude, elle est quatre fois plus grande. Dans ce chapitre, la raideur du ressort est écrite avec un capital $K$, parce que $k$ en minuscules indique plus tard le nombre d’onde. Le modèle néglige la friction, qui dans un véritable oscillateur réduit progressivement l’amplitude.

Si le ressort est vertical, le poids de la masse l’étire par $\dfrac{mg}{K}$ et déplace la position d’équilibre. Les oscillations sur la nouvelle position d’équilibre ont la même période.
:::

## Propagation et mouvement du milieu

:::definizione{#onda titolo="Que transporte une onde mécanique ?"}
Une **onde mécanique** est une perturbation qui se propage dans un milieu matériel, comme une corde, de l’eau ou de l’air. Chaque partie du milieu, déplacée de sa position de repos, déplace la partie voisine et est tirée par des forces élastiques.

Une onde transporte de l’énergie et peu importe. Les particules du milieu oscillent autour de leur propre position et y reviennent. Un bouchon sur un lac, alors qu’une onde passe, se lève et tombe et reste là où il est.

On distingue les ondes selon la direction dans laquelle les particules oscillent par rapport à la direction dans laquelle l’onde avance.

- Dans une onde **transversale**, les particules oscillent perpendiculairement à la direction de propagation. L’onde qui se propage le long d’une corde en est un exemple.
- Dans une onde **longitudinale**, les particules oscillent le long de la direction de propagation. Un exemple est le son, dans quelles zones où l’air est plus comprimé alternent avec des zones où il est plus rarefié.

Seules les ondes longitudinales se propagent dans les liquides et les gaz. Les deux types se propagent dans les solides.

![Comparaison entre l’oscillation transversale des cordes et les déplacements longitudinaux des particules moyennes.](/figure/fisica-semestre-filtro/onde-meccaniche/modes-fr.svg)

Les ondes mécaniques ont besoin d’un milieu, donc le son ne se propage pas dans un vide. Une courte perturbation isolée, telle qu’un clic donné à la corde, est appelée une **impulsion**. Une perturbation qui se répète régulièrement est une onde périodique, et la plus simple est l’onde harmonique, dans laquelle chaque point du milieu effectue un simple mouvement harmonique.
:::

## Lecture des variations spatiales et temporelles et de la phase<span id="lecture-des-variations-dans-lespace-du-temps-et-de-la-phase"></span>

:::teorema{#parametri-onda titolo="Relation entre célérité, longueur d’onde et fréquence"}
Une onde périodique se répète dans le temps et aussi dans l’espace. La **longueur d’onde** $\lambda$ est la distance entre deux crêtes consécutives, c’est-à-dire entre deux points consécutifs du milieu dans le même état. Dans une période $T$ chaque point complète une oscillation et l’onde avance par une longueur d’onde. La célérité de l’onde vaut donc
$$
v=\dfrac{\lambda}{T}=\lambda f.
$$
La vitesse $v$ dépend uniquement du milieu. Sur une corde tendue, c’est :
$$
v=\sqrt{\dfrac{F_T}{\mu_\ell}},
$$
Dans la formule $F_T$ est la tension de la corde, en newtons, et $\mu_\ell$ est sa masse par unité de longueur, en $\mathrm{kg/m}$, obtenue en divisant la masse de la corde par sa longueur. L’onde se propage plus vite sur une corde plus tendue et plus lentement sur une corde plus lourde. Sur une corde avec $F_T=100\,\mathrm{N}$ et $\mu_\ell=0.010\,\mathrm{kg/m}$, la vitesse est $\sqrt{\dfrac{100}{0.010}}=100\,\mathrm{m/s}$.

Les trois quantités dépendent de différentes choses. La fréquence est imposée par la source. La célérité dépend du milieu. La longueur d’onde suit des deux autres, $\lambda=\dfrac vf$. Deux règles suivent.

- Si la source double la fréquence, dans le même milieu, la vitesse reste la même et la longueur d’onde se réduit de moitié.
- Si l’onde passe d’un médium à l’autre, la fréquence reste la même. La vitesse change et, dans la même proportion, la longueur d’onde aussi.
:::

:::definizione{#equazione-onda titolo="Équation d’une onde progressive"}
Une onde harmonique qui avance dans le sens positif de l’axe $x$ est décrite par une fonction de la position $x$ et du temps $t$, ce qui donne le déplacement $y$ de chaque point du milieu à chaque instant :
$$
y(x,t)=A\cos(kx-\omega t+\varphi),\qquad
k=\dfrac{2\pi}{\lambda},\qquad v=\dfrac{\omega}{k}.
$$
Le **nombre d’onde** $k$ est pour l’espace ce que la pulsation $\omega$ est pour le temps. L’argument du cosinus, $kx-\omega t+\varphi$, s’appelle la **phase**. Le signal entre $kx$ et $\omega t$ indique la direction de propagation. Avec le signe moins, l’onde se propage dans le sens positif de l’axe des $x$, car lorsque $t$ augmente, on retrouve la même phase en un point de plus grande abscisse $x$. Avec le signe plus, l’onde se propage dans le sens négatif de l’axe des $x$.

La fonction est lue de deux façons.

- La correction de l’instant $t$ donne un instantané de l’onde, c’est-à-dire le déplacement en fonction de la position. Amplitude et longueur d’onde sont lus à partir de lui.
- La fixation de la position $x$ donne le mouvement d’un seul point dans le temps. L’amplitude et la période en sont lues.

La fréquence ne peut être obtenue à partir de l’instantané seul. La vitesse de l’onde est également nécessaire, puis $f=\dfrac{v}{\lambda}$.

![Deux profils à une période d’un quart et le record de temps d’un point fixe.](/figure/fisica-semestre-filtro/onde-meccaniche/profiles-fr.svg)
:::

:::esempio{titolo="Longueur d’onde des ultrasons"}
L’échographie utilise l’échographie de fréquence $f=2.0\,\mathrm{MHz}$. Dans les tissus mous, le son se déplace à environ $v=1540\,\mathrm{m/s}$. La fréquence est convertie, $2.0\,\mathrm{MHz}=2.0\cdot10^6\,\mathrm{Hz}$, et on calcule $\lambda=\dfrac{v}{f}=\dfrac{1540}{2.0\cdot10^6}=7.7\cdot10^{-4}\,\mathrm{m}=0.77\,\mathrm{mm}$. La longueur d’onde indique la taille des moindres détails que l’image peut distinguer. C’est pourquoi une fréquence plus élevée donne une image plus détaillée.
:::

## Superposition, phase et interférences

:::teorema{#interferenza titolo="Addition de perturbations dans un milieu linéaire"}
Lorsque deux ondes se rencontrent au même point, le déplacement résultant est la somme des deux déplacements. C’est le **principe de superposition**. Après la réunion, chaque onde continue à être inchangée, comme si l’autre n’y était pas allée. L’effet de la somme est appelé **interférence**.

Pour deux ondes harmoniques de la même fréquence, le résultat dépend du **déphasage** $\Delta\varphi$, c’est-à-dire de la distance entre une onde et l’autre. L’amplitude $A_R$ résultante est donnée par :
$$
A_R^2=A_1^2+A_2^2+2A_1A_2\cos\Delta\varphi.
$$
Les deux cas extrêmes sont les suivants.

- **Interactions constructives.** Les ondes sont en phase ($\Delta\varphi=0$) : les crêtes de l’une coïncident avec les crêtes de l’autre. Les amplitudes ajoutent, $A_R=A_1+A_2$.
- **Une interférence destructive.** Les ondes sont en antiphase ($\Delta\varphi=\pi$) : les crêtes de l’une coïncident avec les creux de l’autre. Les amplitudes soustrèrent, $A_R=|A_1-A_2|$. Si les deux amplitudes sont égales, le résultat est zéro.

Pour les valeurs intermédiaires, la formule est utilisée. Avec des amplitudes égales $A$ et $\Delta\varphi=\dfrac{\pi}{2}$, le cosinus est zéro et $A_R=\sqrt{A^2+A^2}=\sqrt2\,A$.

![Somme de deux sinusoïdes d’égale amplitude pour trois différences de phase : zéro, pi sur deux et pi.](/figure/fisica-semestre-filtro/onde-meccaniche/interference-fr.svg)

La différence de phase résulte souvent d’une différence de chemin. Deux sources identiques, vibrantes en phase, émettent des ondes qui atteignent un point après avoir parcouru différentes distances. Si $\Delta\ell$ est la différence entre les deux distances, deux règles s’appliquent.

- Si $\Delta\ell$ est un multiple entier de la longueur d’onde ($0$, $\lambda$, $2\lambda$,...), les ondes arrivent en phase et l’interférence est constructive.
- Si $\Delta\ell$ est un multiple impair de la demi-longueur d’onde ($\dfrac{\lambda}{2}$, $\dfrac{3\lambda}{2}$, …), les ondes arrivent en opposition de phase et l’interférence est destructive.

L’interférence n’est observée que si les deux sources sont **cohérente**, c’est-à-dire si leur différence de phase reste constante au fil du temps. Deux sources indépendantes, comme deux personnes parlant, ne sont pas cohérentes. Dans ce cas, les intensités des deux ondes ajoutent et non les amplitudes.
:::

:::osservazione{titolo="Nœuds d’une onde stationnaire"}
Deux ondes identiques se déplaçant dans des directions opposées, comme une onde sur une corde et sa réflexion à l’extrémité fixe, superposent et forment une **onde stationnaire**, $y=2A\cos(kx)\cos(\omega t)$. Dans une onde stationnaire, la forme ne progresse pas. Certains points, appelés **noeuds**, restent toujours au repos. À mi-chemin entre deux nœuds se trouvent les points oscillant avec une amplitude maximale, appelée **ventres**. Deux nœuds consécutifs sont à moitié distants d’une longueur d’onde. C’est ce qui se passe dans les cordes d’une guitare.
:::

## Énergie, puissance et répartition spatiale

:::definizione{#intensita titolo="Du transfert d’énergie à l’intensité"}
Une onde transporte de l’énergie. La **puissance** $P$ de l’onde est l’énergie traversant une surface en une seconde, $P=\dfrac{\Delta E}{\Delta t}$, et est mesuré en watts. L’**intensité** $I$ est la puissance traversant une surface perpendiculaire à la direction de propagation, divisée par l’aire $S$ de la surface :
$$
I=\dfrac{P}{S}.
$$
L’intensité est mesurée en $\mathrm{W/m^2}$. La même puissance concentrée sur une aire plus petite donne une intensité plus grande. Un faisceau ultrasonore de puissance $0.10\,\mathrm{W}$ sur une aire de $2.0\,\mathrm{cm^2}=2.0\cdot10^{-4}\,\mathrm{m^2}$ a une intensité $\dfrac{0.10}{2.0\cdot10^{-4}}=500\,\mathrm{W/m^2}$.

Pour une onde harmonique sur une corde, la puissance moyenne est :
$$
P_{\mathrm m}=\dfrac12\mu_\ell v\omega^2A^2.
$$
Le résultat important est que la puissance, et donc l’intensité, est proportionnelle au carré de l’amplitude. Cela vaut pour toutes les ondes. Une onde avec double l’amplitude porte quatre fois plus d’énergie. Pour une amplitude égale, la puissance est aussi proportionnelle au carré de la fréquence.
:::

:::teorema{#inverso-quadrato titolo="Propagation sphérique sans absorption"}
Une petite source émettant de façon égale dans toutes les directions produit une onde sphérique. À la distance $r$ de la source, la puissance $P$ est répartie sur une sphère de l’aire $4\pi r^2$. Si le milieu n’absorbe pas d’énergie, l’intensité est :
$$
I(r)=\dfrac{P}{4\pi r^2},\qquad
\dfrac{I_2}{I_1}=\left(\dfrac{r_1}{r_2}\right)^2.
$$
C’est la **loi en inverse du carré de la distance**. Au double de la distance, la surface de la sphère est quatre fois plus grande, donc l’intensité est d’un quart. Trois fois la distance, c’est un neuvième. La puissance totale est la même : elle est répartie sur une surface plus grande. Puisque l’intensité est proportionnelle au carré de l’amplitude, l’amplitude diminue sous la forme de $\dfrac1r$.

![Intensité relative par rapport à la distance relative pour une source sphérique idéale.](/figure/fisica-semestre-filtro/onde-meccaniche/spreading-fr.svg)

La loi s’applique à une source petite par rapport à la distance, émettant dans toutes les directions, dans un milieu qui n’absorbe pas. Un faisceau étroit, comme celui d’une sonde ultrasonique, ne s’étend pas sur une sphère, de sorte que son intensité diminue plus lentement avec la distance. Dans un milieu absorbant, comme les tissus, l’intensité diminue plus rapidement et l’énergie absorbée chauffe le milieu.
:::

## Son, pression et échos

:::definizione{#suono titolo="Propagation acoustique dans les milieux matériels"}
Le **son** est une onde longitudinale qui se propage dans un gaz, un liquide ou un solide. Dans l’air, il s’agit d’une succession de zones où la pression est légèrement supérieure à la normale (compressions) et de zones où elle est légèrement inférieure (rafacturages). La différence entre la pression en un point et la pression normale est appelée **pression acoustique** $p'$. Il est positif dans les compressions et négatif dans les raresfabrications, et est minuscule par rapport à la pression atmosphérique. La vitesse du son dans un fluide est :
$$
v=\sqrt{\dfrac{B}{\rho}},
$$
Dans la formule $\rho$ est la masse volumique et $B$ est le **module de compressibilité**, qui mesure la résistance du milieu à la compression. Le son est plus rapide dans les médias qui sont difficiles à compresser. C’est pourquoi il est plus rapide dans les liquides et les solides que dans les gaz, même s’ils sont plus denses.

| Moyenne | Vitesse du son |
| --- | --- |
| Air à $20\,^\circ\mathrm{C}$ | $343\,\mathrm{m/s}$ |
| Eau | environ $1480\,\mathrm{m/s}$ |
| Tissus mous | environ $1540\,\mathrm{m/s}$ |

Dans l’air, la vitesse augmente avec la température.

Dans une onde sonore, chaque particule d’air oscille en allers et retours dans la direction de la propagation. Si le déplacement des particules est $\xi=A\cos(kx-\omega t)$, la pression acoustique est :
$$
p'=-B\dfrac{\partial\xi}{\partial x}
=BkA\sin(kx-\omega t).
$$
Le déplacement est un cosinus et la pression est un sinus, de sorte que les deux sont décalés par un quart de longueur d’onde. La pression est plus élevée aux points où le déplacement est nul. La raison en est que l’air est comprimé là où les particules de chaque côté se sont rapprochées, et à ce moment la particule centrale n’a pas bougé.

![Déplacement et pression normalisés au même instant : les maxima de pression ne coïncident pas avec les maxima de déplacement.](/figure/fisica-semestre-filtro/onde-meccaniche/sound-phase-fr.svg)

Les caractéristiques physiques du son correspondent à ce qui est perçu.

- **Fréquence** détermine le pas du son. Un son à haute fréquence est à haute tension, un son à basse fréquence est à basse fréquence.
- **Intensité** détermine la sonorité. La sensation dépend également de la fréquence, car l’oreille est la plus sensible entre 1000 et 4000 Hz.

L’oreille humaine perçoit des sons de fréquence entre environ $20\,\mathrm{Hz}$ et $20\,\mathrm{kHz}$. En dessous de $20\,\mathrm{Hz}$, on parle de **infrasons** et au-dessus de $20\,\mathrm{kHz}$ de **ultrasons**.

Un **écho** est un son qui revient à la source après avoir été réfléchi par un obstacle. Le son voyage la distance $d$ entre la source et l’obstacle deux fois, dehors et en arrière, donc $2d=v\,\Delta t$, où $\Delta t$ est le temps entre l’émission et le retour :
$$
d=\dfrac{v\Delta t}{2}.
$$
Le balayage par ultrasons fonctionne de cette façon. La sonde émet un pouls d’échographie et mesure la durée de retour de l’écho de chaque structure. Avec $v=1540\,\mathrm{m/s}$, un écho revenant après $\Delta t=40\,\mu\mathrm{s}=40\cdot10^{-6}\,\mathrm{s}$ vient d’une profondeur $d=\dfrac{1540\cdot40\cdot10^{-6}}{2}=0.0308\,\mathrm{m}=30.8\,\mathrm{mm}$.

![Les chemins sortants et retournant entre le transducteur et le réflecteur, avec deux impulsions séparées dans le temps.](/figure/fisica-semestre-filtro/onde-meccaniche/echo-fr.svg)
:::

## Niveaux sonores et échelle logarithmique

:::definizione{#decibel titolo="Niveau d’intensité sonore"}
L’oreille perçoit des intensités très différentes. Le son sonore le plus faible a une intensité d’environ $10^{-12}\,\mathrm{W/m^2}$ et celui qui cause des douleurs d’environ $1\,\mathrm{W/m^2}$, un million de fois plus grand. Pour exprimer ces différentes valeurs avec des nombres pratiques, on utilise une échelle logarithmique, la **niveau d’intensité sonore** $L_I$, mesurée en **décibels** (dB) :
$$
L_I=10\log_{10}\left(\dfrac{I}{I_0}\right)\,\mathrm{dB},
\qquad I_0=10^{-12}\,\mathrm{W/m^2}.
$$
L’intensité de référence $I_0$ est celle du son sonore le plus faible. Un son avec $I=I_0$ a le niveau $10\log_{10}1=0\,\mathrm{dB}$, donc $0\,\mathrm{dB}$ ne signifie pas l’absence de son. Un son avec $I=10^{-6}\,\mathrm{W/m^2}$, comme une conversation, a le niveau $10\log_{10}\dfrac{10^{-6}}{10^{-12}}=10\cdot6=60\,\mathrm{dB}$. La douleur apparaît autour de $120\,\mathrm{dB}$.

![Les augmentations égales du niveau correspondent à des facteurs d’intensité multiples égaux.](/figure/fisica-semestre-filtro/onde-meccaniche/decibels-fr.svg)

L’intensité est obtenue à partir du niveau avec la formule inverse. Écrire $\ell$ pour le nombre de décibels :
$$
I=I_0\,10^{\dfrac{\ell}{10}},\qquad
\Delta\ell=10\log_{10}\left(\dfrac{I_2}{I_1}\right).
$$
La deuxième formule donne la différence de niveau entre deux sons. Sur une échelle logarithmique, une multiplication de l’intensité correspond à un ajout au niveau.

- Une intensité 10 fois plus grande donne $10\log_{10}10=10\,\mathrm{dB}$ plus. Une intensité 100 fois plus grande donne $20\,\mathrm{dB}$ plus.
- Doubler l’intensité donne $10\log_{10}2\simeq3\,\mathrm{dB}$ plus.
- Le fait de doubler la distance d’une source sphérique fait un quart d’intensité, et le niveau tombe de $10\log_{10}4\simeq6\,\mathrm{dB}$.

Les niveaux de deux sources ne s’ajoutent pas. Les intensités s’ajoutent. Deux instruments produisant chacun $60\,\mathrm{dB}$ donnent ensemble double l’intensité, donc un niveau de $60+3=63\,\mathrm{dB}$, et non $120\,\mathrm{dB}$.

L’intensité d’une onde sonore est proportionnelle au carré de la pression acoustique, $I=\dfrac{p_{\mathrm{rms}}^2}{\rho v}$, où $p_{\mathrm{rms}}=\dfrac{p_{\max}}{\sqrt2}$ est la valeur effective (moyenne-carré de la racine) de la pression. Si deux pressions sont comparées, le facteur 20 apparaît donc dans la formule de niveau au lieu de 10: $\Delta\ell=20\log_{10}\left(\dfrac{p_{\mathrm{rms},2}}{p_{\mathrm{rms},1}}\right)$. Une pression acoustique 10 fois plus grande correspond à $20\,\mathrm{dB}$ de plus.
:::

## Effet Doppler et rôle du milieu

:::osservazione{#doppler titolo="Dénombrement des fronts d’onde rencontrés"}
L’**Effet Doppler** est le changement de fréquence perçue lorsque la source du son et l’auditeur se déplacent l’un par rapport à l’autre. Une sirène d’ambulance semble plus piquée en s’approchant et moins piquée en reculant. La règle générale est que la fréquence perçue augmente lorsque la source et l’observateur approchent et diminue lorsqu’ils se séparent.

Considérer d’abord un observateur se déplaçant avec la vitesse $u$ vers une source fixe. Les crêtes des ondes sont séparées par $\lambda=\dfrac vf$ et se déplacent à la vitesse $v$. L’observateur se dirige vers eux, les rencontre donc à la vitesse $v+u$ et en reçoit plus chaque seconde :
$$
f_{\mathrm{oss}}=f\dfrac{v+u}{v}.
$$
Si l’observateur s’éloigne, $v-u$ est utilisé et la fréquence diminue. La vitesse du son dans l’air est toujours $v$.

Considérer ensuite une source se déplaçant avec la vitesse $u_s$ vers un observateur stationnaire. Entre l’émission d’une crête et la prochaine période $T$ passe, pendant laquelle la source avance par $u_sT$. Devant la source, les crêtes sont donc plus rapprochées, c’est-à-dire que la longueur d’onde est plus courte et la fréquence perçue est plus élevée :
$$
\lambda_{\mathrm{front}}=(v-u_s)T,
\qquad f_{\mathrm{oss}}=f\dfrac{v}{v-u_s}.
$$
Derrière la source, les crêtes sont plus éloignées, la longueur d’onde est $(v+u_s)T$ et la fréquence perçue est $f\dfrac{v}{v+u_s}$. Une ambulance avec une sirène $1000\,\mathrm{Hz}$ qui approche à $30\,\mathrm{m/s}$, avec $v=343\,\mathrm{m/s}$, est perçue à $1000\cdot\dfrac{343}{343-30}\simeq1096\,\mathrm{Hz}$. Après qu’il ait passé, il est perçu à $1000\cdot\dfrac{343}{343+30}\simeq920\,\mathrm{Hz}$. Les formules pour les deux cas, observatrices mobiles et sources mobiles, sont différentes et donnent des résultats presque égaux lorsque les vitesses sont beaucoup plus faibles que la vitesse du son.

![Fronts circulaires émis à intervalles de temps égaux par une source en progression : plus près ensemble devant et plus loin derrière.](/figure/fisica-semestre-filtro/onde-meccaniche/doppler-fr.svg)

Dans le médicament, l’effet Doppler est utilisé pour mesurer la vitesse sanguine (**Échographie Doppler**). La sonde envoie des ultrasons, qui se reflète par le déplacement des globules rouges et retourne à la sonde avec une fréquence différente. L’effet se produit deux fois : la cellule reçoit l’onde en tant qu’observateur en mouvement et la renvoie comme source en mouvement. À partir du changement de fréquence, l’instrument calcule la vitesse sanguine. Seul le composant de la vitesse le long de la direction du faisceau est mesuré, de sorte qu’un récipient perpendiculaire au faisceau ne donne aucun changement de fréquence.
:::
