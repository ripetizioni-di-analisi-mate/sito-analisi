---
titolo: "Lois de Newton"
sommario: "Isoler un système, représenter les forces qui s’exercent sur lui et en déduire son accélération sur un support ou dans un virage."
---

## Forces et résultante

:::definizione{#risultante titolo="La somme des forces"}
Une **force** est une poussée ou une traction qu’un objet exerce sur un autre, comme une main qui pousse un chariot ou la Terre qui attire une pierre. Toute force résulte donc d’une **interaction** entre deux objets. Une force est un **vecteur**. On la représente par une flèche caractérisée par une **norme** (sa valeur numérique), une **direction** (celle de la droite qui la porte) et un **sens** (indiqué par la pointe). Elle se mesure en **newtons**, de symbole $\mathrm N$, l’unité de force du Système international (SI). La lettre surmontée d’une flèche, $\vec F$, désigne le vecteur. Sans la flèche, $F$ désigne sa norme.

Ce chapitre étudie la **translation** d’un objet, c’est-à-dire le mouvement au cours duquel toutes ses parties se déplacent de la même façon, sans rotation. Pour étudier ce mouvement, on commence par choisir l’objet. On représente ensuite uniquement les forces que les autres objets exercent sur l’objet choisi. Cette représentation s’appelle le **diagramme du corps libre**. Pour un livre posé sur une table, le diagramme comprend le poids (force de la Terre sur le livre) et la force exercée par la table sur le livre. La force exercée par le livre sur la table appartient au diagramme de la table.

La **résultante des forces** $\vec F_R$ (l’indice $R$ signifie « résultante ») est la somme vectorielle des flèches du diagramme. C’est la force unique équivalente à l’ensemble de ces forces. Pour la calculer, on choisit deux axes perpendiculaires $x$ et $y$ et un sens positif sur chacun d’eux. La **composante** d’une force suivant un axe est sa projection sur cet axe. Elle porte le signe $+$ si la force est orientée dans le sens positif et le signe $-$ dans le cas contraire. Les composantes suivant les deux axes peuvent s’additionner séparément.
$$
F_{Rx}=\sum_j F_{jx},\qquad F_{Ry}=\sum_j F_{jy}.
$$
Le symbole $\sum$ (sigma majuscule) indique une somme et l’index $j$ indique les forces, donc $F_{Rx}=F_{1x}+F_{2x}+\dots$

Le signe de chaque composant dépend du sens choisi pour l’axe. Une force à droite et une force à gauche sur la même droite entrent donc la somme avec des signes opposés. Sur une table horizontale, le poids et la **force normale**, c’est-à-dire la force perpendiculaire à la surface exercée par la table, sont verticaux et n’interviennent que suivant l’axe vertical. Deux poussées horizontales ne contribuent que le long de l’autre axe. Une force de sillonnage contribue le long des deux axes.

On obtient la norme de la résultante des forces par le théorème de Pythagore. Les deux composantes forment en effet les côtés de l’angle droit d’un triangle rectangle dont la résultante est l’hypoténuse. Avec $F_{Rx}=6\,\mathrm N$ et $F_{Ry}=8\,\mathrm N$, nous obtenons $F_R=\sqrt{6^2+8^2}\,\mathrm N=10\,\mathrm N$.
:::

:::esempio{titolo="Un chariot poussé de deux côtés"}
Avec une prise à droite comme positive, les poussées sont $+9\,\mathrm{N}$ et $-5\,\mathrm{N}$. La composante horizontale de la force nette est $(9-5)\,\mathrm N=4\,\mathrm{N}$, ce qui est positif, donc elle pointe à droite. Sur le plan vertical, le poids $P$ et la force normale $N$ agissent. Si le chariot reste sur la surface horizontale et qu’aucune autre force verticale n’agit, la force normale équilibre le poids. La somme vectorielle n’a donc que la composante horizontale de $4\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1,-0.5 1,-0.5 1,0.5 -1,0.5" linee="-3,-0.55 3,-0.55" vettori="0,0,2.7,0,F₁;0,0,-1.5,0,F₂;0,0,0,1.2,N;0,0,0,-1.2,P" xmin=-3.2 xmax=3.4 ymin=-1.7 ymax=1.7 titolo="Diagramme du corps libre du chariot. Les poussées sont opposées, tout comme le poids et la force normale."}
:::

:::esempio{titolo="Annulation d’une seule composante"}
Un traîneau sur glace horizontale subit une poussée $12\,\mathrm N$ vers l’est. Une seconde corde la tire dans une direction entre le nord et l’ouest, plus près du nord. Avec le positif est et nord dans le plan horizontal, les composantes de la corde sont $(-3;4)\,\mathrm N$. La notation $(a;b)$ donne la composante $a$ vers l’est et la composante $b$ vers le nord, de sorte que la corde tire $3\,\mathrm N$ vers l’ouest et $4\,\mathrm N$ vers le nord. Poids et équilibre de la force normale le long de l’axe vertical. L’ajout des composantes le long des deux axes horizontaux donne

$$
\vec F_R=\bigl(12-3;0+4\bigr)\,\mathrm N=(9;4)\,\mathrm N.
$$

La corde réduit la composante vers l’est de $12\,\mathrm N$ à $9\,\mathrm N$ et introduit une composante vers le nord de $4\,\mathrm N$. Pour une force nette pointant vers l’est, on ajoute une traction $4\,\mathrm N$ vers le sud, avec les composantes $(0;-4)\,\mathrm N$, qui annule la composante vers le nord. Cela laisse $9\,\mathrm N$ le long de l’axe est-ouest. Si seulement le sens de cet axe était inversé, la composante deviendrait $-9\,\mathrm N$ et la force pointerait toujours vers l’est, parce que l’axe a changé et la force n’a pas changé. Pour cette raison, le sens positif de l’axe est indiqué avec chaque composant d’une force ou d’une accélération.
:::

## Première loi de Newton

:::teorema{#inerzia titolo="Équilibre et vitesse constante"}
Dans un **référentiel inertiel**, un objet à force zéro net conserve son vecteur de vitesse. Si elle est au repos, elle reste au repos. Si elle se déplace, elle continue le long d’une droite à vitesse constante, c’est-à-dire en **mouvement linéaire uniforme**.

Un **référentiel** est l’objet, avec ses axes, par rapport à la position et à la vitesse mesurées, par exemple le plancher de la salle de classe ; il est appelé **inertiel** si cette loi y est maintenue. Garder le vecteur de vitesse signifie garder sa norme, sa direction et son sens. La norme de la vitesse est appelée **vitesse**.

Un laboratoire fixé au sol peut être traité comme inertiel dans de nombreuses brèves expériences. Un référentiel lié à un véhicule qui accélère, freine ou tourne n’est pas inertiel. Sur un plat lisse accélérant à droite à $2\,\mathrm{m/s^2}$, par exemple, une rondelle à force zéro nette a une accélération $(0-2)\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$ par rapport au plat. Les lois du présent chapitre s’appliquent dans le référentiel inertiel choisi, généralement le sol.
:::

:::esempio{titolo="Repos ou translation uniforme lorsque la résultante des forces est nulle"}
Un livre au repos sur une table connaît une force descendante de la Terre et une force ascendante de la table. Si leur norme est d’accord, la somme est zéro et la vitesse reste zéro. Sur une piste horizontale à friction négligeable, une voiturette se déplaçant déjà a également une force nette nulle, car le poids et la balance de force normale et aucune force n’agit horizontalement. Le chariot continue alors avec la vitesse qu’il a. Dans les deux cas, la force nette est nulle et les vitesses sont différentes, de sorte que la force nette zéro établit seulement que la vitesse ne change pas.

Si le chariot passe un capteur à $2\,\mathrm{m/s}$ et que la force nette reste nulle, dans le prochain $3\,\mathrm s$, il couvre $(2)(3)\,\mathrm m=6\,\mathrm m$. Sur le graphique de vitesse en fonction du temps, le chariot est la droite $v=2\,\mathrm{m/s}$ (point $A$ à $3\,\mathrm s$) et le livre la droite $v=0$ (point $B$). La **pente** d’une droite est l’augmentation de la quantité verticale divisée par l’augmentation de la valeur horizontale ; sur ce graphique, c’est l’accélération, donc elle est zéro pour les deux droites. Le graphique de la position, par contre, aurait la pente $2\,\mathrm{m/s}$, car là la pente est la vitesse. Pour reconnaître un mouvement uniforme, on vérifie donc quelle quantité est sur l’axe vertical. La hauteur du graphique de vitesse montre la vitesse de déplacement du chariot, tandis que la pente montre l’accélération.

::grafico{f="2;0" punti="3,2,pieno,A;3,0,pieno,B" xmin=0 xmax=4 ymin=-1 ymax=4 nomi="t (s),v (m/s)" legenda="\text{chariot};\text{livre}" titolo="Le chariot et le livre ont différentes vitesses. Les deux droites ont une pente nulle."}
:::

:::attenzione
Une force constante dans la direction du mouvement change la vitesse si les autres forces ne l’équilibrent pas. Sur une vraie route, une bicyclette éprouve des résistances opposées au mouvement, comme la résistance de l’air. À vitesse constante, la force nette est nulle, de sorte que la poussée a la même norme que les résistances. Dans le modèle sans résistances, le mouvement uniforme continue même sans poussée.
:::

## Deuxième loi de Newton

:::teorema{#newton titolo="Résultante des forces, masse et accélération"}
L’**accélération** est la variation de vitesse divisée par le temps où elle se produit : $3\,\mathrm{m/s^2}$ signifie que la vitesse change de $3\,\mathrm{m/s}$ toutes les secondes. Dans un référentiel à inertie, pour un objet de masse constante $m$, la force nette et l’accélération sont liées par
$$
\vec F_R=m\vec a,\qquad F_{Rx}=ma_x,\qquad F_{Ry}=ma_y.
$$
La relation se maintient à chaque instant, et de lui nous obtenons $a=\dfrac{F_R}{m}$ et $m=\dfrac{F_R}{a}$. Puisque $m$ est positif, $\vec a$ a la même direction et le même sens que $\vec F_R$, car multiplier un vecteur par un nombre positif ne change que sa norme. Une masse plus importante nécessite une force nette plus grande pour la même accélération. L’équation donne également l’unité $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$ : un nouveauton est la force nette qui donne un kilogramme d’accélération d’un mètre par seconde au carré.
:::

:::esempio{titolo="Calculer l’accélération en tenant compte du signe de la résultante"}
Un chariot $2\,\mathrm{kg}$ connaît une force nette horizontale de $-6\,\mathrm{N}$, avec une valeur positive droite. Son accélération est
$$
a_x=\frac{-6}{2}\,\mathrm{m/s^2}=-3\,\mathrm{m/s^2},
$$
Donc il pointe vers la gauche. Si le chariot se déplace initialement à droite, la vitesse est positive et l’accélération négative, donc au début le chariot ralentit. Si au contraire elle se déplace à gauche, la vitesse et l’accélération ont le même signe, donc la vitesse augmente. La loi détermine l’accélération. Savoir comment la vitesse change nécessite aussi la vitesse initiale.

Sur le graphique de la force nette contre l’accélération, la droite $F=2a$ passe par l’origine avec une pente égale à la masse ; $A$ est cet exemple, $B$ une force nette de $4\,\mathrm N$ avec $a=2\,\mathrm{m/s^2}$.

::grafico{f="2*x" punti="-3,-6,pieno,A;2,4,pieno,B" xmin=-4 xmax=4 ymin=-9 ymax=9 nomi="a (m/s²),F (N)" titolo="Pour une masse de 2 kg, la force nette divisée par accélération est constante."}
:::

:::osservazione{titolo="Résultante des forces et indication du capteur"}
Un moteur tire un chariot $2\,\mathrm{kg}$ et un capteur de force ne mesure que le traction du moteur. Une traction de $6\,\mathrm N$ donne $a=2\,\mathrm{m/s^2}$, et une traction de $10\,\mathrm N$ donne $a=4\,\mathrm{m/s^2}$. Par la deuxième loi, la force nette est $(2)(2)\,\mathrm N=4\,\mathrm N$ dans le premier procès et $(2)(4)\,\mathrm N=8\,\mathrm N$ dans le second. Dans les deux cas, la force mesurée dépasse la force nette par $2\,\mathrm N$, de sorte qu’une résistance constante de $2\,\mathrm N$ opposée à la traction agit également sur le chariot. La valeur **Intercepter** d’une droite est la valeur à laquelle la droite correspond à l’axe vertical. Sur le graphique de traction contre accélération, l’intersection est $2\,\mathrm N$ et représente la résistance. Sur le graphique de la force nette contre l’accélération, l’intersection est nulle.
:::

:::esempio{titolo="Indication d’une balance dans un ascenseur"}
Une personne avec une masse de $60\,\mathrm{kg}$ monte un ascenseur vers le haut. Peu avant d’arrêter l’ascenseur ralentit, de sorte que l’accélération, de norme $0.5\,\mathrm{m/s^2}$, est opposée à la vitesse et aux points vers le bas. En prenant en hausse comme positif et en utilisant $g=10\,\mathrm{m/s^2}$, le poids a norme $600\,\mathrm N$. L’échelle exerce une force normale vers le haut $N$ et affiche sa norme, égale à celle de la force avec laquelle la personne exerce une pression sur elle (troisième loi, section suivante). Le bilan de force vertical est

$$
\begin{aligned}
N-(60)(10)\,\mathrm N&=(60)(-0.5)\,\mathrm N,\\[6pt]
N-600\,\mathrm N&=-30\,\mathrm N,\\[6pt]
N&=(600-30)\,\mathrm N=570\,\mathrm N.
\end{aligned}
$$

La lecture d’échelle, en newtons, est donc $570\,\mathrm N$. Le poids gravitationnel reste à $600\,\mathrm N$. La différence de $30\,\mathrm N$ est l’intensité de la force nette, dirigée vers le bas tandis que l’ascenseur ralentit. La montée à vitesse constante donnerait plutôt $N=600\,\mathrm N$, comme une levée au repos, car dans les deux cas l’accélération est nulle et donc la force nette est nulle.

::grafico{assi=0 uguale=1 poligoni="-0.35,-0.22 0.35,-0.22 0.35,0.55 -0.35,0.55" linee="-1,-0.25 1,-0.25" vettori="0,0,0,1.9,N;0,0,0,-2,P" xmin=-1.7 xmax=1.7 ymin=-2.5 ymax=2.5 titolo="L’échelle exerce une force normale ascendante de 570 N, et le poids de la personne est de 600 N vers le bas."}
:::

## Troisième loi de Newton

:::teorema{#azione-reazione titolo="Les deux forces d’une interaction"}
Si $A$ exerce une force sur $B$, alors $B$ exerce une force sur $A$ de même grandeur et direction opposée.
$$
\vec F_{A\to B}=-\vec F_{B\to A}.
$$
Le symbole $\vec F_{A\to B}$ indique la force de $A$ sur $B$ ; le signe moins indique le vecteur opposé. Les deux forces sont du même type (les deux forces de contact, ou les deux gravitationnelles), elles sont simultanées, c’est-à-dire qu’elles existent au même instant, et elles agissent sur des objets différents. Par conséquent, un diagramme pour un objet ne contient qu’un seul membre de la paire.

Un **système** est un ensemble d’objets étudiés ensemble. Les forces **Interne** sont échangées entre les objets du système, les forces **externe** proviennent d’objets extérieurs à celui-ci. Si le système est composé des deux objets, les deux forces de la paire sont internes et s’élèvent à zéro, de sorte que la force nette sur le système est la somme des forces externes seules.
:::

:::esempio{titolo="Deux patineurs qui se repoussent"}
Deux patineurs de $40\,\mathrm{kg}$ et $60\,\mathrm{kg}$ se poussent l’un l’autre sur la glace avec un frottement négligeable. Si la force de contact horizontale est $60\,\mathrm{N}$, par la troisième loi, chaque patineur reçoit une force de cette ampleur, dans des sens opposés. Les accélérations sont opposées et leurs normes sont
$$
a_{40}=\frac{60}{40}\,\mathrm{m/s^2}=1.5\,\mathrm{m/s^2},\qquad a_{60}=\frac{60}{60}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}.
$$
La force est la même et les masses sont différentes, de sorte que le patineur avec la masse plus petite a l’accélération plus grande.

::grafico{assi=0 uguale=1 poligoni="-2,-0.55 -1,-0.55 -1,0.55 -2,0.55;1,-0.55 2,-0.55 2,0.55 1,0.55" vettori="-1.5,0,-3.1,0,F;1.5,0,3.1,0,F" xmin=-3.7 xmax=3.7 ymin=-1.6 ymax=1.6 titolo="Les deux flèches de force horizontales appartiennent à des objets différents."}
:::

:::esempio{titolo="Deux chariots reliés par un fil"}
Les chariots $A$ et $B$, de masses respectives $2\,\mathrm{kg}$ et $4\,\mathrm{kg}$, sont reliés par un fil idéal tendu. Un **corde idéale** a une masse négligeable et ne s’étire pas. La corde tire les deux chariots avec des forces de la même norme $T$, appelée la **tension**. Le chariot $B$, situé devant $A$, est tiré vers la droite par une force de $24\,\mathrm N$. La résistance horizontale est négligeable. Les deux chariots ont la même accélération, car le fil maintient constante la distance qui les sépare.

Dans le système des deux chariots, de masse $6\,\mathrm{kg}$, la tension est interne et ses deux contributions s’annulent, donc seule la force de remorquage reste. Sur le seul chariot $A$, la seule force horizontale est la tension vers la droite. Les bilans des forces pour le système entier puis pour le chariot $A$ donnent

$$
\begin{aligned}
a&=\frac{24}{2+4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2},\\[6pt]
T&=(2)(4)\,\mathrm N=8\,\mathrm N.
\end{aligned}
$$

Comme un contrôle, la corde tire $B$ à gauche. La force nette sur $B$ est donc $24\,\mathrm N-8\,\mathrm N=16\,\mathrm N$, égale à $(4)(4)\,\mathrm N$, c’est-à-dire la masse de $B$ multipliée par l’accélération commune. Le système des deux chariots donne l’accélération sans connaître la tension, et le chariot $A$ seul donne alors la tension.

::grafico{assi=0 uguale=1 poligoni="-2.6,-0.45 -1.4,-0.45 -1.4,0.45 -2.6,0.45;0.6,-0.45 1.8,-0.45 1.8,0.45 0.6,0.45" linee="-1.4,0 0.6,0" vettori="-2,0,-1.2,0,T;1.2,0,0.4,0,T;1.2,0,3.6,0,24 N" etichette="-2.2,0.28,A;1,0.28,B" xmin=-3 xmax=4.2 ymin=-1.2 ymax=1.2 titolo="La corde tire les chariots l’un vers l’autre. La force de remorquage de 24 N agit sur B seul."}
:::

:::attenzione
Le poids d’un livre et la force normale de la table peuvent avoir des grandeurs égales et des directions opposées. Ils ne sont pas une paire de troisième loi, cependant, parce que les deux agir sur le livre. Le partenaire du poids est la force gravitationnelle que le livre exerce sur la Terre, agissant sur la Terre. Le partenaire de la force normale est la force de contact que le livre exerce sur la table, agissant sur la table.

Par exemple, si le livre pèse $20\,\mathrm N$ et qu’une main le presse avec $5\,\mathrm N$, la force normale est $25\,\mathrm N$ et n’est plus égale au poids. Les grandeurs des deux forces d’une paire de troisième loi, par contre, sont toujours égales.
:::

## Poids, force de rappel d’un ressort et frottement

:::definizione{#forze titolo="Modèles des forces usuelles"}
Le **poids** est la force avec laquelle la Terre attire un objet. Près de la surface, sa norme est $P=mg$ et sa direction est verticalement descendante. Ici $g$ est l’**accélération due à la gravité**, c’est-à-dire l’accélération d’un objet actionné par son poids seul ; il dépend de l’emplacement, et la valeur donnée dans le problème est utilisée, souvent $9.81\,\mathrm{m/s^2}$ près du sol ou la valeur arrondie $10\,\mathrm{m/s^2}$. La masse est mesurée en kilogrammes et décrit le **inertie** de l’objet, c’est-à-dire combien il résiste aux changements de sa vitesse ; il est le même partout. Le poids est mesuré en newtons et dépend de $g$. Un objet de $2\,\mathrm{kg}$ pèse $(2)(9.81)\,\mathrm N=19.62\,\mathrm N$ où $g=9.81\,\mathrm{m/s^2}$ et $(2)(1.6)\,\mathrm N=3.2\,\mathrm N$ où $g=1.6\,\mathrm{m/s^2}$ comme sur la Lune. À partir de la formule de poids, nous obtenons $m=\dfrac{P}{g}$ et $g=\dfrac{P}{m}$.

Un **ressort idéal** est un ressort de masse négligeable. Sa **longueur naturelle** est la longueur qu’il a quand aucune force ne le déforme. Le **déformation** $x$ est la longueur du courant moins la longueur naturelle, donc $x>0$ pour une extension et $x<0$ pour une compression. Un ressort de longueur naturelle $18\,\mathrm{cm}$ comprimé à $14\,\mathrm{cm}$ a $x=(0.14-0.18)\,\mathrm m=-0.04\,\mathrm m$. Dans le **plage linéaire**, c’est-à-dire pour des déformations assez petites, le ressort exerce la force donnée par **Loi de Hooke**
$$
F_e=-kx.
$$
La lettre $k$ est la **constante du ressort**, ou **raideur**, en $\mathrm{N/m}$ : avec $k=160\,\mathrm{N/m}$, le ressort exerce $1.6\,\mathrm N$ pour chaque centimètre de déformation. La norme $k\lvert x\rvert$ est directement proportionnelle à la déformation, et nous obtenons de celle-ci $k=\dfrac{\lvert F_e\rvert}{\lvert x\rvert}$ et $\lvert x\rvert=\dfrac{\lvert F_e\rvert}{k}$. Sur le graphique de $F_e$ contre $x$, la loi est une droite à travers l’origine avec la pente $-k$.

Le signe moins indique que la force est une force **restauration**, c’est-à-dire opposée à la déformation. Avec $x>0$ pour une extension, le ressort tire vers sa configuration naturelle. Avec $x<0$ pour une compression, il pousse dans la direction positive : pour le ressort comprimé au-dessus avec $k=160\,\mathrm{N/m}$, nous obtenons $F_e=-160\cdot(-0.04)\,\mathrm N=+6.4\,\mathrm N$. Si plusieurs ressorts agissent sur le même objet, leurs forces élastiques ajoutent comme les autres forces dans le diagramme.
:::

:::osservazione{#attrito titolo="Contact et frottements statique et cinétique"}
La force normale est la composante de la force de contact perpendiculaire à la surface et est écrite $N$ (en italique, alors que le nouveauton $\mathrm N$ est en position verticale) ; la composante parallèle ou tangentielle est **frottement**. Sur un plan horizontal, sans autres forces verticales et accélération verticale zéro, $N-mg=0$, donc $N=mg$. Lorsqu’une traction vers le haut est ajoutée ou que l’inclinaison change, la somme des forces perpendiculaires doit être recalculée : avec une traction vers le haut $T$ nous obtenons $N=mg-T$, avec une poussée vers le bas $F$ nous obtenons $N=mg+F$.

Lorsque l’objet **Diapositives** du plan, c’est-à-dire se déplace par rapport à la surface, **frottement cinétique** agit. Sa norme est $\mu_dN$ et sa direction est opposée au glissement relatif, c’est-à-dire au mouvement de l’objet par rapport à la surface. Le nombre $\mu_d$ (la lettre grecque $\mu$ est lue « mu ») est le **coefficient de frottement cinétique** ; il dépend des matériaux et n’a pas d’unité, car c’est le rapport $\dfrac{f_d}{N}$ de deux forces.

Lorsque l’objet reste toujours relatif au plan, **frottement statique** prend la valeur qui fait la somme des forces parallèles au plan zéro, jusqu’à **limite statique** $\mu_sN$ ($\mu_s$ est le coefficient de frottement statique). Si une poussée $5\,\mathrm{N}$ peut être équilibrée et que la limite est $12\,\mathrm{N}$, la friction réelle est $5\,\mathrm{N}$, en face de la poussée. Si la poussée dépasse la limite, le contact ne peut pas garder l’objet au repos et l’objet glisse. Le coefficient statique minimal pour le repos est le frottement requis divisé par la force normale. Avec $8\,\mathrm N$ requis et $N=40\,\mathrm N$ nous obtenons $\mu_s\ge\dfrac{8}{40}=0.20$.
:::

:::esempio{titolo="Augmentation de la poussée jusqu’au seuil de glissement"}
Un bloc au repos est poussé horizontalement. Le frottement statique maximal est $12\,\mathrm{N}$. Avant de glisser, la somme des forces horizontales est nulle, de sorte que chaque augmentation de la poussée nécessite une augmentation égale de la norme de frottement (droite $f=F$ sur le graphique). Au point $S$, le **Seuil de glissement**, la poussée est $12\,\mathrm N$ et le repos est tout simplement possible. Avec une plus grande poussée, les glissements de bloc et la frottement cinétique peuvent avoir une autre grandeur. Le coefficient cinétique est alors nécessaire pour déterminer l’accélération en glissant.

::grafico{linee="0,0 12,12" punti="12,12,pieno,S" xmin=0 xmax=14 ymin=0 ymax=14 nomi="F (N),f (N)" titolo="Jusqu’au seuil, la norme de la frottement statique suit la norme de la poussée."}
:::

:::esempio{titolo="Du contact statique au glissement"}
Un bloc $5\,\mathrm{kg}$ est initialement au repos sur une surface horizontale. Une corde verticale la tire vers le haut avec $10\,\mathrm N$. Avec une accélération verticale $g=10\,\mathrm{m/s^2}$ et zéro, le contact fournit $N=(50-10)\,\mathrm N=40\,\mathrm N$. Les coefficients sont $\mu_s=0.30$ et $\mu_d=0.20$. La limite statique est $0.30\cdot40\,\mathrm N=12\,\mathrm N$. Chaque poussée horizontale vers la droite est comparée à ce seuil, en supposant que le bloc commence par le repos.

| Poussez | Masse de frottement | Accélération vers la droite |
|---:|---:|---:|
| $8\,\mathrm N$ | $8\,\mathrm N$ | $0\,\mathrm{m/s^2}$ |
| $12\,\mathrm N$ | $12\,\mathrm N$ | $0\,\mathrm{m/s^2}$ |
| $15\,\mathrm N$ | $8\,\mathrm N$ pendant le glissement | $1.4\,\mathrm{m/s^2}$ |

Avec $8\,\mathrm N$ et $12\,\mathrm N$, la poussée ne dépasse pas le seuil, de sorte que le bloc reste au repos et le frottement statique équilibre. Dans le troisième cas, le maintien au repos nécessiterait $15\,\mathrm N$ de frottement, au-dessus du seuil, de sorte que le bloc glisse. Une fois que le bloc se déplace par rapport à la surface, l’amplitude de frottement est de $0.20\cdot40\,\mathrm N=8\,\mathrm N$, à gauche. L’équilibre le long de la surface donne $a_x=\dfrac{15-8}{5}\,\mathrm{m/s^2}=1.4\,\mathrm{m/s^2}$. Indique si les diapositives de bloc sont établies avant de choisir le coefficient.

::grafico{assi=0 uguale=1 poligoni="-0.55,-0.4 0.55,-0.4 0.55,0.42 -0.55,0.42" linee="-1.6,-0.42 1.8,-0.42" vettori="0,0,0,-2,P;0,0,0,1.6,N;0.4,0,0.4,0.4;0,0,0.6,0;0,0,-0.32,0" etichette="0.48,0.54,T 10 N;0.7,0.03,F 15 N;-0.74,0.15,f 8 N" xmin=-2 xmax=2 ymin=-2.4 ymax=2.1 titolo="Avec une poussée de 15 N, la traction verticale réduit la force normale et la frottement cinétique à gauche."}
:::

## Plans inclinés et mouvement circulaire

:::teorema{#applicazioni titolo="Choisir des axes le long du mouvement"}
Un **plan incliné** est une surface plane qui fait un angle $\alpha$ (la lettre grecque « alpha ») avec l’horizontale. L’axe parallèle au plan est pratique pour glisser et l’autre axe est perpendiculaire à la surface. Avec ce choix, la force normale se situe entièrement sur l’axe perpendiculaire et l’accélération entièrement sur le parallèle, parce que l’objet reste sur le plan.

Le poids est résolu le long des deux axes. Dans un triangle droit, le **sinus** d’un angle aigu est la jambe opposée divisée par l’hypoténuse, et le **Cosinus** est la jambe adjacente divisée par l’hypoténuse. Le poids est l’hypoténuse du triangle formé par ses deux composantes, et l’angle entre le poids et l’axe perpendiculaire au plan est égal à $\alpha$. Par conséquent, le poids a la composante $mg\sin\alpha$ descente et la composante $mg\cos\alpha$ dans le plan.

Sans autre force perpendiculaire et contact maintenu, la somme des forces perpendiculaires est zéro, c’est-à-dire $N-mg\cos\alpha=0$, donc $N=mg\cos\alpha$. Le plan est **lisse** si le frottement est négligeable. Si le plan est lisse, seul la composante de poids agit le long du plan, et l’accélération de descente est
$$
a=\frac{mg\sin\alpha}{m}=g\sin\alpha.
$$
La masse s’annule parce que le poids et l’inertie appartiennent au même objet, de sorte que les objets de masse différente ont la même accélération sur le même plan lisse. Pour $\alpha=0$, nous avons $\sin0^\circ=0$, donc l’accélération est nulle sur le plan horizontal. Comme l’angle augmente le sinus approche $1$, l’accélération approche $g$ dans la limite verticale, tandis que la composante de poids le long du plan approche de la totalité du poids.
:::

:::esempio{titolo="Un plan lisse incliné à trente degrés"}
Un bloc $4\,\mathrm{kg}$ glisse sur une pente de $30^\circ$ lisse, et $g=10\,\mathrm{m/s^2}$ est supposé. Son poids est de $(4)(10)\,\mathrm N=40\,\mathrm{N}$. Comme $\sin30^\circ=\dfrac12$, la composante le long de la pente est $40\sin30^\circ\,\mathrm{N}=20\,\mathrm{N}$. La force normale équilibre la composante perpendiculaire au plan, qui est $40\cos30^\circ\,\mathrm N\simeq34.6\,\mathrm N$. L’application de la deuxième loi dans la direction de descente donne $a=\dfrac{20}{4}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Dans la figure, la force normale $N$ est perpendiculaire au plan et $P_\parallel$ est la composante du poids le long de la pente.

::grafico{assi=0 uguale=1 linee="-3,-1.73 3,1.73" punti="0,0,pieno,B" vettori="0,0,0,-2,P;0,0,-0.866025,1.5,N;0,0,-0.866025,-0.5" etichette="-1.35,-0.5,P∥" xmin=-3.7 xmax=3.7 ymin=-2.5 ymax=2.3 titolo="N est perpendiculaire à la surface. P-, est la composante du poids le long de la pente."}
:::

:::esempio{titolo="Une poussée horizontale sur une rampe lisse"}
Une rampe a la hauteur, la base et le côté incliné dans le rapport $3:4:5$, c’est-à-dire la hauteur mesure les parties $3$, la base $4$ et le côté incliné $5$. Le côté incliné est l’hypoténuse, donc $\sin\alpha=\dfrac35$ et $\cos\alpha=\dfrac45$. Un bloc $5\,\mathrm{kg}$ est poussé horizontalement vers le côté supérieur avec une force de $25\,\mathrm N$. Avec $g=10\,\mathrm{m/s^2}$, le poids est $50\,\mathrm N$. La poussée est horizontale et fait avec le plan le même angle $\alpha$ que la base, de sorte que son composant parallèle au plan est trouvé avec le cosinus. Le poids est vertical et sa composante parallèle est trouvée avec le sinus, comme dans le bloc précédent. Les composantes parallèles ont des normes $25\cdot\dfrac45\,\mathrm N=20\,\mathrm N$ en montée pour la poussée et $50\cdot\dfrac35\,\mathrm N=30\,\mathrm N$ en descente pour le poids.

En prenant la montée comme positive donne $a_x=\dfrac{20-30}{5}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$, donc l’accélération pointe en descente. La poussée a également un élément perpendiculaire au plan, dirigé vers le plan, de norme $25\cdot\dfrac35\,\mathrm N=15\,\mathrm N$. Le poids se presse également dans l’avion avec $50\cdot\dfrac45\,\mathrm N=40\,\mathrm N$. Pour que le bloc reste sur la rampe, la somme des forces perpendiculaires doit être nulle, de sorte que $N=(40+15)\,\mathrm N=55\,\mathrm N$ est nécessaire. Avec un poussée de même ampleur parallèle à la rampe, par contre, la contribution perpendiculaire de la poussée serait nulle et la force normale serait $40\,\mathrm N$. Les deux forces ont la même grandeur et des projections différentes.

::grafico{assi=0 uguale=1 linee="-3,-2.25 3,2.25" vettori="0,0,0,-2.5,P;0,0,1.25,0,F;0,0,-1.65,2.2,N" punti="0,0,pieno" xmin=-3.5 xmax=3.5 ymin=-3 ymax=2.8 titolo="Le poids agit verticalement et la poussée est horizontale. Aucune des deux forces n’est parallèle à la pente."}
:::

:::osservazione{#risultante-radiale titolo="Résultante des forces qui maintient l’objet sur sa trajectoire circulaire"}
Un objet se déplaçant sur un cercle de rayon $r$ à vitesse constante $v$ est en **mouvement circulaire uniforme**. La vitesse est d’une ampleur constante et change constamment de direction, car à chaque point elle est tangente au cercle. Pour cette raison, l’objet a une accélération, appelée **accélération centripète**, égale à $\dfrac{v^2}{r}$ et pointée vers le centre. Par la deuxième loi, la somme des éléments de force le long du rayon, pris positif vers le centre, est donc
$$
F_R=m\frac{v^2}{r}.
$$
Puisque $v$ est carré, à masse fixe et rayon, une vitesse doublée nécessite une force nette quatre fois plus grande. À vitesse fixe, un rayon plus petit nécessite une force nette plus grande.

La force du filet radial peut provenir de frictions sur route, de tensions de cordes ou d’une combinaison de forces. Un diagramme montre les interactions réelles, c’est-à-dire les forces que les autres objets exercent sur l’objet. Le mot *centripète* signifie « dirigé vers le centre » et précise le sens de la force nette requise. Si la force radiale du filet disparaît, par exemple parce que la corde se brise, par la première loi, l’objet continue en ligne droite le long de la tangente.
:::

:::esempio{titolo="Virage dans un plan horizontal"}
Un petit objet de $1\,\mathrm{kg}$ se déplace sur un cercle de rayon $2\,\mathrm{m}$ à $4\,\mathrm{m/s}$. Poids et équilibre de force normal verticalement. La force horizontale requise est $1\cdot\dfrac{4^2}{2}\,\mathrm{N}=8\,\mathrm{N}$, vers le centre. L’objet repose sur un disque tournant et déplace **avec le disque**, c’est-à-dire qu’il tourne avec sans glisser. L’objet est au repos par rapport au disque, de sorte que la force vers le centre est la frottement statique. Si la limite de ce frottement est inférieure à $8\,\mathrm{N}$, l’objet ne peut pas rester fixé au disque à ce rayon et à cette vitesse.

Avec $\mu_s=0.5$ et $g=10\,\mathrm{m/s^2}$, la force normale est $(1)(10)\,\mathrm N=10\,\mathrm N$ et la limite à ce contact est $0.5\cdot10\,\mathrm N=5\,\mathrm N$. La vitesse la plus élevée à laquelle l’objet se déplace avec le disque est celle à laquelle la force requise est égale à la limite.
$$
\begin{aligned}
1\cdot\frac{v^2}{2}&=5,\\[6pt]
v^2&=10,\\[6pt]
v&=\sqrt{10}\,\mathrm{m/s}\simeq3.16\,\mathrm{m/s}.
\end{aligned}
$$
Sur le graphique, la courbe de la force requise augmente avec le carré de la vitesse. Le point $S$ où il rencontre la droite de limite horizontale sépare les vitesses que le contact peut supporter de celles auxquelles l’objet commence à glisser ; à $A$, le $8\,\mathrm N$ requis dépasse la limite.

::grafico{f="x^2/2;5" punti="3.16227766,5,pieno;4,8,pieno" etichette="2.96,5.46,S;4.11,7.83,A" xmin=0 xmax=4.5 ymin=0 ymax=11 nomi="v (m/s),F (N)" legenda="\text{force nette requise};\text{limite de frottement statique}" titolo="La force nécessaire pour le virage respecte la limite de frottement statique à S. A la vitesse A est de 4 m/s et la force requise dépasse la limite."}
:::
