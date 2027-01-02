---
titolo: "Physique pour le TOLC-S"
sommario: "Étudier les mesures, le mouvement, les forces, l’énergie, les fluides, la chaleur, les ondes, l’optique et l’électromagnétisme à l’aide de modèles, d’exemples et de graphiques. Découvrir les bases de la physique moderne."
---

## Mesures, unités et vecteurs

:::definizione{#misure titolo="Grandeur physique et unité de mesure"}
Une **grandeur physique** est une propriété qui peut être mesurée, par exemple une longueur, une masse ou une durée. Mesurer cela signifie la comparer avec une norme, l’**unité de mesure** : la mesure $2\,\mathrm{m}$ indique que la longueur contient le compteur deux fois. Les unités utilisées en physique sont celles du **Système international** (SI). Il faut ici le compteur ($\mathrm{m}$) pour la longueur, le kilogramme ($\mathrm{kg}$) pour la masse, le second ($\mathrm{s}$) pour le temps, le kelvin ($\mathrm{K}$) pour la température et l’ampère ($\mathrm{A}$) pour le courant électrique. Les autres unités sont des produits et des rapports de ceux-ci, comme le compteur par seconde pour la vitesse.

Un **préfixe** multiplie l’unité par une puissance de dix : kilo ($\mathrm{k}$) par $10^{3}$, centi ($\mathrm{c}$) par $10^{-2}$, milli ($\mathrm{m}$) par $10^{-3}$. Un **conversion** change le nombre et l’unité ensemble et laisse la quantité inchangée, comme dans $1.5\,\mathrm{km}=1500\,\mathrm{m}$. Dans une aire ou un volume, l’unité est carrée ou cube, et le facteur de conversion est le suivant :
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm{m})^2=10^{-4}\,\mathrm{m^2},\qquad
1\,\mathrm{cm^3}=(10^{-2}\,\mathrm{m})^3=10^{-6}\,\mathrm{m^3}.
$$
Un litre est $1\,\mathrm{L}=1000\,\mathrm{cm^3}=10^{-3}\,\mathrm{m^3}$, donc un demi-litre occupe $5\cdot10^{-4}\,\mathrm{m^3}$.
:::

:::esempio{titolo="Conversion d’une vitesse"}
Une voiture voyage à $72\,\mathrm{km/h}$. Un kilomètre est $1000\,\mathrm{m}$ et une heure est $3600\,\mathrm{s}$, donc
$$
72\,\frac{\mathrm{km}}{\mathrm{h}}
=72\,\frac{1000\,\mathrm{m}}{3600\,\mathrm{s}}
=20\,\mathrm{m/s}.
$$
Le rapport longueur/temps a l’unité de vitesse. Une formule correcte est **dimensionnellement cohérente** : elle ajoute et n’assimile que des quantités à la même unité, de sorte qu’une vitesse et une distance ne peuvent pas être ajoutées.
:::

