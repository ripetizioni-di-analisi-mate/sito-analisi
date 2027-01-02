---
titolo: "Vecteurs liés, moments et systèmes de forces équivalents"
sommario: "Décrire une force appliquée à un solide indéformable, calculer son moment par rapport à un point et remplacer un ensemble de forces, de couples et de charges réparties par un système équivalent plus simple."
---

## Forces et vecteurs liés

:::definizione{#vettore-applicato titolo="Vecteurs liés et droites d’action"}
Une force exercée sur un solide est définie par son intensité, sa direction, son sens et son point d’application sur le solide. On la représente donc par un **vecteur appliqué** $(P, \vec{F})$, c’est-à-dire un vecteur $\vec{F}$ associé à un point $P$ appelé point d’application. La **droite d’action** de la force est la droite passant par $P$ et parallèle à $\vec{F}$.

Les structures considérées dans ce cours statique sont planes. Nous prenons l’axe $x$ horizontalement à droite, l’axe $y$ verticalement vers le haut et l’axe $z$ hors de la page. Une force de norme $F$ qui fait un angle $\alpha$, mesuré dans le sens antihoraire à partir de l’axe $x$, a des composantes
$$
F_x = F\cos\alpha ,
\qquad
F_y = F\sin\alpha .
$$
Les forces sont mesurées en $\mathrm{kN}$ et les longueurs en $\mathrm{m}$. Une force de $10\,\mathrm{kN}$ dirigée vers la droite à $30^\circ$ sous l’horizontale a $\alpha = -30^\circ$, donc $F_x = 8.66\,\mathrm{kN}$ et $F_y = -5\,\mathrm{kN}$.
:::

:::osservazione{#forze-su-un-corpo-rigido titolo="Forces exercées sur un solide"}
Tout au long de ce parcours, les corps sont rigides, ce qui signifie que les distances entre leurs points restent constantes. Leurs déplacements sont négligeables par rapport aux dimensions de la structure, de sorte que des forces sont prises pour agir sur la configuration initiale. Deux forces avec des vecteurs identiques mais différentes droites d’action ont des effets différents sur le corps. Une charge verticale à l’extrémité libre d’une poutre en console a une plus grande tendance à la tourner sur l’appui que la même charge appliquée près de l’appui. Le moment de la force mesure cette différence. Le principe de la transmissibilité montrera que, pour un organe rigide, le point d’application n’a d’importance que par la voie de l’action.
:::

## Moment d’une force par rapport à un point

:::richiamo{titolo="Produit vectoriel"}
Le produit vectoriel $\vec{a} \times \vec{b}$ de deux vecteurs formant un angle $\varphi$ est perpendiculaire aux deux. Sa norme est $ab\sin\varphi$ et sa direction est donnée par la règle de droite. Le produit disparaît pour les vecteurs parallèles, satisfait $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$ et est distributif sur l’addition. Pour deux vecteurs dans le plan $xy$,
$$
(a_x\,\hat{\imath} + a_y\,\hat{\jmath}) \times (b_x\,\hat{\imath} + b_y\,\hat{\jmath}) = (a_x b_y - a_y b_x)\,\hat{k} .
$$
Voir la discussion des vecteurs dans le plan et dans l’espace en Algèbre linéaire.
:::

:::definizione{#momento-di-una-forza titolo="Moment d’une force par rapport à un point"}
Le moment mesure la tendance d’une force à tourner un corps autour d’un point. Soit $(P, \vec{F})$ soit une force et que $O$ soit un point, appelé le **point de calcul des moments**. Le **moment** de la force autour de $O$ est le vecteur
$$
\vec{M}_O = \overrightarrow{OP} \times \vec{F} .
$$
Pour une force dans le plan $xy$, le moment est perpendiculaire au plan $\vec{M}_O = M_O\,\hat{k}$. L’évaluation du produit vectoriel dans les composants donne
$$
M_O = (x_P - x_O)\,F_y - (y_P - y_O)\,F_x .
$$
Le scalaire $M_O$ est positif lorsque la force tend à tourner le corps dans le sens antihoraire autour de $O$ et négatif pour la rotation dans le sens horaire. Ses unités sont $\mathrm{kN\,m}$. En prenant $O$ à l’origine et en mesurant les coordonnées en mètres, la force avec $F_x = 6\,\mathrm{kN}$ et $F_y = -8\,\mathrm{kN}$ agissant à $P = (4, 2)$ a un moment
$$
M_O = 4 \cdot (-8) - 2 \cdot 6 = -44\,\mathrm{kN\,m} ,
$$
Ainsi, il a tendance à tourner le corps dans le sens horaire autour de $O$.
:::

::::teorema{#momento-e-braccio titolo="Moment et bras de levier"}
Soit $(P, \vec{F})$ soit une force d’intensité $F$, et que $b$ soit la distance perpendiculaire du point de référence $O$ à sa droite d’action, appelée **bras de levier**. Alors
$$
|M_O| = F\,b ,
$$
et le moment reste le même si le point d’application se déplace vers un autre point sur la droite d’action. En particulier, pour $\vec{F} \neq \vec{0}$, le moment disparaît si et seulement si la droite d’action passe par $O$. Le signe peut être lu à partir du diagramme en déterminant la façon dont la force tend à tourner le corps autour de $O$. La force utilisée dans la définition du moment a norme $\sqrt{6^2 + 8^2} = 10\,\mathrm{kN}$, de sorte que sa droite d’action est une distance $b = \dfrac{44}{10} = 4.4\,\mathrm{m}$ de l’origine. Pour une force verticale, le bras de levier est la distance horizontale entre le point de référence et la droite d’action. Une charge vers le bas de $15\,\mathrm{kN}$, appliquée $3\,\mathrm{m}$ à droite de $O$, a un moment $-15 \cdot 3 = -45\,\mathrm{kN\,m}$.

::struttura{nodi="O,0,0;P,4,2;H,3.52,2.64" forze="4.9 0.8,0.9,-1.2,F" tratteggi="2.8,3.6 5.5,0;0,0 3.52,2.64" etichette="1.55,1.6,b" punti="0,0;4,2;3.52,2.64" titolo="Le bras moment $b$ est la distance entre $O$ et la droite d’action de $\vec{F}$, mesurée le long de la $OH$ perpendiculaire."}

:::dimostrazione
Soit $H$ soit le pied de la perpendiculaire de $O$ à la droite d’action, donc $|\overrightarrow{OH}| = b$. Le vecteur $\overrightarrow{HP}$ est parallèle à $\vec{F}$, donc $\overrightarrow{HP} \times \vec{F} = \vec{0}$ et
$$
\vec{M}_O = \big( \overrightarrow{OH} + \overrightarrow{HP} \big) \times \vec{F} = \overrightarrow{OH} \times \vec{F} .
$$
Le vecteur $\overrightarrow{OH}$ est perpendiculaire à $\vec{F}$, de sorte que la norme du produit vectoriel est $bF$. La dernière expression dépend du point d’application uniquement par la droite d’action, qui détermine $H$. Le moment est donc le même à chaque point de cette droite. Enfin, si $\vec{F} \neq \vec{0}$, le produit $bF$ disparaît si et seulement si $b = 0$, c’est-à-dire si $O$ se trouve sur la droite d’action.
:::
::::

## Force résultante, moment résultant et changement de point de référence

:::definizione{#risultante-e-momento-risultante titolo="Résultante et moment résultant"}
Un **système de forces** est un ensemble fini de forces $(P_1, \vec{F}_1), \dots, (P_n, \vec{F}_n)$ appliquées au même corps. La **résultante des forces** est leur somme vectorielle, et le **moment résultant** au sujet du point de référence $O$ est la somme de leurs moments :
$$
\vec{R} = \sum_{i=1}^{n} \vec{F}_i ,
\qquad
\vec{M}_O = \sum_{i=1}^{n} \overrightarrow{OP_i} \times \vec{F}_i .
$$
La force résultante est un vecteur libre car elle dépend uniquement des vecteurs $\vec{F}_i$ et non de leurs points d’application. Le moment qui en résulte dépend du point de référence. Dans le plan, nous calculons les trois scalaires $R_x = \sum_i F_{x,i}$, $R_y = \sum_i F_{y,i}$ et $M_O$ qui apparaissent dans les équations d’équilibre discutées dans le chapitre sur les réactions d’appui. Considérer une poutre horizontale avec le point de référence à son extrémité gauche $A$. Une charge vers le bas de $8\,\mathrm{kN}$ agissant $2\,\mathrm{m}$ de $A$ et une force vers le haut de $4\,\mathrm{kN}$ agissant $6\,\mathrm{m}$ de $A$ donnent
$$
R_y = -8 + 4 = -4\,\mathrm{kN} ,
\qquad
M_A = 2 \cdot (-8) + 6 \cdot 4 = 8\,\mathrm{kN\,m} .
$$
:::

::::teorema{#cambiamento-di-polo titolo="Changer le point de calcul des moments"}
Soient $O$ et $O'$ soient deux points de référence. Pour un système de force avec le résultat $\vec{R}$, le moment résultant satisfait
$$
\vec{M}_{O'} = \vec{M}_O + \overrightarrow{O'O} \times \vec{R} ,
$$
qui dans le plan devient
$$
M_{O'} = M_O + (x_O - x_{O'})\,R_y - (y_O - y_{O'})\,R_x .
$$
Vu $\vec{R}$ et le moment d’un point, on peut donc trouver le moment d’un autre point sans reformuler toutes les forces. Si $\vec{R} = \vec{0}$, le moment résultant est le même à chaque point. Pour les deux charges de poutre utilisées dans la définition du résultat, avec $R_y = -4\,\mathrm{kN}$ et $M_A = 8\,\mathrm{kN\,m}$, le moment autour de la fin $B$, situé $6\,\mathrm{m}$ de $A$, est $M_B = 8 + (0 - 6) \cdot (-4) = 32\,\mathrm{kN\,m}$. Le calcul direct donne la même valeur, $(2 - 6) \cdot (-8) = 32\,\mathrm{kN\,m}$, car la force à $B$ a un moment zéro à ce sujet.

:::dimostrazione
Pour chaque force, $\overrightarrow{O'P_i} = \overrightarrow{O'O} + \overrightarrow{OP_i}$. Par la propriété distributive du produit vectoriel,
$$
\begin{aligned}
\vec{M}_{O'} &= \sum_i \big( \overrightarrow{O'O} + \overrightarrow{OP_i} \big) \times \vec{F}_i \\[6pt]
&= \overrightarrow{O'O} \times \sum_i \vec{F}_i + \sum_i \overrightarrow{OP_i} \times \vec{F}_i \\[6pt]
&= \overrightarrow{O'O} \times \vec{R} + \vec{M}_O .
\end{aligned}
$$
La forme plane suit en évaluant le produit vectoriel en composants, avec $\overrightarrow{O'O} = (x_O - x_{O'},\; y_O - y_{O'})$.
:::
::::

## Couples

:::definizione{#coppia titolo="Couple de forces"}
Un **couple** se compose de deux forces $(A, \vec{F})$ et $(B, -\vec{F})$ avec des droites d’action parallèles distinctes. La distance $d$ entre les droites est le **bras de couple**. La force résultante d’un couple est zéro, donc le couple a tendance à faire tourner le corps sans le traduire. Deux forces de $5\,\mathrm{kN}$, une vers le bas et une vers le haut, agissant le long des droites verticales $2\,\mathrm{m}$ à l’écart forment un couple avec le bras $2\,\mathrm{m}$.
:::

::::teorema{#momento-di-una-coppia titolo="Moment d’un couple"}
Le moment d’un couple est le même pour chaque point de référence et est donné par
$$
\vec{M} = \overrightarrow{BA} \times \vec{F} ,
$$
avec norme $F d$. Dans le plan, il est positif lorsque le couple a tendance à tourner le corps dans le sens antihoraire. Un couple est donc entièrement décrit par son moment et est représenté par une flèche incurvée dans les diagrammes. Pour les structures, un **couple ponctuel** appliqué est indiqué par $\mathcal{M}$ pour le distinguer du moment fléchissant $M$ discuté dans le chapitre sur les forces et les moments internes. Dans un système de forces et de couples, chaque couple ponctuel contribue son propre $\mathcal{M}$ au moment qui en résulte, à n’importe quel point et zéro à la force qui en résulte. Les deux forces de $5\,\mathrm{kN}$ dans la définition, avec la force vers le bas à gauche et la force vers le haut à droite, forment un couple de moment $\mathcal{M} = 5 \cdot 2 = 10\,\mathrm{kN\,m}$, dans le sens antihoraire.

::struttura{nodi="A,0,0;B,2,0" forze="A,0,-1,F;B,0,1,F" coppie="1 0.6,1,ℳ" quote="A,B,d = 2 m,1.4" tratteggi="0,-1.2 0,1.4;2,-1.2 2,1.4" punti="0,0;2,0" titolo="Un couple avec bras $d$ a une force zéro et un moment $\mathcal{M} = F d$ sur chaque point"}

:::dimostrazione
La force résultante du couple est $\vec{F} - \vec{F} = \vec{0}$, donc la formule de changement de point de référence donne le même moment sur chaque point. Nous prenons donc des moments sur $B$. La force $-\vec{F}$ à $B$ a un moment zéro, et la force $\vec{F}$ a un moment $\overrightarrow{BA} \times \vec{F}$. Par la formule de l’arme à moment, la norme de ce moment est $F$ fois la distance de $B$ à la droite d’action de $\vec{F}$, donnant $F d$.
:::
::::

## Systèmes équivalents et déplacement d’une force

:::definizione{#sistemi-equivalenti titolo="Systèmes de forces équivalents"}
Deux systèmes de forces et couples agissant sur le même solide indéformable sont **équivalent** s’ils ont la même force résultante et le même moment résultant environ un point $O$ :
$$
\begin{cases}
\vec{R}' = \vec{R} \\[4pt]
\vec{M}'_O = \vec{M}_O
\end{cases}
$$
Dans le plan, ces conditions donnent trois égalités scalaires, $R'_x = R_x$, $R'_y = R_y$ et $M'_O = M_O$. Les forces entrent dans les équations d’équilibre d’un solide indéformable uniquement par $\vec{R}$ et $\vec{M}_O$, comme discuté dans le chapitre sur l’équilibre statique. Deux systèmes équivalents produisent donc les mêmes réactions d’appui, de sorte qu’un système compliqué peut être remplacé par un système équivalent plus simple. Deux charges vers le bas de $10\,\mathrm{kN}$ agissant $1\,\mathrm{m}$ et $5\,\mathrm{m}$ à partir de la fin $A$ d’une poutre sont équivalentes à une charge vers le bas de $20\,\mathrm{kN}$ agissant $3\,\mathrm{m}$ à partir de $A$ parce que dans les deux cas $R_y = -20\,\mathrm{kN}$ et $M_A = -60\,\mathrm{kN\,m}$.
:::

::::teorema{#equivalenza-rispetto-a-ogni-polo titolo="Équivalence en tout point"}
Si deux systèmes ont la même force et le même moment environ un point $O$, ils ont le même moment environ chaque point $O'$. L’équivalence est donc indépendante du point utilisé pour le vérifier. Nous pouvons choisir un point qui simplifie le calcul, comme le point d’application d’une des forces.

:::dimostrazione
Appliquer la formule de changement de point de référence aux deux systèmes et utiliser $\vec{R}' = \vec{R}$ et $\vec{M}'_O = \vec{M}_O$ donne
$$
\vec{M}'_{O'} = \vec{M}'_O + \overrightarrow{O'O} \times \vec{R}' = \vec{M}_O + \overrightarrow{O'O} \times \vec{R} = \vec{M}_{O'} .
$$
:::
::::

::::teorema{#scorrimento-e-trasporto titolo="Glissement d’une force et transfert sur une droite parallèle"}
Soit $(P, \vec{F})$ soit une force agissant sur un solide indéformable.

- **Glisser une force** : pour chaque point $P'$ sur la droite d’action, la force $(P', \vec{F})$ est équivalente à $(P, \vec{F})$.
- **Déplacer une force vers une droite parallèle** : pour chaque point $Q$, la force $(P, \vec{F})$ est équivalente à un système composé de la force $(Q, \vec{F})$ et d’un couple avec le moment
$$
\mathcal{M}_t = \overrightarrow{QP} \times \vec{F} ,
$$
appelé le **couple de transfert**. Son moment est celui de la force initiale sur son nouveau point d’application $Q$.

Cette opération déplace les forces vers un point choisi, comme un articulation de portique ou l’encastrement d’une poutre en console. Une force de $6\,\mathrm{kN}$ appliquée à $P$, une distance de $2\,\mathrm{m}$ à droite de $Q$, équivaut à la même force appliquée à $Q$ avec le couple dans le sens horaire $\mathcal{M}_t = 2 \cdot (-6) = -12\,\mathrm{kN\,m}$.

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="P,0,-1,F" quote="Q,P,2 m" titolo="La force $F = 6\,\mathrm{kN}$ appliquée à $P$"}

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="Q,0,-1,F" coppie="Q,-1,ℳ_t" quote="Q,P,2 m" titolo="Le système équivalent à $Q$ est constitué de la même force et du couple de transfert $\mathcal{M}_t = -12\,\mathrm{kN\,m}$"}

:::dimostrazione
Dans les deux cas, la force résultante est $\vec{F}$. Lorsque la force glisse le long de sa droite d’action, son moment autour de chaque point reste le même par la formule de l’armure de moment. Pour un décalage parallèle, comparez des moments autour de $Q$. La force originale a le moment $\overrightarrow{QP} \times \vec{F}$. Dans le nouveau système, la force agissant à $Q$ a un moment zéro et le couple a un moment $\mathcal{M}_t = \overrightarrow{QP} \times \vec{F}$. Les deux systèmes ont donc la même force et le même moment autour de $Q$, donc ils sont équivalents.
:::
::::

:::osservazione{#da-forza-e-coppia-a-una-forza titolo="Remplacer une force et un couple par une seule force"}
Le décalage parallèle peut également être inversé. Une force $(Q, \vec{F})$ avec $\vec{F} \neq \vec{0}$ et un couple de moment $\mathcal{M}$ sont équivalents à la force $\vec{F}$ déplacée parallèlement à elle-même par une distance $d = \dfrac{|\mathcal{M}|}{F}$, au côté pour lequel le moment de $\vec{F}$ environ $Q$ a le signe de $\mathcal{M}$. Une force vers le bas de $6\,\mathrm{kN}$ agissant à $Q$ et un couple de $-12\,\mathrm{kN\,m}$ sont donc équivalents à une force de $6\,\mathrm{kN}$ appliquée $2\,\mathrm{m}$ à la droite de $Q$, où une charge vers le bas produit un moment dans le sens horaire autour de $Q$.
:::

## Réduction d’un système de forces coplanaires

En glissant une force le long de sa droite d’action et en la déplaçant vers une ligne parallèle, on peut remplacer tout système planaire par un système équivalent composé au maximum d’une seule force ou d’un seul couple.

::::teorema{#riduzione-sistema-piano titolo="Réduction d’un système de forces coplanaires"}
Considérer un système de forces planaires et de couples avec la force résultante $\vec{R} = (R_x, R_y)$ et moment $M_O$ sur l’origine $O$.

- Si $\vec{R} \neq \vec{0}$, le système est équivalent à la force unique $\vec{R}$ appliquée à n’importe quel point de la droite avec l’équation
$$
x\,R_y - y\,R_x = M_O ,
$$
qui est parallèle à $\vec{R}$ et qui est appelé la **droite d’action du résultat**. Sa distance de $O$ est de $\dfrac{|M_O|}{R}$.
- Si $\vec{R} = \vec{0}$ et $M_O \neq 0$, le système est équivalent à un couple de moment $M_O$.
- Si $\vec{R} = \vec{0}$ et $M_O = 0$, le système est équivalent au système zéro.

Pour les charges verticales sur une poutre horizontale, $R_x = 0$. Si $R_y \neq 0$, la droite d’action du résultat est verticale et a une coordonnée horizontale $x = \dfrac{M_O}{R_y}$.

:::dimostrazione
Dans le premier cas, nous cherchons un point $(x, y)$ où la force $\vec{R}$ a un moment $M_O$ autour de $O$. Le moment de $\vec{R}$ appliqué à $(x, y)$ est $x R_y - y R_x$, de sorte que les points souhaités satisfont $x R_y - y R_x = M_O$. Comme $\vec{R} \neq \vec{0}$, les coefficients $R_y$ et $-R_x$ ne peuvent pas disparaître, et l’équation représente une droite. Le vecteur $(R_x, R_y)$ satisfait à l’équation homogène $x R_y - y R_x = 0$ et est donc parallèle à la droite. La force $\vec{R}$ agissant sur cette droite a le même résultat et le même moment environ $O$ que le système d’origine, de sorte que les deux sont équivalents. La formule de bras de levier donne la distance de $O$ à la droite comme $\dfrac{|M_O|}{R}$. Dans le second cas, un couple de moment $M_O$ a une force zéro résultant et, par le théorème sur deux moments, un moment $M_O$ sur chaque point. Il est donc équivalent au système. Dans le troisième cas, le résultat et le moment disparaissent tous les deux, comme pour le système zéro.
:::
::::

::::teorema{#teorema-di-varignon titolo="Le théorème de Varignon"}
Soit $(P_1, \vec{F}_1), \dots, (P_n, \vec{F}_n)$ soit des forces dont les droites d’action passent toutes par un point $K$, et que $\vec{R}$ en soit le résultat. Puis pour chaque point de référence $O$,
$$
\overrightarrow{OK} \times \vec{R} = \sum_{i=1}^{n} \overrightarrow{OP_i} \times \vec{F}_i ,
$$
c’est-à-dire que le moment du résultat agissant à $K$ équivaut à la somme des moments des forces individuelles, et que le système est équivalent à son résultat agissant à $K$. Une application courante consiste à résoudre une force en composantes $F_x$ et $F_y$ à son point d’application. Le moment de la force correspond alors à la somme des moments des deux composantes, chacune calculée avec son bras de levier propre. Pour la force avec $F_x = 6\,\mathrm{kN}$ et $F_y = -8\,\mathrm{kN}$ appliquée à $P = (4, 2)$, la composante verticale a bras $4\,\mathrm{m}$ et moment $-32\,\mathrm{kN\,m}$, et la composante horizontale a bras $2\,\mathrm{m}$ et moment $-12\,\mathrm{kN\,m}$. Leur somme est le moment $-44\,\mathrm{kN\,m}$ déjà trouvé du produit vectoriel.

:::dimostrazione
Chaque force $\vec{F}_i$ peut glisser au point $K$ sur sa droite d’action sans changer son moment, donc $\overrightarrow{OP_i} \times \vec{F}_i = \overrightarrow{OK} \times \vec{F}_i$. Le résumé sur $i$ et l’utilisation de la distribution donnent $\sum_i \overrightarrow{OK} \times \vec{F}_i = \overrightarrow{OK} \times \vec{R}$.
:::
::::

:::esempio{titolo="Deux forces et un couple sur une plaque"}
Une plaque porte une force vers le bas $F_1 = 10\,\mathrm{kN}$ à $(2, 0)$, une force vers la droite $F_2 = 6\,\mathrm{kN}$ à $(0, 3)$ et un couple dans le sens antihoraire $\mathcal{M} = 8\,\mathrm{kN\,m}$. Les coordonnées sont en mètres. La force qui en résulte et son moment sur l’origine sont
$$
R_x = 6\,\mathrm{kN} ,
\qquad
R_y = -10\,\mathrm{kN} ,
\qquad
M_O = 2 \cdot (-10) - 3 \cdot 6 + 8 = -30\,\mathrm{kN\,m} .
$$
La droite d’action du résultat a l’équation $-10x - 6y = -30$ ou $5x + 3y = 15$ et se croise les axes aux $(3, 0)$ et $(0, 5)$. Sans le couple, le moment serait $-38\,\mathrm{kN\,m}$ et la droite d’action serait $5x + 3y = 19$, passant par $K = (2, 3)$ où les droites d’action de $F_1$ et $F_2$ se rencontrent, comme l’exige **Le théorème de Varignon**. Ajouter le couple déplace cette droite parallèle à elle-même par une distance $\dfrac{8}{\sqrt{6^2 + 10^2}} = 0.69\,\mathrm{m}$.

::struttura{poligoni="0,0 4,0 4,3 0,3" nodi="O,0,0;K,2,3" forze="2 -1.25,0,-1.25,F_1;0 3,1.2,0,F_2" coppie="3 1.5,1,ℳ" tratteggi="2,-1.4 2,4.2;-1.4,3 4.6,3;-0.6,6 4.2,-2" reazioni="3 0,0.75,-1.25,R" punti="2,3;3,0" titolo="Les forces $F_1$ et $F_2$, le couple $\mathcal{M}$ et, dans la deuxième couleur, le résultat sur la droite $5x + 3y = 15$"}

:::

## Forces parallèles

::::teorema{#centro-forze-parallele titolo="Centre des forces parallèles"}
Considérer les forces parallèles $\vec{F}_i = F_i\,\hat{u}$ appliquées aux points $P_i = (x_i, y_i)$, où $\hat{u}$ est un vecteur unitaire commun et $F_i$ est un scalaire signé, positif lorsque la force pointe dans la direction de $\hat{u}$. Si $\sum_i F_i \neq 0$, le système est équivalent à son résultat $\big( \sum_i F_i \big)\,\hat{u}$ agissant au **centre des forces parallèles** $C$, dont les coordonnées sont
$$
x_C = \frac{\sum_i F_i\,x_i}{\sum_i F_i} ,
\qquad
y_C = \frac{\sum_i F_i\,y_i}{\sum_i F_i} .
$$
Le point $C$ dépend des normes et des points d’application, indépendamment de la direction $\hat{u}$. Si toutes les forces tournent dans le même angle sur leurs points d’application, la droite d’action du résultat tourne autour de $C$. Trois charges verticales descendantes de $10$, $20$ et $30\,\mathrm{kN}$ agissant $1$, $4$ et $6\,\mathrm{m}$ à partir de la fin $A$ d’une poutre ont un résultat vers le bas de $60\,\mathrm{kN}$ dont la droite d’action passe par
$$
x_C = \frac{10 \cdot 1 + 20 \cdot 4 + 30 \cdot 6}{60} = 4.5\,\mathrm{m} .
$$
Le même calcul donne le centre de gravité d’un corps comme le centre des poids de ses parties, et la droite d’action du résultat d’une charge répartie. Pour les centres de gravité, voir le chapitre sur les propriétés géométriques des surfaces.

::struttura{nodi="A,0,0;B,7,0;C,4.5,0" aste="A-B" forze="1 0,0,-0.6,10 kN;4 0,0,-1.2,20 kN;6 0,0,-1.8,30 kN" reazioni="4.5 -1.9,0,-1.6,60 kN" quote="A,4.5 0,4.5 m,2.4" punti="4.5,0" titolo="Trois charges parallèles et, dans la deuxième couleur, leur résultat agissant au centre $C$"}

:::dimostrazione
La force résultante est $\sum_i F_i\,\hat{u}$. Réglez $R = \sum_i F_i$ et soit $C$ être le point satisfaisant $\overrightarrow{OC} = \dfrac{1}{R}\sum_i F_i\,\overrightarrow{OP_i}$, avec les coordonnées indiquées dans l’instruction. Par la distribution du produit vectoriel, le moment de l’origine $O$ est
$$
\begin{aligned}
\vec{M}_O &= \sum_i \overrightarrow{OP_i} \times F_i\,\hat{u} = \Big( \sum_i F_i\,\overrightarrow{OP_i} \Big) \times \hat{u} \\[6pt]
&= R\,\overrightarrow{OC} \times \hat{u} = \overrightarrow{OC} \times R\,\hat{u} .
\end{aligned}
$$
Le résultat agissant à $C$ a donc le même moment environ $O$ que le système et est équivalent à lui. La définition de $C$ ne concerne pas $\hat{u}$, donc le point est indépendant de la direction des forces.
:::
::::

:::osservazione{#forze-parallele-a-risultante-nulla titolo="Forces parallèles de résultante nulle"}
Si $\sum_i F_i = 0$, les formules pour le centre sont indéfinies parce que le dénominateur disparaît. La force résultante est alors zéro et, par le théorème de réduction pour les systèmes planaires, le système est équivalent soit à un couple, soit au système zéro. L’exemple le plus simple est un couple composé de deux forces parallèles opposées agissant sur des droites distinctes.
:::

## Systèmes de forces en équilibre

:::definizione{#sistema-equilibrato titolo="Système de forces en équilibre"}
Un système de forces et de couples est **en équilibre** s’il est équivalent au système zéro, c’est-à-dire si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
pour un point $O$ et donc, par la formule de changement de point de référence, pour chaque point. Dans le plan, les conditions sont les trois équations scalaires $R_x = 0$, $R_y = 0$ et $M_O = 0$. Un solide indéformable au repos reste en équilibre si et seulement si le système de toutes les forces agissant sur lui, y compris les réactions d’appui, est en équilibre. C’est le contenu des équations d’équilibre discutées dans le chapitre sur les réactions d’appui. Deux forces sont en équilibre si et seulement si elles sont opposées et partagent une droite d’action. En effet, $\vec{R} = \vec{0}$ exige qu’ils soient opposés. Ils forment alors un couple ou se couchent sur la même droite, et le moment disparaît seulement dans ce dernier cas.
:::

::::teorema{#tre-forze-in-equilibrio titolo="Trois forces en équilibre"}
Considérer trois forces coplanaires non nulles en équilibre, avec les droites d’action de deux forces se réunissant à $K$. La troisième droite d’action doit également passer par $K$. Ce théorème détermine la direction d’une force appliquée à un moment connu où les droites d’action des deux autres forces sont connues. Par exemple, une charge vers le bas de $12\,\mathrm{kN}$ agissant à $(2, 0)$, une force appliquée à $B = (6, 0)$ le long d’une droite inclinée à $45^\circ$, $y = 6 - x$, et une force appliquée à $A = (0, 0)$ ne peuvent être en équilibre que si la force exercée à $A$ agit le long de la droite reliant $A$ et $K = (2, 4)$. Les équations $R_x = 0$ et $R_y = 0$ donnent ensuite $8.94\,\mathrm{kN}$ pour la force à $A$ et $5.66\,\mathrm{kN}$ pour la force à $B$.

:::dimostrazione
Le système est en équilibre, donc son moment autour de $K$ disparaît. Les deux premières forces ont un moment zéro environ $K$ parce que leurs droites d’action passent par $K$. La troisième force doit donc avoir un moment zéro autour de $K$. Comme il n’est pas zéro, la formule de l’arme à moment exige sa droite d’action pour passer par $K$.
:::
::::

## Charges réparties

:::definizione{#carico-distribuito titolo="Charge répartie"}
Une **charge répartie** est une force qui s’étend en continu le long d’une partie de la poutre. Son intensité $q(x)$ est la force par unité de longueur, mesurée en $\mathrm{kN/m}$ et prise comme positive vers le bas. Un segment de longueur $dx$ à la coordonnée $x$ porte donc la force verticale $q(x)\,dx$. Le **diagramme de charge** est la région entre l’axe de la poutre et le graphique de $q$. L’autopoids d’une poutre homogène est une charge uniforme, tandis que la pression d’eau sur une paroi augmente linéairement avec la profondeur et produit une charge triangulaire. Une charge répartie consiste en une infinité de forces parallèles. Son résultat découle de la formule du centre de forces parallèles en remplaçant les sommes par des intégrales.
:::

:::richiamo{titolo="Intégrale définie"}
Pour une fonction continue $f$ sur $[a, b]$, la $\displaystyle\int_a^b f(x)\,dx$ intégrale est la limite des sommes $\sum_k f(x_k)\,\Delta x_k$ car la plus grande largeur des intervalles $\Delta x_k$ tend vers zéro. Pour $f \geq 0$, c’est l’aire entre le graphique et l’axe $x$. Si $F$ est une primitive de $f$, alors $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. Voir le chapitre sur le calcul intégral dans l’analyse mathématique 1.
:::

::::teorema{#risultante-carico-distribuito titolo="Résultante d’une charge répartie"}
Soit $q(x) \geq 0$ soit une charge continue ou en continu sur l’intervalle $a \leq x \leq b$ d’une poutre horizontale. Elle est équivalente à une force verticale descendante de norme
$$
Q = \int_a^b q(x)\,dx ,
$$
égal à la surface du diagramme de charge, avec une droite d’action verticale à la coordonnée horizontale
$$
x_Q = \frac{1}{Q}\int_a^b x\,q(x)\,dx ,
$$
qui est la coordonnée horizontale du centre de gravité du diagramme de charge. Les charges réparties peuvent donc entrer dans les équations d’équilibre en tant que forces concentrées par l’intermédiaire de leurs résultats.

:::dimostrazione
Diviser $[a, b]$ en intervalles de largeur $\Delta x_k$ et remplacer la charge sur chaque intervalle par une force $q(x_k)\,\Delta x_k$ agissant à un point $x_k$ dans cet intervalle. Les forces sont verticales, de sorte que la formule du centre de forces parallèles donne un résultat de $\sum_k q(x_k)\,\Delta x_k$ avec sa droite d’action à la coordination horizontale
$$
\frac{\sum_k x_k\,q(x_k)\,\Delta x_k}{\sum_k q(x_k)\,\Delta x_k} .
$$
Comme les largeurs d’intervalle tendent à zéro, les deux sommes convergent vers les intégrales de l’énoncé. Dans le diagramme de charge, une bande de largeur $dx$ et de hauteur $q(x)$ a une surface $q(x)\,dx$ et un centre de gravité à la coordonnée horizontale $x$. $\displaystyle\int_a^b x\,q(x)\,dx$ est donc le moment statique du diagramme de charge sur l’axe $y$, et $x_Q$ est la coordonnée horizontale de son centre de gravité, comme on l’a vu dans le chapitre sur les propriétés géométriques des surfaces.
:::
::::

::::teorema{#carichi-notevoli titolo="Charges uniformes, triangulaires et trapézoïdales"}
Soit $L$ soit la longueur du segment chargé et que $x$ soit mesuré à partir de son extrémité gauche.

- **Uniforme** charge $q$ : $Q = qL$, avec $x_Q = \dfrac{L}{2}$.
- Charge **Triangulaire**, zéro à l’extrémité gauche et égale à $q_0$ à l’extrémité droite : $Q = \dfrac{q_0 L}{2}$, avec $x_Q = \dfrac{2L}{3}$, un tiers de la longueur du segment à partir de l’extrémité portant la charge maximale.
- Charge **Trapézoïdal**, égale à $q_1$ à l’extrémité gauche et $q_2$ à l’extrémité droite :
$$
Q = \frac{(q_1 + q_2)\,L}{2} ,
\qquad
x_Q = \frac{(q_1 + 2q_2)\,L}{3\,(q_1 + q_2)} .
$$

Une charge trapézoïdale peut également être divisée en une charge uniforme $q_1$ et une charge triangulaire variant de $0$ à $q_2 - q_1$. Leurs résultats peuvent ensuite être utilisés séparément. Avec $q_1 = 2\,\mathrm{kN/m}$, $q_2 = 8\,\mathrm{kN/m}$ et $L = 6\,\mathrm{m}$, la partie uniforme contribue $12\,\mathrm{kN}$ à $3\,\mathrm{m}$ et la partie triangulaire contribue $18\,\mathrm{kN}$ à $4\,\mathrm{m}$. La formule donne $Q = 30\,\mathrm{kN}$ avec
$$
x_Q = \frac{(2 + 16) \cdot 6}{3 \cdot 10} = 3.6\,\mathrm{m} ,
$$
qui est le centre des deux forces de composantes, $\dfrac{12 \cdot 3 + 18 \cdot 4}{30} = 3.6\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0,1.2,q_0" reazioni="4 1.35,0,-1.3,Q" quote="A,4 0,4 m,0.9;4 0,B,2 m,0.9" riferimento=0 titolo="Charge triangulaire sur $L = 6\,\mathrm{m}$ avec $Q = \dfrac{q_0 L}{2}$ agissant $4\,\mathrm{m}$ résultant de l’extrémité déchargée"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0.3,1.2,q" reazioni="3.6 1.35,0,-1.3,Q" quote="A,3.6 0,3.6 m,0.9" riferimento=0 titolo="Charge trapézoïdale variant de $2$ à $8\,\mathrm{kN/m}$ sur $6\,\mathrm{m}$, avec $Q = 30\,\mathrm{kN}$ agissant $3.6\,\mathrm{m}$ résultant de $A$"}

:::dimostrazione
La charge trapézoïdale est $q(x) = q_1 + (q_2 - q_1)\,\dfrac{x}{L}$. Il comprend les deux autres cas pour $q_1 = q_2 = q$ et pour $q_1 = 0$, $q_2 = q_0$. Appliquer la formule de résultat de charge répartie donne
$$
Q = \int_0^L \Big( q_1 + (q_2 - q_1)\,\frac{x}{L} \Big)\,dx = q_1 L + (q_2 - q_1)\,\frac{L}{2} = \frac{(q_1 + q_2)\,L}{2} ,
$$
$$
\int_0^L x\,q(x)\,dx = q_1\,\frac{L^2}{2} + (q_2 - q_1)\,\frac{L^2}{3} = \frac{(q_1 + 2q_2)\,L^2}{6} ,
$$
et la division de la deuxième intégrale par $Q$ donne $x_Q$. Le paramètre $q_1 = q_2$ donne $x_Q = \dfrac{L}{2}$. Le paramètre $q_1 = 0$ donne $Q = \dfrac{q_2 L}{2}$ et $x_Q = \dfrac{2L}{3}$.
:::
::::

:::osservazione{#carichi-su-asta-inclinata titolo="Charges sur un élément incliné"}
Pour un élément incliné de longueur $\ell$ et de projection horizontale $a$, une charge verticale uniforme peut être spécifiée de deux façons. L’autopoids est donné par unité de longueur de l’élément, $q_s$, et a pour résultat $q_s\,\ell$. Une charge de neige est donnée par unité de longueur de projection horizontale, $q$, et a pour résultat $q\,a$. Dans les deux cas, le résultat est vertical et passe par le point médian de l’élément. Pour un élément $5\,\mathrm{m}$ long avec une projection horizontale de $4\,\mathrm{m}$, un poids propre de $2\,\mathrm{kN/m}$ a résultat $10\,\mathrm{kN}$, alors qu’une charge de neige de $2\,\mathrm{kN/m}$ a résultat $8\,\mathrm{kN}$. Une charge uniforme $p$ perpendiculaire à la membrure, telle que la pression du vent, a pour conséquence $p\,\ell$ perpendiculaire à la membrure et appliquée à son point médian.

::struttura{nodi="A,0,0;B,4,3" aste="A-B" carichi="A,B,0.6,0.6,q_s" reazioni="2 1.5,0,-1.3,q_s ℓ" quote="A,4 0,a = 4 m,0.5;A,B,ℓ = 5 m,-0.9" titolo="Le $q_s$ auto-poids le long d’un élément incliné a un $q_s\,\ell$ vertical résultant à travers son point médian"}

:::

:::attenzione
Le remplacement d’une charge par son résultat préserve les réactions d’appui mais modifie les forces et les moments internes dans la poutre. Considérer une poutre de portée $4\,\mathrm{m}$ simplement supporté, portant soit $q = 5\,\mathrm{kN/m}$ sur toute la portée, soit son résultat de $20\,\mathrm{kN}$ à l’échelle médiane. Les réactions d’appui sont $10\,\mathrm{kN}$ dans les deux cas. Le moment fléchissant de la travée médiane est $10\,\mathrm{kN\,m}$ sous la charge répartie et $20\,\mathrm{kN\,m}$ sous la force concentrée. Une charge peut donc être remplacée par son résultat dans les équations d’équilibre d’un corps, ou d’une partie de ce corps, contenant l’ensemble du segment chargé. Si un corps libre ne contient qu’une partie du segment chargé, utilisez le résultat de cette partie, comme discuté dans le chapitre sur les forces et les moments internes.
:::
