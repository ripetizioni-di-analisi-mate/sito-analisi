---
titolo: "Mécanique du point et des systèmes"
sommario: "Décrire les positions et les mouvements, analyser les forces et les liaisons et relier travail et énergie. Étudier l’impulsion, les chocs, le centre de masse et les leviers en précisant les hypothèses des modèles et en vérifiant les résultats."
---

:::osservazione
La mécanique étudie le mouvement des corps et ses causes. Elle répond à trois questions. Où se situe un corps à chaque instant ? Quelles forces modifient son mouvement ? Quelles grandeurs, comme l’énergie, se conservent au cours du mouvement ? Pour chaque problème, on commence par choisir le **système**, c’est-à-dire le corps ou l’ensemble de corps étudié. Une force est intérieure si elle est exercée par un corps du système sur un autre corps du même système. Elle est extérieure si elle provient de l’extérieur du système. On précise ensuite le référentiel, avec son origine et ses axes, ainsi que les hypothèses simplificatrices, par exemple l’absence de frottement.
:::

## Position, vitesse et accélération

:::definizione{#cinematica titolo="Description du mouvement"}
Un **point matériel** est un corps assimilé à un point car ses dimensions et sa rotation n’interviennent pas dans le problème étudié. Une voiture qui voyage une centaine de kilomètres peut être traitée comme une particule ponctuelle.

La **position** du point est donnée par le vecteur $\vec r$ allant de l’origine à ce point. L’**équation du mouvement** $\vec r(t)$ donne la position à chaque instant $t$. La **trajectoire** est la courbe formée par l’ensemble des positions successives.

Le **déplacement** est la différence entre la position finale et la position initiale, $\Delta\vec r=\vec r_f-\vec r_i$. C’est un vecteur et dépend uniquement des deux paramètres. La **distance parcourue** $s$ est la longueur du chemin réel et est toujours positif. Après un tour complet d’une piste, par exemple, le déplacement est nul et la distance parcourue est la longueur de la piste.

La **vitesse** décrit la variation de la position au cours du temps et l’**accélération** celle de la vitesse. Pour chacune, on distingue la valeur moyenne calculée sur un intervalle de temps $\Delta t$ et la valeur instantanée, limite de la valeur moyenne quand la durée de l’intervalle tend vers zéro. Cette limite est une dérivée.

$$
\vec v_{\mathrm m}=\dfrac{\Delta\vec r}{\Delta t},\qquad
\vec v=\dfrac{d\vec r}{dt},\qquad
\vec a_{\mathrm m}=\dfrac{\Delta\vec v}{\Delta t},\qquad
\vec a=\dfrac{d\vec v}{dt}.
$$

La vitesse est mesurée en $\mathrm{m/s}$ et l’accélération en $\mathrm{m/s^2}$. La norme du vecteur vitesse, $|\vec v|$, est appelée **vitesse**. La vitesse moyenne est la distance parcourue divisée par le temps, $\dfrac{s}{\Delta t}$.

En mouvement le long d’une droite, le signe de la vitesse $v_x$ indique le sens du mouvement. Le signe de l’accélération $a_x$ seul ne dit pas si la caisse déplace ou freine. Ce qui importe, c’est la comparaison des deux signes.

- Si $v_x$ et $a_x$ ont le même signe, la vitesse augmente.
- S’ils ont des signes opposés, la vitesse diminue.

Un corps avec $v_x=-5\,\mathrm{m/s}$ et $a_x=-2\,\mathrm{m/s^2}$, par exemple, se déplace dans le sens négatif plus rapidement et plus rapidement. En mouvement courbé, il y a accélération même lorsque la vitesse est constante, parce que la direction de la vitesse change.
:::

:::osservazione
Le mouvement le long d’une droite est lu à partir de trois graphiques.

- Dans le graphique **position en fonction du temps**, la pente est la vitesse. La pente de la droite reliant deux points du graphique est la vitesse moyenne, et la pente de la tangente en un point est la vitesse instantanée.
- Dans le graphique **vitesse en fonction du temps**, la pente est l’accélération et l’aire entre le graphique et l’axe du temps est le déplacement. Les aires situées en dessous de l’axe sont considérées comme négatives. Ajouter les aires comme positives donne la distance parcourue.
- Dans le graphique **accélération en fonction du temps**, l’aire est la variation de la vitesse $\Delta v$.

![La vitesse en fonction du temps suit une droite de 4 à −2 m/s. Les aires algébriques valent +4 m et −1 m.](/figure/fisica-semestre-filtro/meccanica/grafici-moto-fr.svg)

*Dans la figure $v_x=4-2t$ en unités SI. La vitesse est nulle à $t=2\,\mathrm{s}$, où le corps inverse son sens. L’aire du premier triangle est $\dfrac{2\cdot4}{2}=4\,\mathrm{m}$ et celle du second est $\dfrac{1\cdot2}{2}=1\,\mathrm{m}$, sous l’axe. Entre $0$ et $3\,\mathrm{s}$, le déplacement est $4-1=3\,\mathrm{m}$ et la distance parcourue est $4+1=5\,\mathrm{m}$.*
:::

## Mouvement rectiligne et chute libre

:::teorema{#moti-rettilinei titolo="Accélération constante et domaine de validité du modèle"}
Les deux mouvements les plus simples le long d’une droite sont les suivants.

Dans **mouvement uniforme**, la vitesse est constante et l’accélération est nulle. La position augmente proportionnellement au temps : $x=x_0+v_0t$, où $x_0$ est la position au temps $t=0$.

Dans **mouvement uniformément accéléré**, l’accélération $a$ est constante. La vitesse change de la même quantité chaque seconde, et la position est obtenue à partir de l’aire sous le graphique vitesse-temps. Les quatre formules sont les suivantes :

$$
v=v_0+at,\qquad
x=x_0+v_0t+\dfrac12at^2.
$$
$$
x-x_0=\dfrac{v_0+v}{2}\,t,\qquad
v^2=v_0^2+2a(x-x_0).
$$

Les deux premiers donnent la vitesse et la position comme fonctions du temps. Le troisième indique que le déplacement est la vitesse moyenne $\dfrac{v_0+v}{2}$ multipliée par le temps. Il ne tient qu’avec une accélération constante. La quatrième relie vitesse et position sans temps et est utilisée lorsque le temps n’est ni donné ni demandé. Il donne $v^2$, donc le signe de $v$ doit être établi à partir du sens du mouvement.
:::

:::osservazione
Une voiture roule à $v_0=12\,\mathrm{m/s}$ et des freins avec une accélération constante $a=-3\,\mathrm{m/s^2}$. Il s’arrête lorsque $v=0$, c’est-à-dire lorsque $12-3t=0$, donc après $t=4\,\mathrm{s}$. La distance de freinage est $\dfrac{v_0+v}{2}\,t=\dfrac{12+0}{2}\cdot4=24\,\mathrm{m}$. Les formules restent en place jusqu’à l’arrêt de la voiture. Pour $t>4\,\mathrm{s}$, ils donneraient une vitesse négative, c’est-à-dire une voiture qui s’en va vers l’arrière. Si le conducteur prend un temps de réaction $t_r=1\,\mathrm{s}$ avant de freiner, le véhicule couvre $v_0t_r=12\,\mathrm{m}$ à vitesse constante, qui sont ajoutés au $24\,\mathrm{m}$.

La **chute libre** est le mouvement d’un corps soumis uniquement à la force de pesanteur, sans résistance de l’air. Près de la surface de la Terre, tous les corps en chute libre ont la même accélération, dirigée vers le bas, de norme $g\simeq9.81\,\mathrm{m/s^2}$. Elle ne dépend pas de la masse. L’axe $y$ pointant vers le haut, on fixe $a_y=-g$ et utilise les formules de mouvement accéléré uniforme. L’accélération est de $-g$ à chaque instant : pendant que le corps monte, au point le plus élevé et pendant qu’il tombe. Au point le plus élevé, la vitesse est nulle pour un instant et l’accélération est toujours $-g$. Dans l’air, une plume tombe plus lentement qu’une pierre à cause de la résistance de l’air, que le modèle néglige.
:::

## Mouvement dans le plan et mouvement circulaire

:::teorema{#moti-nel-piano titolo="Composantes indépendantes et temps commun"}
Un corps jeté dans l’air avec une vitesse initiale $v_0$, incliné à un angle $\theta$ au-dessus de l’horizontale, effectue **mouvement d’un projectile**. La résistance de l’air est négligée. Le mouvement est étudié en séparant les deux directions, avec $x$ horizontale et $y$ vers le haut.

- Dans la direction horizontale, aucune force n’agit, de sorte que le mouvement est uniforme avec la vitesse $v_0\cos\theta$.
- Dans la direction verticale, la gravité agit, de sorte que le mouvement est uniformément accéléré avec l’accélération $-g$ et la vitesse initiale $v_0\sin\theta$.

Les deux motions sont indépendantes et partagent le temps $t$.

$$
\begin{cases}
x=x_0+v_0\cos\theta\,t,\\
y=y_0+v_0\sin\theta\,t-\dfrac12gt^2,
\end{cases}
\qquad
\begin{cases}
v_x=v_0\cos\theta,\\
v_y=v_0\sin\theta-gt.
\end{cases}
$$

La trajectoire est une parabole. Au point le plus élevé, le sommet, la composante verticale de la vitesse est zéro et la vitesse est horizontale, égale à $v_0\cos\theta$. Si le corps se trouve à la même hauteur à partir de laquelle il a commencé, les **durée du vol** $T$ et les **ensemble image** $R$, c’est-à-dire la distance horizontale couverte, sont :

$$
T=\dfrac{2v_0\sin\theta}{g},\qquad
R=\dfrac{v_0^2\sin(2\theta)}{g}.
$$

Le temps de vol est obtenu en réglant $y=y_0$ dans l’équation verticale, et l’intervalle en multipliant la vitesse horizontale par le temps de vol. La gamme est la plus grande pour $\theta=45^\circ$, car $\sin(2\theta)$ est au plus 1. Deux angles de calcul allant jusqu’à $90^\circ$, comme $30^\circ$ et $60^\circ$, donnent la même plage. Ces deux formules ne tiennent qu’avec des hauteurs de départ et d’atterrissage égales. Si le corps est jeté d’un balcon, l’équation verticale est résolue avec la hauteur d’atterrissage, la solution avec $t>0$ est choisie et elle est remplacée par l’équation horizontale.
:::

:::osservazione
Dans **mouvement circulaire uniforme**, un corps circule autour d’un cercle de rayon $r$ à vitesse constante. La vitesse est tangente au cercle à chaque point, donc elle change continuellement de direction. La **période** $T$ est le temps pris pour un tour. La **vitesse angulaire** $\omega=\dfrac{2\pi}{T}$ est l’angle couvert en une seconde et est mesuré en radians par seconde.

$$
v=\dfrac{2\pi r}{T}=\omega r,\qquad
a_c=\dfrac{v^2}{r}=\omega^2r.
$$

Comme la direction de la vitesse change, le corps a une accélération même si la vitesse est constante. Il s’appelle **accélération centripète**, $a_c$, et pointe vers le centre du cercle. Il dépend du carré de la vitesse, donc à rayon fixe double la vitesse donne quatre fois l’accélération.

Par la deuxième loi de Newton, la somme des forces sur le corps pointe vers le centre et a norme $\dfrac{mv^2}{r}$. Cette somme est appelée la **force centripète**. C’est le nom donné au résultat des forces présentes, comme la tension d’une corde, le frottement des pneus ou la gravité, et ce n’est pas une force supplémentaire à ajouter au dessin.

![Parabole projectile pour 20 m/s à 30 degrés, apex à 5,10 m et portée 35,31 m.](/figure/fisica-semestre-filtro/meccanica/proiettile-fr.svg)

*La figure utilise $g=9.81\,\mathrm{m/s^2}$ et égale la hauteur de lancement et d’atterrissage. A l’apex $v_x$ reste non nul.*

![Vitesse Tangentiel et accélération radiale sur un cercle de rayon 0,80 m.](/figure/fisica-semestre-filtro/meccanica/circolare-fr.svg)

*Avec $v=4\,\mathrm{m/s}$ et $r=0.80\,\mathrm{m}$, $a_c=20\,\mathrm{m/s^2}$. Les flèches de vitesse et d’accélération ont différentes unités : leur longueur ne peut pas être comparée numériquement.*
:::

## Lois de la dynamique

:::teorema{#newton titolo="Lois de Newton et choix du solide étudié"}
Les trois lois de Newton lient les forces au mouvement. Ils tiennent dans un **référentiel galiléen**, c’est-à-dire un référentiel dans lequel un corps sans force reste au repos ou se déplace en mouvement uniforme le long d’une droite. Un laboratoire sur Terre est inertiel à une bonne approximation. Un ascenseur accéléré ne l’est pas.

**Première loi (principe d’inertie).** Si la somme des forces sur un corps est nulle, sa vitesse reste constante. Le corps reste au repos s’il était au repos et continue en mouvement droit uniforme s’il se déplaçait. Une force sert donc à changer la vitesse et à ne pas la maintenir.

**Deuxième loi.** La somme des forces, appelée **résultante**, équivaut à une accélération des temps de masse. C’est une équation entre vecteurs, donc elle tient séparément le long de chaque axe.

$$
\sum\vec F=m\vec a,\qquad
\sum F_x=ma_x,\qquad \sum F_y=ma_y.
$$

Une force de $1\,\mathrm{N}$ donne une masse de $1\,\mathrm{kg}$ une accélération de $1\,\mathrm{m/s^2}$.

**Troisième loi (action et réaction).** Si un corps A exerce une force sur un corps B, alors B exerce sur A une force égale en valeur absolue et en direction et opposée en sens. Les deux forces agissent sur des corps différents, de sorte qu’elles ne s’annulent pas l’une l’autre lorsque l’on étudie seulement un des deux corps. Un livre reposant sur une table, par exemple, est soumis à deux forces : son poids, exercé par la Terre, et la force normale, exercée par la table. Ils équilibrent, mais ils ne sont pas une paire action-réaction, parce que les deux agissent sur le livre. La réaction au poids est la force avec laquelle le livre attire la Terre. La réaction à la force normale est la force avec laquelle le livre presse sur la table.
:::

:::osservazione
Pour appliquer la deuxième loi on dessine le **diagramme du corps libre** : le corps à l’étude seul, avec toutes les forces que les autres corps exercent sur lui. Ensuite, les axes sont choisis, chaque force est résolue dans ses composantes et $\sum F=ma$ est écrit pour chaque axe. Les composantes remplacent la force et ne lui sont pas ajoutés. Sur un plan incliné, il est pratique de choisir un axe le long du plan et un axe perpendiculaire à celui-ci.

Un corps avec zéro résultat est en **équilibre**, c’est-à-dire qu’il a une accélération zéro. Avoir une vitesse zéro à un instant est une condition différente. Une balle lancée vers le haut, à son point le plus élevé, a une vitesse zéro et n’est pas en équilibre, parce que son poids agit sur elle. Dans un problème avec plusieurs organes liés, la deuxième loi est écrite pour chaque organe. Les forces que les corps échangent, comme la tension d’une corde, apparaissent dans les équations des corps uniques et sont éliminées en les ajoutant.

![Force sur un bloc tiré à 30 degrés : tirer 24 N, poids 39,24 N, normale 27,24 N.](/figure/fisica-semestre-filtro/meccanica/corpo-libero-fr.svg)

*Un bloc $4\,\mathrm{kg}$ est tiré par une force $24\,\mathrm{N}$ inclinée à $30^\circ$, sur un plancher sans frottement. verticalement le bloc ne s’accélère pas, donc $N+F\sin30^\circ-mg=0$ et $N=39.24-12=27.24\,\mathrm{N}$. La force normale est inférieure au poids, car la force appliquée soulève partiellement le bloc.*
:::

## Forces usuelles

:::definizione{#forze titolo="Identification des interactions"}
Les forces qui apparaissent le plus souvent dans les problèmes sont six.

La **force de gravité** est l’attraction entre deux masses. Entre deux masses $m_1$ et $m_2$ à distance $r$, il est égal à $F=\dfrac{Gm_1m_2}{r^2}$, avec $G\simeq6.67\cdot10^{-11}\,\mathrm{N\,m^2/kg^2}$. Pour deux sphères, $r$ est la distance entre les centres. La force diminue avec le carré de la distance, donc à deux fois la distance, elle est d’un quart.

Le **poids** est la force de pesanteur que la Terre exerce sur un corps près de sa surface. Il est égal à $\vec P=m\vec g$ et pointe vers le bas. Un corps $70\,\mathrm{kg}$ pèse $70\cdot9.81\simeq687\,\mathrm{N}$. Sur la Lune, le même corps a encore une masse de $70\,\mathrm{kg}$ et pèse environ un sixième de plus.

La **réaction normale** $N$ est la force avec laquelle une surface pousse un corps qui repose dessus. Il est perpendiculaire à la surface. Une surface pousse et ne tire pas, donc $N\ge0$. Si le calcul donne $N<0$, le corps a quitté la surface.

**Tension** $T$ est la force avec laquelle une corde de caractères tire les corps attachés à ses extrémités. Il pointe le long de la corde. Si la corde a une masse négligeable, la tension est la même aux deux extrémités, même lorsque la corde passe au-dessus d’une poulie idéale, c’est-à-dire sans masse ni frottement.

Les deux dernières forces, la friction et la force élastique, sont décrites dans les formules suivantes.

$$
|F_s|\le\mu_sN,\qquad |F_d|=\mu_dN,\qquad F_{\mathrm{el},x}=-kx.
$$

Le **frottement** est la force, parallèle à la surface de contact, qui s’oppose au glissement entre deux corps. Il est de deux types.

- **Frottement statique** $F_s$ agit lorsque le corps est au repos par rapport à la surface. Il n’a pas de valeur fixe : il est égal et opposé à la force tendant à faire glisser le corps, jusqu’à une valeur maximale $\mu_sN$. Un corps avec une frottement statique maximale de $12\,\mathrm{N}$, poussé avec $5\,\mathrm{N}$, reste au repos et la friction est $5\,\mathrm{N}$. Si la poussée dépasse $12\,\mathrm{N}$, le corps se déplace.
- **frottement cinétique** $F_d$ agit lorsque le corps glisse. Il a une norme constante $\mu_dN$ et se sent opposé à la vitesse du corps par rapport à la surface.

Les nombres $\mu_s$ et $\mu_d$ sont appelés coefficients de frottement. Ce sont des nombres purs, dépendent des deux surfaces et généralement $\mu_d<\mu_s$.

La **force élastique** est la force exercée par un ressort déformé. Par **Loi de Hooke**, il est proportionnel à la déformation $x$, c’est-à-dire à la longueur du ressort ou à sa longueur de repos. Le signe moins indique que la force pointe en face de la déformation, donc elle ramène le ressort vers sa longueur de repos. La raideur du ressort $k$ est mesurée en $\mathrm{N/m}$ et est plus grande pour les ressorts plus rigides. Deux ressorts reliés l’un après l’autre (en série) sont équivalents à un ressort plus doux, avec $\dfrac{1}{k_{\mathrm{eq}}}=\dfrac1{k_1}+\dfrac1{k_2}$. Deux ressorts côte à côte (en parallèle) sont équivalents à un ressort plus rigide, avec $k_{\mathrm{eq}}=k_1+k_2$.
:::

:::osservazione
Le **plan incliné** rassemble ces forces. Un bloc de masse $m$ repose sur un plan incliné à l’angle $\theta$. Le poids se décompose en deux composantes, $mg\sin\theta$ parallèle au plan et dirigée vers le bas, et $mg\cos\theta$ perpendiculaire au plan. Dans la direction perpendiculaire, le bloc ne s’accélère pas, donc $N=mg\cos\theta$.

Le bloc reste au repos si la composante du poids parallèle au plan n’excède pas l’intensité maximale du frottement statique, soit si $mg\sin\theta\le\mu_smg\cos\theta$. La division par $mg\cos\theta$ devient $\tan\theta\le\mu_s$. Si le bloc glisse vers le bas, les forces parallèles au plan sont $mg\sin\theta$ vers le bas et la force de frottement cinétique $\mu_dmg\cos\theta$ vers le haut. L’accélération vaut donc $a=g(\sin\theta-\mu_d\cos\theta)$.

![Bloc sur une pente avec poids vertical, force normale perpendiculaire et frottement en pente ascendante.](/figure/fisica-semestre-filtro/meccanica/piano-inclinato-fr.svg)

*Le frottement représenté s’oppose au glissement vers le bas ou à la tendance à glisser vers le bas. Si le bloc glissait vers le haut, le frottement cinétique changerait de sens. Le schéma indique les directions et les sens des forces, sans respecter leurs intensités.*
:::

## Travail, puissance et énergie cinétique

:::teorema{#lavoro-energia titolo="Des forces à la variation de l’énergie cinétique"}
**Travail** $W$ est l’énergie qu’une force transfère à un corps pendant que celui-ci bouge. Pour une force constante $F$ et un déplacement $\Delta r$, il est égal à $W=F\,\Delta r\cos\theta$, où $\theta$ est l’angle entre la force et le déplacement. Il est mesuré en joules, $1\,\mathrm{J}=1\,\mathrm{N\,m}$. Le signe dépend de l’angle.

- Le travail est positif si la force possède une composante dans le sens du déplacement. La force donne de l’énergie au corps.
- Le travail est négatif si la force a une composante opposé au déplacement, comme le frottement. La force prend de l’énergie du corps.
- Le travail est nul si la force est perpendiculaire au déplacement, comme la force normale sur un plan.

Si la force change le long du chemin, le travail est l’intégrale de la force le long du déplacement, c’est-à-dire l’aire sous le graphique de la force contre la position. **Énergie cinétique** $K$ est l’énergie qu’un corps a parce qu’il est en mouvement.

$$
W=\int_i^f\vec F\cdot d\vec r,\qquad
K=\dfrac12mv^2,\qquad W_{\mathrm{tot}}=K_f-K_i.
$$

La troisième formule est le **théorème de l’énergie cinétique** : le travail total de toutes les forces agissant sur un corps équivaut au changement de son énergie cinétique. Un travail total positif augmente la vitesse du corps. Un travail total négatif la diminue. Un corps $2\,\mathrm{kg}$ au repos recevant un travail total de $16\,\mathrm{J}$, par exemple, atteint une énergie cinétique de $16\,\mathrm{J}$, donc $v=\sqrt{\dfrac{2K}{m}}=\sqrt{16}=4\,\mathrm{m/s}$. L’énergie cinétique est un scalaire et est toujours positive ou nulle.
:::

:::osservazione
Une force se développe avec une position selon $F_x=(4\,\mathrm{N/m})\,x$. Entre $x=0$ et $x=3\,\mathrm{m}$ il va de $0$ à $12\,\mathrm{N}$. Le travail est l’aire du triangle sous le graphique, $\dfrac{3\cdot12}{2}=18\,\mathrm{J}$. C’est le travail qu’une force constante égale à la valeur moyenne, $6\,\mathrm{N}$, ferait.

**Puissance** $P$ est le travail effectué en une seconde. Il est mesuré en watts.

$$
P_{\mathrm m}=\dfrac{W}{\Delta t},\qquad P=\vec F\cdot\vec v,\qquad
1\,\mathrm{W}=1\,\mathrm{J/s}.
$$

La première formule donne la puissance moyenne sur un intervalle de temps. La seconde donne la puissance à un instant, comme produit de la force et de la vitesse. Un moteur faisant $600\,\mathrm{J}$ de travail dans $20\,\mathrm{s}$ a une puissance moyenne de $30\,\mathrm{W}$.

Quelqu’un qui tient un poids avec son bras ne travaille pas sur le poids, parce que le déplacement est zéro. Les muscles consomment néanmoins de l’énergie pour rester contractés. **Rendement** $\eta=\dfrac{E_{\mathrm{utile}}}{E_{\mathrm{in}}}$ est la fraction de l’énergie fournie qui est convertie en énergie utile. C’est un nombre entre 0 et 1. Un muscle avec l’efficacité $0.25$ consomme $400\,\mathrm{J}$ pour faire $100\,\mathrm{J}$ de travail, et le reste devient la chaleur.

![Graphique de position de force passant de zéro à 12 N sur 3 m ; aire triangulaire 18 J.](/figure/fisica-semestre-filtro/meccanica/lavoro-fr.svg)

*Utiliser la composante de force le long du déplacement pour calculer l’aire. Ici, la force croît linéairement, de sorte que sa moyenne spatiale est $6\,\mathrm{N}$.*
:::

## Énergie potentielle et conservation de l’énergie

:::teorema{#energia-meccanica titolo="Travail des forces conservatives et bilan du système"}
Une force est **conservative** si le travail qu’elle fournit entre deux points ne dépend que de ces points, quel que soit le chemin suivi. Le poids et la force élastique sont conservateurs. La force de frottement ne l’est pas, car la valeur absolue de son travail est plus grande sur un trajet plus long.

Chaque force conservatrice a une **énergie potentielle** $U$ associé, qui dépend de la position du corps. Elle est définie de telle sorte que le travail de la force égale la diminution de l’énergie potentielle, $W_c=-\Delta U$. Quand un corps descend, par exemple, son poids fait un travail positif et l’énergie potentielle diminue. Seul le changement de $U$ est important, donc le niveau auquel $U=0$ est choisi librement.

$$
U_g=mgy,\qquad U_e=\dfrac12kx^2,\qquad
E_{\mathrm{mecc}}=K+U.
$$
$$
\Delta(K+U)=W_{\mathrm{non\,cons}}.
$$

Les deux premières formules donnent l’énergie potentielle de poids, avec $y$ la hauteur au-dessus du niveau choisi, et l’énergie potentielle élastique d’un ressort déformé par $x$. Le ressort stocke la même énergie, qu’elle soit étirée ou comprimée de la même quantité, car $x$ est carré.

L’**énergie mécanique** est la somme de l’énergie cinétique et potentielle. La dernière formule est le bilan énergétique : le changement d’énergie mécanique équivaut au travail des forces non conservatrices, comme le frottement. Le **principe de conservation de l’énergie mécanique** en découle. Si le travail des forces non conservatives est nul, l’énergie mécanique reste constante, soit $K_i+U_i=K_f+U_f$. Pendant le mouvement, l’énergie passe du potentiel à la cinétique et au dos.

Un corps tombant du repos d’une hauteur $h$, par exemple, a de l’énergie $mgh$ au début et de l’énergie $\dfrac12mv^2$ à la fin. L’équation donne $v=\sqrt{2gh}$. À partir de $h=5\,\mathrm{m}$, la vitesse finale est $\sqrt{2\cdot9.81\cdot5}\simeq9.9\,\mathrm{m/s}$. On obtient le même résultat sur un toboggan sans frottement de forme quelconque, car la réaction normale est perpendiculaire au mouvement et son travail est nul.
:::

:::osservazione
Quand il y a de l’énergie mécanique de friction diminue. Le travail de frottement cinétique sur un corps couvrant une longueur de $s$ sur une surface stationnaire est $W_d=-\mu_dNs$. Elle est négative, car la friction est opposée au déplacement.

Un corps commence par se reposer au sommet d’une pente avec une énergie potentielle de $30\,\mathrm{J}$ par rapport au fond. Le long de la pente, le frottement fait un travail de $-10\,\mathrm{J}$. De l’équilibre, l’énergie cinétique au bas est $30-10=20\,\mathrm{J}$. Le $10\,\mathrm{J}$ manquant n’a pas disparu : il est devenu l’énergie interne du corps et du plan, qui s’est réchauffé. L’énergie totale est toujours conservée.

La méthode de l’énergie donne la vitesse à un point sans étudier le mouvement instant par instant. Il ne donne pas le temps pris ni la direction de la vitesse, pour laquelle les lois du mouvement sont nécessaires.

![Bilan de 30 J. L’énergie potentielle initiale se transforme en 20 J d’énergie cinétique et 10 J d’énergie interne.](/figure/fisica-semestre-filtro/meccanica/energie-fr.svg)

*Choisir $U_g=0$ au bas. Les hauteurs de barre sont proportionnelles aux énergies ; le système complet comprend le corps, la Terre et le plan.*
:::

## Impulsion et quantité de mouvement

:::teorema{#quantita-di-moto titolo="Évolution des forces dans le temps et chocs"}
La **quantité de mouvement** d’un corps est le produit de la masse et de la vitesse, $\vec p=m\vec v$. C’est un vecteur, avec la direction et le sens de la vitesse, et est mesuré en $\mathrm{kg\,m/s}$. L’**impulsion** $\vec J$ d’une force est le produit de la force et le temps pendant lequel elle agit. Si la force varie, elle est l’intégrale de la force au fil du temps, c’est-à-dire l’aire sous le graphique force-temps. Le **théorème de l’impulsion** affirme que l’impulsion du résultat équivaut au changement de la quantité de mouvement.

$$
\vec J_{\mathrm{ext}}=\int_{t_i}^{t_f}\vec F_{\mathrm{ext}}\,dt
=\Delta\vec p,\qquad
\vec F_{\mathrm m}=\dfrac{\vec J}{\Delta t}.
$$

La deuxième formule définit la force moyenne, c’est-à-dire la force constante qui donnerait la même impulsion en même temps. Le théorème explique pourquoi une collision plus longue est moins violente. Pour arrêter un corps, la variation de quantité de mouvement est imposée. Si la durée du choc augmente, l’intensité de la force moyenne diminue. Un coussin gonflable de sécurité, par exemple, augmente le temps nécessaire à l’arrêt de la tête. Une balle $0.5\,\mathrm{kg}$ arrivant à $10\,\mathrm{m/s}$ et s’arrêtant a $\Delta p=-5\,\mathrm{kg\,m/s}$. Si elle s’arrête dans $0.01\,\mathrm{s}$, la force moyenne a norme $500\,\mathrm{N}$, si elle s’arrête dans $0.1\,\mathrm{s}$, elle a norme $50\,\mathrm{N}$.

Dans un système composé de plusieurs corps, les forces intérieures forment des paires d’actions réciproques de même intensité et de sens opposés. Leurs impulsions se compensent donc. On en déduit le **principe de conservation de la quantité de mouvement**. Si la résultante des forces extérieures est nulle, la quantité de mouvement totale du système reste constante. Le principe s’applique aussi à une seule direction si aucune force extérieure n’a de composante selon cette direction. Lors d’un choc, les forces entre les corps sont très supérieures aux forces extérieures. La quantité de mouvement totale est donc pratiquement la même juste avant et juste après le choc.
:::

:::osservazione
Les **collisions** sont classées selon la façon dont varie l’énergie cinétique. La quantité de mouvement totale se conserve dans les trois cas.

- Dans un choc **élastique**, l’énergie cinétique totale se conserve également. Les corps rebondissent sans déformation permanente.
- Dans un choc **inélastique**, une partie de l’énergie cinétique se transforme en chaleur ou en énergie de déformation.
- Après un choc **parfaitement inélastique**, les deux corps restent liés et se déplacent à la même vitesse $v_f$. C’est le cas où la plus grande partie de l’énergie cinétique est perdue.

Pour la collision parfaitement inélastique, la conservation de la quantité de mouvement, $m_1v_1+m_2v_2=(m_1+m_2)v_f$, donne :

$$
v_f=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}.
$$

Un chariot $2\,\mathrm{kg}$ à $3\,\mathrm{m/s}$ heurte un chariot $1\,\mathrm{kg}$ stationnaire et reste attelé à celui-ci. La vitesse finale est $\dfrac{2\cdot3+1\cdot0}{2+1}=2\,\mathrm{m/s}$. L’énergie cinétique était $9\,\mathrm{J}$ avant la collision et est $6\,\mathrm{J}$ après, donc $3\,\mathrm{J}$ est devenu chaleur et déformation.

Certains problèmes sont résolus en deux phases, avec deux principes différents. Dans le **pendule balistique**, une balle s’intègre dans un bloc suspendu, qui monte ensuite. Pendant la collision, la quantité de mouvement est conservée et l’énergie mécanique ne l’est pas, car la collision est parfaitement inélastique. Pendant la montée l’énergie mécanique est conservée. La première phase donne la vitesse du bloc juste après la collision, la seconde donne la hauteur atteinte.

![Pression de force nette triangulaire : base 0,10 s, hauteur 100 N et surface 5 N s.](/figure/fisica-semestre-filtro/meccanica/impulso-fr.svg)

*L’aire du triangle est $\dfrac{0.10\cdot100}{2}=5\,\mathrm{N\,s}$ et l’impulsion est égale à $\Delta p$. La force moyenne est $\dfrac{5}{0.10}=50\,\mathrm{N}$, la moitié de la valeur maximale. Pour obtenir $\Delta v$, $\Delta p$ est divisé par la masse.*
:::

## Centre de masse et systèmes de corps

:::definizione{#centro-di-massa titolo="Position moyenne pondérée par les masses"}
Le **centre de masse** d’un système de corps est le point représentant sa position moyenne, calculée en donnant à chaque corps un poids proportionnel à sa masse. Elle est donc plus proche des corps de plus grande masse. Dans un corps symétrique homogène, il coïncide avec le centre géométrique. Elle peut se trouver à un point où il n’y a pas d’importance, comme le centre d’un anneau.

$$
\vec r_{\mathrm{CM}}=\dfrac{\sum_i m_i\vec r_i}{M},\qquad
M=\sum_i m_i.
$$
$$
\vec p_{\mathrm{tot}}=M\vec v_{\mathrm{CM}},\qquad
M\vec a_{\mathrm{CM}}=\sum\vec F_{\mathrm{ext}}.
$$

Les deux premières formules définissent le centre de masse, avec $M$ la masse totale. Les deux autres décrivent sa mouvement. La quantité de mouvement totale du système est le produit de sa masse totale par la vitesse de son centre de masse. De plus, le centre de masse déplace comme un point de masse $M$ actionné par le seul résultat des forces extérieures. Les forces internes changent le mouvement des parties uniques et non celui du centre de masse. Un plongeur qui tourne et se colle, par exemple, change de forme par les forces internes, et le centre de masse du plongeur suit toujours une parabole.
:::

:::osservazione
Une masse $2\,\mathrm{kg}$ se situe à $x=0$ et une masse $1\,\mathrm{kg}$ à $x=3\,\mathrm{m}$. Le centre de masse est à $x_{\mathrm{CM}}=\dfrac{2\cdot0+1\cdot3}{2+1}=1\,\mathrm{m}$. Elle est plus proche de la masse plus grande, et se trouve toujours entre les deux masses. Le point médian, $1.5\,\mathrm{m}$, ne serait le centre de masse que si les masses étaient égales.

Si le résultat des forces extérieures est zéro, le centre de masse a une vitesse constante. Si le système part du repos, le centre de masse reste au repos. Une personne debout sur un chariot stationnaire, libre de rouler, commence à marcher à droite. Horizontalement, aucune force extérieure n’agit, de sorte que le centre de masse de la personne et du chariot ne se déplace pas, et le chariot roule à gauche.

La conservation de la quantité de mouvement ne signifie pas la conservation de l’énergie cinétique. Deux chariots fixes, maintenus avec un ressort comprimé entre eux, sont libérés. Ils partent en sens opposés avec des quantités de mouvement de même norme et de sens opposés. La quantité de mouvement totale reste nulle. L’énergie cinétique totale, par contre, va de zéro à une valeur positive, au détriment de l’énergie élastique du ressort.

![Deux masses de 2 kg et 1 kg à 0 et 3 m ; centre de masse à 1 m.](/figure/fisica-semestre-filtro/meccanica/centro-massa-fr.svg)

*Les distances par rapport au centre de masse sont $1\,\mathrm{m}$ et $2\,\mathrm{m}$ : la distance de masse multipliée est égale de chaque côté.*
:::

## Équilibre de rotation et leviers

:::teorema{#leve titolo="Forces, moments et solides indéformables"}
Un **solide indéformable** est un corps qui ne se déforme pas : les distances entre ses points restent constantes. Contrairement à une particule ponctuelle, elle peut tourner, de sorte que le point où chaque force est appliquée est également important.

L’effet de rotation d’une force se mesure par son **moment** par rapport à un point $O$, appelé pivot, autour duquel le corps peut tourner. La norme du moment est $\tau=Fb$, où $b$ est le **bras de levier**, c’est-à-dire la distance entre le pivot et la droite sur laquelle la force agit. Le moment est mesuré en $\mathrm{N\,m}$. Une force dont la droite passe par le pivot a bras de levier zéro, donc zéro moment, et ne fait pas tourner le corps. Dans le plan, un signe est donné au moment : positif si la force tend à tourner le corps dans le sens antihoraire, négatif si dans le sens horaire.

Un corps rigide au repos reste en **équilibre** si deux conditions sont remplies ensemble. La somme des forces est zéro, et le corps ne se translaté pas. La somme des moments autour d’un pivot est zéro, et le corps ne tourne pas.

$$
\sum\vec F=0,\qquad \sum\vec\tau_O=0.
$$

Les deux conditions sont indépendantes. Deux forces égales et opposées appliquées à différents points, sur des droites parallèles, ont une somme nulle et un moment total non nul. Ils forment un **couple** et font tourner le corps, comme les mains sur un volant. Dans les problèmes, le pivot est choisi librement. Il est pratique du mettre au point au point où une force inconnue agit, par exemple à une charnière. Cette force a un bras de levier zéro et n’apparaît pas dans l’équation du moment. Il apparaît toujours dans l’équation de force.
:::

:::osservazione
Un **levier** est une barre rigide qui tourne autour d’un point fixe, le point d’appui. C’est en équilibre que les moments des deux forces autour du point d’appui sont égaux et opposés, c’est-à-dire $F_1b_1=F_2b_2$. La force avec le bras de levier plus court est donc plus forte.

L’avant-bras est un levier avec son bourrelet au coude. Une charge de $40\,\mathrm{N}$ est maintenue dans la main, $0.30\,\mathrm{m}$ du coude, avec l’avant-bras horizontal. Le muscle biceps tire $0.05\,\mathrm{m}$ vers le haut du coude. Le poids de l’avant-bras est négligé. De l’équilibre des moments autour du coude, $F_m\cdot0.05=40\cdot0.30$, donc $F_m=\dfrac{12}{0.05}=240\,\mathrm{N}$. Le muscle exerce une force six fois plus forte que la charge, car son bras de levier est six fois plus court.

De l’équilibre des forces verticalement on trouve la force $R_y$ que l’articulation exerce sur l’avant-bras : $R_y+240-40=0$, donc $R_y=-200\,\mathrm{N}$. Le signe moins indique qu’il pointe vers le bas. Si le muscle tire dans une direction inclinée, seul la composante de la force perpendiculaire à l’avant-bras entre dans le moment. Si le poids de l’avant-bras est pris en compte, il est appliqué au centre de sa masse et son moment est ajouté.

![Levier horizontal : coude à zéro, muscle à 5 cm et charge à 30 cm ; points de réaction articulaire vers le bas.](/figure/fisica-semestre-filtro/meccanica/leva-fr.svg)

*Les positions sont à l’échelle le long de l’avant-bras et les flèches sont schématiques. Le muscle et la charge produisent des moments de sens opposés par rapport au coude.*
:::
