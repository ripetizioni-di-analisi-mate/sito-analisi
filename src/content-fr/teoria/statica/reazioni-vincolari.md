---
titolo: "Équations de la statique et réactions d’appui"
sommario: "Écrire les conditions d’équilibre d’un solide dans le plan, choisir les équations et les points de calcul des moments et tracer le schéma du solide isolé. Calculer les réactions des poutres sur deux appuis, en console, avec porte-à-faux, sur appuis inclinés ou coudées."
---

## Équations de l’équilibre statique

Deux types de forces s’exercent sur une structure, les charges données et les réactions inconnues de ses appuis. Les équations d’équilibre de la statique relient les charges aux réactions et permettent de calculer ces dernières.

:::richiamo{titolo="Changer le point de calcul des moments"}
Considérer un système de forces $\vec{F}_i$ agissant aux points $P_i$ avec $\vec{R} = \sum_i \vec{F}_i$ résultant. Les moments qui en résultent autour de deux points $O$ et $O'$ sont liés par
$$
\vec{M}_{O'} = \vec{M}_O + (O - O') \times \vec{R} .
$$
Voir le chapitre sur les vecteurs, les moments et les systèmes de force équivalents appliqués.
:::

:::richiamo{titolo="Équations du mouvement"}
Pour un système de particules avec la masse totale $m$ et le centre de masse $G$, dont les forces internes agissent en paires le long des droites reliant les particules,
$$
m\,\vec{a}_G = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{L}_G}{dt} = \vec{M}_G^{(e)} ,
$$
où $\vec{L}_G$ est le moment cinétique autour de $G$ et le superscript $(e)$ indique uniquement les forces externes. Pour un solide indéformable en mouvement plan, $\vec{L}_G = I_G\,\vec{\omega}$, où $I_G > 0$ est son moment d’inertie en masse autour de l’axe par $G$ perpendiculaire au plan. Voir le chapitre sur la dynamique du solide indéformable en physique 1.
:::

