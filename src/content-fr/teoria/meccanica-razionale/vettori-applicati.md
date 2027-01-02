---
titolo: "Vecteurs liés, moments et systèmes de forces"
sommario: "Calculer le moment d’un vecteur lié par rapport à un point ou à un axe, déterminer l’invariant scalaire et réduire un système à son axe central. Appliquer le théorème de Varignon, trouver le centre d’un système de vecteurs parallèles et étudier les charges réparties sur une tige."
---

## Vecteurs liés et moment par rapport à un point

:::definizione{#vettore-applicato titolo="Vecteur lié et droite d’action"}
Une force exercée sur un corps est définie par son intensité, sa direction, son sens et son point d’application sur le corps. On la représente donc par un couple $(P, \vec{v})$ formé d’un point $P$ de l’espace et d’un vecteur $\vec{v}$. Ce couple est appelé **vecteur lié** et le point $P$ en est le **point d’application**. La **droite d’action** de $(P, \vec{v})$, pour $\vec{v} \neq \vec{0}$, est la droite passant par $P$ et parallèle à $\vec{v}$.

Le repère fixe est $(O; x, y, z)$, de vecteurs unitaires $\hat{\imath}$, $\hat{\jmath}$ et $\hat{k}$. On écrit la position d’un point $P$ sous la forme d’une différence de points, $P - O$. Pour un problème plan, on travaille dans le plan $Oxy$. L’axe des $x$ est horizontal et orienté vers la droite, celui des $y$ vertical et orienté vers le haut et celui des $z$ sort du plan de la page. Un **système de vecteurs liés** est un ensemble fini $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$. Les forces, les réactions de liaison et les quantités de mouvement élémentaires des points d’un solide constituent des systèmes de vecteurs liés. Les résultats de ce chapitre s’appliquent donc à toute la mécanique analytique, de la statique des systèmes aux équations fondamentales de la dynamique.
:::

:::richiamo{titolo="Produit vectoriel et produit mixte"}
Le produit vectoriel $\vec{u} \wedge \vec{w}$ de deux vecteurs formant un angle $\varphi$ est orthogonal à ces deux vecteurs. Sa norme vaut $|\vec{u}|\,|\vec{w}|\sin\varphi$ et son sens est donné par la règle de la main droite. Il est nul si et seulement si les deux vecteurs sont colinéaires. Il vérifie $\vec{w} \wedge \vec{u} = -\,\vec{u} \wedge \vec{w}$ et est distributif par rapport à l’addition. Le produit mixte $\vec{u} \wedge \vec{w} \cdot \vec{t}$ est nul si et seulement si les trois vecteurs sont coplanaires, en particulier si deux d’entre eux sont colinéaires. On dispose également de l’identité du double produit vectoriel,
$$
\vec{u} \wedge (\vec{w} \wedge \vec{t}) = (\vec{u} \cdot \vec{t})\,\vec{w} - (\vec{u} \cdot \vec{w})\,\vec{t} .
$$
Voir le sujet sur les vecteurs dans l’espace en Algèbre linéaire.
:::

:::definizione{#momento-polare titolo="Moment par rapport à un point"}
Le moment mesure la tendance d’un vecteur lié à produire une rotation autour d’un point. Soit $(P, \vec{v})$ un vecteur lié et soit $O$ un point, appelé le **pôle**. Le **moment** de $(P, \vec{v})$ autour de $O$ est le vecteur
$$
\vec{M}_O = (P - O) \wedge \vec{v} .
$$
Pour une force mesurée en $\mathrm{N}$ et une longueur en $\mathrm{m}$, le moment est mesuré en $\mathrm{N\,m}$. Dans le plan $Oxy$, le moment est parallèle à $\hat{k}$, donc il réduit au nombre $M_O$ défini par $\vec{M}_O = M_O\,\hat{k}$, et du produit vectoriel dans les composants on obtient
$$
M_O = (x_P - x_O)\,v_y - (y_P - y_O)\,v_x .
$$
Le nombre $M_O$ est positif lorsque le vecteur a tendance à produire une rotation dans le sens antihoraire autour de $O$. Pour $P - O = a\,(2\hat{\imath} + \hat{\jmath})$ et $\vec{v} = v\,(\hat{\imath} - \hat{\jmath})$, on obtient $M_O = a v\,[2 \cdot (-1) - 1 \cdot 1] = -3\,a v$, donc la rotation tend à être dans le sens horaire.
:::

::::teorema{#momento-e-braccio titolo="Moment et bras de levier"}
Soit $(P, \vec{v})$ soit un vecteur lié avec $\vec{v} \neq \vec{0}$ et que $b$ soit la distance du pôle $O$ de la ligne d’action, appelée **bras**. Alors
$$
|\vec{M}_O| = |\vec{v}|\,b ,
$$
et le moment reste le même si le point d’application est déplacé vers un autre point de la ligne d’action. En particulier $\vec{M}_O = \vec{0}$ si et seulement si la ligne d’action passe par $O$. Le théorème sert à calculer le moment sans composantes, en mesurant le bras sur le dessin, et à reconnaître à la fois les vecteurs dont le moment autour du pôle choisi disparaît. Pour le vecteur lié de la définition du moment on a $|\vec{v}| = v\sqrt{2}$, donc
$$
b = \frac{3\,a v}{v\sqrt{2}} = \frac{3\sqrt{2}}{2}\,a .
$$

::struttura{nodi="O,0,0;P,4,2;H,3,3" forze="5.2 0.8,1.2,-1.2,v" tratteggi="2.5,3.5 5.5,0.5;0,0 3,3" etichette="1.2,1.85,b" punti="0,0;4,2;3,3" titolo="Le bras $b$ est la distance du pôle $O$ par rapport à la ligne d’action de $\vec{v}$, mesurée le long de la perpendiculaire $OH$"}

:::dimostrazione
Soit $H$ soit le pied de la perpendiculaire tirée de $O$ à la ligne d’action, de sorte que $|H - O| = b$. Le vecteur $P - H$ est parallèle à $\vec{v}$, donc $(P - H) \wedge \vec{v} = \vec{0}$ et par la propriété distributive
$$
\vec{M}_O = \big[ (H - O) + (P - H) \big] \wedge \vec{v} = (H - O) \wedge \vec{v} .
$$
Les vecteurs $H - O$ et $\vec{v}$ sont orthogonaux, d’où la norme de leur produit vectoriel égale $b\,|\vec{v}|$. La dernière expression dépend du point d’application uniquement par la ligne d’action, qui détermine $H$ ; donc tous les points de la ligne d’action donnent le même moment. Enfin, puisque $|\vec{v}| \neq 0$, le produit $b\,|\vec{v}|$ disparaît si et seulement si $b = 0$, c’est-à-dire si et seulement si $O$ appartient à la ligne d’action.
:::
::::

## Moment par rapport à un axe

:::definizione{#momento-assiale titolo="Moment axial"}
Dans les problèmes avec un axe fixe de rotation, seul la composante du moment le long de cet axe est intéressant. Soit $r$ soit une droite orientée, que $\hat{u}$ soit son vecteur unitaire et que $A$ soit un point de $r$. Le **moment axial** du vecteur $(P, \vec{v})$ appliqué à propos de $r$ est le nombre
$$
M_r = \hat{u} \cdot \vec{M}_A = \hat{u} \cdot (P - A) \wedge \vec{v} ,
$$
c’est-à-dire la composante le long de $\hat{u}$ du moment calculé à environ un point de l’axe. Le moment axial autour de l’axe $z$ coïncide donc avec le troisième composant de $\vec{M}_O$. Pour $P - O = a\,(\hat{\imath} + \hat{\jmath})$ et $\vec{v} = F\,(2\hat{\imath} - \hat{\jmath} + 2\hat{k})$, on obtient $\vec{M}_O = a F\,(2\hat{\imath} - 2\hat{\jmath} - 3\hat{k})$, donc $M_z = -3\,a F$. Le moment axial est la quantité apparaissant dans l’équation du mouvement d’un solide indéformable avec un axe fixe, traité dans le sujet sur la dynamique du solide indéformable.

::struttura{frecce="0,0,-1.0,-0.72,x;0,0,2,0,y;0,0,0,2,z" punti="-0.7,-0.504,P" tratteggi="0,0 -0.7,-0.504" forze="0.5 -0.504,1.2,0,v" reazioni="0 1.8,0,1.2,M_O" etichette="0.14,-0.32,O" riferimento=0 titolo="Le vecteur $\vec{v} = v\,\hat{\jmath}$ appliqué à $P - O = a\,\hat{\imath}$ a un moment $\vec{M}_O = a v\,\hat{k}$, donc un moment axial $M_z = a v$"}

:::

::::teorema{#momento-assiale-indipendente titolo="Indépendance du moment axial par rapport au point choisi sur l’axe"}
Le moment axial $M_r$ ne dépend pas du point $A$ choisi sur l’axe $r$. La définition est donc bien posée, et dans les calculs on prend comme pôle le point de l’axe qui rend le calcul le plus court, par exemple le pied de la perpendiculaire tiré de $P$.

:::dimostrazione
Soient $A$ et $A'$ soient deux points de $r$. De la décomposition $P - A' = (P - A) + (A - A')$ et de la propriété distributive du produit vectoriel, il s’ensuit que
$$
\vec{M}_{A'} = \vec{M}_A + (A - A') \wedge \vec{v} ,
$$
et prendre le produit scalaire avec $\hat{u}$ on obtient
$$
\hat{u} \cdot \vec{M}_{A'} = \hat{u} \cdot \vec{M}_A + \hat{u} \wedge (A - A') \cdot \vec{v} .
$$
Le vecteur $A - A'$ est parallèle à $\hat{u}$, puisque $A$ et $A'$ appartiennent tous deux à $r$ ; par conséquent, le produit scalaire triple du côté droit disparaît et les deux moments axiaux coïncident.
:::
::::

:::attenzione
Un moment axial en perte de vitesse ne donne aucune information sur le moment par rapport aux points de l’axe. Pour le vecteur $(P, \vec{v})$ appliqué avec $P - O = a\,(\hat{\imath} + \hat{\jmath} + \hat{k})$ et $\vec{v} = F\,(\hat{\imath} - \hat{\jmath})$, on obtient $\vec{M}_O = a F\,(\hat{\imath} + \hat{\jmath} - 2\hat{k})$, qui diffère du vecteur nul, alors que le moment axial autour de la droite à travers $O$ avec le vecteur unitaire $\hat{u} = \dfrac{\hat{\imath} + \hat{\jmath} + \hat{k}}{\sqrt{3}}$ est égal à
$$
M_r = \frac{a F\,(1 + 1 - 2)}{\sqrt{3}} = 0 .
$$
Le moment axial disparaît parce que la ligne d’action et l’axe sont coplanaires, puisque $P$ appartient à l’axe.
:::

## Résultante, moment résultant et invariant scalaire

:::definizione{#risultante-momento-risultante titolo="Résultante et moment résultant"}
Vu le système des vecteurs liés $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$, la **résultante** est la somme des vecteurs et le **moment résultant** sur le pôle $O$ est la somme des moments :
$$
\vec{R} = \sum_{i=1}^{n} \vec{v}_i ,
\qquad
\vec{M}_O = \sum_{i=1}^{n} (P_i - O) \wedge \vec{v}_i .
$$
Le résultat est un vecteur libre, car il dépend uniquement des vecteurs $\vec{v}_i$ et non des points d’application ; le moment résultant, d’autre part, dépend du pôle. Ces deux quantités sont les seules qui apparaissent dans les équations fondamentales de statique et de dynamique, donc deux systèmes ayant les mêmes $\vec{R}$ et $\vec{M}_O$ produisent les mêmes effets sur un solide indéformable.
:::

::::teorema{#cambiamento-di-polo titolo="Formule de changement de pôle"}
Pour chaque paire de pôles $O$ et $O'$ on a
$$
\vec{M}_{O'} = \vec{M}_O + (O - O') \wedge \vec{R} .
$$
Une fois que $\vec{R}$ et le moment d’un pôle sont connus, le moment d’un pôle est donc obtenu avec un seul produit vectoriel, sans répéter la somme sur tous les vecteurs du système. Si $\vec{R} = \vec{0}$, le moment résultant est le même pour tous les pôles.

:::dimostrazione
Pour chaque indice $i$ on a $P_i - O' = (P_i - O) + (O - O')$. Il ressort de la propriété distributive du produit vectoriel que
$$
\begin{aligned}
\vec{M}_{O'} &= \sum_{i=1}^{n} \big[ (P_i - O) + (O - O') \big] \wedge \vec{v}_i \\[6pt]
&= \sum_{i=1}^{n} (P_i - O) \wedge \vec{v}_i + (O - O') \wedge \sum_{i=1}^{n} \vec{v}_i \\[6pt]
&= \vec{M}_O + (O - O') \wedge \vec{R} .
\end{aligned}
$$
:::
::::

::::teorema{#invariante-scalare titolo="Invariant scalaire"}
Le numéro
$$
I = \vec{R} \cdot \vec{M}_O
$$
ne dépend pas du pôle $O$ et est appelé le **Invariant scalaire** du système, ou invariant trinôme. L’invariant sert à reconnaître immédiatement si un système peut être réduit à un seul vecteur lié, puisque la réduction est possible, lorsque $\vec{R} \neq \vec{0}$, si et seulement si $I = 0$.

:::dimostrazione
De la formule de changement de pôle, il s’ensuit que
$$
\vec{R} \cdot \vec{M}_{O'} = \vec{R} \cdot \vec{M}_O + \vec{R} \cdot (O - O') \wedge \vec{R} .
$$
Le triple produit scalaire du côté droit contient le vecteur $\vec{R}$ deux fois, donc il disparaît ; donc $\vec{R} \cdot \vec{M}_{O'} = \vec{R} \cdot \vec{M}_O$.
:::
::::

:::osservazione{#invariante-sistemi-piani titolo="Systèmes plans et systèmes de vecteurs parallèles"}
Si tous les points $P_i$ appartiennent au plan $Oxy$ et que tous les vecteurs $\vec{v}_i$ sont parallèles à ce plan, alors $\vec{R}$ est parallèle au plan et $\vec{M}_O$ est parallèle à $\hat{k}$, donc $I = 0$. Il en va de même pour un système de vecteurs tous parallèles à un vecteur $\hat{u}$ unitaire : le résultat est parallèle à $\hat{u}$ et chaque moment $(P_i - O) \wedge \vec{v}_i$ est orthogonal à $\hat{u}$, donc $\vec{M}_O$ est orthogonal à $\hat{u}$ ainsi que le produit scalaire $\vec{R} \cdot \vec{M}_O$ disparaît. Dans les deux cas, si $\vec{R} \neq \vec{0}$, le système est équivalent à un seul vecteur lié.
:::

## Couples

:::definizione{#coppia titolo="Couple de vecteurs liés"}
Un **couple** est un système formé de deux vecteurs liés $(A, \vec{v})$ et $(B, -\vec{v})$ avec $\vec{v} \neq \vec{0}$ et des droites d’action parallèles distinctes ; la distance $d$ entre les deux droites est le **bras du couple**. Le résultat d’un couple disparaît, donc un couple tend à produire une rotation sans produire une translation. Dans une structure ou dans un système mécanique, un couple ponctuel appliqué est indiqué par son seul moment $\mathcal{M}$.
:::

::::teorema{#momento-di-una-coppia titolo="Moment d’un couple"}
Le moment d’un couple est le même pour chaque pôle et égal
$$
\vec{M} = (A - B) \wedge \vec{v} ,
$$
avec norme $|\vec{v}|\,d$ et direction orthogonale au plan des deux droites d’action. Un couple est donc complètement déterminé par son moment, et deux couples avec le même moment sont équivalents, quels que soient leurs bras et leur norme. Dans un dessin, un couple est représenté par une flèche incurvée, positive dans le sens antihoraire lorsque le moment est parallèle à $\hat{k}$ et a la même orientation.

::struttura{nodi="A,0,0;B,2,0" forze="A,0,-1,v;B,0,1,v" coppie="1 0.6,1,ℳ" quote="A,B,d,1.4" tratteggi="0,-1.2 0,1.4;2,-1.2 2,1.4" punti="0,0;2,0" titolo="Couple avec bras $d$ : le résultat disparaît et le moment est égal à $|\vec{v}|\,d$ pour chaque pôle"}

:::dimostrazione
Le résultat du couple est $\vec{v} - \vec{v} = \vec{0}$, donc par le changement de formule de pôle le moment résultant est le même pour chaque pôle. Il est ensuite calculé sur $B$ : le vecteur lié sur $B$ a un moment zéro sur $B$, alors que $(A, \vec{v})$ a un moment $(A - B) \wedge \vec{v}$. Par le théorème au moment et au bras la norme de ce moment est le produit de $|\vec{v}|$ par la distance de $B$ de la ligne d’action de $(A, \vec{v})$, c’est-à-dire $|\vec{v}|\,d$. Sa direction est orthogonale à $A - B$ et à $\vec{v}$, donc vers le plan contenant les deux droites d’action.
:::
::::

## Systèmes équivalents, transfert et réduction

:::definizione{#sistemi-equivalenti titolo="Systèmes équivalents"}
Deux systèmes de vecteurs liés sont **équivalent** s’ils ont le même résultat et le même moment résultant sur un pôle $O$ :
$$
\begin{cases}
\vec{R}' = \vec{R} \\[4pt]
\vec{M}'_O = \vec{M}_O
\end{cases}
$$
Un système équivalent au système vide, c’est-à-dire avec $\vec{R} = \vec{0}$ et $\vec{M}_O = \vec{0}$, est dit être **équilibré**. Comme les équations fondamentales ne contiennent les forces que par $\vec{R}$ et $\vec{M}_O$, deux systèmes équivalents produisent sur le même solide indéformable les mêmes réactions de liaison et le même mouvement ; un système compliqué peut donc être remplacé par un système équivalent plus simple.
:::

:::teorema{#equivalenza-ogni-polo titolo="Équivalence en tout point"}
Si deux systèmes ont le même résultat et le même moment de résultat sur un pôle $O$, alors ils ont le même moment de résultat sur tous les autres pôles $O'$. L’équivalence peut donc être vérifiée avec le pôle le plus pratique, par exemple au point d’application d’un des vecteurs. Le résultat suit en appliquant la formule de changement de pôle aux deux systèmes et en remplaçant les parités $\vec{R}' = \vec{R}$ et $\vec{M}'_O = \vec{M}_O$.
:::

::::teorema{#trasporto titolo="Glissement et transfert d’un vecteur lié"}
Soit $(P, \vec{v})$ un vecteur lié.

- Glissement : pour chaque point $P'$ de la ligne d’action, le système formé par $(P', \vec{v})$ est équivalent à celui formé par $(P, \vec{v})$.
- Transfert : pour chaque point $Q$, le système formé par $(P, \vec{v})$ est équivalent au système formé par $(Q, \vec{v})$ et par le couple de moment
$$
\mathcal{\vec{M}}_t = (P - Q) \wedge \vec{v} ,
$$
qui est le moment de $(P, \vec{v})$ sur le point d’arrivée $Q$.

Le transfert sert à amener tous les vecteurs d’un système à un seul et même point, choisi une fois pour toutes, et ainsi obtenir un système équivalent formé par un seul vecteur lié et un seul couple.

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="P,0,-1.2,v" quote="Q,P,ℓ" titolo="Le vecteur $\vec{v}$ appliqué à $P$"}

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="Q,0,-1.2,v" coppie="Q,-1,ℳ_t" quote="Q,P,ℓ" titolo="Le système équivalent à $Q$ : le même vecteur et le couple de transfert de moment $-\ell\,|\vec{v}|\,\hat{k}$"}

:::dimostrazione
Dans les deux cas, le résultat est $\vec{v}$. Dans le glissement le moment autour de chaque pôle reste le même, par le théorème sur le moment et le bras. Dans le transfert, les moments autour de $Q$ sont comparés : le système initial a le moment $(P - Q) \wedge \vec{v}$, alors que dans le système final le vecteur lié à $Q$ a le moment zéro environ $Q$ et le couple a le moment $\mathcal{\vec{M}}_t = (P - Q) \wedge \vec{v}$ environ chaque pôle. Les deux systèmes ont donc le même résultat et le même moment autour de $Q$, donc ils sont équivalents.
:::
::::

::::teorema{#riduzione titolo="Réduction d’un système de vecteurs liés"}
Chaque système de vecteurs liés avec $\vec{R}$ et moment résultant $\vec{M}_O$ est équivalent au système formé par le seul vecteur lié $(O, \vec{R})$ et par un couple de moment $\vec{M}_O$. Quatre cas se produisent.

- $\vec{R} = \vec{0}$ et $\vec{M}_O = \vec{0}$ : le système est équilibré.
- $\vec{R} = \vec{0}$ et $\vec{M}_O \neq \vec{0}$ : le système est équivalent à un couple de moment $\vec{M}_O$.
- $\vec{R} \neq \vec{0}$ et $I = 0$ : le système est équivalent à un seul vecteur lié, avec le vecteur $\vec{R}$, appliqué à un point de l’axe central.
- $\vec{R} \neq \vec{0}$ et $I \neq 0$ : le système est équivalent à un vecteur lié avec le vecteur $\vec{R}$ et à un couple dont le moment est parallèle à $\vec{R}$.

:::dimostrazione
Chaque vecteur $(P_i, \vec{v}_i)$ est transféré à $O$. Par le théorème sur le transfert on obtient le système formé par les vecteurs $(O, \vec{v}_i)$ et par les couples de moment $(P_i - O) \wedge \vec{v}_i$. Les vecteurs liés au même point $O$ ajoutent à $(O, \vec{R})$ et les couples ajoutent à un couple de moment $\vec{M}_O$, puisque le moment résultant et le moment résultant sont additifs. Les deux premiers cas découlent des définitions de système équilibré et de couple. Les deux autres suivent les propriétés de l’axe central.
:::
::::

## Axe central

:::definizione{#asse-centrale titolo="Axe central"}
Considérer un système de vecteurs liés avec $\vec{R} \neq \vec{0}$. L’**axe central** est l’ensemble des points $Q$ sur lesquels le moment résultant est parallèle au résultat :
$$
\vec{M}_Q \wedge \vec{R} = \vec{0} .
$$
L’axe central détermine les pôles sur lesquels la réduction du système est la plus simple possible, et dans le cas $I = 0$, c’est la ligne d’action du vecteur unique équivalent au système.
:::

::::teorema{#equazione-asse-centrale titolo="Équation de l’axe central et minimum du moment"}
Considérer un système avec le résultat $\vec{R} \neq \vec{0}$, le moment résultant $\vec{M}_O$ et l’invariant $I$. L’axe central est la droite parallèle à $\vec{R}$ de l’équation.
$$
Q - O = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2} + \lambda\,\vec{R} ,
\qquad \lambda \in \mathbb{R} ,
$$
et pour chaque point $Q$ de l’axe central, on a
$$
\vec{M}_Q = \frac{I}{|\vec{R}|^2}\,\vec{R} ,
\qquad
|\vec{M}_Q| = \frac{|I|}{|\vec{R}|} .
$$
Le moment qui en résulte autour des points de l’axe central a une norme minimale parmi tous les pôles. En particulier, si $I = 0$ le moment autour des points de l’axe central disparaît, le système est donc équivalent au vecteur $(Q, \vec{R})$ appliqué unique avec $Q$ sur l’axe central.

:::dimostrazione
Définit $\vec{r} = Q - O$. Par le changement de formule de pôle on a $\vec{M}_Q = \vec{M}_O + \vec{R} \wedge \vec{r}$. Choix
$$
\vec{r} = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2}
$$
et l’application de l’identité vectorielle triple produit obtenu
$$
\vec{R} \wedge \vec{r} = \frac{\vec{R} \wedge (\vec{R} \wedge \vec{M}_O)}{|\vec{R}|^2} = \frac{(\vec{R} \cdot \vec{M}_O)\,\vec{R} - |\vec{R}|^2\,\vec{M}_O}{|\vec{R}|^2} = \frac{I}{|\vec{R}|^2}\,\vec{R} - \vec{M}_O ,
$$
donc $\vec{M}_Q = \dfrac{I}{|\vec{R}|^2}\,\vec{R}$, qui est parallèle à $\vec{R}$. Ajouter à $\vec{r}$ un vecteur $\lambda\,\vec{R}$ ne change pas $\vec{M}_Q$, puisque $\vec{R} \wedge \lambda\,\vec{R} = \vec{0}$ ; par conséquent, tous les points de la droite indiquée appartiennent à l’axe central. Inversement, si $\vec{M}_{Q'}$ est parallèle à $\vec{R}$, à partir de l’invariance de $I$, il s’ensuit que $\vec{M}_{Q'} = \dfrac{I}{|\vec{R}|^2}\,\vec{R} = \vec{M}_Q$, donc $\vec{R} \wedge (Q - Q') = \vec{0}$ et $Q'$ se trouvent sur la droite passant par $Q$ parallèle à $\vec{R}$. Quant à la minimalité, prenez un pôle arbitraire $Q'$ et écrivez $\vec{M}_{Q'} = \vec{M}_Q + \vec{R} \wedge (Q - Q')$ : le second terme de la somme est orthogonal à $\vec{R}$ et le premier est parallèle à $\vec{R}$, donc
$$
|\vec{M}_{Q'}|^2 = |\vec{M}_Q|^2 + |\vec{R} \wedge (Q - Q')|^2 \geq |\vec{M}_Q|^2 .
$$
:::
::::

:::esempio{titolo="Deux vecteurs de supports non coplanaires"}
Soit $(P_1, \vec{v}_1)$ avec $P_1 = O$ et $\vec{v}_1 = v\,\hat{\imath}$, et $(P_2, \vec{v}_2)$ avec $P_2 - O = h\,\hat{k}$ et $\vec{v}_2 = v\,\hat{\jmath}$. Les deux droites d’action sont biaisées. On obtient
$$
\vec{R} = v\,(\hat{\imath} + \hat{\jmath}) ,
\qquad
\vec{M}_O = h\,\hat{k} \wedge v\,\hat{\jmath} = -\,h v\,\hat{\imath} ,
\qquad
I = -\,h v^2 \neq 0 ,
$$
Par conséquent, le système n’est pas équivalent à un seul vecteur lié. L’axe central passe par le point
$$
Q - O = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2} = \frac{v\,(\hat{\imath} + \hat{\jmath}) \wedge (-\,h v\,\hat{\imath})}{2 v^2} = \frac{h}{2}\,\hat{k}
$$
et est parallèle à $\hat{\imath} + \hat{\jmath}$ ; le moment minimal est égal
$$
\vec{M}_Q = \frac{I}{|\vec{R}|^2}\,\vec{R} = -\,\frac{h v}{2}\,(\hat{\imath} + \hat{\jmath}) ,
\qquad
|\vec{M}_Q| = \frac{\sqrt{2}}{2}\,h v .
$$

::struttura{frecce="0,0,-1,-0.72,x;0,0,2,0,y;0,0,0,2,z" forze="-0.6 -0.432,-0.6,-0.432,v_1;1.2 1.6,1.2,0,v_2" tratteggi="-0.8,1.376 1.2,-0.064" punti="0,0;0,1.6;0,0.8,Q,centre" etichette="0.16,-0.32,O;0.18,1.42,P_2;0.95,-0.5,axe central" riferimento=0 titolo="Les deux vecteurs de broche et l’axe central, parallèles à $\vec{R}$ et passant par $Q$ avec $Q - O = \dfrac{h}{2}\,\hat{k}$"}

:::

## Vecteurs concourants et systèmes plans

::::teorema{#teorema-di-varignon titolo="Le théorème de Varignon"}
Soit les vecteurs $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$ appliqués dont les droites d’action passent toutes par un seul et même point $K$, et soit $\vec{R} \neq \vec{0}$ en être le résultat. Puis pour chaque pôle $O$
$$
\vec{M}_O = (K - O) \wedge \vec{R} ,
$$
qui est le moment résultant coïncide avec le moment du résultat appliqué à $K$, et le système est équivalent au vecteur $(K, \vec{R})$ appliqué unique. Il s’ensuit que $I = 0$, et l’axe central est la droite passant par $K$ parallèle à $\vec{R}$. Le cas le plus utilisé est de loin celui d’un seul vecteur décomposé en ses composantes, appliqué au même point, et puis le moment du vecteur est la somme des moments des composantes, chacun calculé avec son propre bras.

:::dimostrazione
En glissant, chaque vecteur $(P_i, \vec{v}_i)$ est amené au point $K$ de sa propre ligne d’action sans changement de moment, donc $(P_i - O) \wedge \vec{v}_i = (K - O) \wedge \vec{v}_i$. En somme, $i$ et en utilisant la propriété distributive obtenue
$$
\vec{M}_O = \sum_{i=1}^{n} (K - O) \wedge \vec{v}_i = (K - O) \wedge \vec{R} .
$$
Le moment autour de $K$ est donc zéro et le système est équivalent à $(K, \vec{R})$. Enfin $I = \vec{R} \cdot (K - O) \wedge \vec{R} = 0$, parce que le produit triple scalaire contient $\vec{R}$ deux fois.
:::
::::

:::teorema{#retta-d-azione-risultante titolo="Ligne d’action du résultat d’un système planaire"}
Considérer un système planaire, avec tous les points et tous les vecteurs dans le plan $Oxy$, et soit $\vec{R} = (R_x, R_y) \neq \vec{0}$. Comme $I = 0$, le système est équivalent au vecteur $\vec{R}$ unique appliqué à un point arbitraire de la droite
$$
x\,R_y - y\,R_x = M_O ,
$$
appelé la **ligne d’action du résultat**, parallèle à $\vec{R}$ et dont la distance de $O$ est $\dfrac{|M_O|}{|\vec{R}|}$. L’équation est obtenue en exigeant que le moment environ $O$ de $\vec{R}$ appliqué à $(x, y)$ soit égal à $M_O$. Pour les charges verticales, avec $R_x = 0$ et $R_y \neq 0$, la ligne d’action est la ligne verticale de abscisse $x = \dfrac{M_O}{R_y}$.
:::

:::esempio{titolo="Trois vecteurs sur une plaque"}
Sur une plaque rectangulaire, agir $\vec{v}_1 = F\,\hat{\imath}$ à $O$, $\vec{v}_2 = -2F\,\hat{\jmath}$ aux points des coordonnées $(2a, 0)$ et $\vec{v}_3 = F\,(-\hat{\imath} + \hat{\jmath})$ au point des coordonnées $(2a, a)$. On obtient
$$
\vec{R} = -F\,\hat{\jmath} ,
\qquad
M_O = 2a \cdot (-2F) + \big[ 2a \cdot F - a \cdot (-F) \big] = -\,a F ,
$$
donc la ligne d’action du résultat a l’équation $-x F = -\,a F$, c’est-à-dire $x = a$. Le système est équivalent au vecteur $-F\,\hat{\jmath}$ unique appliqué à un point de la droite verticale de l’abscisse $a$, et à ce point le moment résultant disparaît.

::struttura{poligoni="0,0 2,0 2,1 0,1" nodi="O,0,0;B,2,0;C,2,1" forze="O,1.1,0,v_1;B,0,-1.1,v_2;C,-0.78,0.78,v_3" reazioni="1 -1.5,0,-1,R" tratteggi="1,-1.7 1,1.5" punti="1,0" quote="O,B,2a,-2" titolo="Les trois vecteurs et, dans la deuxième couleur, le résultat sur la ligne d’action d’abscisse $x = a$"}

:::

## Systèmes de vecteurs parallèles et leur centre

::::teorema{#centro-vettori-paralleli titolo="Centre d’un système de vecteurs parallèles"}
Soit $\vec{v}_i = c_i\,\hat{u}$ soit des vecteurs parallèles au vecteur $\hat{u}$ appliqué aux points $P_i$, où chaque $c_i$ est un numéro signé. Si $\displaystyle\sum_i c_i \neq 0$, le système est équivalent au vecteur $\vec{R} = \Big( \sum_i c_i \Big)\,\hat{u}$ unique appliqué au **centre du système**, le point $C$ défini par
$$
C - O = \frac{\displaystyle\sum_{i=1}^{n} c_i\,(P_i - O)}{\displaystyle\sum_{i=1}^{n} c_i} .
$$
Le point $C$ dépend des coefficients $c_i$ et des points d’application, et ne dépend pas du vecteur $\hat{u}$ : si tous les vecteurs tournent par le même angle autour de leurs points d’application respectifs, la ligne d’action du résultat tourne autour de $C$. Avec le même calcul, appliqué aux poids des parties d’un corps, on obtient le centre de masse, traité dans le sujet sur la géométrie de masse.

::struttura{tratteggi="0,0 4,0 4,2 0,2 0,0" punti="0,0;4,0;4,2;0,2;2,1.4,C,centre" forze="0 0.6,0,0.6,;4 1.2,0,1.2,;4 3.8,0,1.8,;0 4.4,0,2.4," reazioni="2 3.6,0,2.2," quote="0 0,4 0,4a;4 0,4 2,2a,1.4" etichette="0.2,0.62,F;4.2,1.22,2F;4.2,3.82,3F;0.2,4.42,4F;2.2,3.5,R;-0.45,-0.3,P_1;4.2,-0.3,P_2;4.2,1.7,P_3;-0.45,1.7,P_4" titolo="Quatre vecteurs parallèles avec les coefficients $F$, $2F$, $3F$, $4F$ et le résultat appliqué au centre $C$ des coordonnées $\left( 2a, \dfrac{7a}{5} \right)$"}

:::dimostrazione
Le résultat est $\sum_i c_i\,\hat{u}$. Définissez $c = \sum_i c_i$ et indiquer par $C$ le point défini dans l’instruction, de sorte que $\sum_i c_i\,(P_i - O) = c\,(C - O)$. Par la propriété distributive du produit vectoriel le moment résultant environ $O$ est
$$
\begin{aligned}
\vec{M}_O &= \sum_{i=1}^{n} (P_i - O) \wedge c_i\,\hat{u} = \Big[ \sum_{i=1}^{n} c_i\,(P_i - O) \Big] \wedge \hat{u} \\[6pt]
&= c\,(C - O) \wedge \hat{u} = (C - O) \wedge c\,\hat{u} = (C - O) \wedge \vec{R} .
\end{aligned}
$$
Le vecteur $\vec{R}$ appliqué à $C$ a donc le même moment que le système environ $O$, en plus du même résultat, donc les deux systèmes sont équivalents. Le point $C$ est défini sans entrée de $\hat{u}$, donc il ne dépend pas de la direction commune des vecteurs.
:::
::::

:::osservazione{#proprieta-del-centro titolo="Propriétés du centre"}
Trois propriétés utilisées dans tous les calculs suivent de la formule pour le centre.

- Additif : si le système est divisé en deux groupes, avec les coefficients totaux $c'$ et $c''$ et les centres $C'$ et $C''$, alors le centre du système complet est le centre des deux vecteurs $c'\,\hat{u}$ à $C'$ et $c''\,\hat{u}$ à $C''$.
- Symétrie : si les points et les coefficients sont symétriques par rapport à un plan ou à une droite, le centre appartient à ce plan ou à cette droite.
- Composition : si tous les coefficients sont positifs, $C$ appartient à la plus petite série convexe contenant les points $P_i$ ; avec un coefficient négatif, le centre peut tomber en dehors de cette série. Pour $c_1 = F$ à $O$, $c_2 = -2F$ à $P_2 - O = a\,\hat{\imath}$ et $c_3 = \dfrac{3}{2}\,F$ à $P_3 - O = 3a\,\hat{\imath}$, le coefficient total est $\dfrac{F}{2}$ et le centre est le point d’abscisse $5a$, à l’extérieur du segment contenant les trois points d’application.
:::

## Charges réparties sur une tige

:::richiamo{titolo="Intégrale définie"}
Pour une fonction $f$ continue sur $[a, b]$, la $\displaystyle\int_a^b f(s)\,ds$ intégrale est la limite des sommes $\sum_k f(s_k)\,\Delta s_k$ puisque la largeur maximale des intervalles $\Delta s_k$ tend vers zéro, et si $F$ est un primitif de $f$, on a $\displaystyle\int_a^b f(s)\,ds = F(b) - F(a)$. Voir le sujet sur le calcul intégral dans l’analyse mathématique 1.
:::

:::definizione{#carico-distribuito titolo="Charge répartie sur une tige"}
Une **charge répartie** est une force qui s’étend en continu le long d’une tige. Soit $s$ soit la coordonnée mesurée à partir d’une extrémité de la tige et que $\hat{u}$ soit la direction commune des forces élémentaires. L’**intensité** de la charge est la fonction $q(s)$, force par unité de longueur mesurée en $\mathrm{N/m}$, telle que sur le segment de longueur $ds$, la force $q(s)\,\hat{u}\,ds$ agit. Le poids d’une tige homogène de masse volumique linéaire $\lambda$ est une charge uniforme de l’intensité $q = \lambda\,g$ dirigée vers le bas. Une charge répartie est un système de vecteurs liés en parallèle, et son centre est donc calculé comme celui d’un système de vecteurs parallèles, avec intégrales en lieu et place des sommes.
:::

::::teorema{#risultante-carico-distribuito titolo="Résultante d’une charge répartie"}
Soit $q$ une fonction continu, ou en continu, sur le segment $0 \leq s \leq \ell$ d’une tige droite, et laisser
$$
R = \int_0^\ell q(s)\,ds \neq 0 .
$$
Ensuite, la charge est équivalente à la force unique $R\,\hat{u}$ appliquée au point d’abscisse
$$
s_C = \frac{1}{R}\int_0^\ell s\,q(s)\,ds .
$$
Avec cette réduction, les charges réparties entrent dans les équations d’équilibre et les équations fondamentales comme forces concentrées. Si au lieu de $R = 0$, la charge est équivalente à un couple, du moment $\displaystyle - \hat{k}\int_0^\ell s\,q(s)\,ds$ pour une charge dirigée le long de $-\hat{\jmath}$ sur une tige parallèle à $\hat{\imath}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0,1.2,q_0" reazioni="4 1.35,0,-1.3,R" quote="A,4 0,s_C,0.9" riferimento=0 titolo="Charge triangulaire d’intensité $q(s) = q_0\,\dfrac{s}{\ell}$ : le résultat est égal à $\dfrac{q_0\,\ell}{2}$ et passe par le point d’abscisse $\dfrac{2\ell}{3}$"}

:::dimostrazione
L’intervalle $[0, \ell]$ est divisé en intervalles de largeur $\Delta s_k$ et la charge sur chaque intervalle est remplacée par la force $q(s_k)\,\hat{u}\,\Delta s_k$ appliquée à l’un de ses points, d’abscisse $s_k$. Un système de vecteurs parallèles est obtenu, donc par le théorème au centre d’un système de vecteurs parallèles son résultat égale $\big( \sum_k q(s_k)\,\Delta s_k \big)\,\hat{u}$ et est appliqué au point d’abscisse
$$
\frac{\sum_k s_k\,q(s_k)\,\Delta s_k}{\sum_k q(s_k)\,\Delta s_k} .
$$
Comme la largeur maximale des intervalles tend vers zéro, les deux sommes tendent à l’intégrale de l’énoncé, donc le résultat et son abscisse sont ceux indiqués. Si $R = 0$ le résultat disparaît, donc par le théorème de réduction, le système est équivalent à un couple de moment $\vec{M}_O = \displaystyle\int_0^\ell s\,\hat{\imath} \wedge \big( -q(s)\,\hat{\jmath} \big)\,ds$, qui est le moment indiqué.
:::
::::

:::esempio{titolo="Charges usuelles"}
Sur le segment $0 \leq s \leq \ell$, les valeurs suivantes sont obtenues.

- Charge uniforme $q(s) = q_0$ : $R = q_0\,\ell$ et $s_C = \dfrac{\ell}{2}$.
- Charge triangulaire $q(s) = q_0\,\dfrac{s}{\ell}$ : $R = \dfrac{q_0\,\ell}{2}$ et $s_C = \dfrac{2\ell}{3}$.
- Charge parabolique $q(s) = q_0\,\Big( 1 - \dfrac{s^2}{\ell^2} \Big)$ : $R = \dfrac{2\,q_0\,\ell}{3}$ et $s_C = \dfrac{3\ell}{8}$.

Pour la charge parabolique, par exemple,
$$
R = q_0 \int_0^\ell \Big( 1 - \frac{s^2}{\ell^2} \Big)\,ds = q_0\,\Big( \ell - \frac{\ell}{3} \Big) = \frac{2\,q_0\,\ell}{3} ,
\qquad
\int_0^\ell s\,q(s)\,ds = q_0\,\Big( \frac{\ell^2}{2} - \frac{\ell^2}{4} \Big) = \frac{q_0\,\ell^2}{4} ,
$$
et en divisant le deuxième résultat par le premier trouve $s_C = \dfrac{3\ell}{8}$.
:::

## Systèmes équilibrés

:::definizione{#sistema-equilibrato titolo="Système équilibré"}
Un système de vecteurs liés est **équilibré** si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
pour un pôle $O$, et donc, par le changement de formule du pôle, pour chaque pôle. Dans l’espace, les deux conditions vectorielles sont six équations scalaires, dans le plan trois. Un solide indéformable au repos reste en équilibre si et seulement si le système de toutes les forces agissant sur lui, y compris les réactions de liaison, est équilibré ; c’est le contenu des équations fondamentales de statique, traitées dans le sujet sur la statique des systèmes.
:::

:::teorema{#due-vettori-equilibrati titolo="Systèmes équilibrés de deux et de trois vecteurs"}
Deux vecteurs non nul appliqués forment un système équilibré si et seulement s’ils sont opposés et ont la même ligne d’action. Trois vecteurs non nul, non parallèles, appliqués ne forment un système équilibré que si les trois droites d’action sont coplanaires et passent par un seul et même point. La première proposition découle de la condition $\vec{R} = \vec{0}$, qui fait les deux vecteurs opposés, et du théorème au moment d’un couple, qui pour des droites d’action distinctes donnerait un moment non nul. La seconde est obtenue en choisissant comme pôle le point $K$ auquel deux des lignes d’action se rencontrent : les deux vecteurs correspondants ont un moment zéro autour de $K$, donc le troisième a un moment zéro et sa ligne d’action passe par $K$.
:::

:::osservazione{#equilibratura-con-un-vettore titolo="Équilibrer un système"}
Pour équilibrer un système avec $\vec{R}$ et $\vec{M}_O$ résultants, il est nécessaire d’ajouter un système avec $-\vec{R}$ et $-\vec{M}_O$ résultants, par exemple le vecteur $(O, -\vec{R})$ appliqué avec le couple de $-\vec{M}_O$ moment. Un seul vecteur lié $(Q, -\vec{R})$ suffit si et seulement si $\vec{M}_O = (Q - O) \wedge \vec{R}$, et cette condition nécessite $\vec{M}_O$ orthogonale à $\vec{R}$, c’est-à-dire $I = 0$ ; dans ce cas, $Q$ est un point de l’axe central. Un système avec $I \neq 0$ est donc équilibré par un vecteur lié et un couple, et le couple de moment minimum est celui du moment $-\dfrac{I}{|\vec{R}|^2}\,\vec{R}$, à ajouter à un vecteur lié à un point de l’axe central.
:::
