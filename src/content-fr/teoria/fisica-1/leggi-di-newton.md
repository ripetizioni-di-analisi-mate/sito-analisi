---
titolo: "Lois de Newton et forces"
sommario: "Les trois lois de Newton et les forces usuelles en mécanique, du poids aux forces de contact et de rappel. Mise en équation et résolution du mouvement d’un corps ou d’un système de corps, y compris en mouvement circulaire et dans les référentiels non galiléens."
---

## Forces et première loi de Newton

:::definizione{#forza titolo="Force"}
Une **force** est une grandeur vectorielle qui décrit l’action d’un corps sur un autre. Elle peut modifier son état de mouvement ou le déformer. Elle se caractérise par sa norme, sa direction, son sens et son point d’application. Dans le Système international, la norme d’une force se mesure en newtons, avec $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$.

Dans ce chapitre, on assimile les corps à des **points matériels**. On néglige leurs dimensions et leurs rotations et l’on suppose que toutes les forces s’appliquent en un même point. Le chapitre sur la dynamique du solide traite du cas où le point d’application intervient.
:::

:::teorema{#principio-di-sovrapposizione titolo="Principe de superposition des forces"}
Si plusieurs forces $\vec{F}_1, \vec{F}_2, \dots, \vec{F}_n$ agissent simultanément sur un point matériel, elles produisent sur son mouvement le même effet que la force unique
$$
\vec{R} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n ,
$$
appelée **résultante des forces**. Ce principe expérimental énonce que les forces se comportent comme des vecteurs et s’additionnent selon la règle du parallélogramme. En composantes, $R_x = \sum_i F_{ix}$ et $R_y = \sum_i F_{iy}$. Par exemple, une force de $3{,}0\,\mathrm{N}$ dirigée selon $x$ et une autre de $4{,}0\,\mathrm{N}$ dirigée selon $y$ ont une résultante de norme $\sqrt{3{,}0^2 + 4{,}0^2}\,\mathrm{N} = 5{,}0\,\mathrm{N}$ qui forme avec l’axe $x$ un angle $\arctan \dfrac{4}{3} \approx 53^\circ$.

::grafico{vettori="0,0,3,0,F₁;0,0,0,4,F₂;0,0,3,4,R" segmenti="3,0,3,4;0,4,3,4" xmin=-0.8 xmax=4.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Les forces $\vec{F}_1$ de $3\,\mathrm{N}$ et $\vec{F}_2$ de $4\,\mathrm{N}$ ont une force nette $\vec{R}$ de norme $5\,\mathrm{N}$, la diagonale du parallélogramme"}

:::

:::definizione{#sistema-inerziale titolo="Référentiel galiléen"}
Une particule point est appelée **isolé** si la force nette agissant sur elle est nulle. Un référentiel est appelé **inertiel** si, dans ce référentiel, chaque particule isolée a une vitesse constante, c’est-à-dire qu’elle reste au repos ou se déplace en mouvement linéaire uniforme.

Un référentiel qui se translaté à vitesse constante par rapport à un référentiel inertiel est également inertiel, car par les transformations galiliennes les accélérations dans les deux référentiels coïncident. Un référentiel fixé au sol est inertiel à une bonne approximation, puisque l’accélération due à la rotation de la Terre est au maximum de $0{,}034\,\mathrm{m/s^2}$, environ $0{,}34\%$ de $g$.
:::

:::teorema{#primo-principio titolo="Première loi de Newton"}
Il existe des référentiels de référence inertes. Dans un référentiel inertiel, une particule ponctuelle soumise à une force zéro net reste au repos, si elle était au repos, ou se déplace en mouvement linéaire uniforme.

C’est la **loi d’inertie**, un principe de mécanique, c’est-à-dire une proposition supposée être vraie parce que toutes ses conséquences sont confirmées par des expériences. Il indique qu’une force est nécessaire pour *changement* la vitesse d’un corps, tout en le maintenant constant, il suffit pour la force nette d’être zéro ; en effet, une rondelle de hockey sur glace ralentit moins la friction est petite. La première loi identifie également les référentiels dans lesquels se trouvent les deuxième et troisième lois.
:::

## Deuxième loi de Newton, masse et poids

:::teorema{#secondo-principio titolo="Deuxième loi de Newton"}
Dans un référentiel à inertie, une particule ponctuelle de masse $m$ soumise à la force nette $\vec{R}$ a une accélération $\vec{a}$ telle que
$$
\vec{R} = m\,\vec{a} .
$$
C’est un principe de mécanique, confirmé par des expériences. La **masse inertielle** $m$, mesuré en kilogrammes, exprime la résistance du corps à changer sa vitesse, et en effet pour la même force l’accélération est inversement proportionnelle à la masse. L’équation vectorielle est équivalente à une équation pour chaque composant, à satisfaire simultanément :
$$
\begin{cases}
R_x = m\,a_x \\[4pt]
R_y = m\,a_y
\end{cases}
$$
Par exemple, une caisse $3{,}0\,\mathrm{kg}$ sur un plancher lisse, poussée par une force horizontale de $12\,\mathrm{N}$, a une accélération $a = \dfrac{12\,\mathrm{N}}{3{,}0\,\mathrm{kg}} = 4{,}0\,\mathrm{m/s^2}$ parallèle à la force et pointée dans la même direction que celle-ci.
:::

:::richiamo{titolo="Dérivation et intégration en cinématique"}
L’accélération est la dérivée de la vitesse et la dérivée de la position : $\vec{a} = \dfrac{d\vec{v}}{dt}$, $\vec{v} = \dfrac{d\vec{r}}{dt}$. La seconde loi est donc une équation différentielle pour la fonction de position. Si la force est constante, l’intégration deux fois par rapport au temps on obtient un mouvement uniformément accéléré, $x(t) = x_0 + v_0 t + \dfrac{1}{2} a t^2$. Pour les dérivées et les intégrales, voir l’analyse mathématique 1 sujets sur les dérivées et les intégrales, et pour un mouvement uniformément accéléré, voir le sujet sur la cinématique dans une dimension.
:::

:::definizione{#peso titolo="Poids"}
Près de la surface de la Terre, chaque corps de masse $m$ est soumis au **poids**
$$
\vec{P} = m\,\vec{g} ,
$$
direction verticale vers le bas, avec $g = 9{,}81\,\mathrm{m/s^2}$. La masse est un scalaire et ne dépend pas de l’emplacement ; le poids est un vecteur et dépend de la valeur locale de $g$. Une personne $70\,\mathrm{kg}$ pèse $687\,\mathrm{N}$ sur la Terre et $113\,\mathrm{N}$ sur la Lune, où $g = 1{,}62\,\mathrm{m/s^2}$. Comme le poids est proportionnel à la masse, en l’absence de résistance de l’air, *tous* les corps tombent avec la même accélération $\vec{g}$ ; l’origine du poids est l’objet du sujet sur la gravitation.
:::

:::teorema{#equilibrio-del-punto titolo="Équilibre d’un point matériel"}
Une particule point à l’arrêt dans un référentiel inertiel a une accélération zéro, donc par la deuxième loi la force nette est zéro. Dans les composantes, l’état d’équilibre est
$$
\begin{cases}
R_x = 0 \\[4pt]
R_y = 0
\end{cases}
$$
Les deux équations permettent de trouver des forces inconnues, telles que des tensions et des forces de contrainte. Un corps $2{,}0\,\mathrm{kg}$ suspendu au repos d’une corde verticale est soumis à son poids et à la tension $T$ de la corde, donc l’équilibre le long de la verticale donne $T - mg = 0$, c’est-à-dire $T = 19{,}6\,\mathrm{N}$.
:::

## Troisième loi de Newton et forces de liaison

:::teorema{#terzo-principio titolo="Troisième loi de Newton"}
Si un corps $A$ exerce sur un corps $B$ la force $\vec{F}_{AB}$, alors $B$ exerce sur $A$ la force
$$
\vec{F}_{BA} = -\,\vec{F}_{AB} ,
$$
avec la même ligne d’action. C’est la **loi d’action et de réaction**, un principe de mécanique confirmé par des expériences. Les deux forces de la paire agissent sur des corps *différents*, donc une seule d’entre elles apparaît dans l’équation du mouvement d’un seul corps. Une pomme $0{,}10\,\mathrm{kg}$ attire la Terre avec une force de $0{,}98\,\mathrm{N}$, égale et opposée à son poids ; étant donné la masse de la Terre, $5{,}97 \cdot 10^{24}\,\mathrm{kg}$, l’accélération de la Terre qui en résulte est de l’ordre de $10^{-25}\,\mathrm{m/s^2}$.
:::

:::definizione{#reazione-vincolare titolo="Force de liaison"}
Une **contrainte** est un corps qui limite les mouvements possibles d’un autre corps, comme une surface de support ou un guide. La force que la contrainte exerce est la **force de liaison** ; sa norme est celle nécessaire pour empêcher les mouvements interdits et est obtenue à partir des équations du mouvement.

Une surface **lisse** exerce une force perpendiculaire à la surface, appelée force normale et indiquée par $\vec{N}$. Une surface de support ne peut que pousser, donc $N \geq 0$ ; l’état $N = 0$ indique que le corps se détache de la surface. Pour un livre au repos sur un équilibre horizontal de table donne $N = mg$.
:::

:::attenzione
Le poids d’un livre reposant sur la table et la force normale de la table ne forment *pas* une paire action-réaction, parce qu’ils agissent sur le même corps. La réaction au poids du livre est la force avec laquelle le livre attire la Terre ; la réaction à $\vec{N}$ est la force avec laquelle le livre presse sur la table. Dans un ascenseur qui accélère vers le haut, la force normale dépasse le poids, tandis que les deux forces d’une paire de troisième loi ont toujours la même norme.
:::

:::definizione{#diagramma-di-corpo-libero titolo="Diagramme des forces appliquées à un corps isolé"}
Le **diagramme du corps libre** est le dessin d’un seul corps, représenté comme un point, avec exactement les forces que *agir sur elle*. Les forces que le corps exerce sur d’autres corps n’apparaissent pas.

Un chariot $2{,}0\,\mathrm{kg}$ sur un plancher horizontal lisse est poussé avec une force de $10\,\mathrm{N}$ incliné $30^\circ$ vers le bas. Le long de la verticale, l’accélération est nulle, donc $N - mg - F \sin 30^\circ = 0$ et $N = 19{,}6\,\mathrm{N} + 5{,}0\,\mathrm{N} = 24{,}6\,\mathrm{N}$ ; le long de l’horizontale $F \cos 30^\circ = m a$, à partir de laquelle $a = 4{,}33\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno" vettori="0,0,0,-1.962,P;-0.866,0.5,0,0,F;0,0,0,2.462,N" segmenti="-1.4,0.808,-0.866,0.5;-1.5,0,0,0" etichette="-1.25,0.13,30°" riferimento="1.6,-1.6,0,0.9,x,y" xmin=-2.6 xmax=2.8 ymin=-2.3 ymax=2.8 titolo="Diagramme du corps libre du chariot, avec les flèches à l’échelle : $N = mg + F \sin 30^\circ$, donc la force normale dépasse le poids"}

:::

:::osservazione{#metodo-equazione-del-moto titolo="Mise en équations d’un problème de dynamique"}
La solution d’un problème dynamique suit toujours les mêmes étapes.

1. Le corps à étudier et un référentiel inertiel sont choisis.
2. Le diagramme du corps libre est dessiné avec toutes les forces agissant sur le corps.
3. Les axes sont choisis, avec un axe le long de la direction de l’accélération quand on le sait (sur la surface de support, vers le centre d’une trajectoire circulaire).
4. La deuxième loi est écrite en composantes, avec une équation pour chaque axe.
5. Le système est résolu pour les inconnus, d’abord sous forme symbolique, puis avec les valeurs numériques.

Avec ces axes, un élément de l’accélération est zéro, et l’équation correspondante donne la force de contrainte.
:::

## Fils et poulies idéaux

:::definizione{#tensione titolo="Tension d’un fil"}
Une corde tendue exerce sur chacun des corps auxquels elle est attachée une force dirigée le long de la corde, pointant du corps vers la corde, parce qu’une corde ne peut tirer que. La norme de cette force est la **tension** $T$. Un **corde idéale** est inextensible et de masse négligeable. Comme il est inextensible, deux corps reliés par une corde de caractères taut voyagent sur des distances égales le long de la corde, donc ils ont des vitesses et des accélérations d’égala norme.
:::

::::teorema{#tensione-filo-ideale titolo="Tension le long d’un fil idéal"}
Dans une corde idéale, la tension a la même valeur à chaque point. En particulier, les deux extrémités du fil exercent des forces de même norme sur les corps reliés, même lorsque le système accélère.

Grâce à ce résultat, dans un problème avec une corde idéale, un seul $T$ inconnu apparaît pour toute la corde.

:::dimostrazione
Considérer un segment droit de la corde de masse $m_f$, accélérant avec l’accélération $a$ le long de la corde. Les forces exercées par le reste du système aux deux extrémités agissent sur le segment ; leurs normes sont $T_1$ et $T_2$ et leurs directions sont opposées, de sorte que la deuxième loi le long de la corde donne
$$
T_2 - T_1 = m_f\,a .
$$
Pour une corde idéale $m_f = 0$, donc $T_2 - T_1 = 0$ peu importe $a$. Comme le segment est arbitraire, la tension est la **même** à chaque point de la corde.
:::
::::

:::definizione{#carrucola-ideale titolo="Poulie idéale"}
Un **poulie idéale** a une masse négligeable et tourne sans frottement autour de son propre axe. Un fil idéal passant sur une poulie idéale change de direction sans que la norme de la tension varie. Cela découle du théorème du moment cinétique présenté dans le chapitre sur la dynamique du solide.

Une poulie fixe change donc la direction de la force et laisse sa norme inchangée. Avec une poulie mobile, à partir de laquelle le corps s’accroche, la poulie est supportée par des segments *deux* de la même corde, donc à l’équilibre $2T = mg$ et la force requise est coupée de moitié, $T = \dfrac{mg}{2}$.
:::

:::esempio{titolo="Corps suspendu à deux fils"}
Un corps $4{,}0\,\mathrm{kg}$ s’accroche à deux cordes idéales qui forment tous deux un angle de $30^\circ$ avec l’horizontale. Par symétrie, les deux cordes ont la même tension $T$, les composantes horizontaux annulent et le long de l’équilibre vertical donne
$$
2\,T \sin 30^\circ - mg = 0
\quad\Longrightarrow\quad
T = \frac{mg}{2 \sin 30^\circ} = mg = 39{,}2\,\mathrm{N} .
$$
Plus les cordes sont proches de l’horizontale, plus le sinus de l’angle qu’elles forment avec l’horizontale est petit et plus la tension est grande.

::grafico{assi=0 uguale=1 linee="-4.83,2.5 4.83,2.5;0,0 -4.33,2.5;0,0 4.33,2.5" punti="0,0,pieno" vettori="0,0,-3.398,1.962,T;0,0,3.398,1.962,T;0,0,0,-3.924,P" segmenti="-1.8,0,1.8,0" etichette="-1.6,0.25,30°;1.1,0.25,30°" riferimento="3.2,-3.4,0,0.9,x,y" xmin=-5.0 xmax=5.0 ymin=-4.3 ymax=2.9 titolo="Les deux tensions ont des composantes verticales $T \sin 30^\circ$ qui équilibrent ensemble le poids"}

:::

## Frottement sec

:::definizione{#attrito-radente titolo="Force de frottement sec"}
Lorsque deux surfaces rugueuses sont en contact, chacune exerce sur l’autre, en plus de la force normale $\vec{N}$, une force parallèle à la surface de contact : la **force de frottement sec**. Deux situations sont distinguées.

- **frottement statique** : les surfaces ne glissent pas les unes sur les autres. La force de frottement $\vec{f}_s$ s’oppose au glissement que les autres forces auraient tendance à produire, et sa norme prend la valeur nécessaire pour maintenir le corps au repos par rapport à la surface.
- **frottement cinétique** : les surfaces glissent. La force de frottement $\vec{f}_d$ est opposée à la vitesse de la caisse par rapport à la surface.
:::

:::teorema{#leggi-dell-attrito titolo="Lois du frottement sec"}
L’intensité de la force de frottement satisfait les relations
$$
f_s \leq \mu_s\,N ,
\qquad
f_d = \mu_d\,N ,
$$
où $\mu_s$ et $\mu_d$ sont les nombres **coefficients de frottement statique et cinétique**, sans dimension qui dépendent des matériaux et de l’état des surfaces, avec en général $\mu_d < \mu_s$. Ce sont des lois expérimentales approximatives ; pour une bonne précision, le frottement ne dépend ni de la zone de contact, ni, pour la frottement cinétique, de la vitesse.

Les lois permettent de déterminer si un corps se déplace. Si la frottement statique nécessaire à l’équilibre n’excède pas $\mu_s N$, le corps reste au repos, sinon il glisse et la friction est égale à $\mu_d N$. Une caisse $5{,}0\,\mathrm{kg}$ sur un plancher horizontal avec $\mu_s = 0{,}40$ et $\mu_d = 0{,}30$ a $N = mg = 49{,}1\,\mathrm{N}$, donc le frottement statique peut atteindre $\mu_s N = 19{,}6\,\mathrm{N}$. Une poussée horizontale de $15\,\mathrm{N}$ ne la déplace pas, et la frottement statique égale $15\,\mathrm{N}$ ; une poussée de $25\,\mathrm{N}$ la met en mouvement, la friction devient $\mu_d N = 14{,}7\,\mathrm{N}$ et l’accélération est $\dfrac{25\,\mathrm{N} - 14{,}7\,\mathrm{N}}{5{,}0\,\mathrm{kg}} = 2{,}06\,\mathrm{m/s^2}$.

::grafico{f="x<=19.62?x:(x>19.7?14.715:NaN)" punti="19.62,19.62,pieno;19.62,14.715,vuoto" segmenti="19.62,0,19.62,14.715" etichette="20.2,20.6,μs·N;23,16.4,μd·N" nomi="F,f" xmin=0 xmax=30 ymin=0 ymax=24 titolo="Force de frottement $f$ en fonction de la poussée horizontale $F$, en newtons, pour la caisse avec $\mu_s N = 19{,}6\,\mathrm{N}$ et $\mu_d N = 14{,}7\,\mathrm{N}$"}

:::

:::osservazione{#attrito-come-forza-motrice titolo="Frottement statique comme force motrice"}
La friction s’oppose au glissement *relatif* des surfaces, et pour cette raison elle peut pointer dans la direction du mouvement. Une caisse sur le lit d’un camion qui accélère est traînée vers l’avant par la frottement statique du lit ; une voiture accélère parce que le sol exerce sur les pneus, qui repoussent vers l’arrière sur l’asphalte, une force de frottement statique vers l’avant.
:::

## Plan incliné

::::teorema{#piano-inclinato titolo="Corps sur un plan incliné lisse"}
Une particule de masse $m$ pointée sur un plan incliné lisse, avec une inclinaison de $\alpha$ à l’horizontale, est soumise uniquement à son poids et à la force normale. Alors
$$
N = m g \cos\alpha ,
\qquad
a = g \sin\alpha ,
$$
avec l’accélération dirigée vers le bas le long du plan. L’accélération ne dépend pas de la masse et varie entre $0$ (plan horizontal) et $g$ (plan vertical, chute libre). Sur un plan lisse incliné à $30^\circ$ chaque corps glisse avec $a = 9{,}81 \cdot \dfrac{1}{2}\,\mathrm{m/s^2} = 4{,}91\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 0,3.464;1.949,2.339 2.555,1.989 2.905,2.595 2.299,2.945" vettori="2.427,2.467,2.427,0.467,P;2.427,2.467,3.293,3.967,N" segmenti="2.427,2.467,3.293,1.967;2.427,2.467,1.561,0.967;2.427,0.467,3.293,1.967;2.427,0.467,1.561,0.967" riferimento="4.1,3.3,-30,1.1,x,y" etichette="3.45,1.75,mg sin α;0.3,1.0,mg cos α;5.0,0.12,α" xmin=-0.4 xmax=6.4 ymin=-0.4 ymax=4.4 titolo="Avec l’axe $x$ le long du plan et l’axe $y$ perpendiculairement, le poids se décompose en $mg\sin\alpha$ le long du plan et $mg\cos\alpha$ perpendiculairement au plan, qui équilibre la force normale"}

:::dimostrazione
L’axe $x$ est choisi le long du plan, la direction positive étant dirigée vers le bas, et l’axe $y$ perpendiculaire au plan, orienté vers l’extérieur. L’angle entre le poids et la direction perpendiculaire au plan est égal à $\alpha$, car les côtés correspondants des deux angles sont perpendiculaires ; de sorte que les composantes du poids sont $P_x = mg\sin\alpha$ et $P_y = -mg\cos\alpha$. La force normale n’a que la composante $N_y = N$. Le corps reste donc sur l’avion, donc $a_y = 0$, et la seconde loi en composantes donne
$$
\begin{cases}
m g \sin\alpha = m\,a \\[4pt]
N - m g \cos\alpha = 0
\end{cases}
$$
D’où les deux formules suivent.
:::
::::

::::teorema{#piano-inclinato-con-attrito titolo="Plan incliné avec frottement"}
Une particule pointée glisse le long d’un plan incliné à $\alpha$, avec un coefficient de frottement cinétique $\mu_d$. Ensuite, l’accélération le long du plan a une norme
$$
a_{\text{vers le bas}} = g\,(\sin\alpha - \mu_d \cos\alpha)
$$
si le corps glisse vers le bas, et qu’il est dirigé vers le bas ; il a une norme
$$
a_{\text{vers le haut}} = g\,(\sin\alpha + \mu_d \cos\alpha)
$$
si le corps se déplace vers le haut, et dans ce cas aussi il est dirigé vers le bas, donc le corps ralentit. Sur un plan $30^\circ$ avec $\mu_d = 0{,}20$, un corps glisse avec $a = 9{,}81\,(0{,}500 - 0{,}173)\,\mathrm{m/s^2} = 3{,}21\,\mathrm{m/s^2}$.

:::dimostrazione
Avec les axes du plan incliné lisse, l’équation le long de $y$ est la même et donne $N = mg\cos\alpha$, donc la frottement cinétique a norme $f_d = \mu_d N = \mu_d m g \cos\alpha$ et est dirigée le long du plan, en face de la vitesse. Si le corps glisse vers le bas, les points de friction vers le haut et l’équation le long de l’axe $x$, orienté vers le bas, sont $mg\sin\alpha - \mu_d mg\cos\alpha = m a$. Si le corps monte, la friction se dirige vers le bas comme la composante du poids, et la composante descendante de l’accélération satisfait $mg\sin\alpha + \mu_d mg\cos\alpha = m a$. La division par $m$ permet d’obtenir les deux formules.
:::
::::

::::teorema{#angolo-limite titolo="Angle de repos"}
Une caisse au repos sur un plan incliné à $\alpha$, avec coefficient de frottement statique $\mu_s$, reste au repos si et seulement si
$$
\tan\alpha \leq \mu_s .
$$
L’angle $\alpha_{\lim} = \arctan \mu_s$ ne dépend pas de la masse et permet de mesurer $\mu_s$, en inclinant progressivement le plan jusqu’à ce que le corps commence à bouger. Si le glissement commence à $22^\circ$, alors $\mu_s = \tan 22^\circ = 0{,}40$.

:::dimostrazione
À l’équilibre, l’accélération est nulle. Le long de la perpendiculaire au plan, on a $N = mg\cos\alpha$ ; le long du plan, la frottement statique doit équilibrer la composante du poids, donc $f_s = mg\sin\alpha$. Par la loi de l’équilibre statique de friction est possible si et seulement si $f_s \leq \mu_s N$, c’est-à-dire $mg\sin\alpha \leq \mu_s\,mg\cos\alpha$. Comme $\cos\alpha > 0$ pour $0 \leq \alpha < 90^\circ$, diviser par $mg\cos\alpha$ on obtient $\tan\alpha \leq \mu_s$.
:::
::::

## Force de rappel élastique

:::teorema{#legge-di-hooke titolo="Loi de Hooke"}
Un ressort idéal, de masse négligeable, étiré ou comprimé par $x$ par rapport à sa longueur de repos, exerce sur le corps attaché à sa fin la force
$$
F_x = -k\,x ,
$$
où l’axe $x$ est le long du ressort, avec l’origine à la position de l’extrémité au repos. La constante $k > 0$ est la **constante de raideur du ressort** et est mesurée en $\mathrm{N/m}$. C’est une loi expérimentale, valable tant que la déformation reste dans la limite élastique du matériau.

Le signe moins indique que la force est une force de restauration, parce que le ressort tendu tire vers la position de repos et que le comprimé pousse vers elle. La loi est la base du **dynamomètre** et du mouvement harmonique, pour lequel voir le sujet sur les oscillations. Un corps $0{,}50\,\mathrm{kg}$ suspendu à un ressort avec $k = 200\,\mathrm{N/m}$ est en équilibre lorsque $kx = mg$, c’est-à-dire avec une extension $x = \dfrac{mg}{k} = 2{,}45\,\mathrm{cm}$.

::grafico{f="-2*x" nomi="x,F" etichette="0.15,-4.4,ressort étiré, F < 0;-2.45,1.2,ressort comprimé, F > 0" xmin=-2.5 xmax=2.5 ymin=-5.2 ymax=5.2 titolo="La force élastique $F_x = -kx$ est proportionnelle à la déformation et opposée dans la direction"}

:::

::::teorema{#molle-in-serie-e-parallelo titolo="Ressorts en série et en parallèle"}
Deux ressorts idéaux avec constantes $k_1$ et $k_2$ sont équivalents à un ressort unique avec constante
$$
k_{\text{par}} = k_1 + k_2
$$
s’ils sont reliés en parallèle, c’est-à-dire côte à côte et avec la même extension, et avec la constante $k_{\text{ser}}$ de telle sorte que
$$
\frac{1}{k_{\text{ser}}} = \frac{1}{k_1} + \frac{1}{k_2}
$$
s’ils sont connectés en série, c’est-à-dire l’un après l’autre. Deux ressorts égaux avec $k$ constant en parallèle sont équivalents à un ressort avec $2k$ constant en série à un ressort avec $\dfrac{k}{2}$ constant.

:::dimostrazione
En parallèle, les deux ressorts ont la même extension $x$ et la force totale sur le corps est la somme des deux forces élastiques, $k_1 x + k_2 x = (k_1 + k_2)\,x$. En série, puisque les ressorts ont une masse négligeable, l’argument de la tension le long d’une corde idéale montre que les deux sont étirés par la même force $F$ ; par conséquent, les extensions sont $x_1 = \dfrac{F}{k_1}$ et $x_2 = \dfrac{F}{k_2}$, et l’extension totale est
$$
x = x_1 + x_2 = F \left( \frac{1}{k_1} + \frac{1}{k_2} \right) ,
$$
qui est celui d’un ressort avec une constante $k_{\text{ser}}$.
:::
::::

## Dynamique du mouvement circulaire

::::teorema{#forza-centripeta titolo="Force centripète"}
Une particule ponctuelle de masse $m$ en mouvement circulaire uniforme, sur un cercle de rayon $r$ avec une vitesse de norme $v$ et une vitesse angulaire $\omega$, est soumise à une force nette dirigée vers le centre, de norme
$$
F_c = m\,\frac{v^2}{r} = m\,\omega^2 r .
$$
Dans un mouvement circulaire non uniforme, la composante radiale de la force nette a encore une norme $m\dfrac{v^2}{r}$, et en plus, la composante tangentielle est égale à $m\,a_t$.

Le nom **force centripète** désigne la composante radiale de la force nette, qui est toujours fournie par des forces déjà connues : la tension d’une corde, la friction, la force de contrainte, le poids. Une pierre $0{,}20\,\mathrm{kg}$ tournant sur une table lisse, attachée à une corde $0{,}80\,\mathrm{m}$, avec la vitesse $10\,\mathrm{m/s}$, nécessite une tension $T = 0{,}20 \cdot \dfrac{10^2}{0{,}80}\,\mathrm{N} = 25\,\mathrm{N}$.

:::dimostrazione
Par la cinématique du mouvement circulaire uniforme, l’accélération est dirigée vers le centre et a une norme $a_c = \dfrac{v^2}{r} = \omega^2 r$. La deuxième loi $\vec{R} = m\,\vec{a}$ indique que la force nette est parallèle à la même direction que l’accélération et qu’elle pointe donc vers le centre, et elle a une norme $m\,a_c$. Dans le mouvement non uniforme, le même argument s’applique à la composante par composante.
:::
::::

:::richiamo{titolo="Accélération centripète"}
En mouvement circulaire uniforme du rayon $r$, l’accélération est dirigée vers le centre et a une norme $a_c = \dfrac{v^2}{r} = \omega^2 r$, avec $v = \omega r$. La preuve se trouve dans le sujet en mouvement dans un avion.
:::

::::teorema{#curva-piana titolo="Virage sur une route horizontale"}
Une voiture circule à vitesse constante autour d’une courbe circulaire de rayon $r$ sur une route à niveau, avec un coefficient de frottement statique $\mu_s$ entre les pneus et l’asphalte. La courbe est parcourue sans dérapage si et seulement si
$$
v \leq v_{\max} = \sqrt{\mu_s\,g\,r} .
$$
La vitesse maximale ne dépend pas de la masse de la voiture et croît avec le rayon et avec l’adhérence. Avec $r = 50\,\mathrm{m}$ et $\mu_s = 0{,}80$ (asphalte sec), on obtient $v_{\max} = \sqrt{0{,}80 \cdot 9{,}81 \cdot 50}\,\mathrm{m/s} = 19{,}8\,\mathrm{m/s}$, environ $71\,\mathrm{km/h}$.

:::dimostrazione
Les forces sur la voiture sont son poids, la force normale et la frottement statique. Les pneus ne glissent pas latéralement, donc le frottement est statique ; puisqu’il est la seule force horizontale, c’est le frottement qui fournit la force centripète. La seconde loi le long de la verticale et le long de la direction radiale donne
$$
\begin{cases}
N - m g = 0 \\[4pt]
f_s = m\,\dfrac{v^2}{r}
\end{cases}
$$
La loi du frottement statique exige $f_s \leq \mu_s N$, c’est-à-dire $m\dfrac{v^2}{r} \leq \mu_s m g$, qui est l’équivalent de $v^2 \leq \mu_s g r$.
:::
::::

::::teorema{#curva-sopraelevata titolo="Virage relevé"}
Une courbe circulaire du rayon $r$ a sa chaussée inclinée à un angle $\alpha$ vers le centre. En l’absence de friction, un véhicule se déplace autour d’elle sans glisser vers l’intérieur ou vers l’extérieur si et seulement si sa vitesse est
$$
v = \sqrt{g\,r \tan\alpha} .
$$
C’est la vitesse de calcul de la courbe ; à d’autres vitesses, le frottement fournit la différence. Avec $r = 100\,\mathrm{m}$ et une vitesse de conception de $20\,\mathrm{m/s}$ on a besoin de $\tan\alpha = \dfrac{v^2}{g r} = 0{,}408$, c’est-à-dire $\alpha = 22^\circ$.

::grafico{assi=0 uguale=1 poligoni="-2.6,-1.501 2,1.155 2,-2.4 -2.6,-2.4" vettori="0,0,0,-2,P;0,0,-1.155,2,N;0,0,-1.155,0,R" segmenti="-1.155,2,-1.155,0;0,0,1.6,0" punti="0,0,pieno" etichette="-3.3,-0.45,vers le centre;1.05,0.18,α" xmin=-3.4 xmax=2.4 ymin=-2.6 ymax=2.6 titolo="Sur la courbe en inclinaison, la force nette $\vec{R}$ de $\vec{P}$ et $\vec{N}$ est horizontale et dirigée vers le centre."}

:::dimostrazione
Les seules forces sont le poids et la force normale, qui est perpendiculaire à la chaussée et forme donc l’angle $\alpha$ avec la verticale. L’accélération est centripète et horizontale, donc le long de la verticale la force nette est nulle et le long de l’horizontale elle est égale à $m\dfrac{v^2}{r}$ :
$$
\begin{cases}
N \cos\alpha = m g \\[4pt]
N \sin\alpha = m\,\dfrac{v^2}{r}
\end{cases}
$$
La deuxième équation est divisée par la première, qui obtient $\tan\alpha = \dfrac{v^2}{g r}$, et la formule suit.
:::
::::

::::teorema{#giro-della-morte titolo="Boucle verticale"}
Une particule ponctuelle circule le long de l’intérieur d’une voie circulaire verticale du rayon $r$. Au point le plus élevé de la piste, le corps reste en contact avec la piste si et seulement si
$$
v \geq \sqrt{g\,r} .
$$
Au point le plus bas, la force de la voie est de $N = m g + m\dfrac{v^2}{r}$, plus grande que le poids. Le même résultat est obtenu pour un corps tournant dans un plan vertical attaché à une corde, avec la tension à la place de la force normale. Dans une boucle de rayon $4{,}0\,\mathrm{m}$, la vitesse au point le plus élevé doit être d’au moins $\sqrt{9{,}81 \cdot 4{,}0}\,\mathrm{m/s} = 6{,}26\,\mathrm{m/s}$. La relation entre les vitesses en bas et en haut est dérivée dans le sujet du travail et de l’énergie.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="-0.3,2,-0.3,1,P;0.3,2,0.3,1.2,N;-0.3,-2,-0.3,-3,P;0.3,-2,0.3,-0.2,N" punti="0,0,pieno,C;0,2,pieno;0,-2,pieno" xmin=-3.2 xmax=3.2 ymin=-3.3 ymax=2.6 titolo="Au point le plus haut $\vec{P}$ et $\vec{N}$ pointent tous deux vers le centre $C$ ; au point le plus bas $\vec{N}$ dépasse le poids"}

:::dimostrazione
Au point le plus élevé, le poids et la force de la voie sont tous deux dirigés vers le bas, c’est-à-dire vers le centre. Leur somme fournit la force centripète :
$$
N + m g = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
N = m\,\frac{v^2}{r} - m g .
$$
La piste ne peut pousser, il y a donc contact si et seulement si $N \geq 0$, c’est-à-dire $v^2 \geq g r$. Au point le plus bas, le centre est au-dessus, donc la composante de la force nette vers le centre est $N - mg = m\dfrac{v^2}{r}$.
:::
::::

## Systèmes de corps reliés entre eux

:::osservazione{#corpi-collegati titolo="Corps reliés par un fil"}
Lorsque plusieurs corps sont reliés par des cordes idéales, la deuxième loi est écrite pour le corps *chacune*, séparément, chacun selon sa propre direction de mouvement. Les équations sont liées par deux conditions.

- La corde est inextensible, donc tous les corps ont une accélération de norme égale $a$ ; il est pratique de choisir pour chaque corps la direction positive pour coïncider avec la direction dans laquelle la corde se déplace.
- La corde et les poulies sont idéales, donc la tension $T$ est la même sur toute la corde.

On obtient un système avec autant d’équations qu’il y a d’inconnus, généralement $a$ et $T$. Lorsqu’il y a friction, la direction du mouvement doit être déterminée avant d’écrire les équations, car la direction du frottement en dépend.
:::

:::osservazione{#blocchi-a-contatto titolo="Système considéré comme un seul corps"}
Si plusieurs corps se déplacent ensemble avec la même accélération, les forces qu’ils échangent sont des forces internes et par la troisième loi ils annulent en paires dans la somme. L’accélération commune est alors
$$
a = \frac{F_{\text{est}}}{m_{\text{tot}}} ,
$$
où $F_{\text{est}}$ est la force nette des forces extérieures uniquement le long de la direction du mouvement. Les forces internes sont ensuite trouvées en appliquant la deuxième loi à un seul organe. Deux blocs en contact sur une surface lisse, de $2{,}0\,\mathrm{kg}$ et $1{,}0\,\mathrm{kg}$, poussés par une force de $12\,\mathrm{N}$ appliquée au premier, accélèrent avec $a = 4{,}0\,\mathrm{m/s^2}$ ; le second bloc n’est accéléré que par la poussée du premier, qui est donc égale à $1{,}0\,\mathrm{kg} \cdot 4{,}0\,\mathrm{m/s^2} = 4{,}0\,\mathrm{N}$.
:::

::::teorema{#macchina-di-atwood titolo="Machine d’Atwood"}
Deux masses $m_1 > m_2$ s’accrochent aux deux extrémités d’une corde idéale qui passe au-dessus d’une poulie idéale fixe. Puis le corps de la masse $m_1$ descend et le système se déplace avec
$$
a = \frac{m_1 - m_2}{m_1 + m_2}\,g ,
\qquad
T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g .
$$
Les cas limites confirment les formules : avec $m_1 = m_2$ on a $a = 0$ et $T = m g$, c’est-à-dire l’équilibre ; avec $m_2 = 0$ on a $a = g$ et $T = 0$, c’est-à-dire la chute libre. Avec $m_1 = 3{,}0\,\mathrm{kg}$ et $m_2 = 2{,}0\,\mathrm{kg}$, on obtient $a = \dfrac{1}{5}\,g = 1{,}96\,\mathrm{m/s^2}$ et $T = 23{,}5\,\mathrm{N}$, une valeur entre les deux poids $19{,}6\,\mathrm{N}$ et $29{,}4\,\mathrm{N}$.

:::dimostrazione
Le mouvement est orienté dans la direction dans laquelle $m_1$ descend et $m_2$ monte. Son poids et la tension agissent sur chaque corps, donc
$$
\begin{cases}
m_1 g - T = m_1 a \\[4pt]
T - m_2 g = m_2 a
\end{cases}
$$
Ajouter les deux équations, la tension est éliminée et on obtient $(m_1 - m_2)\,g = (m_1 + m_2)\,a$, dont $a$ suit. Substituant dans la deuxième équation,
$$
T = m_2\,(g + a) = m_2\,g\,\frac{(m_1 + m_2) + (m_1 - m_2)}{m_1 + m_2} = \frac{2\,m_1 m_2}{m_1 + m_2}\,g .
$$
:::
::::

::::teorema{#corpo-trainato-da-massa-appesa titolo="Corps sur un plan tiré par un corps suspendu"}
Une masse $m_1$ sur une surface horizontale, avec un coefficient de frottement cinétique $\mu_d$, est reliée par une corde idéale, qui passe sur une poulie idéale fixée au bord de la surface, à une masse suspendue $m_2$. Si le système est en mouvement, avec $m_2$ descendant, alors
$$
a = \frac{m_2 - \mu_d\,m_1}{m_1 + m_2}\,g ,
\qquad
T = \frac{(1 + \mu_d)\,m_1 m_2}{m_1 + m_2}\,g .
$$
À partir du repos, le système commence à bouger si et seulement si le poids de suspension dépasse le frottement statique maximal, c’est-à-dire $m_2 > \mu_s m_1$. Avec $m_1 = 4{,}0\,\mathrm{kg}$, $m_2 = 1{,}0\,\mathrm{kg}$ et $\mu_d = 0{,}10$ on a $a = \dfrac{1{,}0 - 0{,}40}{5{,}0} \cdot 9{,}81\,\mathrm{m/s^2} = 1{,}18\,\mathrm{m/s^2}$ et $T = 8{,}63\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1.2,3.1 4.8,3.1 4.8,3.6 -1.2,3.6;1.25,3.6 1.95,3.6 1.95,4.3 1.25,4.3;5.1,1.6 5.7,1.6 5.7,2.2 5.1,2.2" curve="5.1+0.3*cos(t),3.65+0.3*sin(t),0,6.29" linee="1.95,3.95 5.1,3.95;5.4,3.65 5.4,2.2;4.8,3.65 5.1,3.65" punti="5.1,3.65,pieno" vettori="1.95,3.95,2.641,3.95,T;1.6,3.6,1.286,3.6,f;1.6,3.95,1.6,7.089,N₁;1.6,3.95,1.6,0.811,P₁;5.4,2.2,5.4,2.891,T;5.4,1.6,5.4,0.815,P₂" etichette="0.75,4.45,m₁;4.65,1.85,m₂" xmin=-1.4 xmax=6.6 ymin=0.5 ymax=7.6 titolo="Force les deux corps avec $m_1 = 4{,}0\,\mathrm{kg}$, $m_2 = 1{,}0\,\mathrm{kg}$ et $\mu_d = 0{,}10$ à l’échelle : sur le corps sur la surface $\vec{N}_1$ équilibre $\vec{P}_1$, le long de la corde, la tension et la friction agissent"}

:::dimostrazione
Le long de la verticale, le corps de la surface a une accélération nulle, donc $N_1 = m_1 g$ et la frottement cinétique est égale à $\mu_d m_1 g$, dirigée en face du mouvement. Le mouvement est orienté dans la direction dans laquelle $m_2$ descend ; la seconde loi le long de la corde pour les deux corps donne
$$
\begin{cases}
T - \mu_d\,m_1 g = m_1 a \\[4pt]
m_2 g - T = m_2 a
\end{cases}
$$
L’ajout d’un produit obtient $(m_2 - \mu_d m_1)\,g = (m_1 + m_2)\,a$, dont $a$ suit ; à partir de la deuxième équation $T = m_2\,(g - a)$, qui, après simplification, donne la formule de la tension.
:::
::::

## Référentiels non galiléens et forces d’inertie

:::definizione{#forze-apparenti titolo="Forces d’inertie"}
Dans un référentiel qui accélère par rapport à un référentiel inertiel, la deuxième loi, écrite avec seulement les forces dues à d’autres corps, n’est pas satisfaite. Pour un référentiel qui se translaté par une accélération $\vec{A}$ par rapport à un référentiel inertiel, l’accélération $\vec{a}'$ mesurée dans le référentiel accéléré satisfait
$$
\vec{R} + \vec{F}_{\text{app}} = m\,\vec{a}' ,
\qquad
\vec{F}_{\text{app}} = -\,m\,\vec{A} .
$$
La **force d’inertie** $\vec{F}_{\text{app}}$ n’est exercé par aucun organisme et n’a donc aucune réaction selon la troisième loi. La relation découle des transformations galiliennes, $\vec{a} = \vec{a}' + \vec{A}$, remplacées par la deuxième loi $\vec{R} = m\,\vec{a}$.

Un pendule suspendu au plafond d’une voiture ferroviaire accélérant avec $A = 2{,}0\,\mathrm{m/s^2}$ reste au repos par rapport à la voiture, incliné vers l’arrière. Dans la voiture, la tension équilibre le poids et la force fictive $mA$, donc la corde se forme avec la verticale l’angle $\theta$ avec $\tan\theta = \dfrac{A}{g} = 0{,}204$, c’est-à-dire $\theta = 11{,}5^\circ$.
:::

::::teorema{#peso-apparente titolo="Poids apparent dans un ascenseur"}
Une personne de masse $m$ se tient sur une échelle dans un ascenseur qui a une accélération verticale $a$, positive vers le haut. Puis l’échelle lit
$$
N = m\,(g + a) .
$$
La lecture de l’échelle est le **poids apparent**. Les cas possibles sont les suivants.

- $a > 0$ (ascenseur commençant vers le haut ou freinant en descendant) : le poids apparent dépasse le poids.
- $a = 0$ (ascenseur au repos ou en mouvement uniforme) : le poids apparent coïncide avec le poids.
- $a < 0$ (ascenseur commençant vers le bas ou freinant en montant) : le poids apparent est inférieur au poids, et pour $a = -g$, en chute libre, il disparaît.

Une personne $60\,\mathrm{kg}$ dans un ascenseur s’accélère avec $a = 1{,}5\,\mathrm{m/s^2}$ lit $N = 60 \cdot 11{,}31\,\mathrm{N} = 679\,\mathrm{N}$ ; une échelle étalonnée en kilogrammes montrerait $69\,\mathrm{kg}$.

:::dimostrazione
Dans le référentiel inertiel de la construction, les forces sur la personne sont le poids et la force $N$ de l’échelle, qui par la troisième loi est égale en valeur absolue à la force avec laquelle la personne presse sur l’échelle, c’est-à-dire, à la lecture. La deuxième loi le long de la verticale donne $N - m g = m a$, dont la revendication suit. Dans le référentiel de l’ascenseur, la personne est au repos, et l’équilibre entre $\vec{N}$, le poids et la force fictive, de la composante verticale $-m\,a$, conduit à la même équation $N - mg - ma = 0$.
:::
::::

:::definizione{#forza-centrifuga titolo="Force centrifuge"}
Dans un référentiel qui tourne à vitesse angulaire constante $\omega$ par rapport à un référentiel inertiel, une masse $m$ au repos par rapport au référentiel rotatif, à la distance $r$ de l’axe, est soumise à la force fictive
$$
F_{\text{cf}} = m\,\omega^2 r ,
$$
direction radiale vers l’extérieur, appelée la **force centrifuge**. Pour un corps se déplaçant par rapport au référentiel rotatif, une force fictive supplémentaire apparaît, la force de Coriolis, qui est omise ici.

Un objet sur une plate-forme tournant avec $\omega = 2{,}0\,\mathrm{rad/s}$, avec $\mu_s = 0{,}50$, reste au repos par rapport à la plate-forme aussi longtemps que la frottement statique équilibre la force centrifuge, c’est-à-dire aussi longtemps que $m\,\omega^2 r \leq \mu_s m g$, donc pour $r \leq \dfrac{\mu_s g}{\omega^2} = 1{,}23\,\mathrm{m}$.
:::
