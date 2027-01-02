---
titolo: "Principe des travaux virtuels"
sommario: "Exprimer l’équilibre d’un système de solides à partir du travail des charges lors de déplacements compatibles avec les liaisons. En déduire une réaction d’appui, un moment fléchissant, un effort tranchant ou normal dans une section, ou encore la charge qui équilibre un mécanisme."
---

## Déplacements virtuels

Les équations d’équilibre font intervenir des forces et comportent en général plusieurs réactions inconnues à la fois. Le principe des travaux virtuels exprime la même condition d’équilibre à partir du travail des charges lors de déplacements fictifs de la structure. Un déplacement bien choisi permet d’isoler une seule inconnue.

:::richiamo{titolo="Déplacements infinitésimaux d’un solide dans le plan"}
Hypothèses : un solide indéformable dans le plan soumis à un déplacement infinitésimal spécifié par le déplacement $(u_O, v_O)$ d’un point $O$ et la rotation $\varphi$, positive dans le sens antihoraire.

Résultat : le déplacement du point $P = (x, y)$ est
$$
u = u_O - \varphi\,(y - y_O) ,
\qquad
v = v_O + \varphi\,(x - x_O) ;
$$
et si $\varphi \neq 0$ il y a un point stationnaire unique, le centre de rotation $C = (x_C, y_C)$, avec $u = -\varphi\,(y - y_C)$ et $v = \varphi\,(x - x_C)$. Voir le chapitre sur la cinématique plane du solide indéformable.
:::