:::definizione{#vettori titolo="Scalaires et vecteurs"}
Une quantité **scalaire** est entièrement décrite par un nombre avec son unité : masse, température et énergie sont scalaires. Un **vecteur**, tel que le déplacement, la vitesse ou la force, a trois éléments.

- La **norme** est la valeur avec son unité, positive ou zéro.
- Le **sens** est la droite sur laquelle se trouve le vecteur.
- Le **sens** est l’une des deux façons de voyager le long de cette droite.

Un vecteur est dessiné comme une flèche et écrit $\vec F$ ; la lettre sans la flèche, $F$, indique la norme.

Un **Axe orienté** est une droite avec un sens positif. Pour un vecteur parallèle à un axe, sa **composante** sur cet axe est égale à sa norme affectée du signe $+$ s’il est orienté dans le sens de l’axe et du signe $-$ dans le cas contraire. Des vecteurs sur la même droite sont ajoutés en ajoutant leurs composantes : un déplacement de $10\,\mathrm{m}$ est et un de $4\,\mathrm{m}$ ouest sont équivalents à $10\,\mathrm{m}-4\,\mathrm{m}=6\,\mathrm{m}$ est. Deux vecteurs perpendiculaires de normes $F_x$ et $F_y$ forment les côtés de l’angle droit d’un triangle rectangle. Leur somme correspond à l’hypoténuse et a pour norme $\sqrt{F_x^2+F_y^2}$. Un déplacement de $3\,\mathrm{m}$ vers l’est suivi d’un déplacement de $4\,\mathrm{m}$ vers le nord mène à $\sqrt{3^2+4^2}\,\mathrm{m}=5\,\mathrm{m}$ du point de départ.

Le **produit scalaire** est le nombre $\vec F\cdot\vec s=Fs\cos\theta$, où $\theta$ (theta) est l’angle entre les deux vecteurs et $F\cos\theta$ est la composante de $\vec F$ le long de $\vec s$. Il est utilisé pour définir le travail.
:::

:::osservazione
Chaque mesure a une **incertitude**. La notation $L=(12.0\pm0.2)\,\mathrm{cm}$, où $\pm$ est lue « plus ou moins », indique une longueur entre $11.8\,\mathrm{cm}$ et $12.2\,\mathrm{cm}$. L’**incertitude relative** est le rapport de l’incertitude à la valeur mesurée, $\dfrac{0.2\,\mathrm{cm}}{12.0\,\mathrm{cm}}\approx0.017$, environ $1.7\%$ ; $\approx$ est lu «approximativement égal à». Les chiffres écrits montrent la précision : $12.0\,\mathrm{cm}$ est une lecture au dixième d’un centimètre, et l’écriture de $12.00\,\mathrm{cm}$ revendiquerait une précision au centième que la mesure n’a pas.

**Erreurs aléatoires** déplace les lectures répétées parfois vers le haut et parfois vers le bas, donc la moyenne réduit leur effet. Une **erreur systématique**, comme celui d’un équilibre mal étalonné, déplace toutes les lectures de la même façon et reste dans la moyenne.
:::

## Position, vitesse et accélération

:::definizione{#cinematica titolo="Déplacement et vitesse moyenne"}
Le mouvement le long d’une droite est décrit en fixant un axe orienté et une **origine** sur celui-ci. La **position** $x$ est la distance du corps par rapport à l’origine, en mètres, avec le signe $+$ sur le côté vers lequel les points d’axe et $-$ sur l’autre ; $x(t)$ est la position au temps $t$.

La lettre $\Delta$ (delta) en face d’une quantité indique son changement : valeur finale moins valeur initiale. Le **déplacement** est $\Delta x=x_f-x_i$, positif si le corps a déplacé dans le sens de l’axe et négatif autrement. La **distance parcourue** est la longueur de tout le chemin et est positif ou zéro. La **vitesse moyenne** est le déplacement divisé par l’intervalle de temps $\Delta t$ dans lequel il se produit,
$$
v_m=\frac{\Delta x}{\Delta t},
$$
et est mesurée en mètres par seconde. La vitesse à un instant est la vitesse moyenne sur un intervalle très court autour de cet instant.

Un corps qui commence à partir de $2\,\mathrm{m}$, atteint $10\,\mathrm{m}$ et retourne à $6\,\mathrm{m}$ dans $4\,\mathrm{s}$ a déplacement $6\,\mathrm{m}-2\,\mathrm{m}=4\,\mathrm{m}$, distance parcourue $8\,\mathrm{m}+4\,\mathrm{m}=12\,\mathrm{m}$ et vitesse moyenne $\dfrac{4\,\mathrm{m}}{4\,\mathrm{s}}=1\,\mathrm{m/s}$. Un tour complet de retour au départ donne zéro déplacement, bien que la distance parcourue soit positive.

Sur un **graphique position-temps**, avec $t$ horizontal et $x$, la vitesse moyenne entre deux instants est la pente du segment reliant les deux points. Une droite ascendante représente une vitesse positive constante (**mouvement rectiligne uniforme**) ; une droite horizontale représente un corps au repos. Lorsque les graphiques de deux corps se rencontrent, les corps ont la même position au même instant.
:::

:::teorema{#moto-uniformemente-accelerato titolo="Mouvement à accélération constante"}
L’**accélération** est la variation de vitesse divisée par l’intervalle de temps dans lequel elle se produit, $a=\dfrac{\Delta v}{\Delta t}$. Il est mesuré en $\mathrm{m/s^2}$ : avec $a=2\,\mathrm{m/s^2}$, la vitesse augmente de $2\,\mathrm{m/s}$ chaque seconde. Si $a$ est constant et $x_0$, $v_0$ est la position et la vitesse au temps $t=0$, alors
$$
v=v_0+at,\qquad x=x_0+v_0t+\frac12at^2.
$$
L’élimination du temps entre les deux lois donne $v^2-v_0^2=2a(x-x_0)$. Les quantités sont des composantes le long du même axe, donc ils ont un signe. Si la vitesse et l’accélération ont le même signal, le corps s’accélère ; s’ils ont des signes opposés, il ralentit jusqu’à ce qu’il s’arrête et, si l’accélération persiste, il s’en va dans le sens opposé.

Une voiture voyageant à $v_0=20\,\mathrm{m/s}$ et freinant avec $a=-4\,\mathrm{m/s^2}$ stops ($v=0$) après $t=\dfrac{20\,\mathrm{m/s}}{4\,\mathrm{m/s^2}}=5\,\mathrm{s}$. Pendant le freinage, il couvre $x-x_0=\dfrac{0-(20\,\mathrm{m/s})^2}{2\cdot(-4\,\mathrm{m/s^2})}=50\,\mathrm{m}$.
:::

:::esempio{titolo="Déduire une distance du graphique de la vitesse en fonction du temps"}
Un corps commence à se reposer, donc $v_0=0$, et a une accélération $2\,\mathrm{m/s^2}$ pour $3\,\mathrm{s}$. La vitesse finale est $2\,\mathrm{m/s^2}\cdot3\,\mathrm{s}=6\,\mathrm{m/s}$ et le déplacement est $\dfrac12\cdot2\,\mathrm{m/s^2}\cdot(3\,\mathrm{s})^2=9\,\mathrm{m}$. Sur un graphique vitesse-temps, le déplacement est l’aire entre le graphique et l’axe du temps, ici un triangle de base $3\,\mathrm{s}$ et de hauteur $6\,\mathrm{m/s}$, de l’aire $\dfrac12\cdot3\,\mathrm{s}\cdot6\,\mathrm{m/s}=9\,\mathrm{m}$. Le produit de la vitesse finale et du temps, $18\,\mathrm{m}$, est le double du déplacement, car le corps atteint $6\,\mathrm{m/s}$ seulement à la fin.

::grafico{f="2*x" xmin=0 xmax=3.5 ymin=0 ymax=7 nomi="t,v" area="2*x;0;0;3" punti="3,6,pieno" legenda="v=2t" titolo="Temps en secondes et vitesse en m/s. L’aire correspond à un déplacement de 9 m."}
:::

:::osservazione
Près de la surface de la Terre, si la résistance de l’air est négligeable, tous les corps tombent avec la même accélération, dirigés vers le bas. C’est l’**accélération due à la gravité** $g\approx9.8\,\mathrm{m/s^2}$ ; dans les calculs rapides, le $10\,\mathrm{m/s^2}$ est utilisé. Avec l’axe vertical pointant vers le haut, $a=-g$ à la fois pendant que le corps monte et pendant qu’il tombe.

Une pierre projetée vers le haut à $20\,\mathrm{m/s}$ a $v=20\,\mathrm{m/s}-10\,\mathrm{m/s^2}\cdot t$, donc elle s’arrête après $2\,\mathrm{s}$, à la hauteur $20\,\mathrm{m/s}\cdot2\,\mathrm{s}-\dfrac12\cdot10\,\mathrm{m/s^2}\cdot(2\,\mathrm{s})^2=20\,\mathrm{m}$. Au point le plus élevé, la vitesse est nulle pour un instant, alors que l’accélération est toujours $-g$.
:::

## Forces, équilibre et mouvement circulaire

:::teorema{#dinamica titolo="Lois de Newton"}
Une **force** est une action, telle qu’une poussée ou une traction, qu’un corps exerce sur un autre et qui change sa vitesse ou la déforme. C’est un vecteur, mesuré en newtons ($\mathrm{N}$). La **masse** $m$, en kilogrammes, mesure la résistance d’un corps aux changements de vitesse. La **résultante** $\sum\vec F$ est la somme vectorielle de toutes les forces appliquées à un corps ; $\sum$ est lu « somme de ». Les lois de Newton tiennent pour un observateur non accélérant, appelé un **référentiel galiléen** ; un observateur au repos par rapport au sol est une bonne approximation.

- **Première loi.** Si le résultat est zéro, la vitesse du corps reste constante, c’est-à-dire que le corps reste au repos ou continue en ligne droite à la même vitesse.
- **Deuxième loi.** Pour un corps de masse constante $\sum\vec F=m\vec a$, l’accélération a donc la direction et le sens du résultat. La loi est écrite séparément sur chaque axe. Il s’ensuit que $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$.
- **Troisième loi.** Si un corps A exerce une force sur un corps B, alors B exerce sur A une force de même grandeur et sens opposé. Les deux forces, appelées action et réaction, agissent sur différents corps.

Une caisse $4\,\mathrm{kg}$ tirée à droite avec $18\,\mathrm{N}$ et ralentie par une force de frottement de $6\,\mathrm{N}$, en face du mouvement, a le résultat $18\,\mathrm{N}-6\,\mathrm{N}=12\,\mathrm{N}$, pas $18\,\mathrm{N}$, et l’accélération $\dfrac{12\,\mathrm{N}}{4\,\mathrm{kg}}=3\,\mathrm{m/s^2}$ à droite. Un livre au repos sur une table est actionné par son poids et la force de la table, quel équilibre ; la réaction au poids est plutôt la traction du livre sur la Terre.
:::

:::definizione{#forze-usuali titolo="Poids, élasticité et frottement"}
- Le **Poids** est la force d’attraction exercée par la Terre sur un corps. Il est dirigé vers le bas et son intensité vaut $P=mg$. Un corps $2\,\mathrm{kg}$ pèse $2\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}=20\,\mathrm{N}$ sur la Terre ; sur la Lune, où $g\approx1.6\,\mathrm{m/s^2}$, il a la même masse et pèse $3.2\,\mathrm{N}$.
- La **force élastique** d’un ressort étiré ou comprimé de $x$ est dirigée vers la position d’équilibre et son intensité vaut $k|x|$. Les barres indiquent la valeur absolue et $k$ est la **constante de raideur du ressort**, en $\mathrm{N/m}$ : avec $k=200\,\mathrm{N/m}$ et $x=0.05\,\mathrm{m}$ la force est $200\,\mathrm{N/m}\cdot0.05\,\mathrm{m}=10\,\mathrm{N}$.
- La **réaction normale** $N$ est la force perpendiculaire à la surface, avec laquelle un plan soutient le corps qui repose sur elle. Sur un plan horizontal, sans autres forces verticales, $N=mg$.
- Le **frottement** est la force parallèle à la surface de contact qui s’oppose au glissement. Sur un corps au repos, la frottement statique est égale à la force qui tend au déplacer, jusqu’au maximum $\mu_sN$ : $F_s\leq\mu_sN$. Sur un corps coulissant, la frottement cinétique est $F_d=\mu_dN$ et est opposée à la vitesse. Les coefficients $\mu_s$ et $\mu_d$ (mu) sont des nombres sans unités.

Une caisse $5\,\mathrm{kg}$ sur un plancher avec $\mu_s=0.4$ a $N=5\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}=50\,\mathrm{N}$ et la frottement statique maximale $0.4\cdot50\,\mathrm{N}=20\,\mathrm{N}$. Poussé avec $8\,\mathrm{N}$ il reste au repos, et la friction est $8\,\mathrm{N}$.

Le **moment** d’une force par rapport à un point mesure son effet de rotation. Sa valeur absolue vaut $Fb$, où le bras de levier $b$ est la distance entre le point et la droite d’action de la force. Un corps étendu est en équilibre si le résultat et la somme des moments sont à la fois zéro, des moments produisant des rotations opposées prenant des signes opposés. Sur une scie à scie, $300\,\mathrm{N}$ à $2\,\mathrm{m}$ du pivot $400\,\mathrm{N}$ à $1.5\,\mathrm{m}$ de l’autre côté, parce que $300\,\mathrm{N}\cdot2\,\mathrm{m}=400\,\mathrm{N}\cdot1.5\,\mathrm{m}=600\,\mathrm{N\,m}$.
:::

:::definizione{#moto-circolare titolo="Accélération centripète"}
Dans **mouvement circulaire uniforme**, un corps se déplace autour d’un cercle de rayon $r$ à vitesse constante $v$. La **période** $T$ est le temps d’une révolution ; la **fréquence** $f$ est le nombre de révolutions par seconde, en hertz ($1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$). La vitesse est tangente au cercle et change de direction en continu, de sorte que le corps a une accélération, dirigée vers le centre et appelée **accélération centripète** $a_c$. Alors
$$
v=\frac{2\pi r}{T},\qquad f=\frac1T,\qquad a_c=\frac{v^2}{r}.
$$
Par la deuxième loi de Newton le résultat pointe vers le centre et égale $\dfrac{mv^2}{r}$ : c’est la **force centripète**, fourni, par exemple, par tension de corde, friction sur un virage ou gravitation. Une pierre $0.5\,\mathrm{kg}$ voyageant en $4\,\mathrm{s}$ autour d’un cercle de rayon $2\,\mathrm{m}$ a $f=\dfrac1{4\,\mathrm{s}}=0.25\,\mathrm{Hz}$, $v=\dfrac{2\pi\cdot2\,\mathrm{m}}{4\,\mathrm{s}}\approx3.14\,\mathrm{m/s}$ et $a_c=\dfrac{(3.14\,\mathrm{m/s})^2}{2\,\mathrm{m}}\approx4.9\,\mathrm{m/s^2}$ ; la corde exerce la force $0.5\,\mathrm{kg}\cdot4.9\,\mathrm{m/s^2}\approx2.5\,\mathrm{N}$.

Sur le graphique, au point P, la vitesse $v$ et l’accélération $a$ sont perpendiculaires.

::grafico{curve="2*cos(t),2*sin(t),0,6.283185" xmin=-3 xmax=4 ymin=-3 ymax=4 uguale=1 vettori="2,0,2,2,v;2,0,0.5,0,a" punti="2,0,pieno,P" legenda="x^2+y^2=4" titolo="Au point P, la vitesse v est tangentielle et l’accélération a est centripète."}
:::

## Travail, énergie et quantité de mouvement

:::definizione{#energia titolo="Travail et énergie cinétique"}
Le **travail** fait par une force constante $\vec F$ sur un corps qui se déplace à travers $\vec s$ est
$$
W=Fs\cos\theta,
$$
où $\theta$ est l’angle entre la force et le déplacement. C’est le produit du déplacement et de la composante $F\cos\theta$ de la force le long de celui-ci, mesuré en joules, $1\,\mathrm{J}=1\,\mathrm{N\,m}$. Le travail est positif si la force indique la même chose que le déplacement ($\cos0^\circ=1$), zéro si elle est perpendiculaire ($\cos90^\circ=0$), négatif si elle est opposée ($\cos180^\circ=-1$), comme pour le frottement. Une force de $10\,\mathrm{N}$ à $60^\circ$ pour un déplacement de $4\,\mathrm{m}$ fait $10\,\mathrm{N}\cdot4\,\mathrm{m}\cdot\cos60^\circ=40\,\mathrm{J}\cdot\dfrac12=20\,\mathrm{J}$, car la composante le long du déplacement est $5\,\mathrm{N}$.

L’**énergie** est la capacité de travailler, mesurée en joules. **Énergie cinétique** est l’énergie d’un corps en mouvement, $K=\dfrac12mv^2$ : un corps $2\,\mathrm{kg}$ à $3\,\mathrm{m/s}$ a $K=\dfrac12\cdot2\,\mathrm{kg}\cdot(3\,\mathrm{m/s})^2=9\,\mathrm{J}$. Le travail total (celui du résultat) est égal au changement d’énergie cinétique, $W_{\mathrm{tot}}=K_f-K_i$. Le travail total négatif réduit l’énergie cinétique, qui reste positive ou nulle. Si le résultat fait $16\,\mathrm{J}$ sur le corps précédent, à partir du repos, la vitesse finale est $\sqrt{\dfrac{2\cdot16\,\mathrm{J}}{2\,\mathrm{kg}}}=4\,\mathrm{m/s}$. **Puissance** est le travail effectué par unité de temps, $P=\dfrac W{\Delta t}$, en watts ($1\,\mathrm{W}=1\,\mathrm{J/s}$) : un moteur qui fait $600\,\mathrm{J}$ en $3\,\mathrm{s}$ a la puissance $\dfrac{600\,\mathrm{J}}{3\,\mathrm{s}}=200\,\mathrm{W}$.
:::

:::teorema{#conservazione-energia titolo="Énergie mécanique"}
L’**énergie potentielle** est l’énergie qu’un corps a en raison de sa position. Un corps de masse $m$ à la hauteur $h$ au-dessus d’un niveau de référence a une énergie potentielle gravitationnelle $U_g=mgh$ ; un ressort de constante $k$ déformé par $x$ a une énergie potentielle élastique $U_e=\dfrac12kx^2$. **Énergie mécanique** est la somme $K+U$ des énergies cinétiques et potentielles. Le poids et la force élastique sont des forces **conservative**, c’est-à-dire des forces dont le travail dépend uniquement des positions initiales et finales et qui égale $-\Delta U$ ; la friction n’est pas conservatrice. Si les forces non conservatrices ne fonctionnent pas, l’énergie mécanique est conservée. Pour un corps qui commence par le repos et descend sans frottement à travers une chute verticale $h$, donc,
$$
mgh=\frac12mv^2,\qquad v=\sqrt{2gh}.
$$
La masse s’annule et la vitesse dépend de la chute verticale, et non de la longueur de la pente. Avec la friction, le changement d’énergie mécanique équivaut au travail des forces non conservatrices, qui pour la friction est négative.

De la diapositive $1.8\,\mathrm{m}$ haut, avec $g=10\,\mathrm{m/s^2}$, le bas est atteint à $\sqrt{2\cdot10\,\mathrm{m/s^2}\cdot1.8\,\mathrm{m}}=6\,\mathrm{m/s}$. Pour un enfant $30\,\mathrm{kg}$ l’énergie initiale est $30\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}\cdot1.8\,\mathrm{m}=540\,\mathrm{J}$. Si le frottement fait $-300\,\mathrm{J}$, au bas $240\,\mathrm{J}$ de l’énergie cinétique reste et la vitesse est $\sqrt{\dfrac{2\cdot240\,\mathrm{J}}{30\,\mathrm{kg}}}=4\,\mathrm{m/s}$.
:::

:::definizione{#quantita-di-moto titolo="Impulsion et collisions"}
La **quantité de mouvement** est le vecteur $\vec p=m\vec v$, dans $\mathrm{kg\,m/s}$. L’**impulsion** d’une force constante est $\vec J=\vec F\Delta t$, en $\mathrm{N\,s}$ ; l’impulsion du résultat égale le changement de la quantité de mouvement. Une force de $10\,\mathrm{N}$ agissant pour $0.5\,\mathrm{s}$ sur un corps $2\,\mathrm{kg}$ au repos lui donne $p=10\,\mathrm{N}\cdot0.5\,\mathrm{s}=5\,\mathrm{kg\,m/s}$, une vitesse de $\dfrac{5\,\mathrm{kg\,m/s}}{2\,\mathrm{kg}}=2.5\,\mathrm{m/s}$.

Un **système** est l’ensemble des corps étudiés. Si l’impulsion des forces extérieures est négligeable, la somme vectorielle du momenta est conservée. C’est le cas dans une **collision** : les deux corps exercent des forces égales et opposées les uns sur les autres par la troisième loi, de sorte que la quantité de mouvement perdu par l’un est gagné par l’autre. Dans une énergie cinétique de collision **élastique** est également conservée ; dans une partie de collision **inélastique** de celle-ci est convertie en déformation et en chaleur. Si les corps se collent, la collision est complètement inélastique et la vitesse commune $v_f$ satisfait $m_1v_1+m_2v_2=(m_1+m_2)v_f$, avec des vitesses signées.

Un chariot $2\,\mathrm{kg}$ aux couples $3\,\mathrm{m/s}$ à un chariot $1\,\mathrm{kg}$ au repos, donc $v_f=\dfrac{2\,\mathrm{kg}\cdot3\,\mathrm{m/s}+0}{3\,\mathrm{kg}}=2\,\mathrm{m/s}$. L’énergie cinétique va de $\dfrac12\cdot2\,\mathrm{kg}\cdot(3\,\mathrm{m/s})^2=9\,\mathrm{J}$ à $\dfrac12\cdot3\,\mathrm{kg}\cdot(2\,\mathrm{m/s})^2=6\,\mathrm{J}$, alors que la quantité de mouvement reste $6\,\mathrm{kg\,m/s}$.
:::

## Fluides au repos et en mouvement

:::definizione{#fluidi titolo="Masse volumique et pression"}
Un **fluide** est une matière sans forme propre : un liquide ou un gaz. **Masse volumique** est le rapport masse/volume, $\rho=\dfrac mV$ ($\rho$ est lu rho), en $\mathrm{kg/m^3}$. L’eau a $\rho=1000\,\mathrm{kg/m^3}$, donc un litre d’eau a une masse $1\,\mathrm{kg}$. **Pression** est le rapport de la force qui presse perpendiculairement sur une surface par rapport à sa surface, $p=\dfrac{F_\perp}{A}$, dans les pascals ($1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$) ; $\perp$ est remplacé par «perpendiculaire». Pour la même force, la pression est plus grande sur une aire plus petite : $600\,\mathrm{N}$ sur $0.03\,\mathrm{m^2}$ donne $\dfrac{600\,\mathrm{N}}{0.03\,\mathrm{m^2}}=20000\,\mathrm{Pa}$. C’est pourquoi un point aigu, qui a une très petite aire, pénètre avec une force modeste.

Dans un liquide à un repos de densité uniforme, la pression augmente avec la profondeur, car chaque couche supporte le poids du liquide au-dessus. La loi de Steve **relation fondamentale de l’hydrostatique** donne la pression à la profondeur $h$ sous la surface :
$$
p=p_0+\rho gh,
$$
où $p_0$ est la pression sur la surface. Pour un liquide en plein air, $p_0$ est une pression atmosphérique, exercée par l’air, autour de $10^5\,\mathrm{Pa}$. Pour le même liquide et pour le même $p_0$, la pression dépend de la profondeur et non de la forme du réservoir. C’est pourquoi, dans les récipients communicants, les conteneurs reliés au fond et ouverts à la même pression, le même liquide atteint la même hauteur.
:::

:::esempio{titolo="Pression absolue et augmentation de pression"}
Dans l’eau, avec $g=10\,\mathrm{m/s^2}$, à une profondeur de $2\,\mathrm{m}$, l’augmentation de la pression par rapport à la surface est
$$
\rho gh=1000\,\mathrm{kg/m^3}\cdot10\,\mathrm{m/s^2}\cdot2\,\mathrm{m}=20000\,\mathrm{Pa}=20\,\mathrm{kPa}.
$$
Avec $p_0=100000\,\mathrm{Pa}$, la pression globale, appelée **absolue**, est $100000\,\mathrm{Pa}+20000\,\mathrm{Pa}=120000\,\mathrm{Pa}$. Le graphique montre l’augmentation de $\Delta p=p-p_0$ en fonction de $h$ : c’est une droite à travers l’origine, montant de $10\,\mathrm{kPa}$ chaque mètre ; le point marqué correspond à $2\,\mathrm{m}$ et $20\,\mathrm{kPa}$.

::grafico{f="10*x" xmin=0 xmax=4 ymin=0 ymax=45 nomi="h,Δp" punti="2,20,pieno" legenda="p-p_0=10h" titolo="La profondeur h est exprimée en mètres. L’augmentation de pression Δp, en kPa, est mesurée par rapport à la surface."}
:::

:::teorema{#archimede titolo="Poussée d’Archimède"}
Un corps immergé dans un fluide reçoit une poussée ascendante, car la pression est plus grande sur sa face inférieure, située à une plus grande profondeur. **Principe d’Archimède** indique que la poussée est égale au poids du fluide déplacé :
$$
F_A=\rho_fgV_{\mathrm{imm}},
$$
où $\rho_f$ est la densité du fluide et $V_{\mathrm{imm}}$ le volume immergé. Une pierre de $2\cdot10^{-3}\,\mathrm{m^3}$ immergée dans l’eau reçoit $1000\,\mathrm{kg/m^3}\cdot10\,\mathrm{m/s^2}\cdot2\cdot10^{-3}\,\mathrm{m^3}=20\,\mathrm{N}$.

Un corps de volume $V$ et de densité moyenne $\rho_c$ supérieur à $\rho_f$ coule ; si $\rho_c$ est inférieur à $\rho_f$, il flotte. Pour un corps flottant en équilibre, sans autres forces verticales, la poussée est égale au poids, $\rho_fgV_{\mathrm{imm}}=\rho_cgV$, donc $\dfrac{V_{\mathrm{imm}}}{V}=\dfrac{\rho_c}{\rho_f}$. La glace, de densité environ $920\,\mathrm{kg/m^3}$, flotte dans l’eau avec la fraction $\dfrac{920\,\mathrm{kg/m^3}}{1000\,\mathrm{kg/m^3}}=0.92$ de son volume immergé, ou $92\%$ ; un corps avec la moitié de la densité du liquide flotte à moitié immergé.
:::

:::definizione{#continuita titolo="Débit volumique et continuité"}
Le **débit volumique** est le volume de fluide traversant une section d’un tuyau par unité de temps, $q_v=\dfrac{\Delta V}{\Delta t}$, dans $\mathrm{m^3/s}$. Si la section a la surface $A$ et que le fluide a la vitesse moyenne $v$, alors $q_v=Av$ : avec $A=4\cdot10^{-4}\,\mathrm{m^2}$ et $v=2\,\mathrm{m/s}$, le débit est $8\cdot10^{-4}\,\mathrm{m^3/s}$. Un liquide est **incompressible** : il conserve son volume. Dans un tuyau sans fuites ni branches, en débit **stationnaire** (constante dans le temps), le débit est donc le même à chaque section. C’est l’**équation de continuité** $A_1v_1=A_2v_2$, qui exprime la conservation de la masse et ne contient pas la pression. Lorsque le tuyau rétrécit le liquide est plus rapide : si la section va de $4\,\mathrm{cm^2}$ à $1\,\mathrm{cm^2}$, la vitesse va de $2\,\mathrm{m/s}$ à $2\,\mathrm{m/s}\cdot\dfrac{4\,\mathrm{cm^2}}{1\,\mathrm{cm^2}}=8\,\mathrm{m/s}$. Le débit est de **laminaire** si le fluide se déplace dans des couches ordonnées, de **turbulent** si des tourbillons se forment et que les couches se mélangent.

Le **principe de Pascal** indique qu’une augmentation de pression produite à un point d’un liquide enfermé dans un conteneur est transmise à tous ses points. Dans une presse hydraulique, deux pistons des zones $A_1$ et $A_2$, à la même hauteur, enferment le même liquide, donc $\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}$. Avec $A_2=10A_1$, une force de $50\,\mathrm{N}$ sur le petit piston balance $10\cdot50\,\mathrm{N}=500\,\mathrm{N}$ sur le grand piston.
:::

## Température, chaleur et gaz

:::definizione{#calore titolo="Température et transfert d’énergie"}
La **température** est la quantité qui indique à quel point un corps est chaud. L’échelle kelvin a des degrés de la même taille que l’échelle Celsius et commence par zéro absolu, la température la plus basse possible, $-273.15\,{}^\circ\mathrm{C}$. La **température absolue** est donc $T=t_C+273.15$, avec $T$ en kelvin et $t_C$ en degrés Celsius : $20\,{}^\circ\mathrm{C}$ correspond à $(20+273.15)\,\mathrm{K}=293.15\,\mathrm{K}$. Une différence de température a la même valeur sur les deux échelles, car la constante annule dans la soustraction : une augmentation de $20\,{}^\circ\mathrm{C}$ est une augmentation de $20\,\mathrm{K}$. Dans les rapports de température, qui apparaissent dans les lois sur les gaz, la température absolue est utilisée.

La **chaleur** est l’énergie qui passe d’un corps à l’autre en raison d’une différence de température, mesurée en joules. Il passe spontanément du corps plus chaud au corps plus froid, jusqu’à ce que les deux aient la même température : c’est **équilibre thermique**. La chaleur est transférée de trois façons.

- Par **conduction**, il traverse un matériau sans mouvement de matière.
- Par **convection**, il est porté par un fluide mobile.
- Par **rayonnement**, il est porté par des ondes électromagnétiques, comme la lumière, même par un vide.
:::

:::teorema{#calorimetria titolo="Capacité thermique massique et changements d’état"}
La **capacité thermique massique** $c$ d’une substance est l’énergie nécessaire pour augmenter la température d’un kilogramme de celle-ci par un kelvin, dans $\mathrm{J/(kg\,K)}$ ; pour l’eau, il est d’environ $4200\,\mathrm{J/(kg\,K)}$. Si aucune modification de phase n’est survenue et si $c$ est constant, la chaleur échangée par une masse $m$ dont les variations de température par $\Delta T$ sont
$$
Q=mc\Delta T,
$$
positif si le corps absorbe la chaleur et négatif s’il la donne. Le chauffage $0.5\,\mathrm{kg}$ de l’eau par $3\,\mathrm{K}$ prend $0.5\,\mathrm{kg}\cdot4200\,\mathrm{J/(kg\,K)}\cdot3\,\mathrm{K}=6300\,\mathrm{J}$.

Un **changement d’état** est le passage entre les états solides, liquides et gazeux, comme la fusion. Alors qu’il a lieu, à pression constante, la température reste constante et la chaleur échangée est $Q=mL$, où la **chaleur latente massique** $L$ est l’énergie nécessaire pour un kilogramme, en $\mathrm{J/kg}$. Pour la glace $L\approx334000\,\mathrm{J/kg}$, donc la fusion $0.2\,\mathrm{kg}$ nécessite $0.2\,\mathrm{kg}\cdot334000\,\mathrm{J/kg}=66800\,\mathrm{J}$. Pendant la fusion, à la pression atmosphérique, la chaleur absorbée modifie les quantités d’eau et de glace qui restent à $0\,{}^\circ\mathrm{C}$.

Pour les petites températures change une barre solide de longueur $\ell_0$, chauffée par $\Delta T$, allonge par $\Delta\ell=\alpha\ell_0\Delta T$, où $\alpha$ (alpha) est le coefficient d’expansion linéaire, dans $\mathrm{K^{-1}}$. Pour l’acier $\alpha\approx1.2\cdot10^{-5}\,\mathrm{K^{-1}}$ : un rail $10\,\mathrm{m}$ chauffé par $30\,\mathrm{K}$ s’allonge par $1.2\cdot10^{-5}\,\mathrm{K^{-1}}\cdot10\,\mathrm{m}\cdot30\,\mathrm{K}=3.6\cdot10^{-3}\,\mathrm{m}$ ou $3.6\,\mathrm{mm}$.
:::

:::teorema{#gas-ideali titolo="Équation d’état des gaz parfaits"}
L’état d’un gaz est décrit par sa pression absolue $p$, son volume $V$ et sa température absolue $T$. La quantité de gaz est mesurée en moles : une moles contient environ des particules $6.02\cdot10^{23}$ et $n$ est le nombre de moles. Un **gaz parfait** est un gaz dont les particules ont une taille négligeable et qui n’interagissent que lors de collisions ; l’air a ces propriétés à une bonne approximation. Pour un gaz parfait
$$
pV=nRT,
$$
avec $R=8.31\,\mathrm{J/(mol\,K)}$. Pour une quantité fixe de gaz, le rapport $\dfrac{pV}{T}$ est constant, de sorte que deux états satisfont à $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$. Dans trois **transformations** (passages d’un état à un autre), une quantité reste constante.

- **Isotherme**, à température constante : $p_1V_1=p_2V_2$.
- **Isochore**, à volume constant, comme dans un réservoir rigide : $\dfrac{p_1}{T_1}=\dfrac{p_2}{T_2}$.
- **Isobare**, à pression constante, comme sous un piston libre de mouvement : $\dfrac{V_1}{T_1}=\dfrac{V_2}{T_2}$.
:::

:::esempio{titolo="Chauffage d’un cylindre"}
Une bouteille rigide contient du gaz aux $2\cdot10^5\,\mathrm{Pa}$ et $27\,{}^\circ\mathrm{C}$, et est chauffée à $177\,{}^\circ\mathrm{C}$. Le volume est constant, donc le processus est isochorique. Les températures absolues sont $T_1=(27+273)\,\mathrm{K}=300\,\mathrm{K}$ et $T_2=(177+273)\,\mathrm{K}=450\,\mathrm{K}$, donc
$$
p_2=p_1\frac{T_2}{T_1}=2\cdot10^5\,\mathrm{Pa}\cdot\frac{450\,\mathrm{K}}{300\,\mathrm{K}}=3\cdot10^5\,\mathrm{Pa}.
$$
:::

:::attenzione
Dans les lois sur le gaz, la température est en kelvin. Dans l’exemple, le rapport des températures de Celsius, $\dfrac{177}{27}\approx6.6$, donnerait une pression plus de quatre fois supérieure à la pression correcte.
:::

## Bilans énergétiques en thermodynamique

:::teorema{#termodinamica titolo="Premier principe de la thermodynamique"}
Ici, le système est un corps, par exemple un gaz dans un cylindre avec un piston ; tout le reste est le **milieu extérieur**. L’**énergie interne** $U$ est la somme des énergies des particules du système, en joules. Le système échange l’énergie avec les environs sous forme de chaleur $Q$ et sous forme de travail $W$. La chaleur $Q$ est positive si le système l’absorbe. Le travail $W$ est positif si le système le fait sur le milieu, comme un gaz en expansion, et négatif si le système le reçoit, comme un gaz comprimé. Le **premier principe** déclare que
$$
\Delta U=Q-W,
$$
c’est-à-dire de l’énergie qui est entrée comme chaleur et qui n’a pas quitté le travail pendant que le travail reste dans le système. Un gaz qui absorbe $500\,\mathrm{J}$ et qui fait $200\,\mathrm{J}$ de travail a $\Delta U=500\,\mathrm{J}-200\,\mathrm{J}=300\,\mathrm{J}$. Un gaz comprimé avec $200\,\mathrm{J}$ de travail, sans échange de chaleur, a $W=-200\,\mathrm{J}$ et $\Delta U=0-(-200\,\mathrm{J})=200\,\mathrm{J}$. L’énergie interne est une propriété de l’état du système ; la chaleur et le travail sont des énergies échangées pendant un processus.
:::

:::esempio{titolo="Reconnaître une transformation à partir des contraintes"}
- Dans un réservoir rigide, le gaz ne se développe pas, de sorte que $W=0$ et $\Delta U=Q$.
- Dans un procédé **adiabatique** (sans échange thermique) $Q=0$ et $\Delta U=-W$.
- Lors d’une transformation isotherme d’un gaz parfait, l’énergie interne, qui ne dépend que de la température, reste constante. On a donc $\Delta U=0$ et $Q=W$.

Un gaz qui se développe par $\Delta V$ contre une pression extérieure constante fonctionne $W=p_{\mathrm{est}}\Delta V$. Avec $p_{\mathrm{est}}=2\cdot10^5\,\mathrm{Pa}$ et $\Delta V=10^{-3}\,\mathrm{m^3}$, cela donne $W=2\cdot10^5\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=200\,\mathrm{J}$. Sur un graphique en volume de pression, le travail est l’aire sous la courbe d’un processus quasi statique, si lent que le gaz a toujours une pression définie. L’aire est positive en ce qui concerne l’augmentation des volumes (expansion) et négative au sens opposé (compression).
:::

:::definizione{#rendimento titolo="Moteurs thermiques et rendement"}
Un **moteur thermique**, tel qu’un moteur, convertit la chaleur en travail en répétant un **cycle**, une séquence de processus qui ramène le système à son état initial. Dans chaque cycle, il absorbe la chaleur $Q_h$ d’un réservoir chaud, agit $W$ et donne la chaleur $Q_c$ à un réservoir froid ; ici, $Q_h$ et $Q_c$ sont des quantités positives. Sur un cycle $\Delta U=0$, donc par la première loi $W=Q_h-Q_c$. Le **rendement** $\eta$ (eta) est la fraction de la chaleur absorbée qui devient active :
$$
\eta=\frac W{Q_h}=1-\frac{Q_c}{Q_h}.
$$
Avec $Q_h=500\,\mathrm{J}$ et $Q_c=350\,\mathrm{J}$, le travail est $500\,\mathrm{J}-350\,\mathrm{J}=150\,\mathrm{J}$ et l’efficacité est $\dfrac{150\,\mathrm{J}}{500\,\mathrm{J}}=0.30$, ou $30\%$. Le **deuxième principe** indique qu’aucun moteur cyclique ne convertit en travail toute la chaleur absorbée à partir d’un seul réservoir, donc $Q_c>0$ et $\eta<1$. Un réfrigérateur transfère la chaleur d’un environnement froid à un milieu chaud en utilisant des travaux fournis de l’extérieur.
:::

## Oscillations, ondes et son

:::definizione{#onde titolo="Période, fréquence et longueur d’onde"}
Un **oscillation** est un mouvement qui se répète en allers et retours sur une position d’équilibre, comme celle d’un pendule. La **période** $T$ est le temps d’une oscillation complète ; la **fréquence** $f=\dfrac1T$ est le nombre d’oscillations par seconde, en hertz ; le **amplitude** $A$ est la plus grande distance de la position d’équilibre. Un pendule qui fait des oscillations $10$ dans $20\,\mathrm{s}$ a $T=2\,\mathrm{s}$ et $f=0.5\,\mathrm{Hz}$.

Dans **mouvement harmonique**, qui est celle d’une masse fixée à un ressort, la position est $x=A\cos(\omega t+\varphi)$ et varie entre $-A$ et $A$. La pulsation $\omega$ (omega) est $2\pi f$, en radians par seconde, et la phase initiale $\varphi$ (phi) fixe la position au temps $t=0$ : avec $\varphi=0$, le corps commence à $x=A$. Un simple pendule de longueur $\ell$, pour les petites oscillations, a la période $T=2\pi\sqrt{\dfrac{\ell}{g}}$, indépendamment de la masse ; avec $\ell=1\,\mathrm{m}$, cela donne $T=2\pi\sqrt{\dfrac{1\,\mathrm{m}}{9.8\,\mathrm{m/s^2}}}\approx2.0\,\mathrm{s}$. Une force périodique avec une fréquence proche de la fréquence naturelle d’un système lui donne de l’énergie à chaque cycle et augmente son amplitude : c’est **résonance**, comme dans une oscillation poussée dans le temps avec ses oscillations.

Une **onde** est une perturbation qui propage et transporte de l’énergie sans transporter de matière. C’est **transversale** si les points du milieu (le matériau dans lequel il se propage) oscillent perpendiculairement à la direction de propagation, comme dans une corde, et **longitudinale** s’ils oscillent le long de celle-ci. La **longueur d’onde** $\lambda$ (lambda) est la distance entre deux crêtes successives, c’est-à-dire entre deux points de déplacement maximum. Dans une période, l’onde avance par une longueur d’onde, donc la vitesse de propagation est
$$
v=\frac{\lambda}{T}=\lambda f.
$$
Le **son** est une onde longitudinale. Il se propage dans un milieu matériel et non dans un vide, et dans l’air sa vitesse est d’environ $340\,\mathrm{m/s}$. La lumière est une onde électromagnétique et se propage également dans un vide.
:::

:::esempio{titolo="Lire le profil d’une onde"}
Le graphique montre une onde à un instant fixe : horizontalement la position en mètres, verticalement le déplacement des points du milieu en centimètres. Deux crêtes successives sont à $x=1\,\mathrm{m}$ et à $x=5\,\mathrm{m}$, donc $\lambda=5\,\mathrm{m}-1\,\mathrm{m}=4\,\mathrm{m}$ ; le déplacement maximal, $1\,\mathrm{cm}$, est l’amplitude. Le profil ne contient aucune information sur le temps, donc la fréquence est un datum supplémentaire. Avec $f=3\,\mathrm{Hz}$ la vitesse est $v=\lambda f=4\,\mathrm{m}\cdot3\,\mathrm{Hz}=12\,\mathrm{m/s}$.

::grafico{f="sin(pi*x/2)" xmin=0 xmax=8 ymin=-1.5 ymax=1.5 nomi="x,y" legenda="y=\sin(\pi x/2)" punti="1,1,pieno;5,1,pieno" titolo="Les abscisses sont en mètres et les ordonnées en cm. Les crêtes sont espacées de 4 m et l’amplitude vaut 1 cm."}
:::

:::osservazione
- Une onde passant d’un milieu à un autre garde sa fréquence, fixée par la source. Si la vitesse change, $\lambda=\dfrac vf$ change en proportion : un son de $340\,\mathrm{Hz}$ a $\lambda=\dfrac{340\,\mathrm{m/s}}{340\,\mathrm{Hz}}=1\,\mathrm{m}$ dans l’air et, à environ $1500\,\mathrm{m/s}$, $\lambda=\dfrac{1500\,\mathrm{m/s}}{340\,\mathrm{Hz}}\approx4.4\,\mathrm{m}$ dans l’eau.
- Lorsque deux ondes se rencontrent, les déplacements s’additionnent. C’est le principe de **superposition**. Des ondes en phase se renforcent lorsque leurs crêtes coïncident. En opposition de phase, les crêtes des unes coïncident avec les creux des autres, et les ondes s’atténuent. Si leurs amplitudes sont égales, elles s’annulent.
- La **diffraction** est la propagation d’une onde au-delà d’une ouverture ou d’un obstacle ; elle est marquée si la taille de l’ouverture est proche de la longueur d’onde.
- Par l’**Effet Doppler**, si une source sonore s’approche d’un observateur stationnaire, les crêtes atteignent l’observateur plus près et la fréquence perçue est plus grande que celle émise ; si elle s’éloigne, elle est plus basse.
- Un **écho** est le son réfléchi par un mur. Pour un mur à distance $d$, le son voyage $2d$, donc avec la vitesse $v$ et le retard $\Delta t$, $d=\dfrac{v\Delta t}{2}$.
:::

## Réflexion, réfraction et lentilles

:::teorema{#ottica titolo="Réflexion et loi de Snell-Descartes"}
Un **Rayon** est le chemin droit de la lumière dans un milieu homogène, c’est-à-dire un milieu aux mêmes propriétés à chaque point. À la surface entre deux milieux, une partie de la lumière retourne (**réflexion**) et la partie passe par la direction changeante (**réfraction**). Les angles sont mesurés à partir de la **normale**, perpendiculairement à la surface au point d’incidence. En réflexion, l’angle réfléchi est égal à l’angle incident. Un miroir plan se forme derrière lui-même, à la même distance que l’objet, une image **virtuelle**, d’où les rayons semblent venir sans passer par elle. Quelqu’un debout $1.5\,\mathrm{m}$ du miroir voit sa propre image $1.5\,\mathrm{m}+1.5\,\mathrm{m}=3\,\mathrm{m}$.

L’**indice de réfraction** d’un milieu est $n=\dfrac cv$, le rapport de la vitesse de la lumière dans un vide, $c=3.0\cdot10^8\,\mathrm{m/s}$, à sa vitesse dans le milieu ; il est d’environ $1$ pour l’air, $1.33$ pour l’eau et $1.5$ pour le verre, dans lequel la lumière a la vitesse $\dfrac{3.0\cdot10^8\,\mathrm{m/s}}{1.5}=2.0\cdot10^8\,\mathrm{m/s}$. **Loi de Snell-Descartes** relie l’angle d’incidence $\theta_1$ et l’angle de réfraction $\theta_2$ :
$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$
En entrant dans un milieu d’indice supérieur, un rayon oblique se penche vers la normale. De l’air, avec $n_1=1$, dans un liquide avec $n_2=1.41$, pour $\theta_1=45^\circ$, $\sin\theta_2=\dfrac{1\cdot\sin45^\circ}{1.41}=\dfrac{0.707}{1.41}\approx0.50$, donc $\theta_2\approx30^\circ$. Dans le passage, la fréquence reste inchangée, alors que la vitesse et la longueur d’onde changent.
:::

:::definizione{#riflessione-totale titolo="Angle limite et dispersion"}
Lorsque la lumière passe dans un milieu d’indice inférieur ($n_2<n_1$), le rayon réfractaire se replie loin de la normale. L’angle d’incidence augmente, et l’angle de réfraction atteint $90^\circ$. L’angle d’incidence pour lequel cela se produit est l’**angle limite** $\theta_c$ ; puisque $\sin90^\circ=1$, la loi de Snell donne
$$
\sin\theta_c=\frac{n_2}{n_1}.
$$
Pour les angles d’incidence supérieurs à $\theta_c$, il n’y a pas de rayon réfractaire et toute la lumière est réfléchie : c’est **réflexion totale interne**. D’un milieu d’indice $2$ dans l’air $\sin\theta_c=\dfrac12$, donc $\theta_c=30^\circ$.

La **dispersion** est la dépendance de l’indice de réfraction sur la longueur d’onde, donc sur la couleur. C’est pourquoi un prisme détourne les couleurs par différents angles et sépare la lumière blanche.
:::

:::teorema{#lenti titolo="Lentilles minces"}
Une **lentille** dévie les rayons lumineux par réfraction. Une lentille **convergente** fait converger en un point, appelé **foyer**, les rayons incidents parallèles à son axe, c’est-à-dire la droite passant par son centre et perpendiculaire à la lentille. Une lentille **divergente** écarte ces rayons les uns des autres. La **distance focale** $f$ est la distance algébrique entre la lentille et son foyer. Elle est positive pour une lentille convergente et négative pour une lentille divergente. Notons $p$ la distance de l’objet à la lentille et $q$ celle de l’image à la lentille. Pour une lentille mince, dont l’épaisseur est négligeable devant $f$, et des rayons peu inclinés par rapport à l’axe, on obtient dans l’approximation paraxiale
$$
\frac1f=\frac1p+\frac1q,\qquad M=-\frac qp.
$$
Le **grandissement** $M$ est le rapport de la hauteur algébrique de l’image à celle de l’objet. Pour un objet placé devant la lentille, $p$ est positif. Les signes de $q$ et $M$ renseignent sur la nature et l’orientation de l’image.

- Si $q>0$, l’image est **réelle**. Elle se forme au-delà de la lentille et on peut la recueillir sur un écran. Si $q<0$, elle est **virtuelle** et se trouve du même côté que l’objet.
- Si $M<0$, l’image est renversée. Si $M>0$, elle est droite.

Avec $f=10\,\mathrm{cm}$ et $p=30\,\mathrm{cm}$, on a $\dfrac1q=\dfrac1{10\,\mathrm{cm}}-\dfrac1{30\,\mathrm{cm}}=\dfrac{3-1}{30\,\mathrm{cm}}=\dfrac1{15\,\mathrm{cm}}$, donc $q=15\,\mathrm{cm}$ et $M=-\dfrac{15\,\mathrm{cm}}{30\,\mathrm{cm}}=-\dfrac12$. L’image est réelle, renversée et deux fois moins haute que l’objet. Lorsque l’objet se trouve entre le foyer et la lentille, à $p=5\,\mathrm{cm}$, on a $\dfrac1q=\dfrac1{10\,\mathrm{cm}}-\dfrac1{5\,\mathrm{cm}}=-\dfrac1{10\,\mathrm{cm}}$, donc $q=-10\,\mathrm{cm}$ et $M=-\dfrac{-10\,\mathrm{cm}}{5\,\mathrm{cm}}=2$. L’image est virtuelle, droite et deux fois plus haute que l’objet. Une lentille divergente donne d’un objet réel une image virtuelle, droite et réduite.
:::

## Charges, circuits et magnétisme

:::teorema{#campo-elettrico titolo="Force électrique et potentiel"}
La **Charge électrique** est une propriété de la matière. Elle peut être positive ou négative et se mesure en coulombs ($\mathrm{C}$). Dans les atomes, les protons portent une charge positive et les électrons une charge négative. Ces charges ont la même valeur absolue $1.6\cdot10^{-19}\,\mathrm{C}$, appelée charge élémentaire. Deux charges de même signe se repoussent et deux charges de signes opposés s’attirent. Dans les **conducteurs**, comme les métaux, certains électrons sont libres de se déplacer. Dans les **isolants**, ils restent liés aux atomes. Des électrons peuvent passer d’un corps à l’autre par frottement ou par contact. Dans un système isolé, la charge totale se conserve. Deux sphères conductrices identiques de charges $6\cdot10^{-6}\,\mathrm{C}$ et $-2\cdot10^{-6}\,\mathrm{C}$ sont mises en contact loin de tout autre corps. Par symétrie, elles se partagent également la charge totale $4\cdot10^{-6}\,\mathrm{C}$. Chacune porte donc une charge $2\cdot10^{-6}\,\mathrm{C}$.

D’après la **loi de Coulomb**, deux charges ponctuelles $q_1$ et $q_2$ au repos dans le vide, de dimensions négligeables devant la distance $r$ qui les sépare, exercent l’une sur l’autre une force portée par la droite qui les joint, d’intensité
$$
F=k\frac{|q_1q_2|}{r^2},
$$
avec $k=9.0\cdot10^9\,\mathrm{N\,m^2/C^2}$. Deux charges de $2\cdot10^{-6}\,\mathrm{C}$ distantes de $0.3\,\mathrm{m}$ se repoussent avec une force d’intensité $9.0\cdot10^9\,\mathrm{N\,m^2/C^2}\cdot\dfrac{(2\cdot10^{-6}\,\mathrm{C})^2}{(0.3\,\mathrm{m})^2}=0.4\,\mathrm{N}$.

Le **champ électrique** en un point est le quotient de la force exercée sur une charge positive $q$ placée en ce point par $q$, soit $\vec E=\dfrac{\vec F}{q}$, en $\mathrm{N/C}$. Une charge placée dans le champ subit la force $q\vec E$. Cette force est de même sens que le champ pour une charge positive et de sens opposé pour une charge négative. Dans un champ de $500\,\mathrm{N/C}$, une charge de $2\cdot10^{-6}\,\mathrm{C}$ subit une force de $2\cdot10^{-6}\,\mathrm{C}\cdot500\,\mathrm{N/C}=10^{-3}\,\mathrm{N}$. Les champs créés par plusieurs charges s’additionnent vectoriellement. À l’intérieur d’un conducteur en équilibre électrostatique, les charges sont au repos et le champ est nul.

Le **potentiel électrique** $V$ en un point est l’énergie potentielle par unité de charge. Il s’exprime en volts ($1\,\mathrm{V}=1\,\mathrm{J/C}$). La **différence de potentiel** $\Delta V$ entre deux points, également appelée **tension**, permet de calculer la variation d’énergie potentielle d’une charge $q$ allant de l’un à l’autre, soit $\Delta U=q\Delta V$. Le travail de la force électrique vaut $-\Delta U$. Pour une charge de $2\,\mathrm{C}$ traversant une différence de potentiel de $1.5\,\mathrm{V}$, la variation d’énergie est de $2\,\mathrm{C}\cdot1.5\,\mathrm{V}=3\,\mathrm{J}$. Un **condensateur** est constitué de deux armatures conductrices portant des charges opposées de même valeur absolue $Q=C\Delta V$. Sa **capacité électrique** $C$ se mesure en farads ($1\,\mathrm{F}=1\,\mathrm{C/V}$). Avec $C=2\cdot10^{-6}\,\mathrm{F}$ et $\Delta V=10\,\mathrm{V}$, $Q=2\cdot10^{-5}\,\mathrm{C}$.
:::

:::definizione{#circuiti titolo="Intensité du courant et résistance"}
Le **Courant électrique** correspond à un déplacement ordonné de charges électriques. L’**intensité du courant** est la quantité de charge qui traverse une section du conducteur par unité de temps, soit $I=\dfrac{\Delta Q}{\Delta t}$, en ampères ($1\,\mathrm{A}=1\,\mathrm{C/s}$). Si une charge de $5\,\mathrm{C}$ traverse cette section en $10\,\mathrm{s}$, l’intensité vaut $\dfrac{5\,\mathrm{C}}{10\,\mathrm{s}}=0.5\,\mathrm{A}$. Par convention, le sens du courant est celui du déplacement de charges positives. Une **source**, par exemple une pile, maintient entre ses bornes une tension $V$. Un **circuit** est un ensemble de conducteurs formant un chemin fermé entre ces deux bornes. La **résistance** $R$ d’un conducteur est le rapport de la tension à ses bornes à l’intensité du courant qui le traverse. Elle s’exprime en ohms ($1\,\Omega=1\,\mathrm{V/A}$). Pour un conducteur métallique à température constante, $R$ ne dépend pas de l’intensité et on peut appliquer la **loi d’Ohm**, soit $V=RI$. Une résistance de $20\,\Omega$ soumise à une tension de $10\,\mathrm{V}$ est parcourue par un courant d’intensité $\dfrac{10\,\mathrm{V}}{20\,\Omega}=0.5\,\mathrm{A}$.

La **puissance** absorbée vaut $P=VI=I^2R=\dfrac{V^2}{R}$ et s’exprime en watts. Une résistance la dissipe sous forme de chaleur. À puissance constante, l’énergie reçue pendant une durée $\Delta t$ est $P\Delta t$. La résistance de l’exemple précédent absorbe une puissance de $10\,\mathrm{V}\cdot0.5\,\mathrm{A}=5\,\mathrm{W}$, soit une énergie de $5\,\mathrm{W}\cdot60\,\mathrm{s}=300\,\mathrm{J}$ en une minute.

- **En série** les résistances portent le même courant et $R_{\mathrm{eq}}=R_1+R_2$.
- **En parallèle** ils ont la même tension et $\dfrac1{R_{\mathrm{eq}}}=\dfrac1{R_1}+\dfrac1{R_2}$.

La résistance équivalente $R_{\mathrm{eq}}$ est celle d’une résistance unique qui remplace les deux en laissant le même courant dans la source. Avec $20\,\Omega$ et $30\,\Omega$ on obtient $50\,\Omega$ en série et, puisque $\dfrac1{20\,\Omega}+\dfrac1{30\,\Omega}=\dfrac{3+2}{60\,\Omega}=\dfrac1{12\,\Omega}$, $12\,\Omega$ en parallèle. A une jonction (un point où trois fils ou plus se rencontrent) la somme des courants entrants est égale à celle des courants sortants, car la charge est conservée. Un interrupteur ouvert arrête le courant dans sa propre branche, c’est-à-dire dans la partie du circuit dans laquelle il est inséré. Une source idéale conserve la même tension quel que soit le courant qu’elle émet, de sorte que les autres branches d’une connexion parallèle alimentée par une source idéale restent à la même tension.

Un ammètre mesure le courant, est connecté en série et a idéalement une résistance zéro. Un voltmètre mesure la tension, est connecté en parallèle et idéalement a une résistance infinie. La **force électromotrice** $\mathcal E$ est la tension d’une source qui ne livre pas de courant. Si la source possède une résistance interne $r$ et fournit du courant $I$, la tension à ses bornes est $V=\mathcal E-Ir$ : avec $9\,\mathrm{V}$, $1\,\Omega$ et $0.5\,\mathrm{A}$, c’est $9\,\mathrm{V}-0.5\,\mathrm{A}\cdot1\,\Omega=8.5\,\mathrm{V}$.
:::

:::definizione{#magnetismo titolo="Champ magnétique et force de Lorentz"}
Un **aimant** a deux pôles, nord et sud : comme les pôles repoussent et contrairement aux pôles attirent. Chaque morceau d’un aimant cassé a encore deux pôles. Autour d’un aimant, il y a un **champ magnétique** $\vec B$, un vecteur mesuré dans teslas ($\mathrm{T}$) qui à chaque point a la direction d’une aiguille boussole. Dans les matériaux ferromagnétiques, comme le fer, de petites régions magnétisées appelées domaines s’alignent dans le même sens et le matériau devient un aimant. Un courant génère également un champ magnétique : autour d’un fil droit, les lignes de champ, qui à chaque point ont la direction du champ, sont des cercles centrés sur le fil.

Une charge $q$ animée d’une vitesse $v$ subit la **force de Lorentz**, perpendiculaire à la vitesse et au champ. Son intensité vaut $F=|q|vB\sin\theta$, où $\theta$ désigne l’angle entre la vitesse et le champ. Il est zéro si la vitesse est parallèle au champ et plus grande si elle est perpendiculaire. Un proton, de charge $1.6\cdot10^{-19}\,\mathrm{C}$, se déplaçant perpendiculairement à $2\cdot10^5\,\mathrm{m/s}$ vers un champ de $0.5\,\mathrm{T}$ connaît $1.6\cdot10^{-19}\,\mathrm{C}\cdot2\cdot10^5\,\mathrm{m/s}\cdot0.5\,\mathrm{T}=1.6\cdot10^{-14}\,\mathrm{N}$. Comme elle est perpendiculaire à la vitesse, la force ne fonctionne pas et ne change que la direction du mouvement. Dans un champ uniforme, avec la vitesse perpendiculaire au champ et aucune autre force, le mouvement est un mouvement circulaire uniforme.

Le **flux magnétique** à travers un circuit mesure la quantité de champ qui traverse la surface délimitée par lui ; pour un champ uniforme perpendiculaire à une surface de la surface $A$, il est égal à $BA$. Lorsque le flux change, une force électromotrice est induite dans le circuit : c’est **Induction électromagnétique**. Par la loi de Lenz le courant induit génère un champ qui s’oppose au changement de flux qui l’a produit.

Les champs électriques et magnétiques varient et se propagent ensemble sous forme de **ondes électromagnétiques**. Dans un vide, ils ont tous la vitesse $c$, donc $c=\lambda f$ : à $10^8\,\mathrm{Hz}$, la longueur d’onde est $\dfrac{3.0\cdot10^8\,\mathrm{m/s}}{10^8\,\mathrm{Hz}}=3\,\mathrm{m}$. Par ordre de fréquence croissante et de longueur d’onde décroissante, le spectre, l’ensemble de toutes ces ondes, comprend les ondes radio, les micro-ondes, l’infrarouge, la lumière visible, les ultraviolets, les rayons X et les rayons gamma.
:::

:::definizione{#corpo-nero titolo="Rayonnement thermique et corps noirs"}
Tout corps émet des ondes électromagnétiques en raison de sa température. C’est le **rayonnement thermique**. Un **corps noir** est un corps idéal qui absorbe tout le rayonnement qu’il reçoit. Le rayonnement qu’il émet ne dépend que de sa température absolue $T$. Son spectre est continu, il contient toutes les longueurs d’onde et son intensité est maximale à la longueur d’onde $\lambda_{\max}$. D’après la **loi de Wien**, on a $\lambda_{\max}T=b$, avec $b=2.9\cdot10^{-3}\,\mathrm{m\,K}$. Plus la température du corps est élevée, plus la longueur d’onde du maximum d’émission est courte. Pour la surface du Soleil, dont la température avoisine $5800\,\mathrm{K}$, on obtient $\lambda_{\max}=\dfrac{2.9\cdot10^{-3}\,\mathrm{m\,K}}{5800\,\mathrm{K}}=5.0\cdot10^{-7}\,\mathrm{m}$, dans le domaine visible. La **loi de Stefan-Boltzmann** donne la puissance émise par unité de surface, $\dfrac PA=\sigma T^4$, avec $\sigma=5.67\cdot10^{-8}\,\mathrm{W/(m^2\,K^4)}$ ($\sigma$ est la lettre sigma). Si $T$ double, cette puissance est multipliée par $2^4=16$.

Pour expliquer la forme du spectre, Planck a supposé en 1900 que la matière n’échange de l’énergie avec un rayonnement de fréquence $f$ que par multiples de $hf$, où $h=6.63\cdot10^{-34}\,\mathrm{J\,s}$ est la constante de Planck. Cette hypothèse est à l’origine de la physique quantique.
:::

:::definizione{#fisica-moderna titolo="Photons, niveaux d’énergie et radioactivité"}
La lumière de fréquence $f$ transporte l’énergie par paquets indivisibles, les **photons**, chacun d’énergie $E=hf=\dfrac{hc}{\lambda}$. Plus la fréquence est élevée, plus l’énergie d’un photon est grande. Pour un photon de lumière verte de fréquence $f=6.0\cdot10^{14}\,\mathrm{Hz}$, on obtient $E=6.63\cdot10^{-34}\,\mathrm{J\,s}\cdot6.0\cdot10^{14}\,\mathrm{Hz}\approx4.0\cdot10^{-19}\,\mathrm{J}$. L’**effet photoélectrique** est l’émission d’électrons par un métal éclairé. Chaque électron absorbe un photon et ne peut quitter le métal que si $hf$ dépasse le travail d’extraction $W_0$ du métal, aussi appelé fonction de travail. L’énergie cinétique maximale vaut $K_{\max}=hf-W_0$. Supposons $W_0=3.0\cdot10^{-19}\,\mathrm{J}$. Avec la lumière verte, on obtient $K_{\max}=4.0\cdot10^{-19}\,\mathrm{J}-3.0\cdot10^{-19}\,\mathrm{J}=1.0\cdot10^{-19}\,\mathrm{J}$. À fréquence égale, une lumière plus intense apporte davantage de photons. Elle libère donc davantage d’électrons, sans modifier leur énergie cinétique maximale.

Dans un atome, l’énergie des électrons ne peut prendre que certaines valeurs, les **niveaux d’énergie**. Lorsqu’il passe d’un niveau $E_2$ à un niveau inférieur $E_1$, l’atome émet un photon tel que $hf=E_2-E_1$.

Le noyau est constitué de protons et de neutrons. Le **numéro atomique** $Z$ indique le nombre de protons, et le **nombre de masse** $A$ le nombre total de protons et de neutrons. Un noyau instable se transforme en émettant un rayonnement. C’est la **désintégration radioactive**.

- **Alpha.** Le noyau émet un noyau d’hélium constitué de deux protons et de deux neutrons. Ainsi, $A$ diminue de $4$ et $Z$ de $2$. L’uranium 238, avec $Z=92$, devient thorium 234, avec $Z=90$.
- **Bêta moins.** Un neutron se transforme en proton et émet un électron et un antineutrino, particule neutre de très faible masse. Ainsi, $A$ reste inchangé et $Z$ augmente de $1$.
- **Gamma.** Le noyau émet un photon de haute énergie et perd de l’énergie. Les valeurs de $A$ et de $Z$ restent inchangées.

La **demi-vie** est la durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés. Après $n$ demi-vies, il reste une fraction $\left(\dfrac12\right)^n$ des noyaux initiaux. Pour l’iode 131, de demi-vie $8$ jours, la fraction restante après $24$ jours vaut $\left(\dfrac12\right)^3=\dfrac18$.
:::
