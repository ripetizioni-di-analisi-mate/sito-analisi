---
titolo: "Rotation, moment cinétique et roulement"
sommario: "Étudier la cinématique et la dynamique de rotation. Calculer le travail des forces, appliquer la conservation du moment cinétique et analyser le roulement sans glissement."
---

## Cinématique angulaire

:::definizione{#cinematica-angolare titolo="Vitesse angulaire et accélération angulaire"}
Un corps tourne autour d’une droite fixe, l’**axe de rotation**, comme une roue autour de son essieu. En regardant l’axe depuis l’une de ses extrémités, on choisit un sens de rotation positif, généralement le sens inverse des aiguilles d’une montre. Un angle balayé dans le sens positif porte le signe $+$ et un angle balayé dans le sens opposé porte le signe $-$.

On mesure l’angle $\theta$ (lire « thêta ») en **radians**. À un angle de $1\,\mathrm{rad}$ correspond un arc de longueur égale au rayon, et un tour complet correspond à $2\pi\simeq6.28\,\mathrm{rad}$. Sur un cercle de rayon $R$, l’angle $\Delta\theta$ intercepte un arc de longueur $R\Delta\theta$. La lettre $\Delta$, delta, indique une variation. La longueur de l’arc prend le signe de l’angle. On parle donc de longueur algébrique. Pour compter plusieurs tours, on laisse $\theta$ dépasser $2\pi$. Ainsi, après trois tours, $\theta$ vaut $6\pi$. Pour convertir une vitesse en tours par minute en radians par seconde, on multiplie par $2\pi$ et on divise par $60$. Par exemple, $120$ tours par minute correspondent à $2$ tours par seconde, soit $4\pi\,\mathrm{rad/s}$.

La **vitesse angulaire** $\omega$ (oméga) est le rapport de l’angle balayé à la durée correspondante, soit $\omega=\dfrac{\Delta\theta}{\Delta t}$. Elle se mesure en $\mathrm{rad/s}$. L’**accélération angulaire** $\alpha$ (alpha) est le rapport de la variation de vitesse angulaire à la durée correspondante, soit $\alpha=\dfrac{\Delta\omega}{\Delta t}$. Elle se mesure en $\mathrm{rad/s^2}$. Toutes deux ont un signe et $\omega>0$ indique une rotation dans le sens positif. Si $\alpha$ est constant sur un intervalle de durée $t$, avec la vitesse angulaire initiale $\omega_0$ et l’angle initial $\theta_0$,
$$
\omega=\omega_0+\alpha t,\qquad
\theta-\theta_0=\omega_0t+\frac12\alpha t^2.
$$
Ce sont les lois du mouvement linéaire accéléré uniformément, avec $\theta$ en position, $\omega$ en position et $\alpha$ en position d’accélération.

Dans la deuxième formule, le terme $\omega_0t$ est l’angle que le corps balayerait s’il tournait toujours à $\omega_0$, et le terme $\dfrac12\alpha t^2$ est l’angle supplémentaire dû à l’accélération. Le même résultat est la zone sous le graphique $\omega$–$t$. Le graphique est un segment, de sorte que la région ci-dessous est un trapèze avec les côtés parallèles $\omega_0$ et $\omega$ et la hauteur $t$, avec la surface $\dfrac{\omega_0+\omega}{2}\,t$. La zone est signée, c’est-à-dire les parties au-dessus de l’axe temporel comptent avec le signe $+$ et celles au-dessous avec le signe $-$. Lorsque $\omega$ passe à zéro, la somme signée des deux parties donne l’angle net, c’est-à-dire la position finale par rapport à la position initiale. Pour calculer l’angle total balayé, on ajoute plutôt les grandeurs (valeurs non signées) des zones.

Un **solide indéformable** est un corps qui ne se déforme pas, donc tous ses points tournent dans le même angle en même temps et ont les mêmes $\omega$ et $\alpha$. Un point à la distance $R$ de l’axe, cependant, se déplace sur un cercle de rayon $R$, de sorte que les points à différentes distances de l’axe ont des vitesses de grandeur différente. La vitesse du point est tangente au cercle (vitesse tangente) et a une norme $v=|\omega|R$. L’accélération du point comporte deux éléments.

- La composante tangentielle a une norme $a_t=|\alpha|R$ et change la norme de la vitesse.
- La composante radiale pointe vers le centre, a une norme $\omega^2R$ et change la direction de la vitesse. C’est l’accélération centripète du mouvement circulaire.

Même lorsque $\omega$ est constant, et donc $a_t=0$, le point a une accélération radiale, parce que la direction de sa vitesse change en continu.
:::

:::esempio{titolo="Accélérations en un point sur un disque"}
En regardant le disque d’une extrémité de l’axe, le sens antihoraire est choisi comme positif. Considérer le point sur le bord droit, à $R=0.35\,\mathrm m$ du centre, au moment où $\omega=-6\,\mathrm{rad/s}$. Le signe moins indique une rotation dans le sens horaire, de sorte que le point sur le bord droit se déplace vers le bas avec la vitesse
$$
v=|\omega|R=6\cdot0.35=2.1\,\mathrm{m/s}.
$$
Au même instant $\alpha=+4\,\mathrm{rad/s^2}$. L’accélération tangentielle est $a_t=4\cdot0.35=1.4\,\mathrm{m/s^2}$ et, comme $\alpha$ est dans le sens antihoraire, au bord droit, elle pointe vers le haut. À cet instant, la vitesse diminue parce que le composant tangentiel est opposé à la vitesse. L’accélération radiale est $\omega^2R=36\cdot0.35=12.6\,\mathrm{m/s^2}$ et pointe vers le centre $O$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.283185" linee="0,0 2,0" vettori="2,0,2,-1.45,v;2,0,2,1.05,a_t;2,0,.48,0,a_r" punti="0,0,pieno,O;2,0,pieno" xmin=-2.35 xmax=2.85 ymin=-2.35 ymax=2.35 titolo="Au bord droit, vitesse et point d’accélération tangentiel dans des directions opposées. Les flèches indiquent les directions."}
:::

:::esempio{titolo="Arrêt et inversion du sens de rotation"}
Un disque a $\omega_0=4\,\mathrm{rad/s}$ et $\alpha=-2\,\mathrm{rad/s^2}$. Après $3\,\mathrm s$, la vitesse angulaire est
$$
\omega=4+(-2)\cdot3=-2\,\mathrm{rad/s}.
$$
Le disque s’arrête lorsque $4-2t=0$, c’est à $t=2\,\mathrm s$, puis tourne dans le sens opposé. Le graphique croise l’axe temporel à $2\,\mathrm s$ et forme deux triangles.

- De $0$ à $2\,\mathrm s$ le triangle se trouve au-dessus de l’axe et vaut $\dfrac12\cdot2\cdot4=4\,\mathrm{rad}$.
- De $2$ à $3\,\mathrm s$ le triangle se trouve sous l’axe et vaut $-\dfrac12\cdot1\cdot2=-1\,\mathrm{rad}$.

L’angle net est $4-1=3\,\mathrm{rad}$, tandis que l’angle balayé est $4+1=5\,\mathrm{rad}$.

::grafico{linee="0,4 3,-2" area="4-2*x;0;0;2|4-2*x;0;2;3" punti="2,0,pieno" xmin=0 xmax=3.6 ymin=-3 ymax=5 nomi="t (s),ω (rad/s)" titolo="Les zones au-dessus et au-dessous de l’axe présentent des signes opposés"}
:::

:::esempio{titolo="Trouver l’accélération à partir des relevés de capteur"}
Un capteur enregistre des angles de $0.20$, $0.68$ et $1.28\,\mathrm{rad}$ aux fois $0$, $0.20$ et $0.40\,\mathrm s$. Dans les deux intervalles, l’angle augmente de $0.68-0.20=0.48\,\mathrm{rad}$ et de $1.28-0.68=0.60\,\mathrm{rad}$. Les vitesses moyennes sont donc de
$$
\frac{0.48}{0.20}=2.40\,\mathrm{rad/s},\qquad \frac{0.60}{0.20}=3.00\,\mathrm{rad/s}.
$$
Avec l’accélération angulaire constante $\omega$ croît uniformément, de sorte que chaque moyenne est la vitesse au point médian de son propre intervalle, c’est-à-dire à $0.10\,\mathrm s$ et à $0.30\,\mathrm s$.

Les deux points médians sont séparés par $0.20\,\mathrm s$, donc $\alpha=\dfrac{3.00-2.40}{0.20}=3.0\,\mathrm{rad/s^2}$. Reprendre la première moyenne par $0.10\,\mathrm s$, à l’instant $0$, donne $\omega_0=2.40-3.0\cdot0.10=2.10\,\mathrm{rad/s}$. Une quatrième lecture montrerait si l’accélération est vraiment constante. Certains capteurs signalent l’angle toujours à un seul tour, c’est-à-dire qu’ils redémarrent de zéro après $2\pi$. Dans ce cas, avant de prendre les différences, $2\pi$ est ajouté pour chaque révolution achevée.
:::

## Moment d’inertie

:::definizione{#inerzia-rotazione titolo="Distance de la masse à l’axe"}
Le **moment d’inertie** d’un ensemble de masses ponctuelles autour d’un axe est la somme des produits de chaque masse et le carré de sa distance par rapport à l’axe,
$$
I=\sum_i m_ir_i^2=m_1r_1^2+m_2r_2^2+\ldots
$$
Le symbole $\sum$ (sigma majuscule) indique la somme sur toutes les masses, numérotée par l’indice $i$. La distance $r_i$ est mesurée le long de la perpendiculaire du point à l’axe. Le moment d’inertie est mesuré en $\mathrm{kg\cdot m^2}$. Une masse sur l’axe a $r_i=0$ et contribue à zéro. Puisque la distance apparaît au carré, déplacer une masse à deux fois la distance quadruple sa contribution. Un corps étendu est divisé en portions de masse toujours plus petites, chacune presque pointu, et la même somme est appliquée à eux.

Un corps **uniforme** a sa masse répartie uniformément. Pour les masses $m$ et $R$, le calcul donne les valeurs suivantes.

- Un mince anneau, autour de l’axe central perpendiculaire à son plan, a $I=mR^2$.
- Un disque solide uniforme, à peu près le même axe, a $I=\dfrac12mR^2$.
- Une sphère solide uniforme, d’un diamètre environ, a $I=\dfrac25mR^2$.

Les formules décrivent différentes distributions de masse. Dans l’anneau, toute la masse se trouve à la distance $R$, tandis que dans le disque et dans la sphère, la partie de la masse est plus proche de l’axe. Pour un dispositif composé de plusieurs parties, les moments d’inertie des parties autour du même axe sont ajoutés.

Le **centre de masse** (CM) est le point dont les coordonnées sont la moyenne des coordonnées des masses, chacune pondérée par sa propre masse ; dans un corps symétrique uniforme, il coïncide avec le centre géométrique. Si $I_{CM}$ est le moment d’inertie autour d’un axe à travers le centre de masse, alors à peu près un axe parallèle à lui à la distance $d$, le **Théorème de l’axe parallèle** donne $I=I_{CM}+md^2$.
:::

:::osservazione{titolo="Choix de l’axe et répartition de la masse"}
Le rapport $b=\dfrac{I_{CM}}{mR^2}$ est sans dimension, c’est-à-dire un nombre pur, parce que le numérateur et le dénominateur sont tous deux mesurés en $\mathrm{kg\cdot m^2}$. Pour les corps du tableau, $R$ est le rayon extérieur et $I_{CM}$ se réfère à l’axe spécifié. Le coefficient $b$ indique la fraction de $mR^2$ au moment d’inertie, il compare donc les corps de masse et de rayon égaux par leur distribution de masse. Un $b$ plus grand correspond à une masse plus loin de l’axe.

| Corps | Axe | $b$ |
| --- | --- | ---: |
| Cerne mince | Centre perpendiculaire au plan | $1$ |
| Disque solide uniforme | Centre perpendiculaire au plan | $\dfrac{1}{2}$ |
| Sphère solide uniforme | Diamètre | $\dfrac{2}{5}$ |

Le théorème de l’axe parallèle est dérivé comme suit. L’origine des axes $x$ et $y$ est placée au centre de masse ; la masse $m_i$ a des coordonnées $(x_i,y_i)$ et le carré de sa distance par rapport à l’axe central est $x_i^2+y_i^2$. L’axe est déplacé par $d$ dans la direction $x$, et la distance carrée devient
$$
(x_i-d)^2+y_i^2=x_i^2+y_i^2-2dx_i+d^2.
$$
Multiplier par $m_i$ et résumer toutes les masses donne trois termes.

- Le terme $\sum_i m_i\left(x_i^2+y_i^2\right)$ est $I_{CM}$.
- Les termes croisés s’élèvent à $-2d\sum_i m_ix_i=0$, car l’origine est le centre de masse et la moyenne pondérée de $x_i$ est donc nulle.
- Le terme restant est $d^2\sum_i m_i=md^2$.

Cette étape nécessite des axes parallèles.

::grafico{f="x^2/100" punti="20,4,pieno;40,16,pieno" etichette="21.2,3.4,4;40.8,15.1,16" xmin=0 xmax=50 ymin=0 ymax=25 nomi="r (cm),I (10⁻² kg·m²)" titolo="Pour une masse de 1 kg, le déplacement de 0,20 à 0,40 m quadruple sa contribution"}
:::

:::esempio{titolo="Un disque et deux axes de rotation"}
Un disque uniforme de $4\,\mathrm{kg}$ et de rayon $0.50\,\mathrm m$, autour de l’axe à travers le centre $C$, a un moment
$$
I_{CM}=\frac12\cdot4\cdot0.50^2=0.50\,\mathrm{kg\cdot m^2}.
$$
En tournant l’axe parallèle au point $B$ sur la jante, la distance entre les deux axes est $d=R=0.50\,\mathrm m$, donc $4\cdot0.50^2\,\mathrm{kg\cdot m^2}=1\,\mathrm{kg\cdot m^2}$ est ajouté. Le total est $1.50\,\mathrm{kg\cdot m^2}$. Le terme ajouté est positif car, par rapport au nouvel axe, les distances carrées des masses augmentent en moyenne.

::grafico{uguale=1 assi=0 curve=".5*cos(t),.5*sin(t),0,6.283185" linee="0,0.5,0" punti="0,0,pieno,C;.5,0,pieno,B" xmin=-.7 xmax=.8 ymin=-.7 ymax=.7 titolo="Les axes sont perpendiculaires au diagramme et passent par C et B."}
:::

## Équation de la rotation

:::teorema{#dinamica-rotazione titolo="Moment résultant et accélération angulaire"}
Le **couple** $M$ d’une force autour d’un axe est le produit de la force et de la distance entre l’axe et la droite sur laquelle la force agit, avec un signe qui indique le sens de rotation produit. Pour une force $F$ appliquée à la distance $r$ de l’axe, dans le plan perpendiculaire à l’axe, la norme du couple peut être calculée de trois manières équivalentes.

- $M=rF\sin\phi$, où $\phi$ (phi) est l’angle entre le rayon, c’est-à-dire le segment de l’axe au point d’application, et la force.
- $M=rF_t$, où $F_t=F\sin\phi$ est la composante tangentale de la force, perpendiculaire au rayon.
- $M=F d_\perp$, où le **bras moment** $d_\perp=r\sin\phi$ est la distance perpendiculaire de l’axe à la ligne d’action, c’est-à-dire à la ligne qui contient la force.

Le couple est mesuré en $\mathrm{N\cdot m}$. Le signe $+$ est alors attribué si la force tend à tourner le corps dans le sens positif, et le signe $-$ autrement. Une force le long d’une droite à travers l’axe, par exemple une force radiale, a un bras à zéro moment et donc un couple zéro, même si elle est appliquée loin de l’axe.

Pour un corps rigide tournant autour d’un axe fixe avec la constante $I$, la somme algébrique des couples des forces autour de l’axe, c’est-à-dire la somme avec leurs signes, est
$$
\sum_jM_j=I\alpha.
$$
Il est l’analogue de la deuxième loi de Newton $F=ma$, avec couple à la place de la force et moment d’inertie à la place de la masse.

Soustraire deux couples opposés. Un couple zéro net implique $\alpha=0$, donc la vitesse angulaire reste constante et un corps qui tourne déjà continue de tourner. Dans une poulie à inertie, les deux cordes tirent avec des tensions $T_1$ et $T_2$ tangentes sur la jante, donc les deux ont un bras moment $R$. En choisissant le sens de l’$T_1$ comme positif, le couple des tensions est $(T_1-T_2)R$. Si l’accélération n’est pas nulle, $(T_1-T_2)R=I\alpha$ est nulle, de sorte que les deux tensions sont différentes et leur différence fournit le couple requis. Si l’inertie de la poulie est négligeable, $I\alpha$ est négligeable aussi et les deux tensions sont presque égales.
:::

:::esempio{titolo="Moment algébrique d’une force et bras de levier"}
L’axe $x$ est pris à droite, l’axe $y$ vers le haut et l’axe $z$ vers le spectateur, de sorte que le couple dans le sens antihoraire est positif. Pour une force avec les composantes $(F_x,F_y)$ appliqués au point $(x,y)$, la composante $z$ du produit vectoriel $\vec r\times\vec F$ est
$$
M_z=xF_y-yF_x.
$$
La force $\vec F=(3,-4)\,\mathrm N$, qui est $3\,\mathrm N$ vers la droite et $4\,\mathrm N$ vers le bas, est appliquée à $A=(0.40,0)\,\mathrm m$. La composante horizontale a sa ligne d’action le long de l’axe $x$, qui passe par $O$, donc elle a un couple zéro, tandis que la composante verticale donne
$$
M_z=0.40\cdot(-4)-0\cdot3=-1.6\,\mathrm{N\cdot m}.
$$
Le signe moins indique un couple dans le sens horaire. L’amplitude de la force est $\sqrt{3^2+4^2}=5\,\mathrm N$ et la ligne d’action est $d_\perp=r\sin\phi=0.40\cdot\dfrac45=0.32\,\mathrm m$ de $O$, avec $\sin\phi=\dfrac45$ parce que la composante perpendiculaire au rayon est $4\,\mathrm N$ de $5\,\mathrm N$, de sorte que le produit $F d_\perp$ donne l’amplitude $5\cdot0.32=1.6\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 linee="0,0.4,0" segmenti=".12,.373333,.64,-.32;0,0,.256,.192" vettori=".4,0,.58,-.24,F" punti="0,0,pieno,O;.4,0,pieno,A;.256,.192,pieno" etichette=".092,.14,d_⊥" xmin=-.07 xmax=.73 ymin=-.36 ymax=.45 titolo="Le bras du moment marqué est perpendiculaire à la ligne d’action. La force tend à tourner le levier dans le sens horaire."}
:::

:::esempio{titolo="Moments de sens opposés"}
Une roue avec $I=2\,\mathrm{kg\cdot m^2}$ reçoit deux couples, $+6\,\mathrm{N\cdot m}$ et $-2\,\mathrm{N\cdot m}$. La somme et l’accélération sont
$$
\sum M=6-2=+4\,\mathrm{N\cdot m},\qquad \alpha=\frac{4}{2}=+2\,\mathrm{rad/s^2}.
$$
Si la roue tourne au départ dans le sens négatif, $\alpha$ a le signe opposé à $\omega$, donc cette accélération ralentit jusqu’à ce qu’elle s’arrête. Après l’arrêt, la vitesse angulaire augmente au sens positif, tant que les mêmes couples agissent.
:::

:::osservazione{titolo="Les deux tensions sur une poulie"}
Une poulie de rayon $0.20\,\mathrm m$ est tirée vers le bas avec $30\,\mathrm N$ sur le côté gauche et avec $10\,\mathrm N$ sur le côté droit. Les tensions sont tangentes à la jante, donc leur bras moment est le rayon. Avec le sens antihoraire comme positif, la corde gauche tourne la poulie dans le sens antihoraire et la corde droite dans le sens horaire, donc au sujet du pivot $O$ les tensions donnent les couples
$$
+30\cdot0.20=+6\,\mathrm{N\cdot m},\qquad -10\cdot0.20=-2\,\mathrm{N\cdot m}.
$$
Le pivot exerce une réaction dont la ligne d’action passe par l’axe, de sorte que son couple est nul. Si le frottement au pivot est également négligeable, le couple net est $+4\,\mathrm{N\cdot m}$, comme dans l’exemple de roue.

::grafico{assi=0 uguale=1 curve=".2*cos(t),.2*sin(t),0,6.283185" linee="-.2,0.2,0" vettori="-.2,0,-.2,-.3,T_1;.2,0,.2,-.1,T_2" punti="0,0,pieno,O" xmin=-.36 xmax=.43 ymin=-.37 ymax=.27 titolo="T1 et T2 pointent vers le bas et produisent des couples opposés autour de O"}
:::

## Énergie et travail en rotation

:::teorema{#energia-rotazione titolo="Énergie cinétique de rotation"}
En rotation autour d’un axe fixe, la masse $m_i$ à la distance $r_i$ de l’axe a une vitesse $|\omega|r_i$ et donc une énergie cinétique $\dfrac12m_i\omega^2r_i^2$. En additionnant toutes les masses et en éliminant le facteur commun $\dfrac12\omega^2$ donne l’**énergie cinétique rotationnelle**
$$
K_{\mathrm{rot}}=\frac12\omega^2\sum_i m_ir_i^2=\frac12I\omega^2.
$$
Pour le même $I$, doubler la vitesse angulaire quadruple l’énergie. Puisque $\omega$ apparaît au carré, inverser le sens de rotation laisse l’énergie inchangée.

Un couple constant autour de l’axe, tandis que le corps tourne à travers l’angle $\Delta\theta$, fonctionne $W=M\Delta\theta$, avec l’angle en radians et avec son signe. C’est l’analogue de l’œuvre $Fs$ d’une force constante. Le travail est positif si le couple et la rotation ont le même sens et le même négatif s’ils ont des sens opposés, comme pour un frein. Un couple variable nécessite plutôt la zone signée sous le graphique couple-angle. Le travail de tous les couples qui agissent est égal au changement de l’énergie cinétique rotationnelle. La puissance mécanique instantanée, c’est-à-dire le travail effectué par unité de temps, est $P=M\omega$ et est mesurée en watts ($1\,\mathrm W=1\,\mathrm{J/s}$) ; avec une puissance constante, le travail en une unité de temps $t$ est $Pt$. Le couple est mesuré en newton mètres, comme la joule ($1\,\mathrm J=1\,\mathrm{N\cdot m}$), mais c’est le produit du couple et de l’angle balayé qui représente le travail en joules.

Le mouvement plan d’un solide, par exemple une roue qui roule, se décompose en une translation du centre de masse à la vitesse $v_{CM}$ et une rotation autour de ce centre à la vitesse angulaire $\omega$. L’énergie totale est
$$
K=\frac12mv_{CM}^2+\frac12I_{CM}\omega^2.
$$
Le calcul produit également des termes croisés, qui contiennent le produit des deux vitesses. Ces termes s’annulent parce que, par rapport au centre de masse, la somme pondérée des positions des points est nulle.
:::

:::esempio{titolo="Travail nécessaire pour modifier la vitesse angulaire"}
Un volant avec $I=0.50\,\mathrm{kg\cdot m^2}$ va de $4$ à $8\,\mathrm{rad/s}$. L’énergie vient de
$$
K_i=\frac12\cdot0.50\cdot4^2=4\,\mathrm J\qquad\text{à}\qquad K_f=\frac12\cdot0.50\cdot8^2=16\,\mathrm J,
$$
donc le travail net est $16-4=12\,\mathrm J$. Si le couple le long de l’axe est constant et égal à $3\,\mathrm{N\cdot m}$, un déplacement angulaire $\Delta\theta=\dfrac{12}{3}=4\,\mathrm{rad}$ est nécessaire.
:::

:::esempio{titolo="Déterminer le travail à partir de la courbe du moment en fonction de l’angle"}
Un moteur applique un couple net de $4\,\mathrm{N\cdot m}$ tandis qu’un arbre traverse son premier $3\,\mathrm{rad}$ dans le sens positif. Au cours du prochain $2\,\mathrm{rad}$, le couple passe à $-2\,\mathrm{N\cdot m}$. Le travail est la somme des zones des deux rectangles,
$$
W=4\cdot3+(-2)\cdot2=12-4=8\,\mathrm J.
$$
Avec une énergie cinétique initiale de $10\,\mathrm J$, l’énergie augmente jusqu’à $10+12=22\,\mathrm J$ et tombe ensuite à $22-4=18\,\mathrm J$. Pendant le second étirement, la puissance $P=M\omega$ du couple est négative, car le couple est négatif et la vitesse positive. La vitesse reste positive, car l’énergie ne tombe que à $18\,\mathrm J$, et non à zéro.

::grafico{linee="0,4 3,4;3,-2 5,-2" segmenti="3,4,3,-2" area="4;0;0;3|-2;0;3;5" xmin=0 xmax=5.65 ymin=-3 ymax=5 nomi="θ (rad),M (N·m)" titolo="Le premier rectangle représente 12 J, et le second représente −4 J"}
:::

:::esempio{titolo="Deux façons de calculer la même énergie"}
Le disque de masse $4\,\mathrm{kg}$ et de rayon $0.50\,\mathrm m$ tourne autour d’un pivot fixe sur sa jante avec $\omega=4\,\mathrm{rad/s}$. Décrivant tout le mouvement comme une rotation sur le pivot, l’inertie sur la jante est $1.50\,\mathrm{kg\cdot m^2}$, donc
$$
K=\frac12\cdot1.50\cdot4^2=12\,\mathrm J.
$$
En décomposant le mouvement en translation et en rotation, on constate que le centre décrit autour du pivot un cercle de rayon $0.50\,\mathrm m$ à la vitesse $4\cdot0.50=2\,\mathrm{m/s}$. La translation contribue pour $\dfrac12\cdot4\cdot2^2=8\,\mathrm J$ et la rotation autour du centre pour $\dfrac12\cdot0.50\cdot4^2=4\,\mathrm J$, soit un total de $12\,\mathrm J$. Dans le théorème de Huygens, le terme $mR^2=1\,\mathrm{kg\cdot m^2}$ multiplié par $\dfrac12\omega^2=8\,\mathrm{rad^2/s^2}$ donne exactement les $8\,\mathrm J$ de l’énergie cinétique de translation. Les ajouter à l’énergie déjà calculée sur le pivot les compterait deux fois.
:::

## Moment cinétique

:::teorema{#momento-angolare titolo="Bilan du moment cinétique par rapport à un axe"}
Le **moment cinétique** d’un point matériel par rapport à un point $O$ est $\vec L=\vec r\times\vec p$, produit vectoriel du vecteur position $\vec r$, qui va de $O$ au point matériel, et de la quantité de mouvement $\vec p=m\vec v$. Sa norme vaut $L=rp\sin\phi$, où $\phi$ est l’angle entre $\vec r$ et $\vec p$. Elle vaut $rp$ si la quantité de mouvement est perpendiculaire au rayon et zéro si elle est dirigée suivant la droite passant par $O$. Il est mesuré en $\mathrm{kg\cdot m^2/s}$. Pour la rotation autour d’un axe fixe, on utilise la composante le long de cet axe, $L=I\omega$, qui a le signe de $\omega$.

Un couple externe est le moment d’une force exercée par un corps qui ne fait pas partie du système. D’après le **bilan du moment cinétique**, la variation de $L$ est égale à l’impulsion angulaire du moment des forces extérieures par rapport au même axe. L’impulsion angulaire d’un moment constant $M$ agissant pendant une durée $\Delta t$ vaut $M\Delta t$, donc $\Delta L=M\Delta t$. Pour un moment variable, elle est donnée par l’aire algébrique sous la courbe $M$–$t$. Avec un couple externe net zéro $L$ ne change pas, donc
$$
I_i\omega_i=I_f\omega_f.
$$
Dans cette relation, $I$ peut changer parce que les positions des masses par rapport à l’axe changent, même si la masse totale reste la même. Pendant le réarrangement $L=I\omega$ peut être utilisé si toutes les masses partagent la même vitesse angulaire. Dans ce cas, le changement de $L$ dépend à la fois du changement de $\omega$ et du changement de $I$. Lorsque l’inertie est constante, $\Delta L=I\Delta\omega$ ; en divisant par $\Delta t$, l’équilibre devient $\sum M=I\alpha$, et l’équation de rotation est récupérée.

Un patineur tournant sur l’endroit qui tire les bras vers l’axe réduit $I$. Le couple externe le long de l’axe est négligeable, donc $L$ reste le même et la norme de $\omega$ augmente. Substituer $\omega=\dfrac LI$ en $K_{\mathrm{rot}}=\dfrac12I\omega^2$ donne
$$
K_{\mathrm{rot}}=\frac{L^2}{2I}.
$$
À moment cinétique fixé, l’énergie augmente donc lorsque $I$ diminue. L’énergie supplémentaire provient du travail des muscles du patineur, qui tirent les bras vers l’axe. Ces forces sont internes au système, leur travail augmente donc l’énergie cinétique sans fournir un couple externe.
:::

:::esempio{titolo="Vérifier séparément les deux grandeurs"}
Pour $I_i=3\,\mathrm{kg\cdot m^2}$, $\omega_i=2\,\mathrm{rad/s}$ et $I_f=1.5\,\mathrm{kg\cdot m^2}$, le moment cinétique vaut $L=3\cdot2=6\,\mathrm{kg\cdot m^2/s}$. Puisque $L$ est conservé, il s’ensuit que
$$
\omega_f=\frac{6}{1.5}=4\,\mathrm{rad/s}.
$$
L’énergie va de $\dfrac12\cdot3\cdot2^2=6\,\mathrm J$ à $\dfrac12\cdot1.5\cdot4^2=12\,\mathrm J$. Le moment cinétique reste constant tandis que l’énergie augmente de $6\,\mathrm J$. Dans le graphique, la courbe $\omega=\dfrac6I$ contient tous les états avec $L=6\,\mathrm{kg\cdot m^2/s}$, et le système passe de $A$ à $B$.

::grafico{f="6/x" punti="3,2,pieno,A;1.5,4,pieno,B" xmin=1 xmax=4 ymin=0 ymax=7 nomi="I (kg·m²),ω (rad/s)" titolo="Quand I diminue, on remonte le long de la courbe à moment cinétique constant"}
:::

:::esempio{titolo="Variations du moment cinétique sur deux intervalles"}
L’aire algébrique sous la courbe $M$–$t$ correspond à l’impulsion angulaire. Un rotor a $L_i=-2\,\mathrm{kg\cdot m^2/s}$. Un couple de $+3\,\mathrm{N\cdot m}$ pour $2\,\mathrm s$ et ensuite un couple de $-1\,\mathrm{N\cdot m}$ pour $3\,\mathrm s$ suivant, modifier $L$ comme suit :
$$
\begin{aligned}
L_1&=-2+3\cdot2=+4\,\mathrm{kg\cdot m^2/s},\\[6pt]
L_f&=4+(-1)\cdot3=+1\,\mathrm{kg\cdot m^2/s}.
\end{aligned}
$$
Sur l’intervalle entier, l’impulsion est $6-3=+3\,\mathrm{N\cdot m\cdot s}$, une unité équivalente à $\mathrm{kg\cdot m^2/s}$ parce que $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. Si deux impulsions s’annulent, la valeur finale est égale à la valeur initiale même si des changements sont apportés entre les deux.

::grafico{linee="0,3 2,3;2,-1 5,-1" segmenti="2,3,2,-1" area="3;0;0;2|-1;0;2;5" xmin=0 xmax=5.65 ymin=-2 ymax=4 nomi="t (s),M (N·m)" titolo="Les deux aires donnent des impulsions angulaires de +6 et −3 N·m·s"}
:::

:::esempio{titolo="Deux volants d’inertie couplés par un embrayage"}
Deux volants coaxiaux, montés sur le même axe, ont chacun une inertie $0.80\,\mathrm{kg\cdot m^2}$ ; les premiers virages à $10\,\mathrm{rad/s}$ et le second sont au repos. Un embrayage interne les accouple par frottement. L’impulsion angulaire des moments extérieurs suivant l’axe est négligeable. Le moment cinétique initial vaut $0.80\cdot10=8\,\mathrm{kg\cdot m^2/s}$. Lorsque les volants tournent ensemble, cette valeur est divisée par l’inertie totale, donnant
$$
\omega_f=\frac{8}{0.80+0.80}=5\,\mathrm{rad/s}.
$$
L’énergie cinétique initiale est $\dfrac12\cdot0.80\cdot10^2=40\,\mathrm J$ et la dernière $\dfrac12\cdot1.60\cdot5^2=20\,\mathrm J$. Pendant que l’embrayage glisse, il exerce des couples opposés sur les deux volants, mais les volants ont des vitesses différentes. Le couple sur le volant plus rapide s’oppose à sa rotation, et son travail négatif est plus important que le travail positif sur le volant lent, de sorte que le travail total de l’embrayage est négatif. L’énergie cinétique perdue est convertie en énergie interne de l’embrayage et des volants d’inertie, tandis que le moment cinétique total se conserve.
:::

## Roulement sans glissement

:::teorema{#rotolamento titolo="Condition liant la translation et la rotation"}
Roue de rayon $R$ roulis sans glisser sur une surface stationnaire lorsque son point de contact a une vitesse instantanée nulle par rapport à la surface. La vitesse de chaque point de la roue est la somme de la vitesse du centre, la même pour tous les points, et la vitesse due à la rotation autour du centre, tangente à la jante et de norme $|\omega|R$. Au point de contact, les deux contributions sont opposées et, comme leur somme est nulle, elles ont une ampleur égale. Pour les normes, il s’ensuit que
$$
v_{CM}=|\omega|R.
$$
Au sommet, les deux contributions ont la même direction, et la vitesse est $v_{CM}+|\omega|R=2v_{CM}$. Alors que la roue tourne à travers l’angle $\Delta\theta$, le centre avance par $R|\Delta\theta|$, donc dans une révolution elle avance par une circonférence, $2\pi R$. La condition concerne la vitesse du point de contact, qui change d’instant en instant. Un point matériel de la jante s’éloigne alors du sol. Si la surface se déplace, comme une courroie transporteuse, le roulement sans glissement exige que le point de contact ait la même vitesse que la surface.

Le **frottement statique** est la force de frottement entre deux surfaces qui ne glissent pas l’une sur l’autre. Lorsque le roulement est pur et sans dissipation (pas d’énergie transformée en chaleur) sur une surface fixe, le frottement statique peut produire un couple autour du centre sans travailler, car il agit sur le point de contact, qui est au repos. Si le corps part du repos et descend par une hauteur $h$, l’énergie potentielle $mgh$ devient l’énergie cinétique de la translation et de la rotation ; avec $\omega=\dfrac{v_{CM}}{R}$,
$$
mgh=\frac12 m v_{CM}^2+\frac12 I_{CM}\frac{v_{CM}^2}{R^2}.
$$
En posant $b=\dfrac{I_{CM}}{mR^2}$, c’est-à-dire $I_{CM}=bmR^2$, le deuxième terme devient $\dfrac12bmv_{CM}^2$. La division par $m$ donne $gh=\dfrac12(1+b)v_{CM}^2$, donc
$$
v_{CM}=\sqrt{\frac{2gh}{1+b}}.
$$
Pour le disque solide uniforme $b=\dfrac12$, pour la bague $b=1$. Le disque arrive plus vite car, pour une masse, un rayon et une vitesse égaux, il stocke moins d’énergie en rotation, laissant plus pour la translation. Le critère est maintenu lorsque le frottement statique empêche de glisser sur toute la trajectoire.
:::

:::esempio{titolo="Vitesses des points d’une roue qui roule"}
Avec $R=0.40\,\mathrm m$ et $|\omega|=5\,\mathrm{rad/s}$, le centre avance à $v_{CM}=5\cdot0.40=2\,\mathrm{m/s}$. Au point supérieur, la rotation ajoute un autre $2\,\mathrm{m/s}$ dans la même direction, pour un total de $4\,\mathrm{m/s}$. Le point inférieur $C$ a plutôt une contribution rotationnelle de $2\,\mathrm{m/s}$ en arrière et est instantanément au repos, parce que $2-2=0$.

::grafico{uguale=1 assi=0 curve="0.4*cos(t),0.4+0.4*sin(t),0,6.283185" linee="-.6,0 1.05,0" vettori="0,.4,.3,.4,v_CM;0,.8,.6,.8,v" punti="0,0,pieno,C" xmin=-.65 xmax=1.1 ymin=-.2 ymax=1.05 titolo="Le vecteur de vitesse supérieure est deux fois plus long que le vecteur de vitesse centrale"}
:::

:::esempio{titolo="Quelle force de frottement faut-il sur le plan incliné ?"}
Une caisse descend une pente fixe de l’inclinaison $\beta$ (bêta) avec son centre de masse sur l’axe géométrique. Le poids et la **force normale**, c’est-à-dire la force que la surface exerce perpendiculairement à elle-même, ont des droites d’action à travers le centre, de sorte que la seule force avec un couple autour du centre est la frottement statique $F_s$, dirigée vers le haut de la pente et appliquée à la distance $R$. Lorsque la contrainte de roulement est satisfaite, $v_{CM}=\omega R$ tient à chaque instant, de sorte que l’accélération du centre est $a=\alpha R$ et
$$
F_sR=I_{CM}\frac aR.
$$
Avec $I_{CM}=bmR^2$ cette équation donne $F_s=bma$. Le long de la pente $ma=mg\sin\beta-F_s$. Substituer $F_s=bma$ donne $(1+b)ma=mg\sin\beta$, et les résultats sont
$$
a=\frac{g\sin\beta}{1+b},\qquad
F_s=\frac{bmg\sin\beta}{1+b}.
$$
La force normale est égale à $mg\cos\beta$. Le frottement statique ne dépasse pas $\mu_s mg\cos\beta$, où $\mu_s$ est le coefficient de frottement statique des deux surfaces. Le frottement disponible est donc suffisant si $F_s\leq\mu_s mg\cos\beta$ ; en divisant par $mg\cos\beta$ et en utilisant $\tan\beta=\dfrac{\sin\beta}{\cos\beta}$, la condition devient $\mu_s\geq\dfrac{b}{1+b}\tan\beta$. Pour $\beta=30^\circ$, avec $\tan30^\circ\simeq0.577$, la limite est d’environ $\dfrac13\cdot0.577\simeq0.192$ pour le disque et $\dfrac12\cdot0.577\simeq0.289$ pour l’anneau. Si $\mu_s=0.22$, le disque peut continuer à rouler sans glisser parce que $0.22>0.192$, et l’anneau commence à glisser parce que $0.22<0.289$. Le bilan énergétique sans dissipation s’applique donc au disque de cette rampe. La figure montre le frottement requis en pourcentage du poids, $\dfrac{100F_s}{mg}=\dfrac{50b}{1+b}$ à $30^\circ$, qui augmente avec $b$.

::grafico{f="50*x/(1+x)" punti=".5,16.66667,pieno,D;1,25,pieno,A" xmin=0 xmax=1.2 ymin=0 ymax=31 nomi="b,100 F_s/(mg)" titolo="A 30°, le frottement requis en pourcentage du poids augmente avec b. D marque le disque et A la bague."}
:::
