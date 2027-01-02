---
titolo: "Lois de Newton"
sommario: "Représenter les forces et appliquer les lois de Newton à des corps reliés entre eux. Déterminer le poids apparent et la composante radiale de la résultante des forces."
---

## Forces et choix du corps étudié

:::definizione{#risultante titolo="Diagramme des forces appliquées à un corps isolé"}
Une **force** est l’action exercée par un corps sur un autre, par exemple une poussée, une traction ou l’attraction de la Terre. C’est un vecteur, c’est-à-dire une grandeur caractérisée par une norme (son intensité), une direction et un sens. Son unité est le newton (symbole $\mathrm N$). Une force de $1\,\mathrm N$ communique à une masse de $1\,\mathrm{kg}$ une accélération de $1\,\mathrm{m/s^2}$, d’où $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$.

Le **diagramme du corps libre** d’un corps représente toutes les forces exercées sur lui par les *autres* corps. Si l’on assimile le corps à un point matériel, c’est-à-dire à un point qui possède toute la masse du corps mais dont on néglige les dimensions, les flèches peuvent avoir une origine commune. Si l’on étudie aussi la rotation, chaque flèche part de son point d’application, car le moment de la force, qui mesure sa capacité à faire tourner le corps, dépend de ce point.

Deux forces agissent sur un livre couché sur une table.
- Le **poids** est l’attraction gravitationnelle de la Terre sur le livre.
- La **force normale** est la poussée que la table exerce sur le livre perpendiculairement à sa surface. Le mot « normale » signifie « perpendiculaire ».

La force avec laquelle le livre appuie sur la table s’exerce sur la table. Elle figure donc sur le diagramme de la table.

La **résultante** est le **vecteur** obtenu en additionnant les forces extérieures qui s’exercent sur le corps choisi. Si les forces ont la même droite d’action, on choisit un sens positif et on additionne les valeurs avec leur signe. Avec la droite positive, une force de $8\,\mathrm N$ à droite et une de $3\,\mathrm N$ à gauche donnent $8-3=5\,\mathrm N$, c’est-à-dire un résultat de $5\,\mathrm N$ à droite. La somme dépend uniquement des forces, donc elle tient quelle que soit la vitesse du livre à cet instant.

Un **système** est un ensemble de corps choisis pour être étudiés ensemble. Une force entre deux corps du système est **interne** ; une force exercée par un corps extérieur est **externe**. Les forces internes viennent en paires égales et opposées (troisième loi), donc elles annulent quand les équations des corps individuels sont ajoutées. La distinction dépend du système choisi. Pour deux chariots connectés par une corde, si le système inclut les chariots et la corde, les forces string-cart sont internes. Si l’on isole un seul chariot, la **tension**, c’est-à-dire la force exercée par le fil, figure sur son diagramme comme une force extérieure.

Dans la figure, le livre est poussé à droite par la force $F$ sur une surface lisse, c’est-à-dire avec un frottement négligeable. Poids $P$ et force normale $N$ ont la même longueur et directions opposées, donc ils annulent et le résultat est $F$.
:::

::grafico{assi=0 uguale=1 poligoni="-0.6,-0.4 0.6,-0.4 0.6,0.4 -0.6,0.4" segmenti="-2,-0.4,2,-0.4" vettori="0,0,0,1.5,N;0,0,0,-1.5,P;0,0,1.8,0,F" xmin=-2.7 xmax=2.7 ymin=-2 ymax=2 titolo="Le livre est poussé à droite. Son diagramme montre le poids, la force normale et la poussée sur une surface lisse."}

:::esempio{#confine-sistema titolo="Lorsque les corps ont des accélérations différentes"}
Deux chariots avec des masses $m_1=2\,\mathrm{kg}$ et $m_2=4\,\mathrm{kg}$ poussant ou tirant l’un l’autre sur la même piste, par exemple à travers un ressort. Au même instant, les mesures effectuées le long du même axe, dirigées vers la droite, donnent $a_1=+3\,\mathrm{m/s^2}$ et $a_2=-1\,\mathrm{m/s^2}$. Le premier chariot s’accélère donc à droite et le second à gauche.

Pour chaque chariot, la deuxième loi (section « La deuxième loi de Newton ») dit que le résultat est égal à la masse temps accélération. Les deux équations sont ajoutées. La force du premier chariot sur le second et celle du second sur le premier sont égales et opposées, donc ils annulent, laissant le résultat des forces extérieures seules :

$$
\sum F_{\mathrm{ext},x}=m_1a_1+m_2a_2=(2\cdot3+4\cdot(-1))\,\mathrm N=+2\,\mathrm N.
$$

Le symbole $\sum$ (sigma capital) est lu « somme de » ; l’inscription $\mathrm{ext},x$ indique que les composantes $x$ des forces externes sont ajoutés.

Le résultat externe est positif même si un chariot accélère vers la gauche. Le produit de la masse totale et d’une accélération unique n’a de sens que lorsqu’une connexion, telle qu’une corde de caractères, fait que les accélérations sont égales. Dans le cas général, on utilise l’accélération du **centre de masse**, qui est la moyenne pondérée en masse des accélérations :

$$
a_{\mathrm{CM},x}=\frac{m_1a_1+m_2a_2}{m_1+m_2}=\frac{2}{6}\,\mathrm{m/s^2}.
$$

Par conséquent, $\sum F_{\mathrm{ext},x}=(m_1+m_2)\,a_{\mathrm{CM},x}$. Dans la figure, les flèches $a_1$ et $a_2$ mesurées sur le même axe, pointent dans des directions opposées.
:::

::grafico{assi=0 uguale=1 linee="-3.8,0 3.8,0" poligoni="-2.2,0 -1.2,0 -1.2,0.7 -2.2,0.7;0.7,0 2.3,0 2.3,0.7 0.7,0.7" vettori="-1.7,1,-0.2,1,a₁;1.5,1,1.0,1,a₂" etichette="-1.9,0.43,2 kg;1.29,0.43,4 kg" xmin=-3.2 xmax=3.2 ymin=-0.44 ymax=1.65 titolo="Les chariots peuvent accélérer dans des directions opposées. Utiliser le même axe pour ajouter leurs contributions."}

## Première loi de Newton

:::teorema{#inerzia titolo="Loi d’inertie"}
Un **référentiel** est le point de vue à partir duquel les positions et les vitesses sont mesurées, par exemple le laboratoire ou un train. Un référentiel est **inertiel** si chaque corps avec zéro résultat conserve un vecteur de vitesse constante en lui, c’est-à-dire une grandeur constante, direction et sens. La **loi d’inertie** indique que, dans un référentiel inertiel, un corps à zéro résultat reste au repos ou se déplace avec un mouvement linéaire uniforme (sur une droite, à vitesse constante). Le repos est le cas spécial $v=0$.

Le référentiel fixé à la Terre est traité comme inertiel pour de courts mouvements en laboratoire, même si la Terre tourne. Le référentiel d’un train de transport accéléré, par contre, n’est pas inertiel. Une rondelle située sur le plancher lisse du chariot, sans force horizontale, se déplace par rapport au chariot (exemple suivant).

Un résultat est nécessaire pour changer la vitesse ; le mouvement à vitesse constante a lieu avec zéro résultat. Sur une surface horizontale lisse idéale, le poids et la force normale s’annulent ; par conséquent, une rondelle se déplace déjà en mouvement linéaire uniforme même après les bouts de poussée. Dans une expérience réelle, la rondelle ralentit à cause de friction. Le ralentissement montre un résultat contraire à la vitesse. Il est mesuré à partir de la pente du graphique vitesse-temps, qui est l’accélération.

Un virage à vitesse constante (la **vitesse** est la norme de la vitesse) nécessite un résultat non nul, car la direction de la vitesse change. Pour décider si un mouvement a lieu avec zéro résultat, la norme et la direction de la vitesse sont donc vérifiées.
:::

:::esempio{#riferimenti titolo="Mesurer la même rondelle du sol et du chariot"}
Une rondelle est au repos par rapport au laboratoire, allongée sur le plancher lisse horizontal d’un chariot. Le chariot, initialement au repos, part à droite avec l’accélération $2\,\mathrm{m/s^2}$. De la part du laboratoire, la vitesse horizontale de la rondelle est nulle, car sur le sol lisse elle ne reçoit aucune force horizontale.

La position de la rondelle par rapport au chariot est la différence entre la position de la rondelle et celle du chariot, tous deux mesurés à partir du laboratoire : $x_{\mathrm{rel}}=x-x_{\mathrm c}$. De la même manière, la vitesse par rapport au chariot est la différence de vitesse. Après un temps $t$, le chariot a une vitesse $2t$ (en $\mathrm{m/s}$, avec $t$ en secondes) et la rondelle a une vitesse zéro, donc

$$
v_{\mathrm{rel}}=0-2t=-2t.
$$

La vitesse de la rondelle mesurée à partir du chariot a donc la pente $-2\,\mathrm{m/s^2}$, c’est-à-dire que la rondelle recule plus rapidement que le chariot. Après $3\,\mathrm s$, c’est $-2\cdot3=-6\,\mathrm{m/s}$, le point rempli dans la figure. Les deux mesures ne sont pas d’accord car le chariot s’accélère. Si le chariot était maintenu à vitesse constante, la différence de vitesse serait constante et les deux accélérations mesurées seraient d’accord.
:::

::grafico{linee="0,0 3,0;0,0 3,-6" punti="3,-6,pieno" etichette="1.3,0.43,sol;1.2,-3.36,cabine" xmin=0 xmax=3.6 ymin=-7.1 ymax=1.7 nomi="t (s),vₓ (m/s)" titolo="La vitesse horizontale de la rondelle est constante depuis le sol et chute de 2 m/s chaque seconde comme le montre le chariot."}

## Deuxième loi de Newton

:::teorema{#secondo-principio titolo="Force et accélération"}
Pour un corps de masse constante $m$, dans un référentiel inertiel, la deuxième loi de Newton contient :
$$
\sum\vec F=m\vec a.
$$
Sur la gauche est le résultat, sur la droite la masse multipliée par l’accélération. Dans un plan, deux axes perpendiculaires $x$ et $y$ sont fixés et l’égalité est écrite pour chaque composant, c’est-à-dire pour la projection signée de chaque vecteur sur l’axe : $\sum F_x=ma_x$ et $\sum F_y=ma_y$. La masse est positive, donc l’accélération et le résultat ont la même direction et le même sens. Un résultat opposé au mouvement réduit initialement la vitesse. Si la force continue d’agir après que la vitesse a atteint zéro, le corps commence à bouger de l’autre côté.

Pour $m=4\,\mathrm{kg}$ et $(12,-16)\,\mathrm{N}$ résultant, c’est-à-dire $12\,\mathrm N$ le long des $x$ et $-16\,\mathrm N$ le long des $y$, chaque composant est divisé par la masse :
$$
a_x=\frac{12}{4}\,\mathrm{m/s^2}=3\,\mathrm{m/s^2},\qquad a_y=\frac{-16}{4}\,\mathrm{m/s^2}=-4\,\mathrm{m/s^2}.
$$
Donc $\vec a=(3,-4)\,\mathrm{m/s^2}$. Par le théorème de Pythagore, la norme est $\sqrt{3^2+(-4)^2}\,\mathrm{m/s^2}=\sqrt{25}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Si la masse est doublée avec des forces inchangées, les deux composantes sont coupés en deux et la direction reste la même. Si au contraire un seul élément de la force est inversé, la composante correspondante de l’accélération est également inversée.

Près de la surface de la Terre, le poids est $\vec P=m\vec g$, où $\vec g$ est l’accélération due à la gravité, dirigée vers le bas, avec la norme $g=9.81\,\mathrm{m/s^2}$ (souvent $10\,\mathrm{m/s^2}$ dans les exercices). Un objet de masse $2\,\mathrm{kg}$ a donc un poids de norme $2\cdot9.81\,\mathrm N=19.62\,\mathrm N$. La masse mesure l’inertie du corps, c’est-à-dire combien il est difficile de changer sa vitesse, et ne dépend pas de l’endroit ; le poids, d’autre part, dépend de $g$. Dans un endroit avec une gravité différente, la masse et l’accélération produites par le même résultat restent donc identiques, tandis que le poids change. Un dynamomètre (le pressomètre) mesure la force de contact qu’elle exerce sur le corps. Sa lecture est égale au poids lorsque seul le poids et la force normale agissent et que l’accélération verticale est nulle.

Dans le graphique de la force $F$ contre l’accélération $a$, la droite passe par l’origine et sa pente est la masse. $3\,\mathrm{m/s^2}$, $4\cdot3=12\,\mathrm N$ sont nécessaires pour $4\,\mathrm{kg}$ et $8\cdot3=24\,\mathrm N$ pour $8\,\mathrm{kg}$.
:::

::grafico{f="4*x;8*x" punti="3,12,pieno;3,24,pieno" etichette="3.42,11.6,4 kg;3.2,26.8,8 kg" xmin=0 xmax=5 ymin=0 ymax=38 nomi="a (m/s²),F (N)" titolo="À accélération égale, la force requise augmente avec la masse"}

:::esempio{#proiezioni-rampa titolo="Utilisation des axes alignés sur la rampe"}
Une rampe lisse est inclinée à $30^\circ$ vers l’horizontale. Un bloc pesant $50\,\mathrm N$ reste au repos sur lui, tenu par une corde parallèle à la pente. Un axe est choisi le long de la pente et un axe perpendiculaire à celle-ci, car sur ces axes la tension et la force normale ont chacun un seul composant. Le poids, qui est vertical, est divisé en deux parties. Avec $\alpha$ (alpha) l’angle de la rampe, le composant le long de la pente a une norme $P\sin\alpha$ et la perpendiculaire a une norme $P\cos\alpha$ ; sinus et cosinus sont les rapports du côté opposé à l’hypoténue et du côté adjacent à l’hypoténue dans un triangle à angle droit.

Le long de la pente, avec une pente positive, le poids a le composant $-50\sin30^\circ=-50\cdot\dfrac12=-25\,\mathrm N$. Le bloc est au repos, donc la somme le long de la pente est zéro et la corde exerce $T=25\,\mathrm N$. Perpendiculaire à la pente, l’accélération est nulle, de sorte que la force normale équilibre l’autre composant : $N=50\cos30^\circ=50\cdot\dfrac{\sqrt3}{2}\simeq43.3\,\mathrm N$. Dans la figure, les deux jambes en tirets sont les composantes du poids. Celui qui est parallèle à la rampe est aussi long que la flèche $T$, la perpendiculaire aussi long que la flèche $N$.

La force normale est obtenue à partir de la projection de toutes les autres forces sur l’axe perpendiculaire. Sur une surface horizontale, il est égal au poids si aucune autre force n’a de composante verticale. Même sur une surface horizontale, une traction ascendante avec la composante vertical $F_y$ réduit la force normale à $N=P-F_y$ ; elle réduit donc la limite de frottement statique.
:::

::grafico{assi=0 uguale=1 linee="-2.5,-1.943376 2.5,0.943376" vettori="0,0,0,-2,P;0,0,0.866025,0.5,T;0,0,-0.866025,1.5,N" segmenti="0,-2,-0.866025,-0.5;0,0,-0.866025,-0.5" punti="0,0,pieno" xmin=-2.7 xmax=2.7 ymin=-2.5 ymax=1.97 titolo="La jambe en tirets le long de la rampe a la même longueur que la flèche T."}

:::osservazione{#attrito titolo="Le seuil statique dépend de la force normale"}
Le **frottement** est la force qu’une surface exerce sur un corps en contact avec elle, parallèlement à la surface. C’est **statique** si le corps ne glisse pas et **cinétique** s’il glisse. Les coefficients $\mu_{\mathrm s}$ et $\mu_{\mathrm d}$ ($\mu$ est lu « mu ») sont des nombres sans unités qui dépendent des deux surfaces.

La frottement statique prend toute valeur nécessaire pour arrêter le corps de glisser, jusqu’à une valeur maximale. On le trouve donc en exigeant qu’il n’y ait pas de glissement. Si la surface est fixée et que le bloc commence au repos, l’accélération le long de la surface est réglée à zéro. La valeur obtenue de cette manière est possible si $|F_{\mathrm s}|\leq\mu_{\mathrm s}N$, où $|F_{\mathrm s}|$ est la norme du frottement et $\mu_{\mathrm s}N$ la limite statique. Lorsque la valeur requise dépasse la limite, les glissements de blocs et le modèle de glissement s’appliquent : le frottement a une norme $|F_{\mathrm d}|=\mu_{\mathrm d}N$ et une direction opposée à la vitesse relative des surfaces.

Pour $m=4\,\mathrm{kg}$ sur une surface horizontale, $g=10\,\mathrm{m/s^2}$, $\mu_{\mathrm s}=0.50$ et $\mu_{\mathrm d}=0.30$, la force normale est $N=mg=40\,\mathrm N$. La limite statique est donc $0.50\cdot40\,\mathrm N=20\,\mathrm N$ et pendant le glissement, la norme de frottement est $0.30\cdot40\,\mathrm N=12\,\mathrm N$. Soit $F$ soit la norme de la poussée horizontale vers la droite.

| État du bloc | Force appliquée | Résultat |
| --- | --- | --- |
| Au repos | $0\leq F\leq20\,\mathrm N$ | Repos, frottement de norme $F$ |
| Au repos | $F>20\,\mathrm N$ | Commence à glisser à droite |
| Coulissant à droite | $F>12\,\mathrm N$ | Augmentation de vitesse |
| Coulissant à droite | $F=12\,\mathrm N$ | La vitesse reste constante |
| Coulissant à droite | $0\leq F<12\,\mathrm N$ | Lentement au repos si la poussée reste constante |

Une poussée de $16\,\mathrm N$ peut donc maintenir le bloc au repos ou augmenter sa vitesse, selon son état initial. Dans le deuxième cas, le résultat est $16-12=4\,\mathrm N$ et
$$
a_x=\frac{16-12}{4}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}.
$$
Si la poussée est enlevée pendant que le bloc glisse, le bloc ralentit. Quand il s’arrête, la limite statique est utilisée à nouveau pour vérifier si elle reste au repos, avant que le calcul soit prolongé. Dans la figure, le segment incliné est le frottement au repos, égal à la poussée jusqu’à $20\,\mathrm N$ ; le segment horizontal est le frottement pendant le glissement, constant à $12\,\mathrm N$.
:::

::grafico{curve="t,t,0,20;t,12,0,31" segmenti="20,0,20,20" punti="20,20,pieno;16,16,pieno;16,12,pieno" etichette="11.8,17.4,au repos;24,12.9,glissement" xmin=0 xmax=31 ymin=0 ymax=25 nomi="F (N),|frottement| (N)" titolo="À F = 16 N, la valeur de frottement est de 16 N pour un bloc au repos et de 12 N pour un bloc coulissant."}

:::esempio{#attrito-su-carrello titolo="Frottement statique avec une accélération non nulle"}
Un colis de $5\,\mathrm{kg}$ repose sur le lit horizontal (la surface de chargement) d’un chariot accélérant vers la droite à $2\,\mathrm{m/s^2}$. Si elle ne glisse pas, le colis a la même accélération que le chariot par rapport au plancher du laboratoire. Sa seule force horizontale est la frottement statique, qui doit donc être $5\cdot2=10\,\mathrm N$ à droite.

Avec $\mu_{\mathrm s}=0.30$ et $g=10\,\mathrm{m/s^2}$, la limite est $0.30\cdot5\cdot10\,\mathrm N=15\,\mathrm N$. Comme $10\,\mathrm N\leq15\,\mathrm N$, le colis reste en place sur le lit. La plus grande accélération que le frottement puisse donner au colis est $\dfrac{15}{5}\,\mathrm{m/s^2}=3\,\mathrm{m/s^2}$. Si le chariot s’accélérait au-dessus de $3\,\mathrm{m/s^2}$, le frottement disponible ne pourrait plus accélérer le colis avec lui. Le colis commencerait à glisser vers l’arrière par rapport au lit ; par rapport au laboratoire, il accélérerait encore vers la droite, parce que la frottement cinétique sur elle pointe toujours vers la droite.
:::

## Troisième loi de Newton

:::teorema{#azione-reazione titolo="Forces réciproques entre deux corps"}
Si $A$ exerce la force $\vec F_{A\to B}$ sur $B$ (l’sous-script est « de $A$ sur $B$), $B$ exerce $\vec F_{B\to A}=-\vec F_{A\to B}$ sur $A$. Les deux actions sont simultanées, égales en valeur absolue et opposées en direction, et elles apparaissent dans les diagrammes de différents corps, l’un dans $B$ et l’autre dans $A$. Pour décider si deux forces forment une paire action-réaction, les deux corps en interaction sont identifiés, ainsi que la comparaison de la norme et de la direction.

Sur un livre au repos, le poids et la force normale peuvent être égaux et opposés, mais les deux agissent sur le livre, de sorte qu’ils ne sont pas une paire de troisième loi. La réaction au poids du livre est l’attraction gravitationnelle du livre sur la Terre. La réaction à la force normale est la force avec laquelle le livre presse sur la table.

Pour un camion et une voiture qui entrent en collision, les forces de contact ont la même grandeur. Si ces forces sont beaucoup plus grandes que les autres et constituent donc presque la totalité des résultats sur chaque véhicule, l’accélération de chacune est la force divisée par sa masse. Le camion a la plus grande masse, de sorte que son accélération est plus petite en valeur absolue. Des forces mutuelles égales produisent donc des accélérations très différentes.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.5 -1,-0.5 -1,0.5 -2,0.5;1,-0.5 2,-0.5 2,0.5 1,0.5" vettori="-1.5,0,-0.2,0,F_BA;1.5,0,0.2,0,F_AB" etichette="-1.63,-0.27,A;1.35,-0.27,B" xmin=-2.5 xmax=2.5 ymin=-1 ymax=1 titolo="F_BA est la force de B sur A. F_AB est la force de A sur B."}

## Corps reliés entre eux

:::osservazione{#sistemi-collegati titolo="Tension et accélération commune"}
Une corde **idéal** a une masse négligeable et est **inextensible**, c’est-à-dire que sa longueur ne change pas. Tant qu’il est tendu, donc, si une extrémité se déplace par $1\,\mathrm{cm}$ l’autre extrémité se déplace aussi par $1\,\mathrm{cm}$. Pour deux chariots sur la même piste, cette contrainte donne la même accélération. Un **Poulie** est une roue sur laquelle la corde passe et change de direction. Si les extrémités se déplacent de différents côtés d’une poulie, l’un peut se lever tandis que l’autre tombe, de sorte que les directions de mouvement peuvent être opposées. La tension a la même norme dans les deux branches si la corde et la poulie ont une masse négligeable et que la poulie tourne sans frottement.

Sur un plan horizontal lisse, une force $F$ tire le chariot $m_1$, relié au chariot $m_2$ par un fil.
- Dans le système des deux chariots, la tension est interne, donc $F=(m_1+m_2)a$ et $a=\dfrac{F}{m_1+m_2}$.
- Sur le second chariot, isolé du premier, la seule force horizontale est $T$, donc $T=m_2a$.

Pour $m_1=2\,\mathrm{kg}$, $m_2=3\,\mathrm{kg}$ et $F=10\,\mathrm{N}$, ceci donne $a=\dfrac{10}{2+3}\,\mathrm{m/s^2}=2\,\mathrm{m/s^2}$ et $T=3\cdot2\,\mathrm N=6\,\mathrm N$. Sur le chariot tiré, $F$ agit vers l’avant et $T$ vers l’arrière, ce qui donne un résultat de $10-6=4\,\mathrm N$, qui sur $2\,\mathrm{kg}$ donne la même accélération. Si le second chariot est placé à l’avant et tiré avec $F$, l’accélération commune reste la même, mais la tension tire l’autre chariot et est $T=m_1a=4\,\mathrm N$.

Un **Machine d’Atwood** est composé de deux masses suspendues aux extrémités d’une corde qui passe au-dessus d’une poulie. Avec $m_2>m_1$, la masse plus lourde tombe et la plus légère monte. Pour chaque masse, la direction dans laquelle elle se déplace est considérée comme positive, c’est-à-dire vers le bas pour les plus lourds et vers le haut pour le briquet ; de cette façon, les deux accélérations ont la même valeur $a$. Sur chaque masse, le poids agit vers le bas et la tension vers le haut, de sorte que les équations sont
$$
m_2g-T=m_2a,\qquad T-m_1g=m_1a.
$$
En les ajoutant, $T$ annule et $(m_2-m_1)g=(m_1+m_2)a$ reste, c’est-à-dire $a=g\dfrac{m_2-m_1}{m_1+m_2}$. Puisque $m_2-m_1$ est inférieur à $m_1+m_2$, l’accélération est inférieure à $g$. La tension est récupérée de l’une ou l’autre équation : $T=m_1(g+a)$ est plus grande que le poids de la masse montante, et $T=m_2(g-a)$ est moins grande que le poids de la masse tombante. Si le calcul donne l’inverse, le signe de $a$ dans le diagramme séparé doit être vérifié à nouveau.
:::

::grafico{assi=0 uguale=1 poligoni="-1.8,0 -0.8,0 -0.8,0.8 -1.8,0.8;0.8,0 1.8,0 1.8,0.8 0.8,0.8" segmenti="-2.5,0,3.4,0;-0.8,0.4,0.8,0.4" vettori="1.8,0.4,3.0,0.4,F" etichette="-1.3,0.5,m_2;1.3,0.5,m_1" xmin=-2.6 xmax=3.4 ymin=-0.5 ymax=1.3 titolo="La tension de connexion est interne au système à deux caractères"}

:::osservazione{#massa-carrucola titolo="Quand les deux branches ont des tensions différentes"}
Si la poulie a une masse, un couple est nécessaire pour changer sa vitesse angulaire (à quelle vitesse elle tourne). Le moment d’inertie $I$ mesure la résistance de la poulie à un changement de rotation, tout comme la masse résiste à un changement de vitesse. Avec un rayon $R$ et un essieu sans frottement, les tensions $T_1$ et $T_2$ des deux branches donnent le couple $(T_2-T_1)R$, qui satisfait $(T_2-T_1)R=I\alpha$, où $\alpha$ est l’accélération angulaire. Si la corde ne glisse pas sur la poulie, la jante se déplace avec la corde, donc $\alpha=\dfrac{a}{R}$ et $T_2-T_1=\dfrac{I}{R^2}\,a$. Les équations des masses deviennent $m_2g-T_2=m_2a$ et $T_1-m_1g=m_1a$. Les ajouter et remplacer la différence de tension donne

$$
(m_2-m_1)g=\left(m_1+m_2+\frac{I}{R^2}\right)a.
$$

Le terme $\dfrac{I}{R^2}$ est mesuré en $\mathrm{kg\cdot m^2/m^2}=\mathrm{kg}$, c’est-à-dire qu’il a des unités de masse. Avec les mêmes poids, il augmente la quantité qui résiste à un changement de mouvement, donc l’accélération diminue. Poser $I=0$ récupère le modèle idéal et les deux tensions sont d’accord.
:::

:::osservazione{#contatto-unilaterale titolo="Vérifier que la liaison peut exercer la force requise"}
Bloque $A$ et $B$ sur une piste lisse, avec $A$ à gauche. Un simple contact ne peut que pousser, c’est-à-dire exercer une compression. Une poussée vers la droite appliquée à $A$ peut donc accélérer les deux, car la compression exercée par $A$ pousse $B$ vers la droite (en haut de la figure). Si la même poussée n’agit que sur $B$, l’hypothèse d’accélération partagée est testée sur le bloc $A$. Pour que $A$ accélère vers la droite, $B$ devrait la tirer. Sans colle ou couplage, le contact ne peut pas tirer, de sorte que le contact s’ouvre, la force de contact disparaît et $B$ s’éloigne de $A$ avec accélération $\dfrac{F}{m_B}$ (en bas de la figure).

Une corde tendue, par contre, ne peut tirer que, c’est-à-dire qu’elle transmet la tension. Si la tension calculée en supposant qu’une longueur de corde fixe est négative, la corde devrait pousser. Dans ce cas, la corde se relâche, la tension est nulle et les accélérations des deux corps sont recalculées séparément.
:::

::grafico{assi=0 uguale=1 linee="-2.9,0 2.9,0;-2.9,1.8 2.9,1.8" poligoni="-0.9,0 0,0 0,0.65 -0.9,0.65;0.36,0 1.26,0 1.26,0.65 0.36,0.65;-0.9,1.8 0,1.8 0,2.45 -0.9,2.45;0,1.8 0.9,1.8 0.9,2.45 0,2.45" vettori="-2.3,2.125,-0.9,2.125,F;1.26,0.325,2.55,0.325,F" etichette="-0.55,2.24,A;0.38,2.24,B;-0.55,0.44,A;0.74,0.44,B" xmin=-3.1 xmax=3.1 ymin=-0.35 ymax=2.8 titolo="Au-dessus, la poussée sur A atteint B par compression. En bas, B s’éloigne de A."}

## Applications aux mouvements verticaux et circulaires<span id="applications-verticales-et-circulaires"></span>

:::teorema{#dinamica-circolare titolo="Poids apparent et force radiale"}
Une personne se tient sur une échelle à l’intérieur d’un ascenseur. Alors que la personne reste en contact avec l’échelle, les forces verticales sur eux sont le poids $mg$ vers le bas et la force normale $N$ vers le haut. L’échelle lit $N$, également appelée **poids apparent**. Avec des positifs à la hausse, la deuxième loi donne $N-mg=ma$, donc $N=m(g+a)$.
- Si la levée ralentit en montant, la vitesse se pointe et diminue, de sorte que les points d’accélération descendent, $a<0$, et que la lecture est en dessous du poids.
- Si le levage ralentit en descendant, $a>0$ et la lecture est au-dessus du poids.
- Si le lifting monte ou descend à vitesse constante, $a=0$ et la lecture est égale au poids.

La direction de l’accélération est donc importante et elle peut différer de la direction de la vitesse.

Pour $m=60\,\mathrm{kg}$, $g=10\,\mathrm{m/s^2}$ et l’accélération vers le bas $2\,\mathrm{m/s^2}$, c’est-à-dire $a=-2\,\mathrm{m/s^2}$, la force normale est $60\cdot(10-2)\,\mathrm N=480\,\mathrm N$, tandis que le poids reste à $60\cdot10\,\mathrm N=600\,\mathrm N$. En chute libre seulement le poids agit, donc $a=-g$ et $N=m(g-g)=0$. Le plancher ne peut que pousser, de sorte que le modèle de contact avec le sol ne peut pas avoir une force normale négative. Si l’équation en avait besoin, la personne aurait perdu le contact et le modèle aurait dû changer. Dans la figure, la droite $N=60\,(10+a)$ passe par $480\,\mathrm N$ à $a=-2\,\mathrm{m/s^2}$ et par $600\,\mathrm N$ à $a=0$, et atteint zéro à $a=-10\,\mathrm{m/s^2}$.

En mouvement circulaire à vitesse non nulle, la composante radiale du résultat, c’est-à-dire la composante le long du rayon vers le centre, a une norme $\dfrac{mv^2}{r}$. C’est la masse multipliée par l’**accélération centripète** $\dfrac{v^2}{r}$ de mouvement circulaire ; avec la vitesse angulaire $\omega$ (oméga, mesurée en radians par seconde, $\mathrm{rad/s}$) on a $v=\omega r$, de sorte que l’accélération centripète peut également être écrite $\omega^2r$. La composante radiale est la somme le long du rayon des forces réelles, de sorte que les forces réelles sont tirées d’abord et projetées ensuite le long du rayon. Si la vitesse change, le résultat a aussi un composant tangent au chemin, et sa norme dépasse celle du composant radial.

Pour un véhicule sur un virage horizontal pris sans débordage, la force vers le centre peut provenir du frottement statique des pneumatiques. Sur une courbe verticale, le poids et la force normale peuvent contribuer à différents signes, en prenant la direction vers le centre comme positive.
- Au bas d’un plongeon, le centre est au-dessus, donc $N-mg=\dfrac{mv^2}{r}$.
- A la crête d’une colline analogue, le centre est en dessous, donc $mg-N=\dfrac{mv^2}{r}$, alors que le contact dure.
:::

::grafico{f="60*(10+x)" punti="-10,0,pieno;-2,480,pieno;0,600,pieno" xmin=-10 xmax=4 ymin=0 ymax=860 nomi="a (m/s²),N (N)" titolo="La balance indique 480 N lorsque l’accélération vaut −2 m/s²"}

:::esempio{#soglia-curva titolo="Vitesse compatible avec le contact"}
Avec $m=3\,\mathrm{kg}$, $r=4\,\mathrm m$, $v=4\,\mathrm{m/s}$ et $g=10\,\mathrm{m/s^2}$, le composant radial requis est $\dfrac{mv^2}{r}=\dfrac{3\cdot4^2}{4}\,\mathrm N=12\,\mathrm N$ et le poids est $30\,\mathrm N$. Au bas de la trempe $N$ dépasse le poids de $12\,\mathrm N$ et est $30+12=42\,\mathrm N$. À la crête $N$ est en dessous du poids par $12\,\mathrm N$ et est $30-12=18\,\mathrm N$. Dans la figure, le poids est le même aux deux points et la flèche de force normale est plus longue dans le plongeon.

À mesure que la vitesse augmente, la force normale à la crête, $N=mg-\dfrac{mv^2}{r}$, diminue. Il atteint zéro lorsque $mg=\dfrac{mv^2}{r}$, c’est-à-dire, annulant la masse, à $v=\sqrt{gr}$ ; ici $\sqrt{10\cdot4}\,\mathrm{m/s}\simeq6.3\,\mathrm{m/s}$. À des vitesses plus élevées, suivre la route nécessiterait une force normale vers le bas, que le support simple ne peut pas fournir, de sorte que le corps quitte la surface. Sur une piste horizontale, le contrôle concerne plutôt la friction disponible, qui est au maximum $\mu_{\mathrm s}mg$. La condition $\dfrac{mv^2}{r}\leq\mu_{\mathrm s}mg$ donne donc $v\leq\sqrt{\mu_{\mathrm s}gr}$.
:::

::grafico{assi=0 uguale=1 curve="-2.4+t,-0.18+0.275*t^2,-1.6,1.6;2.4+t,-0.18-0.275*t^2,-1.6,1.6" vettori="-2.4,0,-2.4,1.68,N;-2.4,0,-2.4,-1.2,P;2.4,0,2.4,0.72,N;2.4,0,2.4,-1.2,P" punti="-2.4,0,pieno;2.4,0,pieno" etichette="-3.6,-1.6,creux;2.65,-1.6,crête" xmin=-4.3 xmax=4.3 ymin=-1.93 ymax=2.08 titolo="Le poids est le même aux deux points. Le centre est situé au-dessus du fond de la plongée et au-dessous de la crête."}
