---
titolo: "Lois du mouvement et équilibre"
sommario: "Relier l’accélération aux forces appliquées et déterminer les conditions d’équilibre d’un corps. Utiliser les lois de Newton pour calculer des réactions normales, des tensions et des forces de frottement."
---

## Le corps étudié et les forces extérieures qui s’exercent sur lui

:::definizione{#punto-materiale titolo="Le modèle du point matériel"}
Pour étudier le mouvement d’un corps, on peut négliger ses dimensions si sa rotation et sa forme ont une influence négligeable sur le phénomène étudié. On modélise alors le corps par un **point matériel** de même masse.

Par exemple, la position du centre d’un chariot se déplaçant sur une voie rectiligne permet de décrire son mouvement. Ce modèle permet de calculer l’accélération du chariot sans tenir compte de la rotation des roues. En revanche, pour savoir si le chariot bascule, il faut aussi tenir compte de ses dimensions et des points d’application des forces.

Les **forces extérieures** sont les forces que d’autres corps exercent sur le corps à l’étude. Deux forces agissent sur un livre reposant sur une table. La traction gravitationnelle de la Terre donne au livre son poids, et la table exerce une force de support. La liste des forces dépend donc du corps que nous étudions.
:::

:::definizione{#risultante titolo="Résultante des forces"}
La **résultante des forces** $\vec R$ agissant sur un corps est la somme vectorielle de toutes les forces qui lui sont appliquées. Pour deux forces, nous écrivons
$$
\vec R=\vec F_1+\vec F_2.
$$
Le long d’un axe, nous ajoutons les composantes avec leurs signes. Si une force est $8\,\mathrm{N}$ à droite et une autre $3\,\mathrm{N}$ à gauche, prendre à droite comme positive donne $R_x=8-3=5\,\mathrm{N}$. La force nette indique donc à droite.

Un dessin montrant seulement les forces qui agissent sur le corps à l’étude est appelé un **diagramme du corps libre**. Chaque flèche représente une force agissant sur le même corps. La flèche de la force nette représente leur somme et ne correspond pas à une interaction supplémentaire.

::grafico{assi=0 uguale=1 poligoni="-0.5,-0.4 0.5,-0.4 0.5,0.4 -0.5,0.4" vettori="0,0,4,0,F₁ = 8 N;0,0,-1.5,0,F₂ = 3 N" xmin=-2.5 xmax=5 ymin=-1.5 ymax=1.5 titolo="Deux forces opposées agissent sur le corps. La force nette a une norme $5\,\mathrm{N}$ et pointe vers la droite. Une unité du diagramme représente $2\,\mathrm{N}$"}
:::

## Première loi de Newton

:::definizione{#riferimento-inerziale titolo="Référentiel inertiel"}
Un **Référentiel de référence inertiel** est un référentiel dans lequel un corps maintient une vitesse constante lorsque la force nette sur lui est nulle. Le corps peut donc rester au repos ou se déplacer le long d’une droite sans changer de vitesse.

Pour les courtes périodes et les distances limitées considérées ici, nous traitons le référentiel fixé au sol comme inertiel. Un référentiel qui se déplace à vitesse constante sans rotation par rapport à un référentiel inertiel est également inertiel. Un bus qui freine, cependant, est un référentiel d’accélération. Les lois écrites dans le référentiel au sol exigent des conditions supplémentaires à appliquer dans le référentiel du bus.
:::

:::teorema{#primo-principio titolo="Première loi de Newton"}
Il existe des référentiels inertes. Dans un référentiel inertiel, si la force nette sur un corps est nulle, sa vitesse reste constante. Cette proposition est la **loi d’inertie**, une loi empirique de la mécanique.

Par exemple, un chariot se déplaçant à $2\,\mathrm{m/s}$ sur une voie horizontale continue de se déplacer à $2\,\mathrm{m/s}$ si la force nette sur ce chariot est nulle. Sur le même intervalle, un chariot au repos, également soumis à une force nette nulle, reste au repos. La différence entre les deux mouvements dépend de la vitesse initiale.

Un objet qui glisse sur un plancher ralentit normalement parce que le plancher et l’air exercent des forces résistives. La diminution de vitesse indique donc une force nette opposée au mouvement.
:::

## Deuxième loi de Newton

:::teorema{#secondo-principio titolo="Résultante des forces et accélération"}
Dans un référentiel inertiel, la force nette sur un corps de masse constante $m$ égale sa masse multipliée par son accélération,
$$
\vec R=m\vec a.
$$
C’est **Deuxième loi de Newton**, une loi empirique. Les points d’accélération sont dans la même direction que la force nette, car la masse est positive. Sur un axe, la relation devient $R_x=ma_x$.

La masse mesure la vitesse de variation sous une force donnée. Pour la même force nette, une masse plus grande donne une accélération plus faible, puisque
$$
a_x=\frac{R_x}{m}.
$$
Pour une force nette horizontale de $12\,\mathrm{N}$, une masse de $3\,\mathrm{kg}$ a une accélération de $4\,\mathrm{m/s^2}$, tandis qu’une masse de $6\,\mathrm{kg}$ a une accélération de $2\,\mathrm{m/s^2}$. L’unité de force satisfait à la relation $1\,\mathrm{N}=1\,\mathrm{kg\cdot m/s^2}$.
:::

:::esempio{titolo="Deux forces opposées sur un chariot"}
Un chariot de masse $2\,\mathrm{kg}$ subit une force de $10\,\mathrm{N}$ à droite et une force de $4\,\mathrm{N}$ à gauche. La piste est horizontale et les forces verticales se compensent. Prendre à droite comme positif donne
$$
\begin{aligned}
R_x&=10\,\mathrm{N}-4\,\mathrm{N}=6\,\mathrm{N},\\[6pt]
a_x&=\frac{6\,\mathrm{N}}{2\,\mathrm{kg}}=3\,\mathrm{m/s^2}.
\end{aligned}
$$
Si le chariot commence par le repos et que les forces restent constantes pour $2\,\mathrm{s}$, l’équation $v=v_0+at$ donne $v=6\,\mathrm{m/s}$. Ainsi, nous utilisons la dynamique pour trouver l’accélération et l’équation pour le mouvement avec une accélération constante pour trouver la vitesse.
:::


:::osservazione{titolo="De la situation physique à l’équation du mouvement"}
Pour écrire l’équation du mouvement pour un corps, identifiez d’abord les objets avec lesquels il interagit. Le poids du corps est l’attraction gravitationnelle de la Terre. Un support peut exercer une réaction normale et une force de frottement, et une corde tendue exerce une tension. Chaque force du diagramme correspond donc à une interaction physique identifiable.

Ensuite, choisissez un axe et assignez un signe à chaque composant. La norme d’une force demeure positive, alors que sa composante peut être négative si la force pointe en face de l’axe positif. Pour le chariot dans l’exemple, prendre à gauche comme positif donnerait plutôt $R_x=-6\,\mathrm{N}$ et $a_x=-3\,\mathrm{m/s^2}$. Les deux descriptions indiquent une force nette et une accélération vers la droite.

La vitesse initiale complète la description du mouvement. Si le même chariot se déplaçait initialement à gauche, il ralentirait jusqu’à ce que sa vitesse atteigne zéro. Si la force nette continuait de pointer vers la droite, le chariot se déplacerait alors vers la droite. Les forces déterminent la direction de l’accélération, tandis que la direction du mouvement dépend également de la façon dont le corps se déplaçait au départ.
:::

## Troisième loi de Newton

:::teorema{#terzo-principio titolo="Les forces dans une interaction"}
Si le corps $A$ exerce une force sur le corps $B$, alors le corps $B$ exerce simultanément une force sur le $A$ de même norme, parallèlement à la première force et pointant dans la direction opposée. Identifier quel corps exerce chaque force et sur quel corps il agit, nous écrivons
$$
\vec F_{A\to B}=-\vec F_{B\to A}.
$$
C’est **Troisième loi de Newton**, une loi empirique. Les deux forces agissent sur des corps différents.

Si une main pousse sur un mur avec une force de $20\,\mathrm{N}$, la paroi exerce une force de $20\,\mathrm{N}$ sur la main dans la direction opposée. Le diagramme de la main montre la force du mur sur la main. Le diagramme du mur montre la force de la main sur le mur.
:::

:::attenzione{titolo="Forces opposées de même intensité exercées sur deux corps différents"}
Les deux forces dans une interaction ne s’annulent pas dans le diagramme du corps libre pour un seul corps. Deux chariots de masses $2\,\mathrm{kg}$ et $4\,\mathrm{kg}$ sur une piste sans frottement interagissent à travers un ressort qui exerce $8\,\mathrm{N}$ sur chacun. Leurs accélérations ont des normes $4\,\mathrm{m/s^2}$ et $2\,\mathrm{m/s^2}$ et pointent dans des directions opposées. Les forces ont la même norme, mais les différentes masses donnent des accélérations différentes.
:::

## Équilibre et force normale

:::teorema{#equilibrio titolo="Équilibre d’un point matériel"}
La **condition d’équilibre** d’une particule est que la force nette sur elle est zéro. Son accélération est alors nulle. Si elle est au repos, elle reste dans **équilibre statique**. Si sa vitesse initiale est non nulle, elle maintient cette vitesse et est dite en équilibre dynamique.

Dans un problème bidimensionnel, les deux composantes doivent disparaître, donc
$$
\begin{cases}
R_x=0,\\[4pt]
R_y=0.
\end{cases}
$$
Par exemple, si une force de $7\,\mathrm{N}$ agit sur un corps à droite et que le corps doit rester au repos, une seconde force horizontale doit avoir une composante de $-7\,\mathrm{N}$. Cette condition s’applique à une particule. Si la rotation d’un corps étendu intervient dans l’étude, il faut aussi imposer des conditions sur les moments des forces.
:::

:::definizione{#reazione-normale titolo="Force normale"}
Une surface supportant un corps exerce une force perpendiculaire à la surface, appelée **force normale**. Sa norme est indiquée par $N$. Le mot normal signifie perpendiculaire.

Un livre au repos sur une surface horizontale est soumis à son poids $P=mg$ vers le bas et à la force normale $N$ vers le haut. En montant comme positif, l’équilibre donne
$$
N-mg=0,
\qquad N=mg.
$$
Pour un livre de masse $1\,\mathrm{kg}$ avec $g=9.81\,\mathrm{m/s^2}$, la force normale est $9.81\,\mathrm{N}$. Le poids et la réaction normale s’exercent sur le même livre et se compensent. Le troisième partenaire du poids du livre est l’attraction gravitationnelle que le livre exerce sur la Terre.

::grafico{assi=0 uguale=1 linee="-3,-0.5 3,-0.5" poligoni="-0.8,-0.5 0.8,-0.5 0.8,0.5 -0.8,0.5" vettori="0,0,0,2.2,N;0,0,0,-2.2,P" xmin=-3.5 xmax=3.5 ymin=-3 ymax=3 titolo="Diagramme des forces d’un corps au repos sur une surface horizontale. La réaction normale et le poids sont de même intensité et de sens opposés"}
:::

:::osservazione{titolo="La force normale dépend des autres forces"}
Si une force verticale vers le bas $F$ agit également sur le livre, l’équilibre donne $N-mg-F=0$, donc $N=mg+F$. Par exemple, avec une masse de $1\,\mathrm{kg}$ et $F=3\,\mathrm{N}$, nous obtenons $N=12.81\,\mathrm{N}$. Lorsque le poids et la force normale sont les seules forces verticales, la relation $N=mg$ s’applique à l’accélération verticale zéro. En général, nous trouvons la force normale de l’équation du mouvement en incluant toutes les forces verticales. Le contact ordinaire peut exercer une poussée sur le corps. Une valeur négative de $N$ indiquerait qu’il faut reconsidérer l’hypothèse d’un contact.
:::

## Tension d’un fil

:::definizione{#tensione titolo="Tension"}
Une corde tendue tire sur un corps attaché le long de la corde, loin du corps. La norme de cette force est appelée **tension** et est indiquée par $T$. Dans le modèle idéal de la corde, nous négligeons la masse et l’étirement de la corde. Si elle passe au-dessus d’une poulie idéale, nous négligeons aussi la masse et la friction de la poulie.

Pour une masse suspendue à une seule corde verticale, les forces sont la tension vers le haut et le poids vers le bas. Lorsque le corps est au repos ou se déplace à vitesse constante, $T=mg$. Si elle accélère verticalement, prendre vers le haut comme positif donne
$$
T-mg=ma,
\qquad T=m(g+a).
$$
Pour une masse de $2\,\mathrm{kg}$ accélérant vers le haut à $1\,\mathrm{m/s^2}$ avec $g=9.81\,\mathrm{m/s^2}$, la tension est de $21.62\,\mathrm{N}$. Comme la tension dépasse le poids, la force nette se situe vers le haut.

::grafico{assi=0 uguale=1 linee="-2,2.8 2,2.8;0,2.8 0,0.5" poligoni="-0.5,-0.5 0.5,-0.5 0.5,0.5 -0.5,0.5" vettori="0,0,0,2,T;0,0,0,-1.5,P" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=3.2 titolo="Une masse suspendue s’accélère lorsque la tension dépasse son poids. Les flèches ne montrent que les forces sur la masse"}
:::

## Frottement statique

:::definizione{#attrito-statico titolo="Frottement entre deux surfaces au repos l’une par rapport à l’autre"}
Le **frottement statique** est une force tangente à la surface de contact qui peut empêcher le glissement de commencer. Sa norme s’adapte à la force nécessaire pour éviter le glissement, jusqu’à une valeur maximale. Dans le modèle utilisé ici,
$$
0\leq F_s\leq\mu_sN.
$$
Le nombre $\mu_s$ est le **coefficient de frottement statique**. Cela dépend des surfaces et n’a pas d’unités. Le frottement statique maximal est $F_{s,\max}=\mu_sN$.

Une caisse sur une surface horizontale est tirée horizontalement avec une force de $5\,\mathrm{N}$ et reste au repos. La force de frottement sur elle est $5\,\mathrm{N}$ dans la direction opposée. Si $\mu_sN=12\,\mathrm{N}$, cet équilibre est possible parce que $5\leq12$. La valeur $12\,\mathrm{N}$ correspond à l’intensité maximale de la force de frottement. La force de frottement réelle dans cette situation est $5\,\mathrm{N}$.

Lorsque la force nécessaire pour maintenir la caisse au repos dépasse la limite, la caisse commence à glisser. L’égalité correspond au cas limite du modèle de frottement statique.
:::

## Frottement cinétique et accélération

:::definizione{#attrito-dinamico titolo="Frottement pendant le glissement"}
Lorsque les surfaces glissent les unes par rapport aux autres, le modèle **frottement cinétique** donne l’intensité de la force de frottement comme
$$
F_d=\mu_dN,
$$
où $\mu_d$ est le coefficient de frottement cinétique. La force s’oppose au mouvement de glissement relatif. La formule décrit un modèle approximatif adapté aux problèmes dans lesquels les coefficients sont traités comme constants.

Sur une surface horizontale, avec une force de traction horizontale $F$, aucune force verticale supplémentaire, et accélération verticale zéro, $N=mg$. Si le corps glisse à droite et que $F$ pointe à droite, puis prend à droite comme positif, la deuxième loi de Newton donne
$$
F-\mu_dmg=ma.
$$
Pour une caisse de masse $5\,\mathrm{kg}$ avec $\mu_d=0.20$ et une force de traction $F=20\,\mathrm{N}$, l’utilisation de $g=10\,\mathrm{m/s^2}$ donne ici une force de frottement de $10\,\mathrm{N}$. La force nette est donc $10\,\mathrm{N}$ et l’accélération est $2\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 linee="-3,-0.5 3,-0.5" poligoni="-0.6,-0.5 0.6,-0.5 0.6,0.5 -0.6,0.5" vettori="0,0,2,0,F;0,0,-1,0,Fd;0,0,0,5,N;0,0,0,-5,P" xmin=-3.5 xmax=3.5 ymin=-6 ymax=6 titolo="Un corps coulissant à droite sur une surface. Le frottement cinétique se situe à gauche, tandis que le poids et la force normale sont à la base."}
:::

:::osservazione{titolo="Ralentissement sous le seul effet du frottement"}
Si la traction est enlevée pendant que la caisse glisse vers la droite, la force nette horizontale est $-\mu_dmg$. La division par la masse donne $a=-\mu_dg$ aussi longtemps que le corps continue à glisser. Avec $\mu_d=0.20$ et $g=10\,\mathrm{m/s^2}$, l’accélération est $-2\,\mathrm{m/s^2}$. Une fois le corps arrêté, nous revenons au cas statique. Le modèle de freinage ne décrit pas le corps qui recule spontanément après qu’il s’arrête.
:::
