---
titolo: "Cinématique du solide"
sommario: "Déduire de la condition de rigidité la relation entre le champ des vitesses et le vecteur rotation. Classer les mouvements à l’aide de l’invariant cinématique et de l’axe de Mozzi. Déterminer le centre instantané de rotation, la base, la roulante et les conditions de roulement."
---

## Condition de rigidité et état de mouvement

:::definizione{#corpo-rigido titolo="Solide indéformable et condition de rigidité"}
Un **solide indéformable** est un système de points matériels dont les distances mutuelles restent constantes au cours du mouvement. La **condition de rigidité** exprime cette propriété pour tout couple de points $P$ et $Q$ du solide
$$
|P - Q| = \text{constante} .
$$
La liaison réduit considérablement le nombre de paramètres nécessaires pour localiser la configuration, car six nombres suffisent pour fixer la position d’un solide indéformable libre dans l’espace, trois pour la position d’un de ses points et trois pour l’orientation, tandis que dans le plan trois suffisent. La classification des liaisons et le comptage des degrés de liberté sont vus dans le sujet sur les liaisons et les coordonnées de Lagrange ; ce qui compte ici est la conséquence cinématique, c’est-à-dire la forme que la liaison impose au champ de vitesse.
:::

:::definizione{#atto-di-moto titolo="État de mouvement"}
L’**état de mouvement** d’un solide indéformable à l’instant $t$ est le champ qui associe à chaque point $P$ du corps sa vitesse $\vec{v}_P(t)$ à cet instant. L’état de mouvement est défini à un instant donné. Deux mouvements différents peuvent donc présenter le même état de mouvement à un instant donné.

On choisit un repère fixe $(O; x, y, z)$ de vecteurs unitaires $\hat{\imath}$, $\hat{\jmath}$ et $\hat{k}$, ainsi qu’un repère **lié** au solide $(\Omega; \xi, \eta, \zeta)$, dont les vecteurs unitaires $\hat{e}_1$, $\hat{e}_2$ et $\hat{e}_3$ dépendent du temps car ils suivent le mouvement du solide. Dans le repère lié au solide, les coordonnées d’un point $P$ du solide sont constantes, donc
$$
P - \Omega = \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3
$$
où $\xi_P$, $\eta_P$ et $\zeta_P$ sont indépendants du temps. La cinématique entière du solide indéformable est obtenue en différenciant cette expression.

::struttura{poligoni="0,0 3,0.4 3.6,2 2,3 0.3,2.2" punti="1.2,1.2,Ω;2.8,2.2,P" frecce="1.2,1.2,2.4,0.5,v_Ω;2.8,2.2,4.1,2.6,v_P;1.2,1.2,1.7,2.6,ω" titolo="État de mouvement : avec chaque point du corps est associé sa vitesse à l’instant considéré"}
:::

:::teorema{#rigidita-differenziale titolo="Forme différentielle de la condition de rigidité"}
Pour chaque paire de points $P$ et $Q$ d’un solide indéformable
$$
(P - Q) \cdot (\vec{v}_P - \vec{v}_Q) = 0 .
$$
La condition suit en différenciant en fonction du temps l’égalité $|P - Q|^2 = \text{constante}$, puisque $\dfrac{d}{dt}\,|P-Q|^2 = 2\,(P-Q) \cdot (\vec{v}_P - \vec{v}_Q)$. La vitesse relative de deux points d’un solide indéformable est donc orthogonale à la droite qui les rejoint, et c’est la façon cinématique de dire que leur distance reste constante.
:::

:::teorema{#equiproiettivita titolo="Équiprojectivité du champ des vitesses"}
Soient $P$ et $Q$ soient deux points d’un solide indéformable et que $\hat{u} = \dfrac{P-Q}{|P-Q|}$ soit le vecteur unitaire de la droite qui les relie. Alors
$$
\vec{v}_P \cdot \hat{u} = \vec{v}_Q \cdot \hat{u} ,
$$
c’est-à-dire que les vitesses de deux points ont le *même* composant le long de la droite qui les rejoint. L’égalité découle de la forme différentielle de la liaison de rigidité, en divisant par $|P-Q|$. L’equiprojectivity fournit le contrôle le plus rapide sur un champ de vitesse donné, car *chaque* état de mouvement rigide le satisfait pour chaque paire de points ; dans les exercices, il est utilisé comme un contrôle final sur les vitesses calculées.

::struttura{nodi="A,0,0;B,5,2.5" aste="A-B" punti="0,0;5,2.5" frecce="0,0,0.8,2.2,v_A;5,2.5,7.65,1,v_B" tratteggi="0.8,2.2 1.52,0.76;7.65,1 6.52,3.26" etichette="0.95,0.1,p;5.95,2.6,p" titolo="Les projections $p$ de $\vec{v}_A$ et $\vec{v}_B$ sur la droite $AB$ sont égales"}
:::

## La relation fondamentale de la cinématique du solide

:::richiamo{titolo="Produit vectoriel"}
Le produit vectoriel $\vec{a} \wedge \vec{b}$ de deux vecteurs formant l’angle $\varphi$ est orthogonal à deux, a norme $ab\sin\varphi$ et la direction donnée par la règle de droite. Il disparaît si et seulement si les deux vecteurs sont parallèles, il est antisymétrique, $\vec{b} \wedge \vec{a} = -\,\vec{a} \wedge \vec{b}$, et il est distributif en ce qui concerne l’addition. En outre, l’identité
$$
\vec{a} \wedge (\vec{b} \wedge \vec{c}) = (\vec{a} \cdot \vec{c})\,\vec{b} - (\vec{a} \cdot \vec{b})\,\vec{c}
$$
Je ne peux pas. Voir le sujet sur les vecteurs dans l’espace de l’algèbre linéaire.
:::

:::richiamo{titolo="Vecteur associé à une matrice antisymétrique"}
Soit $\mathbb{A}$ soit une matrice antisymétrique $3 \times 3$, c’est-à-dire avec $\mathbb{A}^T = -\mathbb{A}$. Il existe ensuite un vecteur unique $\vec{w}$ tel que $\mathbb{A}\,\vec{u} = \vec{w} \wedge \vec{u}$ pour chaque $\vec{u} \in \mathbb{R}^3$, et ses composantes sont
$$
\vec{w} = (-a_{23},\; a_{13},\; -a_{12}) .
$$
Voir le sujet sur les matrices et les cartes linéaires de l’algèbre linéaire.
:::

::::teorema{#formula-fondamentale titolo="Relation fondamentale de la cinématique du solide"}
Que le solide indéformable en mouvement soit donné et que $\Omega$ soit l’un de ses points. Puis à chaque instant il existe un vecteur $\vec{\omega}$, appelé la **vitesse angulaire** du corps, tel que pour chaque point $P$ du corps
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) .
$$
Le vecteur $\vec{\omega}$ dépend de l’instant, mais pas du point $\Omega$ choisi comme référence. La formule dit que l’état de mouvement d’un solide indéformable est déterminé par deux vecteurs seulement, la vitesse de l’un de ses points et la vitesse angulaire, donc par six nombres : la vitesse de tous les autres points est obtenue par un produit vectoriel. Dans les problèmes du plan on définit $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, où $\vartheta$ est l’angle qu’une droite attachée au corps forme avec l’axe $x$, le sens antihoraire étant positif.

:::dimostrazione
L’idée est de différencier l’expression de $P - \Omega$ dans la base jointe et d’utiliser l’orthonormalité de la base pour reconnaître une matrice antisymétrique.

Un départ
$$
P - \Omega = \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3 ,
$$
où les trois coordonnées sont constantes. La différenciation en fonction du temps obtenu
$$
\vec{v}_P - \vec{v}_\Omega = \xi_P\,\dot{\hat{e}}_1 + \eta_P\,\dot{\hat{e}}_2 + \zeta_P\,\dot{\hat{e}}_3 .
$$
Considérer maintenant les neuf nombres $a_{ij} = \hat{e}_i \cdot \dot{\hat{e}}_j$. La base est orthonormale à chaque instant, donc $\hat{e}_i \cdot \hat{e}_j$ est constante et sa dérivée disparaît :
$$
\dot{\hat{e}}_i \cdot \hat{e}_j + \hat{e}_i \cdot \dot{\hat{e}}_j = 0 ,
\qquad \text{c’est-à-dire} \qquad
a_{ji} + a_{ij} = 0 .
$$
La matrice $\mathbb{A} = (a_{ij})$ est donc antisymétrique et, par le résultat rappelé, il existe un vecteur unique $\vec{\omega}$ tel que $\mathbb{A}\,\vec{u} = \vec{\omega} \wedge \vec{u}$ pour chaque $\vec{u}$, les composantes étant renvoyés à la base jointe. La résolution de $\dot{\hat{e}}_j$ dans cette base, on obtient $\dot{\hat{e}}_j = \sum_i a_{ij}\,\hat{e}_i$, c’est-à-dire la colonne $j$-ème de $\mathbb{A}$ ;
$$
\dot{\hat{e}}_j = \mathbb{A}\,\hat{e}_j = \vec{\omega} \wedge \hat{e}_j
\qquad (j = 1, 2, 3) .
$$
Substituer à l’expression de $\vec{v}_P - \vec{v}_\Omega$ et utiliser la distribution du produit vectoriel obtenu
$$
\vec{v}_P - \vec{v}_\Omega = \vec{\omega} \wedge \big( \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3 \big) = \vec{\omega} \wedge (P - \Omega) ,
$$
qui est la thèse. Le vecteur $\vec{\omega}$ a été construit à partir de la seule base attachée, donc il ne dépend pas du point $\Omega$.
:::
::::

::::teorema{#unicita-omega titolo="Unicité de la vitesse angulaire"}
Que l’état de mouvement d’un solide indéformable dont les points ne sont pas tous collinéaires soit donné. Si pour chaque point $P$ du corps
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega)
\qquad \text{et} \qquad
\vec{v}_P = \vec{v}_\Omega + \vec{\omega}\,' \wedge (P - \Omega)
$$
Attendez, puis $\vec{\omega} = \vec{\omega}\,'$. La vitesse angulaire est donc une quantité de l’état de mouvement, et ne dépend pas du référentiel lié au solide utilisé pour l’introduire.

:::dimostrazione
Soustraire les deux égalités on obtient $(\vec{\omega} - \vec{\omega}\,') \wedge (P - \Omega) = \vec{0}$ pour chaque point $P$ du corps. Les points du corps ne sont pas tous collinéaires, donc parmi les vecteurs $P - \Omega$ il y en a deux qui sont linéairement indépendants. Le vecteur $\vec{\omega} - \vec{\omega}\,'$ est alors parallèle à deux directions indépendantes, et cela ne se produit que pour le vecteur nul, donc $\vec{\omega} = \vec{\omega}\,'$.
:::
::::

## Champ des accélérations

::::teorema{#campo-accelerazioni titolo="Accélération des points d’un solide"}
Soient $\Omega$ et $P$ soient deux points d’un solide indéformable à vitesse angulaire $\vec{\omega}$. Alors
$$
\vec{a}_P = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) .
$$
Le champ d’accélération est donc déterminé par $\vec{a}_\Omega$, par $\vec{\omega}$ et par sa dérivée $\dot{\vec{\omega}}$, appelé **accélération angulaire**. La formule est nécessaire à chaque fois que les équations de dynamique sont écrites pour un point autre que le centre de masse, par exemple le point de contact d’un disque roulant.

:::dimostrazione
On distingue la formule fondamentale par rapport au temps. Le premier terme donne $\vec{a}_\Omega$ et le second, par la règle de différenciation d’un produit vectoriel, donne
$$
\dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \frac{d}{dt}\,(P - \Omega) .
$$
La dérivée de $P - \Omega$ est $\vec{v}_P - \vec{v}_\Omega$, qui par la formule fondamentale est $\vec{\omega} \wedge (P - \Omega)$. On obtient la thèse en remplaçant une thèse.
:::
::::

:::osservazione{#accelerazioni-nel-piano titolo="Cas du mouvement plan"}
Dans un mouvement plan on a $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ et le vecteur $P - \Omega$ appartient au plan $Oxy$, donc il est orthogonal à $\vec{\omega}$. Dans l’identité du produit triple vecteur, le terme $\vec{\omega} \cdot (P - \Omega)$ disparaît, donc
$$
\vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) = -\,\dot{\vartheta}^{\,2}\,(P - \Omega)
$$
et la formule de l’accélération devient
$$
\vec{a}_P = \vec{a}_\Omega + \ddot{\vartheta}\,\hat{k} \wedge (P - \Omega) - \dot{\vartheta}^{\,2}\,(P - \Omega) .
$$
Le second terme est orthogonal à $P - \Omega$ et le troisième est dirigé de $P$ vers $\Omega$, donc on reconnaît le terme tangentiel et le terme centripète du mouvement circulaire de $P$ autour de $\Omega$, traité dans le sujet sur la cinématique du point.
:::

## Invariant cinématique et théorème de Mozzi

:::definizione{#invariante-cinematico titolo="Invariant cinématique"}
Le **invariant cinématique** d’un état de mouvement rigide est le nombre
$$
I = \vec{\omega} \cdot \vec{v}_P ,
$$
qui ne dépend pas du point $P$ du corps. En effet, pour deux points $P$ et $\Omega$ du corps
$$
\vec{\omega} \cdot \vec{v}_P = \vec{\omega} \cdot \vec{v}_\Omega + \vec{\omega} \cdot \big( \vec{\omega} \wedge (P - \Omega) \big) = \vec{\omega} \cdot \vec{v}_\Omega ,
$$
parce qu’un produit triple scalaire avec deux facteurs égaux disparaît. L’invariant mesure la composante de la vitesse le long de l’axe de rotation, d’où il indique si le corps, en plus de la rotation, avance le long de $\vec{\omega}$.
:::

::::teorema{#teorema-di-mozzi titolo="Théorème de Mozzi"}
Laisser un état de mouvement rigide avec $\vec{\omega} \neq \vec{0}$ être donné et soit $\Omega$ un point du corps. Puis les points dont la vitesse est parallèle à $\vec{\omega}$ forment une droite parallèle à $\vec{\omega}$, appelée **Axe mozzi**, passant par le point
$$
P^* = \Omega + \frac{\vec{\omega} \wedge \vec{v}_\Omega}{|\vec{\omega}|^2} ,
$$
et la vitesse commune de ses points est
$$
\vec{v}_{\min} = \frac{I}{|\vec{\omega}|^2}\;\vec{\omega} .
$$
Pour chaque autre point $P$ on a $\vec{v}_P = \vec{v}_{\min} + \vec{\omega} \wedge (P - P^*)$, avec les deux termes orthogonaux, donc $|\vec{v}_P| \ge |\vec{v}_{\min}|$. L’état de mouvement le plus général d’un solide indéformable est donc la somme d’une translation le long d’un axe et d’une rotation autour du même axe, c’est-à-dire un état de mouvement hélicoïdal ; le nombre $p = \dfrac{I}{|\vec{\omega}|^2}$ est l’**hauteur** de l’hélice et égale l’avance par radian de rotation.

::struttura{linee="-0.4,0 3.6,0" tratteggi="0,1 0.18,1.01 0.34,0.86 0.46,0.59 0.55,0.22 0.59,-0.18 0.59,-0.55 0.55,-0.84 0.5,-1 0.45,-1.01 0.41,-0.86 0.41,-0.59 0.45,-0.22 0.54,0.18 0.66,0.55 0.82,0.84 1,1 1.18,1.01 1.34,0.86 1.46,0.59 1.55,0.22 1.59,-0.18 1.59,-0.55 1.55,-0.84 1.5,-1 1.45,-1.01 1.41,-0.86 1.41,-0.59 1.45,-0.22 1.54,0.18 1.66,0.55 1.82,0.84 2,1" punti="0.3,0,P*,centre" frecce="0.3,0,1,0,v_min;2.2,0,3.1,0,ω" etichette="3,-0.4,axe de vissage instantané;2.15,1.2,P" riferimento=0 titolo="Axe Mozzi : ses points ont une vitesse $\vec{v}_{\min}$ parallèle à $\vec{\omega}$, tandis qu’un point $P$ hors axe décrit une hélice"}

:::dimostrazione
On recherche les points $P$ pour lesquels $\vec{v}_P = \lambda\,\vec{\omega}$ pour un certain nombre de $\lambda$. Un premier vérifie que $P^*$ est l’un d’entre eux. De la formule fondamentale et de l’identité du produit triple vecteur
$$
\begin{aligned}
\vec{v}_{P^*} &= \vec{v}_\Omega + \vec{\omega} \wedge \frac{\vec{\omega} \wedge \vec{v}_\Omega}{|\vec{\omega}|^2} \\[6pt]
&= \vec{v}_\Omega + \frac{(\vec{\omega} \cdot \vec{v}_\Omega)\,\vec{\omega} - (\vec{\omega} \cdot \vec{\omega})\,\vec{v}_\Omega}{|\vec{\omega}|^2} \\[6pt]
&= \frac{I}{|\vec{\omega}|^2}\;\vec{\omega} ,
\end{aligned}
$$
d’où la vitesse de $P^*$ est parallèle à $\vec{\omega}$ et égale $\vec{v}_{\min}$. Si $P = P^* + t\,\vec{\omega}$, on a $\vec{\omega} \wedge (P - P^*) = \vec{0}$ et $\vec{v}_P = \vec{v}_{P^*}$, donc toute la droite passant par $P^*$ parallèlement à $\vec{\omega}$ a la même vitesse.

Il reste à exclure l’existence d’autres points. Soit $\vec{v}_P$ soit parallèle à $\vec{\omega}$ et définisse $\vec{d} = P - P^*$. De la formule fondamentale $\vec{v}_P = \vec{v}_{\min} + \vec{\omega} \wedge \vec{d}$, et le vecteur $\vec{\omega} \wedge \vec{d}$ est orthogonal à $\vec{\omega}$. Comme $\vec{v}_P$ et $\vec{v}_{\min}$ sont parallèles à $\vec{\omega}$, leur différence $\vec{\omega} \wedge \vec{d}$ est parallèle à $\vec{\omega}$ et orthogonale à $\vec{\omega}$, donc elle disparaît ; alors $\vec{d}$ est parallèle à $\vec{\omega}$ et $P$ se trouve sur la droite trouvée. L’inégalité $|\vec{v}_P| \ge |\vec{v}_{\min}|$ découle du théorème pythagorien appliqué aux deux termes orthogonaux $\vec{v}_{\min}$ et $\vec{\omega} \wedge (P - P^*)$.
:::
::::

:::osservazione{#atti-di-moto-notevoli titolo="Classification des états de mouvement"}
Le théorème de Mozzi, lu avec la valeur de l’invariant, donne les trois cas possibles pour l’état de mouvement d’un solide indéformable à un instant donné.

- $\vec{\omega} = \vec{0}$ : tous les points ont la même vitesse $\vec{v}_\Omega$ et l’état de mouvement est **translation**. L’axe Mozzi n’est pas défini.
- $\vec{\omega} \neq \vec{0}$ et $I = 0$ : on a $\vec{v}_{\min} = \vec{0}$, d’où les points de l’axe Mozzi sont au repos et l’état de mouvement est **rotationnelle**. L’axe est alors appelé l’axe de rotation instantanée, et pour chaque point $\vec{v}_P = \vec{\omega} \wedge (P - P^*)$.
- $\vec{\omega} \neq \vec{0}$ et $I \neq 0$ : l’état de mouvement est **hélicoïdal**, avec la hauteur $p = \dfrac{I}{|\vec{\omega}|^2}$ et aucun point au repos.

Dans un solide indéformable avec un point fixe $\Omega$, la vitesse de $\Omega$ est nulle, donc $I = 0$ et l’état de mouvement est rotationnel à chaque instant, et l’axe de rotation instantanée passe par le point fixe. C’est le cas des mouvements étudiés dans le sujet sur la dynamique du solide indéformable avec les équations d’Euler.
:::

## Mouvement plan d’un solide et centre instantané de rotation<span id="mouvement-rigide-et-centre-instantané-de-rotation"></span>

:::definizione{#moto-rigido-piano titolo="Mouvement plan d’un solide"}
Un mouvement rigide est **plan** s’il existe un plan fixe, pris comme $Oxy$, de sorte que chaque point du solide se déplace dans un plan parallèle à celui-ci. Dans un mouvement plan, les vitesses sont parallèles à $Oxy$ et la vitesse angulaire est orthogonale au plan :
$$
\vec{\omega} = \dot{\vartheta}\,\hat{k} ,
$$
où $\vartheta$ est l’angle entre une droite fixée au corps et l’axe $x$, positif dans le sens antihoraire. L’invariant cinématique est alors $I = \vec{\omega} \cdot \vec{v}_P = 0$, parce que $\vec{\omega}$ est orthogonal à toutes les vitesses ; par conséquent, un état de mouvement rigide plan est soit translationnel ou rotationnel. Le mouvement d’avion est le cas des exercices d’examen avec des tiges, disques et plaques dans le plan vertical, et tout se réduit à l’étude de la fonction $\vartheta(t)$ et du mouvement d’un point.
:::

::::teorema{#centro-di-istantanea-rotazione titolo="Centre instantané de rotation"}
Laisser un plan de mouvement rigide avec $\dot{\vartheta} \neq 0$ être donné et soit $\Omega$ un point du corps. Ensuite, il existe un seul et unique point $C$ du plan du mouvement avec vitesse zéro, appelé le **centre instantané de rotation**, donné par
$$
C = \Omega + \frac{\hat{k} \wedge \vec{v}_\Omega}{\dot{\vartheta}} ,
$$
et pour chaque point $P$ du corps
$$
\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C) .
$$
En particulier, $\vec{v}_P$ est orthogonale pour le segment $CP$ et a une norme $|\dot{\vartheta}|\,|P - C|$. Le centre instantané de rotation réduit donc le calcul des vitesses à celui d’un mouvement circulaire, car, une fois que $C$ a été trouvé, chaque vitesse est obtenue comme produit de $|\dot{\vartheta}|$ par la distance de $C$, avec direction orthogonale au segment de jonction. Le point $C$ appartient au plan fixé au solide et peut tomber en dehors du solide du matériau.

:::dimostrazione
Le centre instantané de rotation est l’intersection de l’axe Mozzi avec le plan du mouvement, parce que l’invariant disparaît et l’axe est orthogonal à $Oxy$ ; il est cependant obtenu directement. On recherche $C$ avec $\vec{v}_C = \vec{0}$ et définit $\vec{d} = C - \Omega$, un vecteur du plan $Oxy$. La formule fondamentale donne
$$
\vec{0} = \vec{v}_\Omega + \dot{\vartheta}\,\hat{k} \wedge \vec{d} .
$$
Une multiplie à gauche par $\hat{k}$ au sens du produit vectoriel et utilise l’identité du produit triple vecteur avec $\hat{k} \cdot \vec{d} = 0$ :
$$
\hat{k} \wedge (\hat{k} \wedge \vec{d}) = (\hat{k} \cdot \vec{d})\,\hat{k} - (\hat{k} \cdot \hat{k})\,\vec{d} = -\,\vec{d} .
$$
Il s’ensuit que $\vec{0} = \hat{k} \wedge \vec{v}_\Omega - \dot{\vartheta}\,\vec{d}$, et depuis $\dot{\vartheta} \neq 0$, on obtient $\vec{d} = \dfrac{\hat{k} \wedge \vec{v}_\Omega}{\dot{\vartheta}}$, qui est l’expression annoncée. Le point ainsi déterminé est unique, car $\vec{d}$ est la seule solution de l’équation. Enfin, écrire la formule fondamentale avec le pôle $C$ et $\vec{v}_C = \vec{0}$ on obtient $\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C)$.
:::
::::

:::osservazione{#costruzione-del-centro titolo="Comment le centre instantané de rotation est construit"}
De la relation $\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C)$ il s’ensuit que $C$ appartient à la droite passant par $P$ orthogonale à $\vec{v}_P$. Connaissant les directions des vitesses de deux points $A$ et $B$, le centre est donc l’intersection de la droite à travers $A$ orthogonale à $\vec{v}_A$ avec la droite à travers $B$ orthogonale à $\vec{v}_B$. Dans les problèmes, les directions sont lues hors des liaisons : un point sur un guide a une vitesse parallèle au guide, un point articulé au sol est au repos et coïncide avec le centre, un corps qui roule sans glissement sur un guide fixe a le centre au point de contact.

Les deux droites orthogonales aux vitesses peuvent aussi se révéler parallèles et distinctes. Dans ce cas, les vitesses de $A$ et de $B$ sont parallèles les unes aux autres, et par équiprojectivité elles sont égales, donc $\dot{\vartheta} = 0$ et l’état de mouvement est translationnel ; dans ce cas on dit que le centre instantané de rotation est à l’infini, dans la direction orthogonale aux vitesses.

::struttura{nodi="A,0,0;B,4.5,1.6" aste="A-B" punti="0,0;4.5,1.6;2.2,-2.2,C,centre" frecce="0,0,1.2,1.2,v_A;4.5,1.6,6.57,0.35,v_B" tratteggi="0,0 2.2,-2.2;4.5,1.6 2.2,-2.2" titolo="Le centre $C$ est l’intersection des droites orthogonales à $\vec{v}_A$ et à $\vec{v}_B$"}
:::

:::esempio{#esempio-guide-ortogonali titolo="Tige dont les extrémités se déplacent sur deux guides orthogonaux"}
Une tige $AB$ de longueur $\ell$ a le point d’arrivée $A$ sur un guide horizontal et le point d’arrivée $B$ sur un guide vertical, et forme l’angle $\vartheta$ avec l’horizontale. Alors
$$
A - O = \ell\cos\vartheta\;\hat{\imath} ,
\qquad
B - O = \ell\sin\vartheta\;\hat{\jmath} ,
$$
donc $\vec{v}_A = -\,\ell\dot{\vartheta}\sin\vartheta\;\hat{\imath}$ et $\vec{v}_B = \ell\dot{\vartheta}\cos\vartheta\;\hat{\jmath}$. La vitesse de $A$ est horizontale et celle de $B$ est verticale, donc le centre instantané de rotation est l’intersection de la droite verticale à travers $A$ avec la droite horizontale à travers $B$ :
$$
C - O = \ell\cos\vartheta\;\hat{\imath} + \ell\sin\vartheta\;\hat{\jmath} .
$$
La distance $|A - C| = \ell\sin\vartheta$ multipliée par $|\dot{\vartheta}|$ rend $|\vec{v}_A|$, comme elle doit le faire. La tige appartient au plan fixé dans lequel $C$ est le quatrième sommet du rectangle $OACB$, et la vitesse angulaire de la tige est $\vec{\omega} = -\,\dot{\vartheta}\,\hat{k}$, car lorsque $\vartheta$ augmente le point d’arrêt $B$ et la tige tourne dans le sens horaire.

::struttura{nodi="A,2.6,0;B,0,1.5" aste="A-B" linee="-0.3,0 3.4,0;0,-0.3 0,2.3" punti="2.6,0;0,1.5;2.6,1.5,C,centre" frecce="2.6,0,1.7,0,v_A;0,1.5,0,2.1,v_B" tratteggi="2.6,0 2.6,1.5;0,1.5 2.6,1.5" etichette="2.15,0.22,ϑ" riferimento=0 titolo="La tige entre deux guides orthogonaux : le centre $C$ ferme le rectangle $OACB$"}
:::

## Base et roulante

:::definizione{#base-e-rulletta titolo="Base et roulante"}
Dans un plan en mouvement rigide avec $\dot{\vartheta} \neq 0$, le centre instantané de rotation change d’instant en instant. La courbe décrite par $C$ dans le plan fixe s’appelle la **base**, ou centrode fixe. La courbe décrite par $C$ dans le plan lié au solide s’appelle la **roulante**, ou centrode mobile. Pour obtenir la base, on exprime les coordonnées $x_C$ et $y_C$ en fonction du paramètre qui détermine la configuration, puis on élimine ce paramètre. Pour obtenir la roulante, on calcule les coordonnées $\xi_C$ et $\eta_C$ de $C$ dans le repère lié au solide, puis on élimine le même paramètre.
:::

:::richiamo{titolo="Composition des vitesses"}
Compte tenu d’un référentiel mobile, la vitesse absolue d’un point est la somme de la vitesse d’entraînement et de la vitesse relative :
$$
\vec{v}_a = \vec{v}_\tau + \vec{v}_r .
$$
Voir le sujet sur la cinématique des mouvements point et relatif.
:::

::::teorema{#rotolamento-rulletta titolo="La roulante roule sans glissement sur la base"}
Dans un mouvement plan du solide où $\dot{\vartheta} \neq 0$, la base et la roulante sont tangentes au point $C$. Le mouvement du solide s’obtient en faisant rouler la roulante sur la base sans glissement.

:::dimostrazione
Considérer le point géométrique $C(t)$. En tant que point de la base, il a pour vitesse $\vec{u}_b = \dfrac{dC}{dt}$ dans le référentiel fixe. En tant que point de la roulante, il a pour vitesse $\vec{u}_r$ dans le référentiel lié au solide. Le théorème sur la composition des vitesses, appliqué au point géométrique $C$, donne
$$
\vec{u}_b = \vec{v}_\tau + \vec{u}_r ,
$$
où $\vec{v}_\tau$ est la vitesse du point du corps qui occupe à cet instant la position $C$. Ce point est le centre instantané de rotation, donc $\vec{v}_\tau = \vec{0}$ et $\vec{u}_b = \vec{u}_r$. Les deux courbes ont donc le même vecteur tangent au point commun $C$, donc elles sont tangentes, et les longueurs d’arc parcourues dans le même intervalle de temps sont égales, parce que les normes des deux vitesses coïncident à chaque instant. Le contact entre la roulante et la base a donc lieu sans glissement.
:::
::::

:::esempio{#esempio-base-rulletta titolo="Base et roulante d’une tige entre deux guides orthogonaux"}
Pour la tige avec ses paramètres sur les deux guides orthogonaux on a trouvé $C - O = \ell\cos\vartheta\;\hat{\imath} + \ell\sin\vartheta\;\hat{\jmath}$, donc $x_C^2 + y_C^2 = \ell^2$, donc la **base** est le cercle avec le centre $O$ et le rayon $\ell$.

Pour déterminer la roulante, on choisit le repère lié au solide, d’origine $A$ et de premier vecteur unitaire $\hat{e}_1 = \dfrac{B-A}{\ell}$, soit $\hat{e}_1 = -\cos\vartheta\;\hat{\imath} + \sin\vartheta\;\hat{\jmath}$ et $\hat{e}_2 = -\sin\vartheta\;\hat{\imath} - \cos\vartheta\;\hat{\jmath}$. De $C - A = \ell\sin\vartheta\;\hat{\jmath}$ on obtient
$$
\xi_C = (C-A) \cdot \hat{e}_1 = \ell\sin^2\vartheta ,
\qquad
\eta_C = (C-A) \cdot \hat{e}_2 = -\,\ell\sin\vartheta\cos\vartheta .
$$
Alors $\xi_C^2 + \eta_C^2 = \ell^2\sin^2\vartheta = \ell\,\xi_C$, c’est-à-dire,
$$
\left( \xi_C - \frac{\ell}{2} \right)^{2} + \eta_C^{2} = \frac{\ell^2}{4} .
$$
Le **roulante** est donc le cercle de diamètre $\ell$ ayant son centre au point médian de la tige. Le mouvement de la tige est donc obtenu en roulant un cercle de rayon $\dfrac{\ell}{2}$ à l’intérieur d’un cercle de rayon $\ell$.

::struttura{nodi="A,2.6,0;B,0,1.5" aste="A-B" linee="-0.4,0 3.3,0;0,-0.4 0,3.3;2.8,0.75 2.75,1.14 2.6,1.5 2.36,1.81 2.05,2.05 1.69,2.2 1.3,2.25 0.91,2.2 0.55,2.05 0.24,1.81 0,1.5 -0.15,1.14 -0.2,0.75 -0.15,0.36 0,0 0.24,-0.31 0.55,-0.55 0.91,-0.7 1.3,-0.75 1.69,-0.7 2.05,-0.55 2.36,-0.31 2.6,0 2.75,0.36 2.8,0.75" tratteggi="2.97,-0.42 2.99,-0.18 3,0.05 2.99,0.29 2.95,0.52 2.9,0.75 2.84,0.98 2.75,1.2 2.65,1.41 2.53,1.61 2.4,1.81 2.25,1.99 2.08,2.16 1.91,2.31 1.72,2.46 1.52,2.58 1.32,2.7 1.1,2.79 0.88,2.87 0.65,2.93 0.42,2.97 0.18,2.99 -0.05,3 -0.29,2.99 -0.52,2.95" punti="2.6,1.5,C,centre;1.3,0.75,M;0,0,O" etichette="0.35,3.2,base;1.2,-1.1,roulante" riferimento=0 titolo="Base de rayon $\ell$ et roulante de rayon $\dfrac{\ell}{2}$, tangentes au centre $C$"}
:::

## Roulement sans glissement

:::definizione{#rotolamento-senza-strisciamento titolo="Roulement sans glissement"}
Deux solides indéformables en contact au point $C$ **Roule sans glissement** si, à chaque instant, le point du premier corps et le point du second corps qui occupent la position $C$ ont la même vitesse :
$$
\vec{v}_C^{\,(1)} = \vec{v}_C^{\,(2)} .
$$
La condition concerne les vitesses des deux points matériels qui occupent la position $C$ à l’instant considéré, alors que le point de contact géométrique en général se déplace. Lorsque le second corps est fixé, l’état devient $\vec{v}_C^{\,(1)} = \vec{0}$, donc $C$ est le centre instantané de rotation du premier corps.
:::

:::teorema{#disco-su-guida-rettilinea titolo="Disque roulant sur un guide rectiligne fixe"}
Un disque de rayon $R$ et centre $G$ rouleaux sans glissement sur un guide horizontal fixe, avec $G - O = s\,\hat{\imath} + R\,\hat{\jmath}$. Alors
$$
\vec{\omega} = -\,\frac{\dot{s}}{R}\;\hat{k} ,
$$
et la vitesse du point $T$ diamétralement opposé au contact est $\vec{v}_T = 2\dot{s}\;\hat{\imath}$. La première égalité découle de la condition $\vec{v}_C = \vec{0}$ écrite au moyen de la formule fondamentale. Poser $\vec{\omega} = \omega\,\hat{k}$ et $C - G = -R\,\hat{\jmath}$, on a
$$
\vec{v}_C = \dot{s}\,\hat{\imath} + \omega\,\hat{k} \wedge (-R\,\hat{\jmath}) = (\dot{s} + \omega R)\,\hat{\imath} ,
$$
qui disparaît si et seulement si $\omega = -\dfrac{\dot{s}}{R}$. Le signe moins dit qu’un disque qui avance vers la droite tourne dans le sens horaire. La vitesse de $T$ est obtenue à partir de la même formule avec $T - G = R\,\hat{\jmath}$, et égale deux fois celle du centre car $T$ est deux fois plus loin de $C$ que $G$. La condition $\dot{s} = -\omega R$ intègre à $s = -R\vartheta + \text{constante}$, avec $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, donc la liaison de rouler pur sur un guide droit est holonome et le disque a un seul degré de liberté.

::struttura{cerchi="2,1,1" linee="-0.3,0 4.6,0" punti="2,1,G,centre de masse;2,0,C,centre;2,2,T" frecce="2,1,2.9,1,v_G;2,2,3.8,2,v_T" coppie="1.4 0.5,-1,ω" titolo="Roulement du disque sans glissement : $\vec{v}_C = \vec{0}$, $|\vec{v}_T| = 2\,|\vec{v}_G|$"}
:::

:::attenzione
Le point de contact d’un disque roulant sans glissement a une vitesse zéro, alors que son accélération n’est pas zéro. Pour le disque roulant sur le guide horizontal, avec $\vec{a}_G = \ddot{s}\,\hat{\imath}$ et $\dot{\vec{\omega}} = -\dfrac{\ddot{s}}{R}\,\hat{k}$, la formule d’accélération donne
$$
\vec{a}_C = \ddot{s}\,\hat{\imath} - \frac{\ddot{s}}{R}\,\hat{k} \wedge (-R\,\hat{\jmath}) - \frac{\dot{s}^{\,2}}{R^2}\,(-R\,\hat{\jmath}) = \frac{\dot{s}^{\,2}}{R}\;\hat{\jmath} ,
$$
direction $C$ vers le centre $G$. Un disque en progression à vitesse constante a donc une accélération zéro au centre et une accélération $\dfrac{\dot{s}^{\,2}}{R}$ au point de contact.
:::

## Angles d’Euler et formules de Poisson

:::definizione{#angoli-di-eulero titolo="Angles d’Euler"}
Soit un solide indéformable avec un point fixe $\Omega$ être donné, et prendre le référentiel fixe $(\Omega; x, y, z)$ et le référentiel lié au solide $(\Omega; \xi, \eta, \zeta)$ avec les vecteurs unitaires $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$. Si $\hat{e}_3 \neq \pm\hat{k}$, les deux plans $xy$ et $\xi\eta$ se croisent dans une droite appelée **ligne des nœuds**, avec vecteur unitaire
$$
\hat{N} = \frac{\hat{k} \wedge \hat{e}_3}{|\hat{k} \wedge \hat{e}_3|} .
$$
Les **Angles d’Euler** sont les trois angles suivants.

- L’angle **Précession** $\psi$, entre $\hat{\imath}$ et $\hat{N}$, mesuré dans le plan $xy$ autour de $\hat{k}$.
- L’angle **nutation** $\vartheta$, entre $\hat{k}$ et $\hat{e}_3$, mesurait environ $\hat{N}$.
- L’angle **rotation propre** $\varphi$, entre $\hat{N}$ et $\hat{e}_1$, mesuré dans le plan $\xi\eta$ autour de $\hat{e}_3$.

Les trois angles localisent l’orientation du corps, et ce sont donc trois coordonnées de Lagrange pour un solide indéformable avec un point fixe ; la configuration est atteinte depuis la position initiale par la rotation de $\psi$ autour de $\hat{k}$, puis celle de $\vartheta$ autour de la droite de nœuds, puis celle de $\varphi$ autour de $\hat{e}_3$.

::struttura{linee="0,0 3.2,0;0,0 0,2.8;0,0 -1.5,-1.1;0,0 1.1,2.3;0,0 2.6,-0.8" tratteggi="-1.5,-1.1 2.6,-0.8" punti="0,0,Ω" etichette="3.3,0.1,x;-1.9,-1.3,y;0.1,2.9,z;1.15,2.45,ζ;2.75,-0.85,N;0.45,0.5,ϑ;1.3,-0.35,ψ" riferimento=0 titolo="Droite des nœuds $\hat{N}$, nutation $\vartheta$ entre $z$ et $\zeta$, précession $\psi$ entre $x$ et $\hat{N}$"}
:::

:::teorema{#formule-di-poisson titolo="Formules de Poisson"}
Soit $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ soit les vecteurs unitaires d’un référentiel fixé à un solide indéformable à vitesse angulaire $\vec{\omega}$. Alors
$$
\dot{\hat{e}}_i = \vec{\omega} \wedge \hat{e}_i
\qquad (i = 1, 2, 3) .
$$
Les formules découlent de la formule fondamentale appliquée aux points $P_i = \Omega + \hat{e}_i$, qui sont des points du corps. D’une part, $\vec{v}_{P_i} = \vec{v}_\Omega + \vec{\omega} \wedge \hat{e}_i$, d’autre part, $\vec{v}_{P_i} = \dfrac{d}{dt}\,(\Omega + \hat{e}_i) = \vec{v}_\Omega + \dot{\hat{e}}_i$ ; en comparant, on obtient la thèse. Ils sont nécessaires chaque fois qu’un vecteur attaché au corps est différencié, par exemple l’axe d’un gyroscope ou le vecteur unitaire d’une tige, et ils sont l’étape clé dans le calcul de la vitesse angulaire à partir des angles d’Euler.
:::

:::teorema{#omega-con-gli-angoli-di-eulero titolo="Vitesse angulaire en fonction des angles d’Euler"}
Pour un solide indéformable à point fixe, la vitesse angulaire se résout le long des trois axes des trois rotations qui définissent les angles d’Euler :
$$
\vec{\omega} = \dot{\psi}\,\hat{k} + \dot{\vartheta}\,\hat{N} + \dot{\varphi}\,\hat{e}_3 .
$$
Ses composantes dans la base liée au solide sont
$$
\begin{aligned}
\omega_\xi &= \dot{\psi}\sin\vartheta\sin\varphi + \dot{\vartheta}\cos\varphi , \\[4pt]
\omega_\eta &= \dot{\psi}\sin\vartheta\cos\varphi - \dot{\vartheta}\sin\varphi , \\[4pt]
\omega_\zeta &= \dot{\psi}\cos\vartheta + \dot{\varphi} ,
\end{aligned}
$$
et la norme est égale
$$
|\vec{\omega}|^2 = \dot{\psi}^{\,2} + \dot{\vartheta}^{\,2} + \dot{\varphi}^{\,2} + 2\,\dot{\psi}\dot{\varphi}\cos\vartheta .
$$
La première égalité s’obtient en appliquant les formules de Poisson à la composition des trois rotations. Les composantes résultent de la projection de $\hat{k}$ et de $\hat{N}$ dans la base liée au solide. Ces expressions sont nécessaires pour écrire l’énergie cinétique d’un solide indéformable avec un point fixe dans les coordonnées de Lagrange, comme on le voit dans le sujet sur les équations de Lagrange.
:::

:::osservazione{#precessioni titolo="Précessions régulières"}
Un mouvement rigide avec un point fixe est appelé un **Précession** si l’angle de nutation $\vartheta$ reste constant, c’est-à-dire si l’axe $\zeta$ attaché au solide forme un angle constant avec l’axe fixe $z$ ; la précession est **régulière** si $\dot{\psi}$ et $\dot{\varphi}$ sont également constants. Dans une précession régulière $\dot{\vartheta} = 0$, donc
$$
\vec{\omega} = \dot{\psi}\,\hat{k} + \dot{\varphi}\,\hat{e}_3 ,
\qquad
|\vec{\omega}| = \sqrt{\dot{\psi}^{\,2} + \dot{\varphi}^{\,2} + 2\,\dot{\psi}\dot{\varphi}\cos\vartheta} ,
$$
et l’norme de la vitesse angulaire est constante. Le vecteur $\vec{\omega}$ forme des angles constants avec $\hat{k}$ et avec $\hat{e}_3$, d’où l’axe de rotation instantanée décrit un cône autour de l’axe fixe, appelé cône fixe, et un cône autour de l’axe fixé, appelé cône mobile ; le mouvement se réalise en roulant le cône mobile sans glissement sur le cône fixe. Les angles $\alpha$ entre $\vec{\omega}$ et $\hat{k}$ et $\beta$ entre $\vec{\omega}$ et $\hat{e}_3$ satisfont à $\alpha + \beta = \vartheta$ lorsque $\vec{\omega}$ se situe entre les deux axes, et ils sont calculés par
$$
\cos\alpha = \frac{\dot{\psi} + \dot{\varphi}\cos\vartheta}{|\vec{\omega}|} ,
\qquad
\cos\beta = \frac{\dot{\psi}\cos\vartheta + \dot{\varphi}}{|\vec{\omega}|} .
$$
:::

## Systèmes de plusieurs solides liés

:::osservazione{#sistemi-collegati titolo="Solides liés"}
Un système formé par plusieurs solides indéformables a une vitesse angulaire pour chaque corps, et les connexions imposent des relations entre les vitesses angulaires et les vitesses des points. Les relations qui se répètent dans les exercices sont celles-ci.

- Articulation interne en un point $A$ commun à deux corps : le point $A$ appartient à la fois au corps $1$ et au corps $2$, donc $\vec{v}_A^{\,(1)} = \vec{v}_A^{\,(2)}$. La formule fondamentale est écrite pour chaque corps avec le pôle $A$.
- Rouleau ou manchon sur un guide fixe : la vitesse du point contraint est parallèle au guide.
- Contact avec le roulement sans glissement : la vitesse du point de contact est la même pour les deux corps ; si l’un d’eux est fixé, le point de contact est le centre instantané de rotation de l’autre.
- Chaîne inextensible étirée entre deux corps : les composants des vitesses des deux paramètres le long de la corde sont égaux.

La procédure est toujours la même : on choisit les paramètres qui localisent la configuration, écrit la position des points notables en fonction d’eux, différencie et impose les connexions. Les vitesses angulaires sont ensuite obtenues à partir de la formule fondamentale ou, dans les mouvements planes, à partir du centre instantané de rotation de chaque corps.
:::

:::esempio{#esempio-disco-asta titolo="Disque et tige articulée en son centre"}
Un disque de rouleaux $R$ et $G$ de rayon, sans glissement sur un guide horizontal fixe, et au centre $G$ une tige $GB$ de longueur $\ell$ est articulée, libre de tourner dans le plan vertical. On prend comme paramètres l’abscisse $s$ de $G$ et l’angle $\vartheta$ entre la tige et la verticale vers le bas, donc le système a deux degrés de liberté. Alors
$$
G - O = s\,\hat{\imath} + R\,\hat{\jmath} ,
\qquad
B - O = (s + \ell\sin\vartheta)\,\hat{\imath} + (R - \ell\cos\vartheta)\,\hat{\jmath} ,
$$
et de la différenciation obtenu
$$
\vec{v}_B = (\dot{s} + \ell\dot{\vartheta}\cos\vartheta)\,\hat{\imath} + \ell\dot{\vartheta}\sin\vartheta\,\hat{\jmath} .
$$
Le roulement sans glissement du disque donne $\vec{\omega}_{\text{disque}} = -\dfrac{\dot{s}}{R}\,\hat{k}$, alors que la tige a $\vec{\omega}_{\text{tige}} = \dot{\vartheta}\,\hat{k}$, parce que l’angle entre la tige et l’axe $x$ est $\vartheta - \dfrac{\pi}{2}$ et sa dérivée est $\dot{\vartheta}$. Les deux vitesses angulaires sont indépendantes, comme cela doit être le cas pour un système à deux degrés de liberté.

::struttura{cerchi="2,1.4,1.4" linee="-0.3,0 5,0" aste="G-B" nodi="G,2,1.4,-;B,3.46,0.18" punti="2,1.4,G,centre de masse;2,0,C,centre" tratteggi="2,1.4 2,0.25" etichette="2.3,0.75,ϑ" frecce="2,1.4,2.9,1.4,v_G" titolo="Roulement du disque avec la tige $GB$ articulée à son centre : deux degrés de liberté, $s$ et $\vartheta$"}
:::