::::teorema{#equazioni-cardinali titolo="Équations de l’équilibre statique"}
Considérer un solide indéformable initialement au repos. Les forces externes agissant sur elle, y compris les charges appliquées et les réactions d’appui, ont résultat $\vec{R}$ et le moment résultant $\vec{M}_O$ environ un point $O$. Le corps reste en équilibre si et seulement si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
Pour un solide plane chargée dans son propre plan $xy$, la force résultante n’a que les composantes $R_x$ et $R_y$, et le moment n’a qu’une composante le long du $z$, positif dans le sens antihoraire. Le système se réduit donc à trois **équations scalaires d’équilibre** :
$$
\begin{cases}
\sum F_x = 0 \\[4pt]
\sum F_y = 0 \\[4pt]
\sum M_O = 0
\end{cases}
$$
correspondant à la balance de force horizontale, la balance de force verticale et la balance de moment environ $O$. Les équations sont linéaires dans les forces, donc avec trois réactions inconnues, elles forment un système de trois équations linéaires dans trois inconnues. Pour une poutre de longueur $L$ supporté aux extrémités $A$ et $B$ et portant une force verticale de mi-span $F$, le balancement des moments autour de $A$ donne $V_B\,L - F\,\dfrac{L}{2} = 0$, donc $V_B = \dfrac{F}{2}$. Le rapport vertical de force donne $V_A = F - V_B = \dfrac{F}{2}$.

:::dimostrazione
Les forces internes s’annulent par paires, de sorte que l’équilibre dépend seulement des forces extérieures.

Supposons que le corps reste au repos. Ensuite, $\vec{a}_G = \vec{0}$ et $\vec{L}_G = \vec{0}$ à chaque instant, donc $\dfrac{d\vec{L}_G}{dt} = \vec{0}$ tient aussi. Les équations de mouvement donnent $\vec{R} = \vec{0}$ et $\vec{M}_G = \vec{0}$. Changer le point de référence donne $\vec{M}_O = \vec{M}_G + (G - O) \times \vec{R} = \vec{0}$.

À l’inverse, supposons $\vec{R} = \vec{0}$ et $\vec{M}_O = \vec{0}$. Changer le point de référence donne $\vec{M}_G = \vec{M}_O + (O - G) \times \vec{R} = \vec{0}$. La première équation de mouvement donne $\vec{a}_G = \vec{0}$. Puisque $G$ est au repos, il reste au repos. Par la deuxième équation, $\vec{L}_G$ est constant et initialement zéro parce que le corps commence par le repos. Ainsi $I_G\,\vec{\omega} = \vec{0}$ à chaque instant, et depuis $I_G > 0$, $\vec{\omega} = \vec{0}$. La vitesse de tout point $P$ du solide indéformable est de $\vec{v}_P = \vec{v}_G + \vec{\omega} \times (P - G)$, donc chaque point a une vitesse zéro et le corps reste au repos.
:::
::::

:::osservazione{#indipendenza-dal-polo titolo="Choisir le point de calcul des moments"}
Si $\vec{R} = \vec{0}$, la formule de changement de point de référence donne $\vec{M}_{O'} = \vec{M}_O$ pour chaque point $O'$. L’équilibre du moment peut donc être écrit sur n’importe quel point du plan, même en dehors du corps. La solution est la même, mais le choix détermine combien d’inconnus apparaissent dans l’équation. Pour la poutre sur deux appuis, les réactions $H_A$ et $V_A$ agissent par $A$ et donc tombent de l’équilibre du moment autour de $A$.
:::

## Formes équivalentes des équations d’équilibre

Les deux équations force-équilibre peuvent être remplacées par des balances moment sur différents points.

::::teorema{#forme-equivalenti titolo="Formes équivalentes des équations d’équilibre"}
Un système de force plane a une force zéro et un moment zéro si et seulement si l’un des trois systèmes suivants est satisfait :

- deux équations de force-équilibre le long de directions non parallèles et un équilibre moment sur un point arbitraire ;
- un équilibre de force le long de la direction $r$ et deux balances de moment autour des points $A$ et $B$, la droite $AB$ n’étant pas perpendiculaire à $r$ ;
- trois moments équilibrent environ trois points non collinéaires $A$, $B$ et $C$ :
$$
\begin{cases}
\sum M_A = 0 \\[4pt]
\sum M_B = 0 \\[4pt]
\sum M_C = 0
\end{cases}
$$

L’utilisation de plus d’un équilibre des moments permet de choisir les centres de moment de sorte que chaque équation contient un seul inconnu. Pour la poutre sur deux appuis avec une charge verticale de mi-spoil $F$, le balance moment environ $A$ ne contient que $V_B$ et le balance moment environ $B$ ne contient que $V_A$.

:::dimostrazione
Deux équations de moments, combinées à la formule de changement de point, imposent que la résultante des forces soit parallèle à la droite joignant les deux points de calcul des moments.

Les conditions sont nécessaires car si $\vec{R} = \vec{0}$ et $\vec{M}_O = \vec{0}$, tous les composants de $\vec{R}$ disparaissent et, par la liberté de choix du point de référence, ainsi que les moments autour de chaque point.

Dans le premier cas, les composants de $\vec{R}$ dans deux directions non parallèles sont zéro, donnant $\vec{R} = \vec{0}$, et le moment du point choisi est zéro.

Dans le second cas, la formule de changement de point de référence donne $\vec{M}_B = \vec{M}_A + (A - B) \times \vec{R}$. Comme $\vec{M}_A = \vec{M}_B = \vec{0}$, nous avons $(A - B) \times \vec{R} = \vec{0}$, donc $\vec{R}$ est soit zéro, soit parallèle à $AB$. Le composant de $\vec{R}$ le long de $r$ disparaît, ce qui signifie que $\vec{R}$ est soit zéro, soit perpendiculaire à $r$. Un résultat non nul devrait être à la fois parallèle à $AB$ et perpendiculaire à $r$, contrairement à l’hypothèse. Par conséquent, $\vec{R} = \vec{0}$ et $\vec{M}_A = \vec{0}$.

Dans le troisième cas, comme dans le second, $\vec{M}_A = \vec{M}_B = \vec{0}$ exige que $\vec{R}$ soit zéro ou parallèle à $AB$, et $\vec{M}_A = \vec{M}_C = \vec{0}$ exige qu’il soit zéro ou parallèle à $AC$. Comme les trois points ne sont pas collinéaires, les lignes $AB$ et $AC$ ne sont pas parallèles, donc $\vec{R} = \vec{0}$.
:::
::::

## Réactions d’appui et schémas des solides isolés

:::definizione{#reazione-vincolare titolo="Réaction d’appui"}
Un appui limite certains déplacements du corps auquel il est attaché. Il exerce une force ou un couple sur le corps, appelé la **réaction d’appui**, pour empêcher ces déplacements. Nous supposons que les appuis *sans frottement* et *bilatérale*, ce dernier signifiant que le déplacement est limité dans les deux sens. Les corps sont rigides et les déplacements infinitésimaux. Un appui exerce ensuite une composante de force dans chaque direction dans laquelle il retient la translation et un couple s’il retient la rotation. Le nombre de composants inconnus est sa *multiplicité*. Un rouleau sur une surface horizontale ne retient que le déplacement vertical du point supporté et n’exerce donc qu’une force verticale.
:::

:::richiamo{#reazioni-dei-vincoli titolo="Réactions aux appuis extérieurs"}
- **Appui simple** (appui de glissement) : force normale à la surface de contact par le point de contact supporté, avec un inconnu, $R_B$ ou $V_B$ si la surface est horizontale.
- **Bielle** (une barre articulée aux deux extrémités) : une force le long de l’axe de liaison, avec une inconnue.
- **Articulation** : une force dans une direction arbitraire à travers le point supporté, avec deux composantes inconnus $H_A$ et $V_A$.
- **Appui à deux bielles parallèles** (deux liaisons parallèles) : une force parallèle aux liaisons le long d’une droite d’action arbitraire, équivalente à une force à travers le point supporté plus un couple. Il y a deux inconnus.
- **Encastrement** : une force de direction arbitraire et de droite d’action, représentée au point soutenu par deux éléments de force et un couple. Il y a trois inconnues, $H_A$, $V_A$ et $M_A$.

Les appuis sont classés dans le chapitre sur les liaisons et l’analyse cinématique.

:::

:::definizione{#diagramma-di-corpo-libero titolo="Schéma du solide isolé"}
Un **diagramme du corps libre** montre le corps avec chaque appui remplacé par ses réactions et toutes les charges appliquées incluses. Dessiner les réactions dans les directions positives supposées : $H$ vers la droite, $V$ vers le haut, $M_A$ dans le sens antihoraire et $R_B$ dans la direction choisie le long de sa droite d’action. Le corps est maintenant libre de appuis, de sorte que les équations d’équilibre s’appliquent aux forces montrées. Les charges réparties peuvent être remplacées par leurs résultats.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" reazioni="A,1.3,0,H_A;A,0,1.3,V_A;B,0,1.3,V_B" forze="3 0,0,-1.5,qL" quote="A,3 0,3 m;3 0,B,3 m" titolo="Diagramme de corps libre d’une poutre de longueur $6\,\mathrm{m}$ simplement supporté sous une charge uniforme $q$, remplacé par son $qL$ résultant à l’échelle moyenne"}
:::

## Choix des équations et des points de calcul des moments

:::osservazione{#scelta-dei-poli titolo="Une inconnue par équation"}
Les trois équations peuvent être résolues en tant que système simultané. Un choix approprié d’équations et de centres de moments, cependant, ne peut laisser qu’un inconnu dans chaque équation.

- Seule la troisième réaction inconnue apparaît dans un équilibre moment sur l’intersection des droites d’action des deux autres. Les deux composantes de la réaction d’une articulation passent par cette articulation. Écrire donc l’équilibre des moments en ce point.
- Seule la troisième réaction inconnue apparaît dans un équilibre de force perpendiculaire à deux réactions parallèles inconnues. Avec deux réactions verticales, utiliser un équilibre de force horizontal.

Résoudre d’abord une équation contenant un inconnu, puis remplacer le résultat par les autres équations.
:::

:::esempio{titolo="Poutre sur deux appuis soumise à une force inclinée"}
La poutre $AB$ de longueur $5\,\mathrm{m}$ a une articulation à $A$ et un rouleau sur une surface horizontale à $B$. Une distance $2\,\mathrm{m}$ de $A$, une force $F = 20\,\mathrm{kN}$ agit vers le bas et vers la droite, avec la composante horizontal $12\,\mathrm{kN}$ et la composante vertical $16\,\mathrm{kN}$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0.9,-1.2,F" quote="A,2 0,2 m;2 0,B,3 m" titolo="Poutre sur deux appuis sous la force inclinée $F = 20\,\mathrm{kN}$"}

::struttura{nodi="A,0,0;B,5,0" aste="A-B" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;B,0,1.1,V_B" forze="2 0,1.2,0,12 kN;2 0,0,-1.6,16 kN" quote="A,2 0,2 m;2 0,B,3 m" titolo="Diagramme du corps libre avec la force résolue dans ses composantes"}

Le rouleau à $B$ n’exerce qu’une réaction verticale $V_B$, donc la balance de force horizontale ne contient que $H_A$. L’équilibre des moments autour de $A$ ne contient que $V_B$ :
$$
\begin{cases}
H_A + 12 = 0 \\[4pt]
V_A + V_B - 16 = 0 \\[4pt]
5\,V_B - 16 \cdot 2 = 0
\end{cases}
$$
La troisième équation donne $V_B = \dfrac{32}{5} = 6.4\,\mathrm{kN}$, la deuxième $V_A = 16 - 6.4 = 9.6\,\mathrm{kN}$ et la première $H_A = -12\,\mathrm{kN}$. Les réactions verticales pointent vers le haut. La réaction horizontale $H_A$ a une norme $12\,\mathrm{kN}$ et pointe vers la gauche, en s’opposant à la composante horizontale de la charge.
:::

## Charges réparties et couples ponctuels

:::richiamo{#risultante-carico-distribuito titolo="Résultante d’une charge répartie"}
Une charge $q(x)$ répartie sur l’intervalle $a \leq x \leq b$ a un résultat égal à la surface du diagramme de charge, avec une droite d’action par le centre de gravité de ce diagramme :
$$
Q = \int_a^b q(x)\,dx ,
\qquad
x_Q = \frac{1}{Q}\int_a^b x\,q(x)\,dx .
$$
Une charge uniforme $q$ sur la longueur $\ell$ a un résultat $q\ell$ au point médian. Une charge triangulaire d’intensité maximale $q_0$ a pour résultat $\dfrac{q_0\ell}{2}$ à une distance $\dfrac{\ell}{3}$ de l’extrémité où la charge est $q_0$. Une charge trapézoïdale peut être divisée en un rectangle et un triangle. La charge répartie et son résultat sont des systèmes équivalents, de sorte que le résultat peut remplacer la charge répartie dans les équations d’équilibre de le solide qui la transporte. Voir le chapitre sur les vecteurs, les moments et les systèmes de force équivalents appliqués.
:::

:::attenzione
Appliquer le résultat au centre de gravité du diagramme de charge sur le *tronçon chargé*. Pour une poutre de longueur $6\,\mathrm{m}$ supporté simplement avec $q = 3\,\mathrm{kN/m}$ sur le premier $4\,\mathrm{m}$, le résultat est $Q = 12\,\mathrm{kN}$ à une distance $2\,\mathrm{m}$ de $A$. Prendre des moments sur $A$ donne $6\,V_B - 12 \cdot 2 = 0$, donc $V_B = 4\,\mathrm{kN}$ et $V_A = 8\,\mathrm{kN}$. Placer le résultat au milieu de l’échelle donnerait $V_A = V_B = 6\,\mathrm{kN}$, ce qui correspond à une charge différente.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,4 0,0.6,0.6,q" forze="2 0,0,-1.5,Q" quote="A,2 0,2 m;2 0,4 0,2 m;4 0,B,2 m" titolo="Le $Q = 12\,\mathrm{kN}$ résultant de la charge sur le premier $4\,\mathrm{m}$ agit à travers le point médian du segment chargé"}
:::

:::osservazione{#coppie-concentrate titolo="Couples ponctuels"}
Un couple ponctuel $\mathcal{M}$ a une force zéro résultant et ne figure donc pas dans les équations force-équilibre. Son moment est le même à chaque point, donc il entre dans chaque équilibre des moments comme $\mathcal{M}$, positif dans le sens antihoraire, indépendamment de son emplacement. Pour une poutre de longueur $6\,\mathrm{m}$ supporté simplement sous un couple $\mathcal{M} = 12\,\mathrm{kN\,m}$ dans le sens horaire, l’équilibre du moment autour de $A$ donne $6\,V_B - 12 = 0$, donc la réaction est $V_B = 2\,\mathrm{kN}$ vers le haut. Le rapport vertical de force donne $V_A = -2\,\mathrm{kN}$ ou $2\,\mathrm{kN}$ vers le bas. Les réactions forment un couple dans le sens antihoraire avec le bras $6\,\mathrm{m}$ et le moment $12\,\mathrm{kN\,m}$, en équilibre avec le couple appliqué. Leurs valeurs sont indépendantes de la position de $\mathcal{M}$ le long de la poutre.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" coppie="2 0,-1,ℳ" reazioni="A,0,-1.2,V_A;B,0,1.2,V_B" quote="A,2 0,2 m;2 0,B,4 m" titolo="Le couple $\mathcal{M}$ dans le sens horaire est équilibré par le couple formé par les réactions $V_A$ et $V_B$, montrées dans leur direction réelle"}
:::

## Poutres en console et poutres avec porte-à-faux

:::esempio{titolo="Console soumise à une charge uniforme et à un couple"}
La poutre en console $AB$ de longueur $3\,\mathrm{m}$ est fixé à $A$ et porte une charge uniforme $q = 4\,\mathrm{kN/m}$ et un couple $\mathcal{M} = 6\,\mathrm{kN\,m}$ dans le sens antihoraire à son extrémité libre $B$.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.3,0.3,q" coppie="B,1,ℳ" quote="A,B,3 m" titolo="Poutre en console avec une charge uniforme $q$ et un couple $\mathcal{M}$ à l’extrémité libre"}

L’encastrement exerce $H_A$, $V_A$ et $M_A$. Le résultat de la charge répartie est $q \cdot 3 = 12\,\mathrm{kN}$ à une distance $1.5\,\mathrm{m}$ de $A$. Toutes les réactions agissent à $A$, de sorte que l’équilibre du moment autour de $A$ ne contient que $M_A$ :
$$
\begin{cases}
H_A = 0 \\[4pt]
V_A - 12 = 0 \\[4pt]
M_A - 12 \cdot 1.5 + 6 = 0
\end{cases}
$$
Les résultats sont $V_A = 12\,\mathrm{kN}$ vers le haut et $M_A = 12\,\mathrm{kN\,m}$ dans le sens antihoraire. Le couple appliqué réduit le moment où l’encastrement doit être fourni pour équilibrer la charge.
:::

:::osservazione{#segno-delle-reazioni titolo="Signes des réactions"}
Dans les équations, les réactions sont supposées positives le long des axes de coordonnées, de sorte que le signe de chaque résultat donne sa direction réelle. Une valeur négative indique une direction opposée à celle supposée. Les équations ne doivent pas être réécrites. Indiquer la direction réelle en mots avec le résultat. Les réactions négatives sont fréquentes dans **poutres avec porte-à-faux**, où une charge au-delà d’un appui tend à soulever la poutre à l’appui opposé. Un appui bilatéral peut exercer une réaction vers le bas pour maintenir la poutre en place.
:::

:::esempio{titolo="Poutre avec porte-à-faux"}
La poutre $AC$ a une articulation à $A$ et un rouleau à $B$, à une distance de $4\,\mathrm{m}$ de $A$. Le porte-à-faux $BC$ a une longueur $2\,\mathrm{m}$ et porte une force verticale $F = 12\,\mathrm{kN}$ à $C$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.5,F" quote="A,B,4 m;B,C,2 m" titolo="Poutre avec porte-à-faux chargé à son extrémité libre $C$"}

L’équilibre des moments autour de $A$ donne $4\,V_B - 12 \cdot 6 = 0$, donc la réaction est $V_B = 18\,\mathrm{kN}$ vers le haut. Le rapport vertical de force donne $V_A = 12 - 18 = -6\,\mathrm{kN}$ ou $6\,\mathrm{kN}$ vers le bas. La charge avec porte-à-faux a tendance à tourner la poutre autour de $B$ et le soulever à $A$, de sorte que l’articulation le retient vers le bas. La réaction à $B$ dépasse la charge car elle équilibre également $V_A$.
:::

## Appuis inclinés et poutres coudées

:::osservazione{#appoggio-inclinato titolo="Appui à rouleaux sur un plan incliné"}
Un rouleau sur une surface inclinée à l’angle $\alpha$ par rapport à l’horizontale exerce une réaction $R_B$ normale par rapport à cette surface et est donc incliné à $\alpha$ par rapport à la verticale. Ses composantes horizontaux et verticaux sont $R_B\sin\alpha$ et $R_B\cos\alpha$. Il n’y a encore qu’un inconnu. Avec une articulation à l’extrémité opposée, l’équilibre du moment autour de l’articulation ne contient que $R_B$, et la composante horizontale de $R_B$ produit une réaction horizontale à l’articulation même si toutes les charges appliquées sont verticales.
:::

:::esempio{titolo="Poutre avec appui simple incliné"}
La poutre $AB$ de longueur $4\,\mathrm{m}$ a une articulation à $A$ et, à $B$, un rouleau sur une surface inclinée à $\tan\alpha = \dfrac{3}{4}$, avec $\sin\alpha = 0.6$ et $\cos\alpha = 0.8$. Une force verticale $F = 10\,\mathrm{kN}$ agit au milieu de l’échelle. La réaction $R_B$ est normale à la surface d’appui et pointe vers le haut et vers la gauche.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,cerniera;B,carrello,306.87" forze="2 0,0,-1,F" reazioni="B,-0.6,0.8,R_B" quote="A,2 0,2 m;2 0,B,2 m" titolo="Rouleau sur une surface inclinée : $R_B$ fait un angle $\alpha$ avec la verticale"}

$$
\begin{cases}
H_A - 0.6\,R_B = 0 \\[4pt]
V_A + 0.8\,R_B - 10 = 0 \\[4pt]
0.8\,R_B \cdot 4 - 10 \cdot 2 = 0
\end{cases}
$$
La troisième équation donne $R_B = \dfrac{20}{3.2} = 6.25\,\mathrm{kN}$, puis $H_A = 3.75\,\mathrm{kN}$ à droite et $V_A = 10 - 5 = 5\,\mathrm{kN}$ vers le haut. Dans le moment, l’équilibre autour de $A$ la composante horizontale de $R_B$ s’éteint parce que sa droite d’action passe par $A$.
:::

:::osservazione{#trave-ad-asse-spezzato titolo="Poutres et poutres en forme de elbow avec des changements de direction"}
Une poutre avec un changement de direction, tel qu’une poutre en L ou un portique en segments soudés, est un solide indéformable. Ses équations d’équilibre sont donc les mêmes que pour une poutre droite. Calculer le moment de chaque force en utilisant son bras moment, la distance perpendiculaire du point de référence à sa droite d’action. Pour une force horizontale, le bras moment est la différence d’élévation entre le point de référence et le point d’application.
:::

:::esempio{titolo="Poutre en L soumise à une force horizontale"}
La poutre $ACB$ est constitué de la colonne $AC$ de hauteur $3\,\mathrm{m}$ et de la poutre de croisement $CB$ de longueur $4\,\mathrm{m}$. Il a une articulation à la base $A$ et un rouleau sur une surface horizontale à $B$. À $C$ une force horizontale $F = 6\,\mathrm{kN}$ agit à droite.

::struttura{nodi="A,0,0;C,0,3;B,4,3" aste="A-C;C-B" vincoli="A,cerniera;B,carrello" forze="C,1.2,0,F" quote="A,C,3 m,0.8;C,B,4 m,-0.8" titolo="Poutre en L soumise à une force horizontale $F$ au nœud $C$"}

La droite d’action de $F$ est horizontale à l’élévation $3\,\mathrm{m}$. Son bras de levier autour de $A$ est donc $3\,\mathrm{m}$, et son moment est dans le sens horaire :
$$
\begin{cases}
H_A + 6 = 0 \\[4pt]
V_A + V_B = 0 \\[4pt]
4\,V_B - 6 \cdot 3 = 0
\end{cases}
$$
Les résultats sont $V_B = 4.5\,\mathrm{kN}$ vers le haut, $V_A = -4.5\,\mathrm{kN}$ ou $4.5\,\mathrm{kN}$ vers le bas, et $H_A = -6\,\mathrm{kN}$ ou $6\,\mathrm{kN}$ vers la gauche. Une charge horizontale peut donc produire des réactions verticales. Le couple formé par ces réactions équilibre le moment de $F$.
:::

:::osservazione{#carichi-su-aste-inclinate titolo="Charges réparties sur un élément incliné"}
Pour un élément de longueur $\ell$ incliné à l’angle $\alpha$ par rapport à l’horizontale, distinguer trois types de charge uniforme.

- Le $g$ auto-poids, spécifié par unité de longueur, est vertical et a donc $g\,\ell$.
- Une charge $q$ spécifiée par unité de projection horizontale, comme la neige sur un toit en pente, est verticale et a pour conséquence $q\,\ell\cos\alpha$ parce que la projection horizontale de l’élément est longue $\ell\cos\alpha$.
- Une charge $p$ perpendiculaire à la membrure et spécifiée par unité de longueur de membrure, telle que la pression du vent, a pour conséquence $p\,\ell$ perpendiculaire à la membrure.

Dans chaque cas, le résultat passe par le point médian de l’élément. Pour un élément de $(0, 0)$ à $(4, 3)$ de longueur $5\,\mathrm{m}$ avec $\cos\alpha = 0.8$, un poids propre de $2\,\mathrm{kN/m}$ donne $10\,\mathrm{kN}$ et une charge de $2\,\mathrm{kN/m}$ par unité de projection horizontale donne $8\,\mathrm{kN}$.
:::

## Contrôle de l’équilibre

:::osservazione{#verifica-equilibrio titolo="Contrôle indépendant de l’équilibre"}
Une fois que les réactions ont été trouvées à partir de trois équations indépendantes, une quatrième équation d’équilibre, comme un équilibre des moments autour d’un autre point, suit des trois premières par les formes équivalentes des équations d’équilibre. Avec les réactions correctes, il doit donner $0$. Un résultat non nul indique une erreur dans l’arithmétique, un bras de levier ou un signe. Pour la poutre sur deux appuis sous la force inclinée, l’équilibre du moment autour de $B$ donne
$$
-5\,V_A + 16 \cdot 3 = -5 \cdot 9.6 + 48 = 0 ,
$$
où $H_A$ et la composante horizontale de la charge tombent parce que leurs droites d’action coïncident avec l’axe de la poutre par $B$. Pour la poutre avec porte-à-faux, prendre des moments sur $C$ donne $-6\,V_A - 2\,V_B = -6 \cdot (-6) - 2 \cdot 18 = 0$.
:::

## Structures instables et hyperstatiques

Les structures considérées jusqu’à présent ont trois contraintes scalaires disposées de sorte que trois équations déterminent les réactions. Des liaisons insuffisantes, mal organisées ou redondantes modifient ce résultat.

:::richiamo{titolo="Théorème de Rouché-Capelli"}
Le système linéaire $A\,\mathbf{r} = \mathbf{b}$, où $A$ est une matrice $3 \times s$, a des solutions si et seulement si $\operatorname{rang} A = \operatorname{rang}\,(A \mid \mathbf{b})$. Quand des solutions existent, elles dépendent des paramètres $s - \operatorname{rang} A$. Voir le chapitre sur les systèmes linéaires et le classement en Algèbre linéaire.
:::

::::teorema{#reazioni-determinate titolo="Détermination des réactions"}
Considérer un solide indéformable dans le plan avec des composants de réaction scalaire $s$ $r_1, \dots, r_s$. Les trois équations d’équilibre forment le système linéaire $A\,\mathbf{r} = \mathbf{b}$, où la matrice $A$ est de taille $3 \times s$ et dépend uniquement des emplacements et directions des appuis et le vecteur $\mathbf{b}$ dépend uniquement des charges.

- Si $s = 3$ et $\det A \neq 0$, il existe un ensemble unique de réactions pour chaque charge. La structure est **à déterminer statiquement**.
- Si $\operatorname{rang} A < 3$, certains systèmes de charge n’ont pas de solution. La structure est **instable** et n’est en équilibre que sous des charges particulières.
- Si $s > 3$ et $\operatorname{rang} A = 3$, les réactions existent pour chaque charge et dépendent des paramètres $s - 3$. La structure est *hyperstatique*, et la statique seule ne peut déterminer les réactions.

:::dimostrazione
Appliquer le théorème Rouché-Capelli. Si $s = 3$ et $\det A \neq 0$, alors $\operatorname{rang} A = 3 = \operatorname{rang}\,(A \mid \mathbf{b})$ pour chaque $\mathbf{b}$, il y a donc une solution unique car elle dépend des paramètres $3 - 3 = 0$. Si $\operatorname{rang} A < 3$, les colonnes de $A$ s’étendent sur un sous-espace approprié de $\mathbb{R}^3$. Pour un vecteur de charge $\mathbf{b}$ en dehors de ce sous-espace, $\operatorname{rang}\,(A \mid \mathbf{b}) > \operatorname{rang} A$, il n’y a donc pas de solution. Si $\operatorname{rang} A = 3$, la matrice augmentée, qui a trois lignes, a aussi le rang $3$. Ainsi, une solution existe pour chaque $\mathbf{b}$ et dépend des paramètres $s - 3$.
:::
::::

:::osservazione{#caso-labile titolo="Structure instable"}
La poutre $AB$ reposant sur deux rouleaux avec des directions de déplacement horizontales a deux réactions verticales, $V_A$ et $V_B$. La balance de force horizontale ne contient aucun inconnu et se réduit à la charge $\sum F_x = 0$. L’équilibre exige donc que la charge résultante soit verticale. Aucune réaction ne équilibre une force horizontale $H$ appliquée à la poutre, donc elle se déplace en translation. Dans le système $A\,\mathbf{r} = \mathbf{b}$, la ligne de $A$ correspondant à la balance de force horizontale est zéro, donc $\operatorname{rang} A < 3$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,carrello;B,carrello" forze="2 0,0,-1.5,F;B,1.5,0,H" quote="A,2 0,2 m;2 0,B,4 m" titolo="Poutre sur deux rouleaux : aucune réaction d’appui ne équilibre la force horizontale $H$"}
:::

:::osservazione{#caso-iperstatico titolo="Structure hyperstatique"}
La poutre $AB$ de longueur $4\,\mathrm{m}$, fixé à $A$ et soutenu sur un rouleau à $B$, porte une force verticale de la portée moyenne $F = 10\,\mathrm{kN}$ et a quatre réactions inconnues. Les équations d’équilibre sont
$$
\begin{cases}
H_A = 0 \\[4pt]
V_A + V_B - 10 = 0 \\[4pt]
M_A + 4\,V_B - 10 \cdot 2 = 0
\end{cases}
$$
et pour tout $V_B$ choisi, ils donnent $V_A = 10 - V_B$ et $M_A = 20 - 4\,V_B$. La valeur réelle de $V_B$ dépend de la déformation de la poutre et est calculée en mécanique des matériaux. La relation entre le nombre et la disposition des liaisons et l’instabilité structurelle est examinée dans le chapitre sur les liaisons et l’analyse cinématique.
:::
