---
titolo: "Dynamique des systèmes, équations fondamentales et énergie"
sommario: "Établir les deux équations fondamentales de la dynamique d’un système de points matériels. Appliquer les théorèmes de König au moment cinétique et à l’énergie cinétique, puis étudier le théorème de l’énergie cinétique et les intégrales premières qui en découlent."
---

## Forces intérieures et extérieures

Un système mécanique se compose de plusieurs points matériels. On distingue deux catégories de forces selon le corps qui les exerce.

:::definizione{#forze-interne-ed-esterne titolo="Forces intérieures et extérieures"}
Soit $S$ un système de $N$ points matériels $P_1, \dots, P_N$ de masses $m_1, \dots, m_N$. La force $\vec{F}_i$ appliquée au point $P_i$ se décompose en la somme
$$
\vec{F}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)} ,
\qquad
\vec{F}_i^{(i)} = \sum_{j \neq i} \vec{F}_{ij} ,
$$
où $\vec{F}_{ij}$ est la force que le point $P_j$ du système exerce sur $P_i$. Les forces $\vec{F}_i^{(i)}$ sont les **forces internes**, exercées par les points du système les uns sur les autres ; la force $\vec{F}_i^{(e)}$ est la **force extérieure** appliquée à $P_i$, exercée par des corps qui n’appartiennent pas à $S$.

La distinction dépend du système considéré. Pour deux tiges articulées l’une à l’autre, la réaction que chaque tige exerce sur l’autre à l’articulation interne est une force interne au système des deux tiges et une force externe pour la seule tige prise seule. Les inconnues qui apparaissent dans les équations que l’on écrit dépendent de ce choix.
:::

::::teorema{#risultante-delle-forze-interne titolo="Le moment résultant et le résultat des forces internes"}
Supposons que les forces internes satisfont le principe d’action et de réaction sous la forme forte : pour chaque paire d’indices $i \neq j$ nous avons $\vec{F}_{ij} = -\,\vec{F}_{ji}$ et le vecteur $\vec{F}_{ij}$ est parallèle à $P_i - P_j$. Puis le moment résultant et le moment résultant des forces internes disparaissent :
$$
\vec{R}^{(i)} = \sum_{i=1}^{N} \vec{F}_i^{(i)} = \vec{0} ,
\qquad
\vec{M}_O^{(i)} = \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(i)} = \vec{0}
$$
pour chaque pôle $O$. Le théorème est la raison pour laquelle les équations fondamentales peuvent être écrites même lorsque les forces internes sont inconnues : les tensions des cordes, les réactions des articulations internes et les actions qui tiennent un solide indéformable ensemble n’apparaissent pas en elles.

::struttura{punti="0,0,P_i,pieno;4,1.5,P_j,pieno" tratteggi="-1.5,-0.56 5.5,2.06" forze="0 0,1.25,0.47,F_ij;4 1.5,-1.25,-0.47,F_ji" titolo="Les deux forces internes d’une paire ont la même ligne d’action, des grandeurs égales et des directions opposées, donc leur somme et leur moment sur chaque pôle disparaissent"}

:::dimostrazione
Les forces internes se complètent par paires. Pour chaque paire $\{i, j\}$ la somme des deux termes est $\vec{F}_{ij} + \vec{F}_{ji} = \vec{0}$, d’où la somme étendue à toutes les paires disparaît et $\vec{R}^{(i)} = \vec{0}$.

Pour les moments les termes sont à nouveau ajoutés en paires :
$$
(P_i - O) \wedge \vec{F}_{ij} + (P_j - O) \wedge \vec{F}_{ji}
= \big( (P_i - O) - (P_j - O) \big) \wedge \vec{F}_{ij}
= (P_i - P_j) \wedge \vec{F}_{ij} .
$$
Le vecteur $\vec{F}_{ij}$ est parallèle à $P_i - P_j$ par hypothèse, donc le produit vectoriel disparaît. Chaque paire donne une contribution qui disparaît, donc $\vec{M}_O^{(i)} = \vec{0}$.
:::
::::

## Quantité de mouvement et mouvement du centre de masse

