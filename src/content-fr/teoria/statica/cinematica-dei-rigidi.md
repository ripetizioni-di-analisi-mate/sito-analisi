---
titolo: "Cinématique plane du solide et centre de rotation"
sommario: "Décrire les déplacements infinitésimaux d’un solide dans le plan et d’une chaîne de solides à l’aide des centres de rotation absolus et relatifs, des théorèmes sur les chaînes cinématiques et des diagrammes de déplacement."
---

## Degrés de liberté d’un solide dans le plan

:::definizione{#corpo-rigido-piano titolo="Solide indéformable dans le plan"}
Un **solide en mouvement plan** est un ensemble de points du plan $xy$ dont les distances mutuelles restent constantes quel que soit le déplacement. On peut modéliser les poutres, les poteaux et les plaques d’une structure plane par des solides indéformables si leurs déformations sont négligeables devant leur déplacement global. Cette hypothèse vaut pour l’ensemble de ce cours de statique. L’axe des $x$ est orienté horizontalement vers la droite, celui des $y$ verticalement vers le haut et celui des $z$ vers l’observateur, perpendiculairement à la page. Les rotations dans le sens inverse des aiguilles d’une montre sont positives.
:::

:::definizione{#spostamento-rigido titolo="Déplacement d’un solide indéformable"}
Un déplacement déplace chaque point $P$ du corps vers la position $P'$. Le déplacement est **rigide** s’il y a un point $O$ du corps et un angle $\theta$ de telle sorte que, pour chaque point $P$,
$$
P' = O' + R(\theta)\,(P - O) ,
\qquad
R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} .
$$
En d’autres termes, le corps se déplace en translation avec $O$ et tourne à travers l’angle $\theta$ autour de $O$. La matrice $R(\theta)$ représente la rotation autour de l’origine, comme on l’a vu dans le chapitre sur les cartes linéaires de l’Algèbre linéaire. Puisque $R(\theta)$ conserve des longueurs, les distances entre les points du corps restent constantes. Chaque déplacement de conservation de distance qui ne retourne pas le corps peut être montré pour avoir cette forme. Le vecteur $\vec{s}_P = P' - P$, avec composante horizontale $u_P$ et composante verticale $v_P$, est le **déplacement** du point $P$.
:::

:::definizione{#gradi-di-liberta titolo="Degrés de liberté"}
Le **degrés de liberté** d’un système est les paramètres indépendants qui spécifient ses déplacements. Un déplacement plan du solide indéformable est déterminé par les composants $u_O$ et $v_O$ du déplacement d’un point $O$ et par l’angle de rotation. Ainsi, un solide indéformable dans le plan libre a **trois degrés de liberté**, deux translations et une rotation. Un système de solides indéformables $n$ non connectés a $3n$ degrés de liberté. Des liaisons telles que les appuis, les articulations et les connexions fixes imposent des conditions de déplacement et réduisent les degrés de liberté. La classification des contraintes et le calcul des contraintes scalaires sont discutés dans le chapitre sur les contraintes et l’analyse cinématique. Ici, nous ne considérons que comment les liaisons affectent le centre de rotation.
:::

## Déplacements infinitésimaux d’un solide

Nous étudions les structures en déplacement de petite taille par rapport à leurs dimensions. Pour les petits déplacements, les équations de déplacement du solide indéformable deviennent linéaires.

:::richiamo{titolo="Développement de Taylor à l’ordre un"}
Pour $\theta \to 0$, l’angle étant mesuré en radians, $\sin\theta = \theta + o(\theta)$ et $\cos\theta = 1 + o(\theta)$. Voir le chapitre sur le calcul différentiel et les expansions de Taylor dans l’analyse mathématique 1.
:::

:::richiamo{titolo="Produit vectoriel avec le vecteur unitaire le long de l’axe z"}
Les vecteurs de l’unité de coordination satisfont aux critères $\hat{k} \times \hat{\imath} = \hat{\jmath}$ et $\hat{k} \times \hat{\jmath} = -\hat{\imath}$. Ainsi, pour un vecteur dans le plan, $\hat{k} \times (a\,\hat{\imath} + b\,\hat{\jmath}) = -b\,\hat{\imath} + a\,\hat{\jmath}$ donne ce vecteur tourné dans le sens antihoraire à travers un angle droit. Voir le chapitre sur les vecteurs dans le plan et dans l’espace en Algèbre linéaire.
:::

::::teorema{#spostamenti-infinitesimi titolo="Déplacements infinitésimaux d’un solide"}
Soit $O = (x_O, y_O)$ soit un point du corps avec le déplacement $(u_O, v_O)$, et que $\varphi$ soit la rotation du corps. Les conditions d’ordre négligées sont supérieures à la première en $\varphi$, le déplacement du point $P = (x, y)$ est
$$
u = u_O - \varphi\,(y - y_O) ,
\qquad
v = v_O + \varphi\,(x - x_O) ,
$$
ou, sous forme vectorielle, $\vec{s}_P = \vec{s}_O + \varphi\,\hat{k} \times \overrightarrow{OP}$. Les déplacements de cette forme sont appelés **déplacements infinitésimaux de solides indéformables** (ou mouvements instantanés de solide indéformable). Ils sont linéaires dans les coordonnées ponctuelles et dans les trois paramètres $u_O$, $v_O$ et $\varphi$. La somme de deux déplacements infinitésimaux de solides indéformables est donc un autre déplacement de ce genre. Par exemple, si $O = (0, 0)$ a $u_O = 2\,\mathrm{mm}$ et $v_O = 0$ et que le corps tourne par $\varphi = 0.001\,\mathrm{rad}$, alors le point $P = (3, 4)\,\mathrm{m}$ a $u = 2\,\mathrm{mm} - 0.001 \cdot 4\,\mathrm{m} = -2\,\mathrm{mm}$ et $v = 0.001 \cdot 3\,\mathrm{m} = 3\,\mathrm{mm}$.

:::dimostrazione
Écrire la définition d’un déplacement rigide avec $\theta = \varphi$ et soustraire $P$ des deux côtés. Comme $O' = O + \vec{s}_O$, cela donne
$$
\vec{s}_P = P' - P = \vec{s}_O + \big( R(\varphi) - I \big)(P - O) ,
\qquad
R(\varphi) - I = \begin{pmatrix} \cos\varphi - 1 & -\sin\varphi \\ \sin\varphi & \cos\varphi - 1 \end{pmatrix} .
$$
L’extension Taylor donne $\cos\varphi - 1 = o(\varphi)$ et $\sin\varphi = \varphi + o(\varphi)$, donc au premier ordre
$$
R(\varphi) - I = \begin{pmatrix} 0 & -\varphi \\ \varphi & 0 \end{pmatrix} .
$$
Multiplier cette matrice par le vecteur $P - O$ avec les composantes $x - x_O$ et $y - y_O$ donne les composantes $-\varphi\,(y - y_O)$ et $\varphi\,(x - x_O)$. L’ajout de $\vec{s}_O$ donne les deux formules de composants. Par la règle du produit vectoriel rappelée ci-dessus, $\hat{k} \times \overrightarrow{OP}$ a précisément les composantes $-(y - y_O)$ et $x - x_O$, qui donne la forme vectorielle.
:::
::::

:::teorema{#proiezioni-uguali titolo="Déplacements de deux points le long de la droite les reliant"}
Sous un déplacement rigide infiniment simal, deux points $P$ et $Q$ de le solide ont des éléments de déplacement égaux le long de la droite $PQ$ :
$$
(\vec{s}_P - \vec{s}_Q) \cdot \overrightarrow{QP} = 0 .
$$
Cela découle du théorème sur les déplacements infinitésimaux du solide indéformable avec $O = Q$, puisque $\vec{s}_P - \vec{s}_Q = \varphi\,\hat{k} \times \overrightarrow{QP}$ est perpendiculaire à $\overrightarrow{QP}$. C’est la forme infinitésimale de la condition que la distance entre $P$ et $Q$ reste constante. Ainsi, tous les points d’une poutre horizontale ont le même déplacement horizontal. Si une extrémité a $u = 0$, la poutre entier a $u = 0$.
:::

## Centre de rotation

Un déplacement du solide indéformable infinitésimal avec $\varphi \neq 0$ est une rotation autour d’un point. Une fois ce point connu, les déplacements de tous les autres points suivent directement.

::::teorema{#centro-di-rotazione titolo="Existence du centre de rotation"}
Considérer un déplacement du solide indéformable infinitésimal avec rotation $\varphi \neq 0$. Il y a exactement un point $C$ dans le plan avec un déplacement zéro, appelé **centre de rotation**. Ses coordonnées sont :
$$
x_C = x_O - \frac{v_O}{\varphi} ,
\qquad
y_C = y_O + \frac{u_O}{\varphi} ,
$$
et le déplacement de chaque point $P = (x, y)$ est
$$
u = -\varphi\,(y - y_C) ,
\qquad
v = \varphi\,(x - x_C) .
$$
Le déplacement de $P$ est perpendiculaire au segment $CP$, a une norme $|\varphi|\,\overline{CP}$ et des points dans la direction de la rotation. Le centre peut se trouver à l’extérieur du corps parce que les formules de déplacement s’appliquent dans tout le plan, comme si le corps était étendu par une plaque rigidement fixée à celui-ci.

:::dimostrazione
Un point $(x, y)$ a un déplacement nul si et seulement si
$$
\begin{cases}
u_O - \varphi\,(y - y_O) = 0 \\
v_O + \varphi\,(x - x_O) = 0
\end{cases}
$$
Comme $\varphi \neq 0$, la première équation a la solution unique $y = y_O + \dfrac{u_O}{\varphi}$ et la seconde la solution unique $x = x_O - \dfrac{v_O}{\varphi}$. Le point $C$ ainsi obtenu a un déplacement nul. L’application du théorème sur des déplacements infinitésimaux de solides indéformables avec $C$ à la place de $O$ donne $\vec{s}_P = \varphi\,\hat{k} \times \overrightarrow{CP}$, ce qui donne les formules indiquées. Le vecteur $\hat{k} \times \overrightarrow{CP}$ est $\overrightarrow{CP}$ tourné dans le sens antihoraire à travers un angle droit, donc il est perpendiculaire à $CP$ et a la même longueur.
:::
::::

:::esempio{titolo="Déplacements d’une poutre coudée"}
La poutre plié $ABD$ montré tourne à travers $\varphi = 0.002\,\mathrm{rad}$ autour du centre $C = (1, 3)\,\mathrm{m}$. Les formules de centre de rotation donnent, en millimètres,
$$
\begin{aligned}
A = (0, 0) &: \quad u_A = -0.002 \cdot (0 - 3)\,\mathrm{m} = 6\,\mathrm{mm} , \quad v_A = 0.002 \cdot (0 - 1)\,\mathrm{m} = -2\,\mathrm{mm} \\[4pt]
B = (4, 0) &: \quad u_B = 6\,\mathrm{mm} , \quad v_B = 0.002 \cdot (4 - 1)\,\mathrm{m} = 6\,\mathrm{mm} \\[4pt]
D = (4, 2) &: \quad u_D = -0.002 \cdot (2 - 3)\,\mathrm{m} = 2\,\mathrm{mm} , \quad v_D = 6\,\mathrm{mm}
\end{aligned}
$$
Les points $A$ et $B$ ont la même coordonnées verticales et donc la même $u$. Les points $B$ et $D$ ont la même coordination horizontale et donc la même $v$. Comme un contrôle, $|\vec{s}_A| = \sqrt{6^2 + 2^2}\,\mathrm{mm} \approx 6.32\,\mathrm{mm}$ est égal à $\varphi\,\overline{CA} = 0.002 \cdot \sqrt{10}\,\mathrm{m} \approx 6.32\,\mathrm{mm}$.

::struttura{nodi="A,0,0;B,4,0;D,4,2" aste="A-B;B-D" punti="1,3,C,centro" linee="1,3 0,0;1,3 4,0;1,3 4,2" frecce="0,0,1.05,-0.35,s_A;4,0,4.9,0.9,s_B;4,2,4.3,2.9,s_D" tratteggi="0.36,-0.12 4.36,0.36 4.12,2.36" titolo="Les déplacements de $A$, $B$ et $D$ sont perpendiculaires aux segments qui les relient au centre $C$. Le contour en tirets montre la configuration déplacée avec des déplacements exagérés"}

:::

:::definizione{#centro-improprio titolo="Translation et centre à l’infini"}
Si $\varphi = 0$, le déplacement infinitésimal du solide est une **translation**. Tous les points ont le même déplacement $(u_O, v_O)$, et s’il n’est pas zéro, aucun point n’est stationnaire. Comme $\varphi \to 0$ avec $(u_O, v_O)$ fixe, le centre $C = O + \dfrac{1}{\varphi}(-v_O,\ u_O)$ recule à l’infini dans la direction du vecteur $(-v_O,\ u_O)$, qui est perpendiculaire au déplacement. Une translation est donc décrite comme une rotation autour d’un **centre à l’infini**, le point à l’infini dans la direction perpendiculaire aux déplacements. Par exemple, une poutre de translation verticale a son centre à l’infini dans la direction horizontale. Avec cette convention, tout déplacement infinitésimal non nul d’un solide indéformable admet un centre, à distance finie ou à l’infini. Dans les constructions géométriques, une droite à travers un centre à l’infini est parallèle à la direction de ce centre.
:::

## Localisation du centre de rotation

Dans une structure, le centre de rotation peut généralement être trouvé géométriquement à partir des directions de déplacement autorisées par les liaisons.

:::teorema{#centro-da-due-direzioni titolo="Localisation du centre à partir des directions de déplacement de deux points"}
Soient $A$ et $B$ soient deux points du corps avec des déplacements non nuls dans des directions connues. Le centre de rotation se trouve sur la droite à travers $A$ perpendiculairement à $\vec{s}_A$ et sur la droite à travers $B$ perpendiculairement à $\vec{s}_B$. Si les droites sont distinctes, le centre est leur intersection : un point fini si les droites se rencontrent, ou un point à l’infini s’il est parallèle. Cela découle du théorème de l’existence, puisque chaque déplacement est perpendiculaire au segment du point au centre. Lorsque les deux droites sont parallèles, les déplacements sont parallèles et le corps se déplace en translation. Si les deux lignes coïncident, ce qui signifie que $A$, $B$ et le centre sont collinéaires, les directions seules sont insuffisantes. Nous avons également besoin du rapport des normes de déplacement, qui sont proportionnelles aux distances du centre.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" punti="2,3,C,centro" frecce="0,0,1.2,-0.8,s_A;5,0,6,1,s_B" tratteggi="0,0 2.4,3.6;5,0 1.6,3.4" titolo="Le centre $C$ est l’intersection des droites entre $A$ et $B$ perpendiculairement à leurs déplacements respectifs."}

:::

:::osservazione{#vincoli-e-centro titolo="Effet des appuis extérieurs sur le centre de rotation"}
Un appui externe prescrit la direction du déplacement d’un point et donc une droite sur laquelle le centre du corps soutenu doit se trouver.

- **Appui articulé fixe** à $A$ : le déplacement de $A$ est nul, donc si le corps tourne, son centre est $A$.
- **Appui simple à rouleaux** à $A$ : le point $A$ se déplace le long de la surface d’appui, de sorte que le centre se trouve sur la droite passant par $A$ normalement à cette surface.
- **Bielle** à $A$ (un lien articulé aux deux extrémités, avec son autre extrémité fixe) : le point $A$ se déplace perpendiculairement au lien, de sorte que le centre se trouve sur l’axe du lien.
- **Appui à deux bielles parallèles** : le corps ne peut pas tourner et ne peut traduire que perpendiculairement aux liens, de sorte que le centre se trouve à l’infini dans la direction des liens.

Avec deux rouleaux, ou un rouleau et une liaison à deux forces, le centre est l’intersection des deux droites. Avec une articulation fixe à $A$ et un rouleau à $B$, le centre devrait coïncider avec $A$ et se trouver sur la normale à travers $B$. Si la normale par $B$ ne passe pas par $A$, le corps reste stationnaire. Ces observations sous-tendent l’analyse cinématique présentée dans le chapitre sur les liaisons et l’instabilité.
:::

:::esempio{titolo="Une barre en appui sur le sol et contre un mur"}
La barre $AB$ montrée a un rouleau à $A = (4, 0)$ qui se déplace le long du plancher horizontal et un rouleau à $B = (0, 3)$ qui se déplace le long du mur vertical. La normale au sol par $A$ est la droite $x = 4$, et la normale au mur par $B$ est la droite $y = 3$. Le centre est donc $C = (4, 3)$. Si $A$ déplace $u_A = 6\,\mathrm{mm}$ à droite, la formule $u_A = -\varphi\,(y_A - y_C) = 3\,\mathrm{m} \cdot \varphi$ donne la rotation dans le sens antihoraire $\varphi = 0.002\,\mathrm{rad}$. Ensuite, $v_B = \varphi\,(x_B - x_C) = 0.002 \cdot (-4)\,\mathrm{m} = -8\,\mathrm{mm}$, donc $B$ descend par $8\,\mathrm{mm}$. Les deux déplacements ont le même composant le long de la barre, comme l’exige le théorème sur les composants le long de la droite joignant deux points : $(\vec{s}_A - \vec{s}_B) \cdot \overrightarrow{BA} = 6 \cdot 4 + 8 \cdot (-3) = 0$.

::struttura{nodi="A,4,0;B,0,3" aste="A-B" vincoli="A,carrello;B,carrello,180" punti="4,3,C,centro" tratteggi="4,0 4,3.5;0,3 4.5,3" frecce="4,0,5.3,0,s_A;0,3,0,1.6,s_B" titolo="Les normales aux directions de déplacement des deux rouleaux se croisent au centre $C$"}

:::

## Systèmes de solides et centres relatifs

Une structure composée de plusieurs organes auxquels s’ajoutent des liaisons internes qui peuvent se déplacer est appelée une **chaîne cinématique**. Chaque corps a son propre déplacement infinitésimal rigide, avec sa propre rotation et son propre centre.

:::definizione{#centro-relativo titolo="Centre de rotation relatif"}
Soient $i$ et $j$ soient deux corps dans un système soumis à des déplacements de solides indéformables infinitésimaux $\vec{s}_i$ et $\vec{s}_j$ avec des rotations $\varphi_i$ et $\varphi_j$, étendues à l’ensemble du plan. Le **centre de rotation relatif** $C_{ij}$ est le point auquel les deux déplacements coïncident :
$$
\vec{s}_i(C_{ij}) = \vec{s}_j(C_{ij}) .
$$
La différence $\vec{s}_j - \vec{s}_i$ est un déplacement infinitésimal rigide avec rotation $\varphi_j - \varphi_i$. C’est le déplacement du corps $j$ vu par un observateur attaché au corps $i$, et son centre est $C_{ij}$. Par le théorème de l’existence pour le centre de rotation, $C_{ij}$ existe et est unique si $\varphi_i \neq \varphi_j$, et est à l’infini si $\varphi_i = \varphi_j$. Aussi, $C_{ij} = C_{ji}$. Pour les distinguer des centres relatifs, les centres $C_1$, $C_2$,... des corps individuels sont appelés **centres absolus**.
:::

:::osservazione{#vincoli-interni-e-centro titolo="Effet des liaisons internes sur le centre relatif"}
- Une **articulation interne** à $B$ entre les corps $i$ et $j$ nécessite le même déplacement de $B$ vu comme un point de chaque corps, donc $C_{ij} = B$.
- Un **bielle interne** relie les deux corps et ne permet que des déplacements relatifs perpendiculaires au lien. $C_{ij}$ se trouve donc sur l’axe de liaison.
- Une **liaison interne par deux bielles parallèles** empêche la rotation relative, donc $\varphi_i = \varphi_j$ et $C_{ij}$ est le point à l’infini dans la direction des liens.
:::

## Théorèmes des chaînes cinématiques

Les centres d’une chaîne peuvent être trouvés en utilisant deux théorèmes de colinéarité qui suivent de la définition d’un centre relatif.

::::teorema{#primo-teorema-catene titolo="Premier théorème des chaînes cinématiques"}
Soient $1$ et $2$ soient deux solides indéformables avec des centres absolus $C_1$ et $C_2$ et un centre relatif $C_{12}$. Si leurs rotations $\varphi_1$ et $\varphi_2$ ne sont pas toutes les deux nulles, alors $C_1$, $C_2$ et $C_{12}$ sont collinéaires. Lorsque les centres absolus sont finis, les rotations satisfont
$$
\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}} .
$$
Le théorème localise un centre lorsque les deux autres sont connus, ou quand l’un des autres centres et une droite contenant le troisième sont connus. La relation vectorielle donne le rapport des rotations. Si $C_{12}$ se trouve à l’intérieur du segment $C_1 C_2$, les corps tournent dans des directions opposées. Si elle se trouve à l’extérieur, ils tournent dans la même direction. Si un centre absolu est à l’infini, la colinéarité signifie que la ligne reliant $C_{12}$ à l’autre centre est parallèle à la direction du centre à l’infini.

:::dimostrazione
Écrire le déplacement de $C_{12}$ de deux façons. D’abord supposez que les deux centres absolus sont finis. Vue comme un point de corps $1$ tournant autour de $C_1$ et de corps $2$ tournant autour de $C_2$, le point $C_{12}$ a des déplacements
$$
\vec{s}_1(C_{12}) = \varphi_1\,\hat{k} \times \overrightarrow{C_1 C_{12}} ,
\qquad
\vec{s}_2(C_{12}) = \varphi_2\,\hat{k} \times \overrightarrow{C_2 C_{12}} .
$$
Par la définition d’un centre relatif, les deux déplacements sont égaux, donc $\hat{k} \times \big( \varphi_1\,\overrightarrow{C_1 C_{12}} - \varphi_2\,\overrightarrow{C_2 C_{12}} \big) = \vec{0}$. Le produit $\hat{k} \times \vec{w}$ est le vecteur $\vec{w}$ tourné à travers un angle droit, et il disparaît uniquement pour $\vec{w} = \vec{0}$. Par conséquent, $\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}}$. Si les deux rotations ne sont pas nulles, les vecteurs $\overrightarrow{C_1 C_{12}}$ et $\overrightarrow{C_2 C_{12}}$ sont parallèles et partagent le paramètre $C_{12}$, de sorte que $C_1$, $C_2$ et $C_{12}$ sont collinéaires. Si au lieu de $\varphi_2 = 0$, la relation donne $\varphi_1\,\overrightarrow{C_1 C_{12}} = \vec{0}$ avec $\varphi_1 \neq 0$. Ainsi $C_{12} = C_1$ et les trois points sont à nouveau collinéaires.

Maintenant, supposez que le corps $2$ se déplace en translation par $\vec{d} \neq \vec{0}$, donc $C_2$ est à l’infini. L’égalité des déplacements à $C_{12}$ devient $\varphi_1\,\hat{k} \times \overrightarrow{C_1 C_{12}} = \vec{d}$. $\overrightarrow{C_1 C_{12}}$ est donc perpendiculaire à $\vec{d}$, et la droite $C_1 C_{12}$ est perpendiculaire aux déplacements du corps $2$. Il est donc parallèle à la direction du centre à l’infini $C_2$.
:::
::::

:::osservazione{#centri-non-allineati titolo="Centres non alignés"}
Si les liaisons exigent $C_1$, $C_2$ et $C_{12}$ pour occuper trois positions finies non colinéaires, le premier théorème de chaîne cinématique ne peut être satisfait que par $\varphi_1 = \varphi_2 = 0$, donc au maximum les deux corps peuvent traduire. Pour un arc à trois articulations avec des articulations fixes $A$ et $B$ et une articulation interne $C$ non collinéaire, les centres sont $C_1 = A$, $C_2 = B$ et $C_{12} = C$. L’arc reste stationnaire parce que les articulations fixes empêchent également la translation. C’est la base de la méthode des centres en analyse cinématique, discutée dans le chapitre sur les liaisons et l’instabilité.
:::

:::esempio{titolo="Portique à articulation interne"}
Le portique de porte indiqué est constitué par le solide $1$, comprenant la colonne $AB$ et le segment de poutres de croisement $BD$, et le solide $2$, comprenant le segment de poutres de croisement $DE$ et la colonne $EF$. À $A = (0, 0)$, il y a une articulation fixe, à $D = (3, 4)$ une articulation interne et à $F = (6, 0)$ un rouleau se déplaçant le long d’une surface horizontale. L’articulation fixe donne $C_1 = A$ et l’articulation interne donne $C_{12} = D$. Le centre $C_2$ se trouve sur la droite verticale passant par $F$, normalement à la surface d’appui, et, par le premier théorème de chaîne cinématique, sur la droite $AD$ avec l’équation $y = \dfrac{4}{3}x$. Donc $C_2 = (6, 8)$. La relation entre les rotations donne
$$
\varphi_1 \begin{pmatrix} 3 \\ 4 \end{pmatrix} = \varphi_2 \begin{pmatrix} 3 - 6 \\ 4 - 8 \end{pmatrix}
\quad\Longrightarrow\quad
\varphi_2 = -\varphi_1 .
$$
Les corps tournent dans des directions opposées parce que $D$ se trouve à l’intérieur du segment $C_1 C_2$. Le rouleau $F$ se déplace par $u_F = -\varphi_2\,(y_F - y_{C_2}) = -8\,\mathrm{m} \cdot \varphi_1$, à gauche si $\varphi_1 > 0$.

::struttura{nodi="A,0,0;B,0,4;D,3,4;E,6,4;F,6,0" aste="A-B;B-D;D-E;E-F" cerniere="D" vincoli="A,cerniera;F,carrello" punti="6,8,C_2,centro" etichette="-1,0.5,C_1;2.4,4.6,C_12" tratteggi="0,0 6.3,8.4;6,0 6,8.5" titolo="Le centre $C_2$ est où la droite verticale à travers le rouleau $F$ rencontre la droite reliant $C_1 = A$ et $C_{12} = D$"}

:::

::::teorema{#secondo-teorema-catene titolo="Deuxième théorème des chaînes cinématiques"}
Soit $1$, $2$ et $3$ soient trois solides indéformables qui subissent un déplacement avec des rotations $\varphi_1$, $\varphi_2$ et $\varphi_3$ qui ne sont pas toutes égales. Leurs trois centres relatifs $C_{12}$, $C_{13}$ et $C_{23}$ sont collinéaires. Le théorème donne le centre relatif de deux corps qui ne sont pas directement connectés, comme les deux colonnes d’un portique. Avec le premier théorème appliqué à chaque paire de corps, il donne les droites contenant les centres d’une chaîne de trois corps.

:::dimostrazione
Considérer les déplacements par rapport au corps $1$, à savoir $\vec{s}_2 - \vec{s}_1$ et $\vec{s}_3 - \vec{s}_1$. Ce sont des déplacements infinitésimaux rigides avec rotations $\varphi_2 - \varphi_1$ et $\varphi_3 - \varphi_1$, qui ne sont pas tous les deux zéros. Par définition du centre relatif, le centre de $\vec{s}_2 - \vec{s}_1$ est $C_{12}$ et le centre de $\vec{s}_3 - \vec{s}_1$ est $C_{13}$. Les deux déplacements relatifs coïncident au point où $\vec{s}_2 - \vec{s}_1 = \vec{s}_3 - \vec{s}_1$, c’est-à-dire où $\vec{s}_2 = \vec{s}_3$. Leur centre relatif est donc $C_{23}$. L’application du premier théorème de chaîne cinématique à ces déplacements comme s’ils appartenaient à deux corps montre que $C_{12}$, $C_{13}$ et $C_{23}$ sont collinéaires.
:::
::::

:::esempio{titolo="Mécanisme à quatre barres"}
Dans le portique montré, les corps $1 = AB$, $2 = BC$ et $3 = CD$ sont reliés par des articulations internes $B = (0, 4)$ et $C = (3, 4)$, et $A = (0, 0)$ et $D = (6, 0)$ sont des articulations fixes. Ainsi, $C_1 = A$, $C_3 = D$, $C_{12} = B$ et $C_{23} = C$. Par le premier théorème de chaîne cinématique, $C_2$ se trouve sur la droite $C_1 C_{12}$, c’est-à-dire $x = 0$, et sur la droite $C_3 C_{23}$ avec l’équation $y = -\dfrac{4}{3}(x - 6)$, donnant $C_2 = (0, 8)$. Le centre $C_{13}$ se trouve sur la droite $C_1 C_3$, c’est-à-dire $y = 0$, et, par le second théorème, sur $C_{12} C_{23}$, c’est-à-dire $y = 4$. Les deux droites sont parallèles, donc $C_{13}$ est le point à l’infini dans la direction horizontale et les deux colonnes ont la même rotation, $\varphi_3 = \varphi_1$. L’application du premier théorème aux corps $1$ et $2$ donne $\varphi_1 \cdot (0, 4) = \varphi_2 \cdot (0, -4)$, donc $\varphi_2 = -\varphi_1$.

::struttura{nodi="A,0,0;B,0,4;C,3,4;D,6,0" aste="A-B;B-C;C-D" cerniere="B;C" vincoli="A,cerniera;D,cerniera" punti="0,8,C_2,centro" tratteggi="0,4 0,8.4;6,0 -0.3,8.4" titolo="Le centre de croisement $C_2$ est l’endroit où se rencontrent les deux axes de colonne. Le centre relatif $C_{13}$ des colonnes se trouve à l’infini parce que $AD$ et $BC$ sont parallèles"}

:::

## Diagrammes de déplacement

Pour chaque corps en chaîne, le déplacement vertical ne dépend que de la coordonnée horizontale et le déplacement horizontal que de la coordonnée verticale. Les deux peuvent être tracés comme des diagrammes linéaires à la pièce.

:::teorema{#diagrammi-spostamenti titolo="Déplacements verticaux et horizontaux d’un solide"}
Soit $i$ soit un corps avec $C_i = (x_{C_i}, y_{C_i})$ centre fini et rotation $\varphi_i$. Le déplacement vertical de tout point dépend uniquement de sa coordination horizontale, et le déplacement horizontal, seulement de sa coordination verticale :
$$
v = \varphi_i\,(x - x_{C_i}) ,
\qquad
u = -\varphi_i\,(y - y_{C_i}) .
$$
Ceci découle des formules du centre de rotation. Dans le **Diagramme de déplacement vertical** $v(x)$ d’une chaîne, tracé le long d’une ligne de base horizontale, chaque corps contribue donc à un segment de ligne avec la pente $\varphi_i$ et la valeur zéro sur la ligne verticale à travers son centre $C_i$. Dans le **diagramme de déplacement horizontal** $u(y)$, tracé le long d’une ligne de base verticale, chaque segment de le solide a une pente $-\varphi_i$ et une valeur zéro sur la ligne horizontale à travers son centre. Pour un corps en translation, $u$ et $v$ sont constants. À l’articulation interne, les diagrammes sont continus car l’articulation a le même déplacement que celui considéré comme un point de chaque corps.
:::

:::osservazione{#spostamenti-di-una-catena titolo="Déplacements d’une chaîne à un degré de liberté"}
Dans une chaîne à un degré de liberté, tous les déplacements dépendent d’un seul paramètre, généralement de la rotation $\varphi_1$ d’un seul corps. Une fois les centres absolus et relatifs connus, utilisez $\varphi_1$ dans la relation $\varphi_i\,\overrightarrow{C_i C_{ij}} = \varphi_j\,\overrightarrow{C_j C_{ij}}$ du premier théorème de chaîne cinématique pour trouver les rotations des autres corps, travaillant d’un corps à l’autre. Les formules de centre de rotation donnent ensuite les déplacements de points. À une articulation interne, le déplacement trouvé des deux corps qu’il relie doit être accepté, ce qui fournit un contrôle. Le diagramme de déplacement vertical d’un mécanisme donne le travail virtuel des charges verticales et, par la méthode cinématique, influence les droites. Voir les chapitres sur le principe des travaux virtuels et sur les droites d’influence.
:::

:::esempio{titolo="Poutre composée de deux solides"}
La poutre montrée a une articulation fixe à $A = (0, 0)$, une articulation interne à $B = (4, 0)$ et un rouleau à $C = (7, 0)$ se déplaçant sur une surface horizontale. Les centres sont $C_1 = A$ et $C_{12} = B$. Le centre $C_2$ se trouve sur la verticale à travers $C$ et sur la droite $AB$, donnant $C_2 = C$. Le premier théorème de chaîne cinématique donne $\varphi_1 \cdot 4\,\mathrm{m} = \varphi_2 \cdot (4 - 7)\,\mathrm{m}$, donc $\varphi_2 = -\dfrac{4}{3}\varphi_1$. Les déplacements verticaux sont
$$
\begin{aligned}
v(x) &= \varphi_1\,x & &(0 \le x \le 4\,\mathrm{m}) \\[4pt]
v(x) &= -\frac{4}{3}\varphi_1\,(x - 7) & &(4\,\mathrm{m} \le x \le 7\,\mathrm{m})
\end{aligned}
\ ,
$$
et à l’articulation $B$ les deux segments donnent la même valeur $v_B = 4\,\mathrm{m} \cdot \varphi_1$.

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,carrello" tratteggi="0,0 4,1 7,0" titolo="Poutre à deux corps et configuration déplacée (dépassée) pour $\varphi_1 > 0$"}

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,carrello" diagramma="0,0,4,0,s;4,0,7,0,4-4*s/3" titolo="Diagramme de déplacement vertical $\dfrac{v}{\varphi_1}$ ($\mathrm{m}$)"}

:::

:::esempio{titolo="Poutre sur un appui à deux bielles parallèles"}
Sur la figure, le solide $1$ de la poutre est articulé en $A = (0, 0)$ sur un appui fixe. L’articulation interne $B = (4, 0)$ l’associe au corps $2$, et au corps $C = (7, 0)$ $2$ a un appui de liaison parallèle avec des liaisons horizontales. L’appui empêche le corps $2$ de tourner ou de traduire horizontalement, donc $C_2$ est le point à l’infini dans la direction horizontale. La ligne $C_1 C_{12}$ est la ligne horizontale $AB$, de sorte que les trois centres sont collinéaires et la chaîne peut se déplacer. Le corps $1$ tourne autour de $A$ et le corps $2$ se déplace en translation verticalement par le déplacement de $B$, $v = 4\,\mathrm{m} \cdot \varphi_1$. Le diagramme de déplacement vertical se compose d’un segment incliné sur $AB$ et d’un segment horizontal sur $BC$.

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,doppio-pendolo,0" tratteggi="0,0 4,1 7,1" titolo="Corps $BC$ a son centre à l’infini dans la direction horizontale et se déplace en translation verticalement (configuration déplacée montrée en tiret)"}

:::