:::definizione{#spostamento-virtuale titolo="Déplacement virtuel"}
Considérer une structure composée de solides indéformables. Un **déplacement virtuel** consiste en un déplacement rigide infinitésimal de chaque corps qui satisfait toutes les liaisons. Le symbole est $\delta$ : $\delta u$ et $\delta v$ indiquent les composantes de déplacement horizontal et vertical d’un point, et $\delta\varphi$ indique la rotation d’un corps. Un déplacement satisfaisant aux liaisons est **compatible**. Une articulation fixe reste stationnaire, un rouleau se déplace parallèlement à sa surface de contact, un encastrement empêche à la fois le déplacement et la rotation à son point, et une articulation interne a le même déplacement sur chacun des deux corps qu’elle joint.

Le déplacement est imaginé avec les charges fixées à leurs valeurs actuelles et est utilisé uniquement pour exprimer une condition d’équilibre. Une structure isostatique admet seulement le déplacement virtuel zéro. En éliminant une contrainte scalaire d’une structure isostatique, on obtient un mécanisme avec un degré de liberté. Tous ses déplacements virtuels sont multiples d’un seul déplacement.
:::

:::esempio{titolo="Poutre sur deux appuis à rouleaux"}
La poutre montrée a un rouleau à $A = (0, 0)$ qui se déplace le long d’une surface horizontale et un rouleau à $B = (6, 0)$ qui se déplace le long d’une surface inclinée à $45^\circ$. Il a trois degrés de liberté avant que les deux contraintes scalaires soient appliquées, laissant un degré de liberté. Le déplacement de $A$ est horizontal, de sorte que le centre $C$ est sur la verticale à travers $A$. Le déplacement de $B$ est parallèle à la surface inclinée, de sorte que $C$ se trouve également sur la normale à cette surface par $B$. Ces droites se croisent à $C = (0, 6)$, et chaque déplacement virtuel est une rotation $\delta\varphi$ à ce sujet : $\delta u_A = 6\,\delta\varphi$, $\delta v_A = 0$ et $B$ se déplacent par $(6\,\delta\varphi, 6\,\delta\varphi)$ parallèlement à la surface.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,carrello;B,carrello,315" tratteggi="0,0 0,6 6,0;0.72,0 6.72,0.72" punti="0,6,C,centro" titolo="Les normales des deux surfaces de rouleaux se rencontrent au centre de la rotation $C$. La droite en tirets montre la configuration déplacée avec le déplacement exagéré"}

:::

:::attenzione
Les déplacements virtuels sont infinitésimaux. Un point tournant autour du centre se déplace perpendiculairement au rayon, et son déplacement est mesuré sur cette tangente plutôt que le long de l’arc circulaire. Pour la poutre $AB$ tournant vers $\delta\varphi$ autour de $A = (0, 0)$, le point $B = (6, 0)$ a $\delta u_B = 0$ et $\delta v_B = 6\,\delta\varphi$. Une rotation finie de $10^\circ$ déplacerait également $B$ horizontalement par $6\,(1 - \cos 10^\circ) \approx 0.09\,\mathrm{m}$. Ce terme est le deuxième ordre dans l’angle et ne pénètre pas dans le travail virtuel.
:::

## Travail virtuel des forces et des couples

Lors d’un déplacement virtuel, chaque charge fonctionne, calculée de la même manière que le travail d’une force constante sur un petit déplacement.

:::definizione{#lavoro-virtuale titolo="Travail virtuel"}
Le **travail virtuel** d’une force $\vec{F} = (F_x, F_y)$ appliquée à $P$ pendant le déplacement virtuel $(\delta u_P, \delta v_P)$ de $P$ est
$$
\delta L = F_x\,\delta u_P + F_y\,\delta v_P .
$$
Le travail virtuel d’un couple $\mathcal{M}$ sur un corps tournant à travers $\delta\varphi$ est $\delta L = \mathcal{M}\,\delta\varphi$, avec $\mathcal{M}$ et $\delta\varphi$ positifs dans le sens antihoraire. Le travail est positif lorsque la force et le déplacement de son point agissent dans la même direction. Une force de $10\,\mathrm{kN}$ dirigée vers le bas, avec $F_y = -10\,\mathrm{kN}$, appliquée en un point tel que $\delta v = -3\,\mathrm{m} \cdot \delta\varphi$, effectue un travail $\delta L = (-10) \cdot (-3\,\delta\varphi) = 30\,\mathrm{kN\,m} \cdot \delta\varphi$ car le point se déplace vers le bas, dans le sens de la force, lorsque $\delta\varphi > 0$.
:::

::::teorema{#lavoro-corpo-rigido titolo="Travail virtuel sur un solide"}
Un système de forces et de couples agissant sur un solide indéformable a résultat $(R_x, R_y)$ et le moment résultant $M_O$ environ $O$. Pendant le déplacement rigide $(\delta u_O, \delta v_O, \delta\varphi)$, son travail virtuel total est
$$
\delta L = R_x\,\delta u_O + R_y\,\delta v_O + M_O\,\delta\varphi .
$$
En particulier, si le corps tourne autour du centre $C$, alors $\delta L = M_C\,\delta\varphi$ : le travail de toutes les charges égale leur moment autour du centre fois la rotation. C’est la forme utilisée dans les calculs. Pour une poutre en rotation autour de $A$, une force de $12\,\mathrm{kN}$ dirigée vers le bas et appliquée à $8\,\mathrm{m}$ de $A$ a un moment de $M_A = -96\,\mathrm{kN\,m}$ et effectue un travail de $-96\,\mathrm{kN\,m} \cdot \delta\varphi$.

:::dimostrazione
Résumez le travail des forces $\vec{F}_i$ appliquées à $(x_i, y_i)$ et des couples $\mathcal{M}_k$, en utilisant les formules de déplacement du solide indéformable :
$$
\begin{aligned}
\delta L &= \sum_i \big[ F_{x,i}\,\big(\delta u_O - \delta\varphi\,(y_i - y_O)\big) + F_{y,i}\,\big(\delta v_O + \delta\varphi\,(x_i - x_O)\big) \big] + \sum_k \mathcal{M}_k\,\delta\varphi \\[6pt]
&= \Big( \sum_i F_{x,i} \Big) \delta u_O + \Big( \sum_i F_{y,i} \Big) \delta v_O + \Big[ \sum_i \big( (x_i - x_O)\,F_{y,i} - (y_i - y_O)\,F_{x,i} \big) + \sum_k \mathcal{M}_k \Big] \delta\varphi .
\end{aligned}
$$
Les deux premiers coefficients sont les composantes du résultat. Le troisième est le moment qui en résulte autour de $O$ car $(x_i - x_O)\,F_{y,i} - (y_i - y_O)\,F_{x,i}$ est le moment de $\vec{F}_i$ autour de $O$, positif dans le sens antihoraire. Si $O = C$ est le centre de rotation, alors $\delta u_C = \delta v_C = 0$, laissant $\delta L = M_C\,\delta\varphi$.
:::
::::

:::osservazione{#lavoro-carico-distribuito titolo="Travail d’une charge répartie"}
Une charge verticale $q(x)$, comptée positivement vers le bas et appliquée sur une partie d’un même solide indéformable, effectue le travail
$$
\delta L = -\int q(x)\,\delta v(x)\,dx .
$$
Sur ce corps $\delta v(x) = \delta\varphi\,(x - x_C)$ est une fonction linéaire, de sorte que l’intégrale égale $-Q\,\delta v(x_Q)$, où $Q$ est le résultat de la charge répartie et $x_Q$ est la coordonnée horizontale du centre de gravité de son diagramme de charge. Ainsi, comme dans les équations d’équilibre, la charge peut être remplacée par son résultat. Cela découle du théorème sur le travail virtuel sur un solide indéformable. Une charge s’étendant sur deux corps doit être divisée en une partie sur chaque corps parce que les corps subissent des déplacements différents. Pour $q = 4\,\mathrm{kN/m}$ sur un segment de longueur $6\,\mathrm{m}$ tournant autour d’une extrémité, le $Q = 24\,\mathrm{kN}$ résultant agit à une distance $3\,\mathrm{m}$ du centre et $\delta L = -24 \cdot 3\,\delta\varphi = -72\,\mathrm{kN\,m} \cdot \delta\varphi$.
:::

## Principe des travaux virtuels pour un solide

Nous prouvons d’abord le principe d’un corps libre, puis d’un corps contraint, où les réactions s’éteignent.

::::teorema{#plv-corpo-libero titolo="Principe des travaux virtuels pour un solide libre"}
Considérer un solide indéformable dans le plan sous un système de forces et de couples. Le système satisfait aux équations d’équilibre statique si et seulement si son travail virtuel est nul pour chaque déplacement de solide indéformable infinitésimal $(\delta u_O, \delta v_O, \delta\varphi)$.

Les trois équations d’équilibre et les trois conditions de travail expriment donc la même exigence. Le déplacement $\delta u_O = 1$, $\delta v_O = 0$, $\delta\varphi = 0$ est une translation horizontale et reproduit l’équilibre de force horizontale. Une rotation autour de $A$ reproduit l’équilibre des moments autour de $A$.

:::dimostrazione
Par le théorème sur le travail virtuel sur un solide indéformable, $\delta L = R_x\,\delta u_O + R_y\,\delta v_O + M_O\,\delta\varphi$. Si les équations d’équilibre tiennent, alors $R_x = R_y = M_O = 0$, donc $\delta L = 0$ pour chaque déplacement. Inversement, supposons $\delta L = 0$ pour chaque déplacement. Choisir $(\delta u_O, \delta v_O, \delta\varphi) = (1, 0, 0)$ donne $R_x = 0$, choisir $(0, 1, 0)$ donne $R_y = 0$, et choisir $(0, 0, 1)$ donne $M_O = 0$. Ces trois conditions sont exactement les équations d’équilibre.
:::
::::

:::definizione{#vincoli-lisci titolo="Liaisons bilatérales sans frottement"}
Une contrainte scalaire empêche un point $P$ de se déplacer dans une direction $\vec{n}$ ou empêche la rotation. C’est **bilatérale** si ella limite le mouvement dans les deux sens le long de $\vec{n}$ et **sans frottement** si sa réaction agit le long de $\vec{n}$, sans composant dans la direction dans laquelle le point est libre de se déplacer. Un rouleau est sans frottement lorsque sa surface de contact n’exerce aucune friction, auquel cas la réaction est normale à la surface. Toutes les liaisons du présent chapitre sont sans frottement et bilatérales.
:::

::::teorema{#lavoro-reazioni titolo="Travaux effectués par les réactions de liaisons sans frottement"}
Supposons que les liaisons soient sans frottement et bilatérales. Le travail de leurs réactions est alors nul pour tout déplacement virtuel compatible.

Les réactions ne sont donc pas apparues dans le principe des travaux virtuels. Une équation de travail ne contient que les réactions aux contraintes qui ont été retirées.

:::dimostrazione
Considérer une contrainte scalaire empêchant le point $P$ de se déplacer dans la direction $\vec{n}$. Sa réaction est $r\,\vec{n}$ parce que la liaison est sans frottement, et tout déplacement compatible satisfait $\vec{n} \cdot \delta\vec{s}_P = 0$ parce que la liaison est bilatérale. Le travail de la réaction est donc $r\,\vec{n} \cdot \delta\vec{s}_P = 0$. Une contrainte contre la rotation exerce un couple de réaction $m$ et impose $\delta\varphi = 0$, de sorte que son travail $m\,\delta\varphi$ disparaît.
:::
::::

:::richiamo{titolo="Lignes et noyau d’une matrice"}
Hypothèses : $C$ est une matrice avec des lignes $m$ et des colonnes $k$, et $\vec{f}$ est un vecteur dans $\mathbb{R}^k$.

Résultat : $\vec{f}$ est une combinaison linéaire des lignes de $C$ si et seulement si $\vec{f} \cdot \vec{q} = 0$ pour chaque $\vec{q}$ satisfaisant $C\vec{q} = \vec{0}$. En d’autres termes, l’espace de rangée est le complément orthogonal de l’espace nul. Voir les chapitres de l’algèbre linéaire sur les systèmes linéaires et le classement, ainsi que sur les produits intérieurs et l’orthogonalité.
:::

::::teorema{#plv-corpo-vincolato titolo="Principe des travaux virtuels pour un solide indéformable contraint"}
Considérer un solide indéformable dans le plan avec des liaisons bilatérales sans frottement sous des forces et des couples spécifiés. C’est en équilibre, ce qui signifie qu’il existe des réactions qui, avec les charges, satisfont aux équations d’équilibre, si et seulement si le travail virtuel des charges spécifiées disparaît pour chaque déplacement virtuel compatible :
$$
\delta L = 0 .
$$
La condition ne fait pas référence aux réactions. Pour un corps isostatique, le seul déplacement compatible est zéro, de sorte que la condition est toujours maintenue, en accord avec l’existence de réactions d’appui pour chaque charge. Le principe devient une méthode de calcul lorsqu’une liaison est libérée et que le mécanisme résultant est examiné.

:::dimostrazione
Recueillir les trois composantes de déplacement dans $\vec{q} = (\delta u_O, \delta v_O, \delta\varphi)$ et la force et le moment résultants des charges dans $\vec{f} = (R_x, R_y, M_O)$. Le théorème sur le travail virtuel sur un solide indéformable donne alors $\delta L = \vec{f} \cdot \vec{q}$. La contrainte scalaire $j$ empêche le point $P_j$ de se déplacer le long de $\vec{n}_j$. Le déplacement $\vec{n}_j \cdot \delta\vec{s}_{P_j}$ est une fonction linéaire de $\vec{q}$ et peut être écrit $\vec{a}_j \cdot \vec{q}$. Les vecteurs $\vec{a}_j$ sont les lignes de la matrice de liaison $C$, et un déplacement est compatible si et seulement si $C\vec{q} = \vec{0}$.

La réaction $r_j\,\vec{n}_j$ effectue un travail $r_j\,\vec{a}_j \cdot \vec{q}$ quel que soit $\vec{q}$. Par le théorème sur le travail virtuel sur un solide indéformable cela égale également le produit scalaire de $\vec{q}$ avec le vecteur consistant en la force et le moment résultant de la réaction. Puisque les produits conviennent pour chaque $\vec{q}$, ce vecteur est égal à $r_j\,\vec{a}_j$. Les équations d’équilibre pour les charges et les réactions sont donc
$$
\vec{f} + \sum_j r_j\,\vec{a}_j = \vec{0} ,
$$
et avoir une solution si et seulement si $\vec{f}$ est une combinaison linéaire des lignes de $C$. Par le résultat de l’espace de ligne, ceci ne tient que si $\vec{f} \cdot \vec{q} = 0$ pour chaque $\vec{q}$ satisfaisant $C\vec{q} = \vec{0}$, ou équivalent si et seulement si $\delta L = 0$ pour chaque déplacement virtuel compatible.
:::
::::

## Systèmes de solides et mécanismes

Les structures rencontrées dans les examens consistent en plusieurs corps reliés par des articulations internes. Le principe s’applique également à ces systèmes, et les forces transmises aux articulations tombent.

::::teorema{#plv-sistemi titolo="Principe des travaux virtuels pour un système de solides indéformables"}
Considérer un système plan de solides indéformables $n$ avec des liaisons externes et internes bilatérales sans frottement, actionnés par des forces et des couples spécifiés. Le système est en équilibre, ce qui signifie que des réactions externes et des forces de liaison internes existent qui satisfont aux équations d’équilibre de chaque corps, si et seulement si
$$
\delta L = 0
$$
pour chaque déplacement virtuel compatible avec toutes les liaisons, où $\delta L$ est le travail virtuel des charges spécifiées uniquement.

:::dimostrazione
Répétez la preuve pour un corps contraint en utilisant le vecteur $\vec{q}$ en $\mathbb{R}^{3n}$ contenant les trois composantes de déplacement de chaque corps et le vecteur $\vec{f}$ contenant les résultats de charge et les moments pour chaque corps. Chaque contrainte scalaire, externe ou interne, impose une condition linéaire $\vec{a}_j \cdot \vec{q} = 0$. Par exemple, à l’articulation interne $K$ entre les corps $1$ et $2$, l’état de déplacement horizontal est $\delta u_K^{(2)} - \delta u_K^{(1)} = 0$, et les forces transmises sont $X_K$ sur les corps $2$ et $-X_K$ sur les corps $1$. Leur travail $X_K\,(\delta u_K^{(2)} - \delta u_K^{(1)})$ est précisément $X_K\,\vec{a}_j \cdot \vec{q}$. Quant à un seul corps, les équations d’équilibre de tous les corps prennent la forme $\vec{f} + \sum_j r_j\,\vec{a}_j = \vec{0}$, et le résultat de l’espace-ligne prouve l’affirmation.
:::
::::

:::osservazione{#forze-interne-cerniera titolo="Forces aux articulations internes"}
La preuve utilise le fait que l’action et la réaction à une articulation interne ne font aucun travail total parce que l’articulation a le même déplacement sur les deux corps. Le principe peut donc être appliqué à l’ensemble de la structure sans séparer les corps. Les forces $X_K$ et $Y_K$ ne sont nécessaires que lorsqu’elles sont les inconnues recherchées, auquel cas elles sont libérées à l’articulation de la même manière qu’une réaction externe.
:::

:::definizione{#meccanismo titolo="Mécanisme et diagramme de déplacement"}
Un **mécanisme** est une structure instable avec un degré de liberté. Ses déplacements virtuels dépendent d’un seul paramètre, généralement la rotation $\delta\varphi_1$ d’un seul corps, et peuvent être décrits en utilisant des centres absolus de rotation $C_1$, $C_2$,... et des centres relatifs $C_{12}$, $C_{23}$,.... Les centres relatifs relient les rotations des corps. Le point $C_{12}$ a le même déplacement sur les deux corps, de sorte que pour les corps sur une droite horizontale
$$
\delta\varphi_1\,(x_{C_{12}} - x_{C_1}) = \delta\varphi_2\,(x_{C_{12}} - x_{C_2}) .
$$
Sur le corps $k$, le déplacement vertical est $\delta v = \delta\varphi_k\,(x - x_{C_k})$ et le déplacement horizontal est $\delta u = -\delta\varphi_k\,(y - y_{C_k})$. Le **Diagramme de déplacement vertical** est donc linéaire à la pièce, avec un segment par corps et un déplacement nul sur la verticale à travers le centre de ce corps. Le diagramme donne les déplacements aux points d’application des charges verticales et donc de leur travail. Les constructions géométriques pour trouver les centres sont discutées dans les chapitres sur la cinématique plane du solide indéformable et l’analyse cinématique.
:::

:::esempio{titolo="Centres d’un portique à trois articulations avec un composant de réaction libéré"}
Le portique montré a des articulations fixes $A = (0, 0)$ et $B = (8, 0)$ et une articulation interne $C = (4, 4)$. Releasing déplacement horizontal à $B$ remplace l’articulation par un rouleau et transforme la structure en un mécanisme. Le centre $C_1$ du corps gauche est $A$ et le centre relatif est l’articulation $C$. Le centre $C_2$ se trouve sur la verticale à travers $B$ et, par le premier théorème de chaîne cinématique, sur la droite $AC$ avec l’équation $y = x$, donc $C_2 = (8, 8)$. Le point $C$ se déplace par $(-4\,\delta\varphi_1, 4\,\delta\varphi_1)$ sur le corps $1$ et par $(4\,\delta\varphi_2, -4\,\delta\varphi_2)$ sur le corps $2$, donc $\delta\varphi_2 = -\delta\varphi_1$, donnant $\delta u_B = -\delta\varphi_2\,(0 - 8) = -8\,\delta\varphi_1$. Le travail effectué par une réaction horizontale à $B$ est de $H_B\,\delta u_B$.

::struttura{nodi="A,0,0;D,0,4;C,4,4;E,8,4;B,8,0" aste="A-D;D-C;C-E;E-B" cerniere="C" vincoli="A,cerniera;B,carrello" tratteggi="0,0 8,8;8,0 8,8" punti="8,8,C_2,centro" titolo="Le centre $C_2$ du corps $CEB$ se trouve là où la verticale à travers $B$ rencontre la droite à travers $C_1 = A$ et $C_{12} = C$"}

:::

## Déterminer une réaction d’appui

Dans une structure isostatique, chaque réaction peut être trouvée d’une équation en libérant la liaison qui l’exerce.

:::definizione{#spostamento-coniugato titolo="Déplacement conjugué"}
Soit $X$ soit une réaction scalaire ou une force ou un moment interne dans une section. Relâchez la liaison qui transmet $X$ et appliquer $X$ comme charge aux points ou aux corps sur lesquels elle a agi à l’origine. Le **déplacement conjugué** $\delta_X$ est la quantité cinématique pour laquelle le travail virtuel de $X$ est égal à $X\,\delta_X$. Pour les réactions d’appui :

- pour la réaction $R_B$ d’un rouleau ou d’une liaison à deux forces, retirer l’appui et prendre $\delta_X$ comme déplacement de $B$ dans la direction positive de $R_B$. Pour une réaction verticale, $\delta_X = \delta v_B$ ;
- pour la composante $V_A$ d’une articulation, remplacer l’articulation par un rouleau qui se déplace verticalement, donnant $\delta_X = \delta v_A$. Pour $H_A$, utilisez un rouleau qui se déplace horizontalement, donnant $\delta_X = \delta u_A$ ;
- pour le moment $M_A$ d’un encastrement, remplacer l’encastrement par une articulation. Puis $\delta_X = \delta\varphi_1$, la rotation du corps précédemment fixé ;
- pour le composant $V_A$ ou $H_A$ d’un encastrement, remplacer l’appui par des bielles parallèles permettant la translation le long du composant. Ensuite, $\delta_X$ est le déplacement de $A$ dans cette direction.
:::

::::teorema{#calcolo-reazione titolo="Calcul d’une réaction d’appui par les travaux virtuels"}
Considérer une structure rigide à corps fixe avec des contraintes bilatérales sans frottement et soit $X$ être une réaction d’appui scalaire. Relâchez la contrainte qui transmet $X$ et choisir un déplacement virtuel non nul du mécanisme résultant. Alors
$$
X\,\delta_X + \delta L = 0 ,
\qquad\text{par conséquent}\qquad
X = -\frac{\delta L}{\delta_X} ,
$$
où $\delta L$ est le travail des charges spécifiées. La valeur de $X$ est indépendante du déplacement choisi car $\delta L$ et $\delta_X$ sont proportionnels au même paramètre.

:::dimostrazione
La structure libérée, soumise aux charges appliquées et la force $X$ traitée comme une charge, est en équilibre sous les réactions aux appuis restants. Ces réactions et $X$ ont été les réactions de la structure originale. Par le principe des travaux virtuels pour les systèmes de solides indéformables, le travail total des charges appliquées et $X$ disparaît pour chaque déplacement compatible avec les liaisons restantes, c’est-à-dire $X\,\delta_X + \delta L = 0$. Le déplacement conjugué n’est pas nul. Autrement, le mouvement du mécanisme satisfait également la liaison libérée et la structure originale est instable. La division par $\delta_X$ est donc valide.
:::
::::

:::esempio{titolo="Réactions d’une poutre avec porte-à-faux"}
La poutre montrée a une articulation à $A = (0, 0)$, un rouleau à $B = (6, 0)$ et un porte-à-faux $BC$ de longueur $2\,\mathrm{m}$, avec $q = 4\,\mathrm{kN/m}$ sur $AB$ et une charge vers le bas $F = 12\,\mathrm{kN}$ sur $C$.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera;B,carrello" carichi="A,B,0.6,0.6,q" forze="C,0,-1.8,F" quote="A,B,6 m,1;B,C,2 m,1" titolo="Poutre avec porte-à-faux avec $q = 4\,\mathrm{kN/m}$ sur $AB$ et $F = 12\,\mathrm{kN}$ sur $C$"}

Pour calculer $R_B$, supprimer l’appui à rouleaux. La poutre tourne autour de $A$ à $\delta\varphi$, avec $\delta v_B = 6\,\delta\varphi$ et $\delta v_C = 8\,\delta\varphi$. La charge répartie a un résultat de $24\,\mathrm{kN}$ agissant $3\,\mathrm{m}$ de $A$. Alors
$$
R_B \cdot 6\,\delta\varphi - 24 \cdot 3\,\delta\varphi - 12 \cdot 8\,\delta\varphi = 0 ,
\qquad
R_B = \frac{72 + 96}{6} = 28\,\mathrm{kN} .
$$
Pour trouver $V_A$, remplacer l’articulation par un rouleau qui se déplace verticalement. La poutre tourne autour de $B$, avec $\delta v_A = -6\,\delta\varphi$ et $\delta v_C = 2\,\delta\varphi$, et le centre de gravité de charge de $x = 3$ a $\delta v = -3\,\delta\varphi$. Ainsi $-6\,V_A\,\delta\varphi + 24 \cdot 3\,\delta\varphi - 12 \cdot 2\,\delta\varphi = 0$, donnant $V_A = 8\,\mathrm{kN}$ vers le haut. La somme des réactions à $36\,\mathrm{kN}$, égale à la charge totale $24 + 12$ comme l’exige le bilan de force vertical.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera" reazioni="B,0,1.8,R_B" carichi="A,B,0.6,0.6,q" forze="C,0,-1.8,F" tratteggi="0,0 8,-1.6" titolo="Avec le rouleau libéré, la poutre tourne autour de $A$ : $\delta v_B = 6\,\delta\varphi$ et $\delta v_C = 8\,\delta\varphi$ (configuration déchiquetée pour $\delta\varphi < 0$)"}

:::

## Efforts intérieurs et moments dans une section

La même procédure donne le moment fléchissant, l’effort tranchant ou l’effort normal à une section $S$. Au lieu de retirer une liaison externe, relâchez l’élément de continuité de la poutre qui transmet la force ou le moment intérieur souhaité.

:::definizione{#sconnessioni titolo="Suppression d’une seule liaison"}
Un **libération** à la section $S$ remplace la continuité de la poutre par une connexion interne imposant deux contraintes scalaires. Il transmet deux des trois actions internes et permet le mouvement relative conjuguée à la troisième :

- une **articulation** à $S$ transmet $N$ et $T$ et permet une rotation relative. Il est utilisé pour trouver $M$ ;
- une **liaison par deux bielles parallèles** avec des liaisons parallèles à l’axe de la poutre transmet $N$ et $M$ et permet un glissement relatif perpendiculaire à l’axe. Il est utilisé pour trouver $T$ ;
- un **connection coulissante axiale**, mis en œuvre par des liaisons perpendiculaires à l’axe de la poutre, transmet $T$ et $M$ et permet un glissement relatif le long de l’axe. Il est utilisé pour trouver $N$.

Appliquer l’action inconnue comme une paire de charges égales et opposées sur les deux faces de $S$, en utilisant les directions positives définies dans le chapitre sur les forces et les moments internes : $N > 0$ est positif en traction, $T > 0$ quand il a tendance à tourner dans le sens horaire, et $M > 0$ quand il met les fibres inférieures en traction. Les indices $s$ et $d$ indiquent les segments à gauche et à droite de $S$.
:::

::::teorema{#momento-flettente-plv titolo="Moment fléchissant par les travaux virtuels"}
Soit $S$ soit une section d’une poutre isostatique. Insérer une articulation à $S$ et considérer un déplacement virtuel du mécanisme avec des rotations $\delta\varphi_s$ et $\delta\varphi_d$ des deux segments. Alors
$$
M\,\Delta\varphi + \delta L = 0 ,
\qquad
\Delta\varphi = \delta\varphi_s - \delta\varphi_d .
$$
Lorsque $\Delta\varphi < 0$, le segment droit tourne dans le sens antihoraire par rapport à la gauche. Les deux segments forment un coin de direction vers le bas à l’articulation, correspondant à la traction dans les fibres inférieures. Le moment de $S$ est donc $M = -\dfrac{\delta L}{\Delta\varphi}$.

:::dimostrazione
Un moment fléchissant positif agit dans le sens antihoraire sur le segment gauche et dans le sens horaire sur la droite, de sorte que son travail est $M\,\delta\varphi_s - M\,\delta\varphi_d = M\,\Delta\varphi$. La poutre à articulations sous les charges appliquées et les deux couples $M$ sont en équilibre avec les réactions d’appui de la poutre d’origine. Par le principe des travaux virtuels pour les systèmes de solides indéformables, le travail total est zéro.
:::
::::

:::esempio{titolo="Moment à mi-travée d’une poutre avec porte-à-faux"}
Pour la poutre avec porte-à-faux dans l’exemple de réaction, trouvez $M$ à $S = (3, 0)$. Avec une articulation à $S$, le segment $AS$ tourne autour de $A$ à $\delta\varphi_s$ et le segment $SC$ à peu près $B$ à $\delta\varphi_d$. Le point $S$ a le même déplacement sur les deux segments, $3\,\delta\varphi_s = (3 - 6)\,\delta\varphi_d$, donc $\delta\varphi_d = -\delta\varphi_s$ et $\Delta\varphi = 2\,\delta\varphi_s$. La charge sur $AS$ a donc $12\,\mathrm{kN}$ à $x = 1.5$, avec $\delta v = 1.5\,\delta\varphi_s$. La charge sur $SB$ a donc $12\,\mathrm{kN}$ à $x = 4.5$, avec $\delta v = -\delta\varphi_s\,(4.5 - 6) = 1.5\,\delta\varphi_s$. En $C$ nous avons $\delta v_C = -2\,\delta\varphi_s$. Par conséquent
$$
\delta L = -12 \cdot 1.5\,\delta\varphi_s - 12 \cdot 1.5\,\delta\varphi_s + 12 \cdot 2\,\delta\varphi_s = -12\,\delta\varphi_s ,
\qquad
M = -\frac{-12\,\delta\varphi_s}{2\,\delta\varphi_s} = 6\,\mathrm{kN\,m} ,
$$
et les fibres inférieures sont en traction. L’équilibre du segment $AS$ donne le même résultat $M = V_A \cdot 3 - 12 \cdot 1.5 = 24 - 18 = 6\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;S,3,0;B,6,0;C,8,0" aste="A-C" cerniere="S" vincoli="A,cerniera;B,carrello" coppie="2 0,1,M;4 0,-1,M" tratteggi="0,0 3,-0.9 6,0 8,0.6" titolo="Avec une articulation à $S$, le segment $AS$ tourne autour de $A$ et le segment $SC$ autour de $B$, avec $\delta\varphi_d = -\delta\varphi_s$ (déplacement écrasé pour $\delta\varphi_s < 0$)"}

:::

::::teorema{#taglio-plv titolo="Effort tranchant par les travaux virtuels"}
Soit $S$ soit une section d’une poutre horizontale isostatique. Insérer une connexion parallèle à $S$ avec ses liaisons parallèles à l’axe de la poutre. Les deux segments tournent dans le même angle et subissent un déplacement vertical relatif. Alors
$$
T\,\Delta v + \delta L = 0 ,
\qquad
\Delta v = \delta v_d - \delta v_s ,
$$
où $\delta v_s$ et $\delta v_d$ sont les déplacements verticaux de $S$ sur les segments gauche et droit, respectivement.

:::dimostrazione
L’effort tranchant positif agit vers le bas sur la face du segment gauche et vers le haut sur la face du segment droit, de sorte que son travail est $-T\,\delta v_s + T\,\delta v_d = T\,\Delta v$. La connexion par liaison parallèle empêche la rotation relative et le glissement axial. Le travail des deux autres actions intérieures transmises par la liaison est donc nul. Le résultat découle du principe des travaux virtuels pour les systèmes à solides indéformables.
:::
::::

:::esempio{titolo="Effort tranchant dans une poutre avec porte-à-faux"}
Pour le même poutre, trouvez $T$ à $S = (3, 0)$. Le segment $AS$ tourne autour de $A$ et le segment $SC$ autour de $B$ à travers le même angle $\delta\varphi$. Ainsi, $\delta v_s = 3\,\delta\varphi$ et $\delta v_d = (3 - 6)\,\delta\varphi = -3\,\delta\varphi$, donnant $\Delta v = -6\,\delta\varphi$. Au centre de gravité de la charge sur $AS$, le déplacement est $\delta v = 1.5\,\delta\varphi$. Pour la charge sur $SB$, il s’agit de $\delta v = -1.5\,\delta\varphi$, et $\delta v_C = 2\,\delta\varphi$ :
$$
\delta L = -12 \cdot 1.5\,\delta\varphi + 12 \cdot 1.5\,\delta\varphi - 12 \cdot 2\,\delta\varphi = -24\,\delta\varphi ,
\qquad
T = -\frac{-24\,\delta\varphi}{-6\,\delta\varphi} = -4\,\mathrm{kN} .
$$
L’équilibre du segment $AS$ donne le même résultat $T = V_A - 4 \cdot 3 = 8 - 12 = -4\,\mathrm{kN}$.

::struttura{nodi="A,0,0;S,3,0;B,6,0;C,8,0" aste="A-C" interni="S,doppio-pendolo,0" vincoli="A,cerniera;B,carrello" forze="2.75 0,0,-1.2,T;3.25 0,0,1.2,T" tratteggi="0,0 3,0.9;3,-0.9 6,0 8,0.6" titolo="Avec des liaisons parallèles à $S$ les segments restent parallèles et se séparent par $\Delta v = -6\,\delta\varphi$ (déplacement interrompu pour $\delta\varphi > 0$)"}

:::

::::teorema{#sforzo-normale-plv titolo="Effort normal par les travaux virtuels"}
Soit $S$ soit une section d’une poutre isostatique. Insérer une connexion coulissante axiale à $S$, permettant aux deux segments de se déplacer l’un par rapport à l’autre le long de l’axe de la poutre. Alors
$$
N\,\Delta w + \delta L = 0 ,
\qquad
\Delta w = \delta w_s - \delta w_d ,
$$
où $\delta w_s$ et $\delta w_d$ sont les déplacements axiaux de $S$ sur les deux segments, positifs de gauche à droite. $N = \dfrac{\delta L}{\delta w_d - \delta w_s}$, où $\delta w_d - \delta w_s$ indique l’extension de la poutre à $S$.

:::dimostrazione
Un effort normal de traction tire le segment gauche vers la droite et le segment droit vers la gauche, donc son travail est $N\,\delta w_s - N\,\delta w_d = N\,\Delta w$. La liaison coulissante axiale empêche la rotation relative et le déplacement transversal relatif. Ainsi, $T$ et $M$ ne fonctionnent pas, et le résultat est issu d’un travail virtuel.
:::
::::

:::esempio{titolo="Effort normal dû à une charge horizontale"}
La poutre montrée a une articulation à $A = (0, 0)$ et un rouleau à $B = (6, 0)$. À $x = 3$, il y a une force verticale $F = 10\,\mathrm{kN}$, et à $B$ une force horizontale vers la gauche $H = 5\,\mathrm{kN}$. Pour trouver $N$ à $S = (2, 0)$, insérer une connexion coulissante axiale. Il nécessite des rotations égales et des déplacements verticaux égaux des deux segments à $S$, donc $SB$ se déplace comme $AS$ avec une translation horizontale supplémentaire. Une rotation $\delta\varphi$ de $AS$ autour de $A$ donnerait à $B$ un déplacement vertical $6\,\delta\varphi$, que le rouleau empêche. Par conséquent, $\delta\varphi = 0$, segment $AS$ reste stationnaire et $SB$ se déplace en translation horizontalement par $\delta w_d$. On a donc $\Delta w = -\delta w_d$. La force $F$ ne travaille pas et $H$ effectue un travail $-5\,\delta w_d$. Le principe des travaux virtuels donne
$$
N \cdot (-\delta w_d) - 5\,\delta w_d = 0 ,
\qquad
N = -5\,\mathrm{kN} ,
$$
indiquant un effort normal compressive. L’équilibre de force horizontal pour l’ensemble de la poutre donne $H_A = 5\,\mathrm{kN}$ à droite, et le segment $AS$ est en équilibre avec $H_A + N = 0$.

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" interni="S,doppio-pendolo,90" vincoli="A,cerniera;B,carrello" forze="B,-1.2,0,H;3 0,0,-1.2,F" frecce="3.8,0.5,5,0.5,δw_d" titolo="Avec une liaison autorisant le glissement axial en $S$, le tronçon $SB$ se déplace en translation horizontale et seule la force $H$ effectue un travail"}

:::

:::osservazione{#coppia-nella-sezione titolo="Couple appliqué à la section"}
Si la section $S$ porte un couple ponctuel $\mathcal{M}$, le moment fléchissant saute par $\mathcal{M}$, ainsi distinguer immédiatement les sections à gauche et à droite. Avec une articulation à $S$, assignez le couple au segment droit pour trouver le moment à gauche, et au segment gauche pour trouver le moment à droite. Son travail est $\mathcal{M}\,\delta\varphi_d$ ou $\mathcal{M}\,\delta\varphi_s$, respectivement. La même distinction s’applique à une force concentrée dans une section où l’effort tranchant est recherché.

Pour un déplacement conjugué d’unité, $\Delta\varphi = 1$ ou $\Delta v = 1$, le diagramme de déplacement vertical du mécanisme devient la droite d’influence de la quantité désirée. C’est le théorème de Müller-Breslau, discuté dans le chapitre sur les droites d’influence.
:::

## Équilibre des structures instables

Une structure instable admet des déplacements virtuels non nuls avant même qu’une contrainte ne soit libérée. Le principe détermine ensuite quelles charges permettent l’équilibre.

::::teorema{#equilibrio-labili titolo="Équilibre d’une structure instable"}
Considérer une structure rigide avec des liaisons bilatérales sans frottement et le degré d’instabilité cinématique $l$. Soit $\delta\vec{q}_1, \dots, \delta\vec{q}_l$ linéairement indépendant des déplacements virtuels compatibles. La structure est en équilibre sous les charges spécifiées si et seulement si le travail des charges disparaît pour chaque déplacement :
$$
\delta L(\delta\vec{q}_1) = 0 , \quad \dots , \quad \delta L(\delta\vec{q}_l) = 0 .
$$
Pour un mécanisme, $l = 1$, et la condition est une seule équation qui relie les charges. Une charge satisfaisant à cette condition est appelée **charge d’équilibrage** du mécanisme.

:::dimostrazione
Chaque déplacement compatible est une combinaison linéaire $\sum_k c_k\,\delta\vec{q}_k$, et le travail est linéaire en déplacement, donc $\delta L = \sum_k c_k\,\delta L(\delta\vec{q}_k)$. Le travail est nul pour tout déplacement compatible si et seulement s’il est nul pour chaque $\delta\vec{q}_k$. Le résultat découle du principe des travaux virtuels pour les systèmes à solides indéformables.
:::
::::

:::esempio{titolo="Force équilibrant une poutre à articulation interne"}
La poutre montrée a une articulation fixe à $A = (0, 0)$, une articulation interne à $B = (4, 0)$ et un rouleau à $C = (6, 0)$. Son porte-à-faux se termine à $D = (8, 0)$. Il y a des corps $n = 2$ et des contraintes scalaires $s = 5$, et les centres $C_1 = A$, $C_{12} = B$ et $C_2 = C$ sont collinéaires, donc la structure est un mécanisme. À $x = 2$, la force $F_1 = 10\,\mathrm{kN}$ agit vers le bas. Déterminer la force verticale $F_2$ à $D$ nécessaire à l’équilibre. La correspondance du déplacement de $B$ sur les deux corps donne $4\,\delta\varphi_1 = (4 - 6)\,\delta\varphi_2$, donc $\delta\varphi_2 = -2\,\delta\varphi_1$, $\delta v(2) = 2\,\delta\varphi_1$ et $\delta v_D = (8 - 6)\,\delta\varphi_2 = -4\,\delta\varphi_1$. Prise de $F_2$ comme positif vers le bas donne
$$
-10 \cdot 2\,\delta\varphi_1 - F_2 \cdot (-4\,\delta\varphi_1) = 0 ,
\qquad
F_2 = 5\,\mathrm{kN} ,
$$
vers le bas. Avec cette valeur, le corps $BD$ est en équilibre car il tourne autour de $C$. La force de $5\,\mathrm{kN}$ exercée à $B$ par le corps $AB$ a un bras $2\,\mathrm{m}$ moment environ $C$, la même que $F_2$.

::struttura{nodi="A,0,0;B,4,0;C,6,0;D,8,0" aste="A-D" cerniere="B" vincoli="A,cerniera;C,carrello" forze="2 0,0,-1.6,F_1;D,0,-1.6,F_2" tratteggi="0,0 4,1.2 6,0 8,-1.2" quote="A,B,4 m,1;B,C,2 m,1;C,D,2 m,1" titolo="Mécanisme avec $C_1 = A$ et $C_2 = C$ : pour $\delta\varphi_1 > 0$, l’articulation $B$ monte et le porte-à-faux descend"}

:::

:::attenzione
Trois articulations collinéaires forment un mécanisme de déplacement infinitésimal. L’équilibre est impossible si une charge effectue un travail non nul au cours de ce déplacement. Pour une poutre avec des articulations fixes $A = (0, 0)$ et $B = (8, 0)$ et une articulation interne $C = (4, 0)$, le mécanisme a $\delta v_C = 4\,\delta\varphi_1$. Une force $P$ dirigée vers le bas et appliquée en $C$ effectue un travail $-4P\,\delta\varphi_1$, non nul pour $\delta\varphi_1 \neq 0$. La structure n’est donc pas en équilibre. Un calcul statique donne la même conclusion. Avec $P$ appliqué sur le corps $AC$, l’équilibre de temps de $AC$ autour de $A$ nécessite que $C$ reçoit une force verticale $Y_C = P$ du corps $CB$, tandis que l’équilibre des moments de $CB$ autour de $B$ nécessite $Y_C = 0$.
:::