:::definizione{#quantita-di-moto titolo="Quantité de mouvement d’un système"}
La **quantité de mouvement** du système $S$ est la somme des quantités de mouvement de ses points
$$
\vec{Q} = \sum_{i=1}^{N} m_i\,\vec{v}_i .
$$
Pour un système continu de masse $M$, la somme devient la $\vec{Q} = \displaystyle\int_S \vec{v}\,dm$ intégrale. La quantité de mouvement s’exprime en $\mathrm{kg\,m/s}$ et intervient dans la première équation fondamentale de la dynamique.
:::

::::teorema{#quantita-di-moto-e-centro-di-massa titolo="Quantité de mouvement et vitesse du centre de masse"}
Soit $M = \sum_i m_i$ soit la masse totale et que $G$ soit le centre de masse du système. Alors
$$
\vec{Q} = M\,\vec{v}_G .
$$
La quantité de mouvement d’un système arbitraire coïncide donc avec celui d’un seul point matériel de masse $M$ se déplaçant comme $G$. Pour une tige homogène de masse $m$ et de longueur $\ell$ tournant autour d’un de ses paramètres avec la vitesse angulaire $\dot{\vartheta}$, nous avons $v_G = \dfrac{\ell\,\dot{\vartheta}}{2}$, donc $Q = \dfrac{m\,\ell\,\dot{\vartheta}}{2}$.

::struttura{punti="0,0,m,pieno;4,0,2m,pieno;1,3,m,pieno;2.25,0.75,G,centre de masse" tratteggi="0,0 4,0;4,0 1,3;1,3 0,0" titolo="Le centre de masse $G$ de trois points de masses $m$, $2m$ et $m$ : la quantité de mouvement du système est $\vec{Q} = 4m\,\vec{v}_G$"}

:::dimostrazione
Le centre de masse est défini par la relation $M\,(G - O) = \sum_i m_i\,(P_i - O)$, avec $O$ un point fixe. Les masses sont constantes, donc la dérivée temporelle du côté gauche est $M\,\vec{v}_G$ et celle du côté droit est $\sum_i m_i\,\vec{v}_i = \vec{Q}$. La réclamation découle de l’égalité des deux produits dérivées.
:::
::::

::::teorema{#prima-equazione-cardinale titolo="Théorème de la quantité de mouvement"}
Pour chaque système de points matériels, nous avons
$$
\dot{\vec{Q}} = \vec{R}^{(e)} ,
$$
où $\vec{R}^{(e)}$ est le résultat des seules forces extérieures. Dans le plan, l’équation donne les deux équations scalaires sur les composants $x$ et $y$. Il est utilisé pour obtenir les réactions des liaisons externes lorsque le mouvement du centre de masse est connu, et pour obtenir le mouvement de $G$ lorsque les forces extérieures sont connues.

:::dimostrazione
On écrit l’équation de Newton pour chaque point, $m_i\,\vec{a}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)}$, et les sommes sur $i$ :
$$
\sum_i m_i\,\vec{a}_i = \vec{R}^{(e)} + \vec{R}^{(i)} .
$$
Le côté gauche est la dérivée de $\vec{Q} = \sum_i m_i \vec{v}_i$, puisque les masses sont constantes. Par le théorème sur le résultat des forces internes nous avons $\vec{R}^{(i)} = \vec{0}$, donc $\dot{\vec{Q}} = \vec{R}^{(e)}$.
:::
::::

:::teorema{#teorema-del-centro-di-massa titolo="Théorème du mouvement du centre de masse"}
Le centre de masse d’un système se déplace comme un point matériel de masse $M$ sur lequel agit le résultat des forces extérieures :
$$
M\,\vec{a}_G = \vec{R}^{(e)} .
$$
Le résultat découle de la première équation fondamentale et de l’égalité $\vec{Q} = M \vec{v}_G$, différenciée une fois par rapport au temps. Un corps jeté dans le vide, tournant de quelque manière que ce soit, a un centre de masse qui décrit une parabole, parce que la seule force extérieure est le poids $-Mg\,\hat{\jmath}$ et donc $\vec{a}_G = -g\,\hat{\jmath}$.
:::

::::teorema{#conservazione-della-quantita-di-moto titolo="Conservation de la quantité de mouvement"}
Si $\vec{R}^{(e)} = \vec{0}$ pendant le mouvement, alors $\vec{Q}$ est constant et le centre de masse déplace avec un mouvement rectiligne uniforme. Si seul le composant de $\vec{R}^{(e)}$ dans une direction fixe de $\vec{u}$ disparaît, seul le composant $\vec{Q} \cdot \vec{u}$ reste constant.

::struttura{poligoni="0,0 1.2,0 1.2,0.9 0,0.9;3.4,0 5.2,0 5.2,0.9 3.4,0.9" linee="-0.6,0 6,0;1.2,0.45 1.47,0.72 1.92,0.18 2.37,0.72 2.82,0.18 3.13,0.45 3.4,0.45" etichette="0.6,0.45,m;4.3,0.45,3m;2.3,1.15,k" titolo="Deux corps poussés par un ressort sur un plan horizontal lisse : la composante horizontale de $\vec{R}^{(e)}$ disparaît, donc $Q_x$ reste constante"}

:::dimostrazione
À partir de la première équation fondamentale, $\vec{R}^{(e)} = \vec{0}$ donne $\dot{\vec{Q}} = \vec{0}$, donc $\vec{Q}$ est constant ; à partir de l’égalité $\vec{Q} = M \vec{v}_G$, il s’ensuit que $\vec{v}_G$ est constant. Dans le second cas, on projette la première équation fondamentale sur $\vec{u}$, qui est un vecteur à unité fixe, et on obtient $\dfrac{d}{dt}\big( \vec{Q} \cdot \vec{u} \big) = \vec{R}^{(e)} \cdot \vec{u} = 0$.
:::
::::

:::esempio{titolo="Deux corps et un ressort sur un plan sans frottement"}
Deux masses de $m$ et $3m$ reposent sur un plan horizontal lisse et pressent sur un ressort comprimé ; le système commence par le repos. Les forces verticales externes, le poids et les réactions du plan, s’équilibrent mutuellement et dans la direction horizontale aucune force extérieure n’agit, donc $Q_x$ reste zéro. Lorsque le ressort atteint sa longueur de repos et que les corps se séparent, les deux vitesses $v$ et $u$ satisfont $m v - 3 m u = 0$, donc $u = \dfrac{v}{3}$ et le corps de plus grande masse s’éloignent avec une vitesse trois fois plus petite.
:::

## Moment cinétique et deuxième équation fondamentale de la dynamique

:::definizione{#momento-angolare titolo="Moment cinétique par rapport à un point"}
Le **moment cinétique** (ou le moment de la quantité de mouvement) du système $S$ autour du pôle $O$ est
$$
\vec{K}_O = \sum_{i=1}^{N} (P_i - O) \wedge m_i\,\vec{v}_i ,
$$
et pour un système continu $\vec{K}_O = \displaystyle\int_S (P - O) \wedge \vec{v}\,dm$. Pour un système plan dans le plan $Oxy$, le vecteur $\vec{K}_O$ est parallèle à $\hat{k}$, et son composant est positif lorsque le système tourne dans le sens inverse de l’$O$. Le moment cinétique est mesuré en $\mathrm{kg\,m^2/s}$.

::struttura{punti="0,0,,pieno;3,2,P_i,pieno" frecce="0,0,2.9,1.93;3,2,5.2,1.2" etichette="-0.3,-0.35,O;1.75,0.8,P_i − O;4.45,1.1,m_i v_i" titolo="Le moment cinétique résume les moments des vecteurs $m_i \vec{v}_i$ sur le pôle $O$"}
:::

::::teorema{#seconda-equazione-cardinale titolo="Théorème du moment cinétique"}
Soit $O$ soit un point **fixe** dans le référentiel dans lequel le mouvement est étudié. Alors
$$
\dot{\vec{K}}_O = \vec{M}_O^{(e)} ,
$$
où $\vec{M}_O^{(e)}$ est le moment résultant des seules forces extérieures autour de $O$. L’équation sert à écrire une relation dans laquelle les réactions de liaison dont la ligne d’action passe par $O$ n’apparaissent pas. Le choix du pôle à l’articulation fixe d’une tige obtient une équation dans l’inconnu du seul mouvement.

:::dimostrazione
On distingue la définition de $\vec{K}_O$ en ce qui concerne le temps, rappelant que $O$ est fixe et donc $\dfrac{d}{dt}(P_i - O) = \vec{v}_i$ :
$$
\dot{\vec{K}}_O = \sum_i \vec{v}_i \wedge m_i\,\vec{v}_i + \sum_i (P_i - O) \wedge m_i\,\vec{a}_i .
$$
Le premier terme de la somme disparaît, puisque chaque produit vectoriel a ses deux facteurs parallèles. Dans le second, on remplace $m_i \vec{a}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)}$, en obtenant $\vec{M}_O^{(e)} + \vec{M}_O^{(i)}$ ; par le théorème sur le moment résultant des forces internes, on a $\vec{M}_O^{(i)} = \vec{0}$, donc $\dot{\vec{K}}_O = \vec{M}_O^{(e)}$.
:::
::::

::::teorema{#polo-mobile titolo="Théorème du moment cinétique en un point mobile"}
Soit $O$ soit un point en mouvement avec la vitesse $\vec{v}_O$. Alors
$$
\dot{\vec{K}}_O + \vec{v}_O \wedge M\,\vec{v}_G = \vec{M}_O^{(e)} .
$$
La forme avec le terme $\dot{\vec{K}}_O$ seul est donc récupérée dans trois cas : $\vec{v}_O = \vec{0}$, c’est-à-dire un pôle fixe ; $O \equiv G$, parce que $\vec{v}_G \wedge \vec{v}_G = \vec{0}$ ; $\vec{v}_O$ parallèle à $\vec{v}_G$. Le cas $O \equiv G$ est celui utilisé lorsque le système n’a pas de points fixes, par exemple pour un corps roulant.

:::dimostrazione
Dans la dérivée de $\vec{K}_O$ la vitesse du pôle apparaît maintenant aussi, parce que $\dfrac{d}{dt}(P_i - O) = \vec{v}_i - \vec{v}_O$ :
$$
\dot{\vec{K}}_O = \sum_i (\vec{v}_i - \vec{v}_O) \wedge m_i\,\vec{v}_i + \sum_i (P_i - O) \wedge m_i\,\vec{a}_i .
$$
Les termes $\vec{v}_i \wedge m_i \vec{v}_i$ disparaissent, donc la première somme est égale
$$
-\,\vec{v}_O \wedge \sum_i m_i\,\vec{v}_i = -\,\vec{v}_O \wedge \vec{Q} = -\,\vec{v}_O \wedge M\,\vec{v}_G .
$$
La deuxième somme est égale à $\vec{M}_O^{(e)}$, comme dans la preuve avec un pôle fixe. Le premier résumé est déplacé vers la gauche et obtient la réclamation.
:::
::::

:::teorema{#conservazione-del-momento-angolare titolo="Conservation du moment cinétique"}
Soit $O$ soit un pôle fixe. Si $\vec{M}_O^{(e)} = \vec{0}$ pendant le mouvement, alors $\vec{K}_O$ est constant. Si seul la composante de $\vec{M}_O^{(e)}$ le long d’un axe fixe du vecteur unitaire $\vec{u}$ à travers $O$ disparaît, alors seul la composante $\vec{K}_O \cdot \vec{u}$ reste constant, appelé moment cinétique axial. Le résultat est obtenu à partir de la deuxième équation fondamentale, projetée sur $\vec{u}$ lorsque l’axe est fixé. Sur une plate-forme tournant autour d’un axe vertical lisse, le poids et la réaction de l’axe ont disparu moment axial, donc $K_z$ est conservé même lorsque les masses se déplacent sur la plate-forme.
:::

:::attenzione
Les deux équations fondamentales sont des conditions nécessaires au mouvement d’un système arbitraire, et en général elles ne suffisent pas au déterminer. Deux points matériels joints par un ressort, libres dans le plan et sans force extérieure, ont quatre coordonnées inconnues, tandis que les équations fondamentales donnent trois équations scalaires, dans lesquelles la distance entre les deux points n’apparaissent pas ; l’oscillation le long de la droite les joignant reste donc indéterminée, et pour l’obtenir, on a besoin des équations de Newton des points simples ou des équations de Lagrange. Les équations fondamentales suffisent pour déterminer le mouvement lorsque le système est un seul solide indéformable, car les configurations dépendent alors de trois paramètres dans le plan et de six dans l’espace, autant que les équations scalaires.
:::

## Théorèmes de König

Le théorème de König renvoie le moment cinétique et l’énergie cinétique au mouvement du centre de masse, séparant la contribution de la translation de celle du mouvement vu de $G$.

::::teorema{#koenig-momento-angolare titolo="Théorème de König pour le moment cinétique"}
Soit $O$ un pôle fixe et soit $G$ le centre de masse. Alors
$$
\vec{K}_O = \vec{K}_G + (G - O) \wedge M\,\vec{v}_G ,
$$
où $\vec{K}_G$ est le moment cinétique autour de $G$. Le moment cinétique autour d’un pôle arbitraire est donc obtenue de l’une des deux sur $G$ en ajoutant le moment de la pensée totale de la quantité de mouvement telle qu’appliquée à $G$. Pour une tige homogène de masse $m$ et de longueur $\ell$ articulée au point final $A$, nous avons $K_G = \dfrac{1}{12}\,m\,\ell^2\,\dot{\vartheta}$ et le second terme est $m\,\dfrac{\ell}{2} \cdot \dfrac{\ell\,\dot{\vartheta}}{2}$, donc $K_A = \dfrac{1}{3}\,m\,\ell^2\,\dot{\vartheta}$.

::struttura{punti="0,0,O,pieno;3,2,G,centre de masse;4.3,3,P_i,pieno" frecce="3,2,5,2,ξ;3,2,3,3.8,η" tratteggi="0,0 3,2;3,2 4.3,3" etichette="1.75,0.8,G − O" titolo="Le référentiel du centre de masse déplace en translation par $G$ : le théorème de König sépare le mouvement de $G$ du mouvement relatif à $G$"}

:::dimostrazione
On écrit $P_i - O = (P_i - G) + (G - O)$ et décompose la vitesse comme $\vec{v}_i = \vec{v}_G + \vec{v}_i'$, où $\vec{v}_i'$ est la vitesse de $P_i$ dans le référentiel traduisant avec $G$. La définition de l’un de ces termes donne quatre montants :
$$
\vec{K}_O = \sum_i (P_i - G) \wedge m_i \vec{v}_i' + \Big( \sum_i m_i (P_i - G) \Big) \wedge \vec{v}_G + (G - O) \wedge \sum_i m_i \vec{v}_i' + (G - O) \wedge M \vec{v}_G .
$$
Par la définition du centre de masse, nous avons $\sum_i m_i\,(P_i - G) = \vec{0}$, donc la deuxième somme disparaît ; en différenciant cette même identité on obtient $\sum_i m_i \vec{v}_i' = \vec{0}$, donc la troisième somme disparaît. La première somme est le moment cinétique autour de $G$ calculée avec les vitesses relatives, et elle coïncide avec $\vec{K}_G$ parce que
$$
\sum_i (P_i - G) \wedge m_i\,\vec{v}_i = \sum_i (P_i - G) \wedge m_i\,\vec{v}_i' + \Big( \sum_i m_i (P_i - G) \Big) \wedge \vec{v}_G = \sum_i (P_i - G) \wedge m_i\,\vec{v}_i' .
$$
Il reste $\vec{K}_O = \vec{K}_G + (G - O) \wedge M \vec{v}_G$.
:::
::::

::::teorema{#koenig-energia-cinetica titolo="Théorème de König pour l’énergie cinétique"}
L’énergie cinétique du système, $T = \dfrac{1}{2}\displaystyle\sum_i m_i\,v_i^2$, satisfait
$$
T = \frac{1}{2}\,M\,v_G^2 + T' ,
$$
où $T'$ est l’énergie cinétique calculée dans le référentiel traduisant avec $G$. Le premier terme de la somme est l’énergie cinétique de la translation de la masse entière, le second celle du mouvement vu de $G$. Le théorème est utilisé dans chaque exercice où on écrit $T$ d’un système : on calcule séparément $v_G$ et le mouvement par rapport à $G$, qui pour un solide indéformable est une rotation.

:::dimostrazione
On remplace $\vec{v}_i = \vec{v}_G + \vec{v}_i'$ dans la définition de l’énergie cinétique et élargit le carré de la norme :
$$
T = \frac{1}{2} \sum_i m_i \,\big( v_G^2 + 2\,\vec{v}_G \cdot \vec{v}_i' + v_i'^2 \big)
= \frac{1}{2}\,M\,v_G^2 + \vec{v}_G \cdot \sum_i m_i \vec{v}_i' + \frac{1}{2} \sum_i m_i\,v_i'^2 .
$$
Le terme intermédiaire disparaît, puisque $\sum_i m_i \vec{v}_i' = \vec{0}$, et le dernier est $T'$.
:::
::::

## Énergie cinétique d’un solide

:::richiamo{titolo="Tenseur d’inertie"}
Le tenseur d’inertie par rapport au pôle $G$ est la matrice symétrique $\mathbb{I}_G$ avec les entrées de diagonale $I_{xx} = \displaystyle\int (y^2 + z^2)\,dm$, et les entrées analogues, et avec $-I_{xy}$, $-I_{xz}$, $-I_{yz}$ hors diagonale, où $I_{xy} = \displaystyle\int xy\,dm$ sont les produits de l’inertie. Le moment d’inertie autour de l’axe par $G$ du vecteur unitaire $\vec{u}$ est égal à $I_u = \vec{u} \cdot \mathbb{I}_G\,\vec{u}$. Voir le sujet sur la géométrie des masses.
:::

::::teorema{#energia-cinetica-del-rigido titolo="Énergie cinétique d’un solide"}
Soit $C$ soit un solide indéformable de masse $m$, avec centre de masse $G$ et vitesse angulaire $\vec{\omega}$. Alors
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} .
$$
En mouvement rigide plan, avec $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ et $I_G$, le moment d’inertie autour de l’axe passant par $G$ orthogonale au plan, la formule devient
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,I_G\,\dot{\vartheta}^2 .
$$
C’est la formule avec laquelle l’énergie cinétique de tous les systèmes de tiges et de disques des exercices est écrite, en additionnant la contribution de chaque solide indéformable.

:::dimostrazione
Par le théorème de König nous avons $T = \dfrac{1}{2} m v_G^2 + T'$, où $T'$ est l’énergie cinétique dans le référentiel traduisant avec $G$. Dans ce référentiel, le mouvement du solide indéformable est une rotation autour de $G$, donc $\vec{v}_i' = \vec{\omega} \wedge (P_i - G)$. En posant $\vec{r}_i = P_i - G$, on utilise l’identité $|\vec{\omega} \wedge \vec{r}_i|^2 = \omega^2 r_i^2 - (\vec{\omega} \cdot \vec{r}_i)^2$ et obtient
$$
T' = \frac{1}{2} \sum_i m_i \big( \omega^2 r_i^2 - (\vec{\omega} \cdot \vec{r}_i)^2 \big) = \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} ,
$$
puisque la dernière expression est la forme quadratique associée à la tenseur d’inertie, écrite par composante. Dans le cas planaire, $\vec{\omega} = \dot{\vartheta} \hat{k}$ est orthogonale pour tous les vecteurs $\vec{r}_i$, donc $\vec{\omega} \cdot \mathbb{I}_G \vec{\omega} = I_G\,\dot{\vartheta}^2$.
:::
::::

:::teorema{#energia-cinetica-atto-rotatorio titolo="Énergie cinétique d’un solide en rotation"}
Si le solide rigide a un point $A$ de vitesse zéro, alors
$$
T = \frac{1}{2}\,I_a\,\dot{\vartheta}^2 ,
$$
où $I_a$ est le moment d’inertie autour de l’axe instantané de rotation par $A$. Le résultat est issu du théorème précédent et du théorème Huygens-Steiner, puisque $v_G = \dot{\vartheta}\,|G - A|$ donne $T = \dfrac{1}{2}\big(I_G + m\,|G - A|^2\big)\dot{\vartheta}^2$. La formule raccourcit les calculs pour une tige articulée à un seul point de départ et pour un disque roulant sans glissement, dans lequel le point de contact a une vitesse nulle.
:::

:::esempio{titolo="Disque roulant sans glissement"}
Un disque homogène de rouleaux $m$ et $R$ de masse et rayon sans glissement sur un guide horizontal. La condition de roulement sans glissement donne $v_G = R\,|\dot{\vartheta}|$. Le moment d’inertie du disque par rapport à l’axe passant par $G$ et perpendiculaire au plan vaut $I_G = \dfrac{1}{2}\,m\,R^2$. De la formule pour l’énergie cinétique d’un solide indéformable il s’ensuit que
$$
T = \frac{1}{2}\,m\,R^2\,\dot{\vartheta}^2 + \frac{1}{2} \cdot \frac{1}{2}\,m\,R^2\,\dot{\vartheta}^2 = \frac{3}{4}\,m\,R^2\,\dot{\vartheta}^2 .
$$
La même valeur est obtenue à partir de l’état de mouvement rotatoire au sujet du point de contact $C$, parce que $I_C = \dfrac{1}{2}mR^2 + mR^2 = \dfrac{3}{2}mR^2$.

::struttura{cerchi="3,1.5,1.5" linee="0,0 7,0" punti="3,1.5,G,centre de masse;3,0,C,centre" frecce="3,1.5,5.1,1.5,v_G" coppie="3 2.45,-1,ω" titolo="Roulement du disque sans glissement : le point de contact $C$ a une vitesse zéro, donc $T = \dfrac{1}{2}\,I_C\,\dot{\vartheta}^2$"}
:::

## Travail, puissance et théorème de l’énergie cinétique

:::definizione{#lavoro-e-potenza titolo="Travail et puissance d’un système de forces"}
La **puissance** du système de forces appliqué aux points de $S$ est
$$
\Pi = \sum_{i=1}^{N} \vec{F}_i \cdot \vec{v}_i ,
$$
et le **travail** fait entre les instants $t_1$ et $t_2$ est $L = \displaystyle\int_{t_1}^{t_2} \Pi\,dt$. La puissance se divise en la contribution des forces extérieures et celle des forces internes, $\Pi = \Pi^{(e)} + \Pi^{(i)}$. Le travail est mesuré en $\mathrm{J}$ et la puissance en $\mathrm{W}$.
:::

::::teorema{#teorema-dell-energia-cinetica titolo="Théorème de l’énergie cinétique"}
Pour chaque système de points matériels, nous avons
$$
\dot{T} = \Pi^{(e)} + \Pi^{(i)} ,
$$
et sous forme intégrée $T(t_2) - T(t_1) = L^{(e)} + L^{(i)}$ : le changement de l’énergie cinétique est égal au travail de toutes les forces, externes et internes. Le théorème fournit une équation scalaire qui ne contient pas les réactions des liaisons idéales, qui ont une puissance nulle, et il est utilisé pour obtenir la vitesse d’un système avec un degré de liberté en fonction de la configuration.

:::dimostrazione
On multiplie l’équation de Newton de chaque point scalairement par $\vec{v}_i$ et les sommes :
$$
\sum_i m_i\,\vec{a}_i \cdot \vec{v}_i = \sum_i \vec{F}_i \cdot \vec{v}_i = \Pi^{(e)} + \Pi^{(i)} .
$$
Le côté gauche est la dérivée de $T$, puisque $\dfrac{d}{dt}\Big( \dfrac{1}{2} m_i\,\vec{v}_i \cdot \vec{v}_i \Big) = m_i\,\vec{a}_i \cdot \vec{v}_i$. L’intégration entre $t_1$ et $t_2$ permet d’obtenir la forme intégré.
:::
::::

::::teorema{#lavoro-delle-forze-interne-di-un-rigido titolo="Travail des forces intérieures d’un solide"}
Les forces internes d’un solide indéformable ont une puissance nulle à chaque état de mouvement, donc $\Pi^{(i)} = 0$ et le théorème de l’énergie cinétique se réduit à $\dot{T} = \Pi^{(e)}$. Il en va de même pour un système de solides indéformables, auquel s’ajoutent des liaisons idéales, car les réactions internes des liaisons idéales n’ont pas de puissance. Pour cette raison, dans les exercices sur la dynamique des systèmes rigides, le théorème de l’énergie cinétique ne contient que le travail des forces actives externes, c’est-à-dire du poids et des ressorts.

:::dimostrazione
Les contributions sont additionnées par paire. Pour la paire $\{i, j\}$, utiliser $\vec{F}_{ji} = -\vec{F}_{ij}$,
$$
\vec{F}_{ij} \cdot \vec{v}_i + \vec{F}_{ji} \cdot \vec{v}_j = \vec{F}_{ij} \cdot (\vec{v}_i - \vec{v}_j) .
$$
Par la formule fondamentale de la cinématique rigide nous avons $\vec{v}_i - \vec{v}_j = \vec{\omega} \wedge (P_i - P_j)$, un vecteur orthogonal à $P_i - P_j$. Le vecteur $\vec{F}_{ij}$ est parallèle à $P_i - P_j$, d’où la disparition du produit scalaire. Chaque paire donne une contribution qui disparaît, donc $\Pi^{(i)} = 0$.
:::
::::

:::osservazione{#rotolamento-senza-lavoro titolo="La liaison de roulement sans glissement ne travaille pas"}
En roulant sans glissement la réaction du plan, y compris le composant normal et le composant de frottement, est appliqué au point de contact $C$, qui a une vitesse nulle. La puissance de cette réaction est donc $\vec{\Phi} \cdot \vec{v}_C = 0$. Le résultat justifie l’utilisation de la conservation de l’énergie pour un disque ou une sphère roulant sur un plan incliné, où la friction est présente et ne dissipe pas l’énergie.
:::

## Conservation de l’énergie mécanique

:::richiamo{titolo="Potentiel et énergie potentielle"}
Un système de forces est conservatif s’il existe une fonction $U$ des coordonnées seules, le **potentiel**, de telle sorte que $\vec{F} = \operatorname{grad} U$ pour chaque force ; l’énergie potentielle est $V = -U$ et le travail égale $L = U(2) - U(1) = V(1) - V(2)$. Pour le poids d’un corps de masse $m$ nous avons $U = -m\,g\,y_G$ et pour un ressort de constante $k$, longueur $\ell$ et longueur de repos $\ell_0$ nous avons $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$. Voir le sujet sur le travail virtuel, le potentiel et l’équilibre.
:::

::::teorema{#conservazione-dell-energia-meccanica titolo="Conservation de l’énergie mécanique"}
Considérer un système avec des liaisons fixes et idéales, dans lequel toutes les forces qui travaillent sont conservatrices avec le potentiel $U$. Alors l’**énergie mécanique**
$$
E = T + V = T - U
$$
reste constante au cours du mouvement. L’égalité $T + V = E$ est une intégrale première, qui pour un système à un degré de liberté fournit la vitesse en fonction de la configuration sans intégrer l’équation du mouvement, et avec le datum initial détermine les positions qui peuvent être atteintes.

:::dimostrazione
Par le théorème de l’énergie cinétique et par l’hypothèse sur les liaisons nous avons $\dot{T} = \Pi$, où $\Pi$ est la puissance des forces conservatives seules. Le potentiel dépend des coordonnées seules, donc sa dérivée temporel le long du mouvement est
$$
\dot{U} = \sum_i \operatorname{grad}_i U \cdot \vec{v}_i = \sum_i \vec{F}_i \cdot \vec{v}_i = \Pi .
$$
Par conséquent, $\dot{T} = \dot{U}$, c’est-à-dire $\dfrac{d}{dt}(T - U) = 0$, et $T - U$ est constant.
:::
::::

:::esempio{titolo="Barre à articulations libérée de la position horizontale"}
Une tige homogène $AB$ de masse $m$ et de longueur $\ell$ est articulée au point de départ $A$ dans un plan vertical, avec une articulation lisse, et est libérée au repos en position horizontale. L’articulation est une liaison fixe et parfaite. Le travail de sa réaction est donc nul et seul le poids travaille. Appelant $\vartheta$ l’angle par lequel la tige est descendue sous l’horizontale, le centre de masse est inférieur par $\dfrac{\ell}{2}\sin\vartheta$ et l’état de mouvement est rotatoire environ $A$, donc
$$
\frac{1}{2} \cdot \frac{1}{3}\,m\,\ell^2\,\dot{\vartheta}^2 = m\,g\,\frac{\ell}{2}\,\sin\vartheta ,
\qquad
\dot{\vartheta}^2 = \frac{3\,g\,\sin\vartheta}{\ell} .
$$
En position verticale, $\vartheta = \dfrac{\pi}{2}$, nous obtenons $\dot{\vartheta} = \sqrt{\dfrac{3g}{\ell}}$ et le point d’arrivée $B$ a une vitesse $\sqrt{3g\ell}$.

::struttura{nodi="A,0,0;B,2.6,-1.5" aste="A-B" vincoli="A,cerniera,90" tratteggi="0,0 3,0" punti="1.3,-0.75,G,centre de masse" forze="1.3 -0.75,0,-0.9,mg" etichette="0.85,-0.22,ϑ" titolo="La tige descend depuis la position horizontale représentée en pointillé. Le poids travaille, tandis que le travail de la réaction de l’articulation est nul"}
:::

## Chocs

Dans un impact, les forces impliquées ont une très grande intensité pendant un très court intervalle de temps, et il est pratique d’écrire les équations fondamentales sous forme intégrée.

:::definizione{#impulso titolo="Impulsion et forces impulsives"}
L’**impulsion** d’une force $\vec{F}$ dans l’intervalle $[t_1, t_2]$ est
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}\,dt .
$$
Une force est dite **impulsifs** quand elle agit pendant un temps très court $\tau$ avec une intensité telle que l’impulsion reste finie quand $\tau$ tend vers zéro. Dans le modèle de l’impact instantané, les positions des points ne changent pas pendant l’impact et les forces ordinaires, comme le poids, donnent une impulsion négligeable ; les vitesses, au contraire, changent d’une quantité finie.
:::

:::teorema{#conservazione-negli-urti titolo="La quantité de mouvement et le moment cinétique dans un impact"}
Les valeurs avant l’impact sont indiquées par $\vec{Q}^-$, $\vec{K}_O^-$ et celles après $\vec{Q}^+$, $\vec{K}_O^+$. Intégration des deux équations fondamentales sur la durée de l’impact obtenu
$$
\begin{cases}
\vec{Q}^+ - \vec{Q}^- = \vec{J}^{(e)} \\[4pt]
\vec{K}_O^+ - \vec{K}_O^- = \vec{N}_O^{(e)}
\end{cases}
$$
où $\vec{J}^{(e)}$ est l’impulsion des forces extérieures impulsives et $\vec{N}_O^{(e)}$ son moment autour du pôle fixe $O$. Si aucune force extérieure impulsive n’agit, la quantité de mouvement est conservée dans l’impact ; si la seule force externe impulsive est la réaction d’une articulation fixe à $A$, le moment cinétique autour de $A$ est conservée, parce que le moment de cette réaction autour de $A$ disparaît.
:::

:::teorema{#urti-elastici-e-anelastici titolo="Chocs élastiques et inélastiques"}
On dit qu’un impact est **élastique** lorsque les énergies cinétiques immédiatement avant et immédiatement après l’impact sont égales, et **parfaitement inélastique** lorsque les deux corps, après l’impact, ont la même vitesse au point de contact. Pour deux points matériels de masses $m_1$ et $m_2$ en collision le long de la ligne qui les relie, le second initialement au repos, la conservation de la quantité de mouvement et de l’énergie cinétique donnent
$$
v_1^+ = \frac{m_1 - m_2}{m_1 + m_2}\,v_1^- ,
\qquad
v_2^+ = \frac{2\,m_1}{m_1 + m_2}\,v_1^- ,
$$
alors que dans l’impact parfaitement inélastique, la vitesse commune est $\dfrac{m_1\,v_1^-}{m_1 + m_2}$ et l’énergie cinétique perdue est égale à $\dfrac{m_1\,m_2}{2\,(m_1 + m_2)}\,(v_1^-)^2$.
:::

:::esempio{titolo="Point matériel qui reste fixé à une tige articulée après le choc"}
Un point matériel de masse $m$, se déplaçant horizontalement avec la vitesse $v_0$, frappe le point final $B$ d’une tige homogène $AB$ de masse $3m$ et de longueur $\ell$, articulée à $A$ et au repos en position verticale, et s’y accroche. La seule force extérieure impulsive est la réaction de l’articulation, dont le moment autour de $A$ disparaît, donc $K_A$ est conservé. Avant l’impact $K_A^- = m\,v_0\,\ell$ ; après l’impact, le système tourne autour de $A$ avec une vitesse angulaire $\omega$ et un moment d’inertie $I_A = \dfrac{1}{3}\,(3m)\,\ell^2 + m\,\ell^2 = 2\,m\,\ell^2$, donc $K_A^+ = 2\,m\,\ell^2\,\omega$. De l’égalité il s’ensuit que $\omega = \dfrac{v_0}{2\,\ell}$.

::struttura{nodi="A,0,3;B,0,0" aste="A-B" vincoli="A,cerniera,90" punti="-1.8,0,P,pieno;0,1.5,G,centre de masse" frecce="-1.8,0,-0.35,0" etichette="-1.05,0.3,v_0" titolo="Le point $P$ s’accroche au point de départ $B$ : dans l’impact, le moment cinétique autour de l’articulation $A$ est conservée"}
:::
