---
titolo: "Treillis, méthode des nœuds et méthode des sections de Ritter"
sommario: "Reconnaître un treillis isostatique et déterminer les efforts dans ses barres en écrivant l’équilibre des nœuds ou en appliquant la méthode des sections de Ritter."
---

## Modèle du treillis

Les treillis sont des structures légères constituées de barres élancées assemblées en triangles. On peut citer les fermes de toiture, les ponts, les pylônes en treillis et les grues. Le modèle suivant ramène leur étude à celle de l’équilibre de points isolés.

:::definizione{#travatura-reticolare titolo="Treillis"}
Un **treillis** plan est un assemblage de barres reliées à leurs extrémités en des points appelés **nœuds**. Le modèle repose sur les hypothèses suivantes.

- Les barres sont rectilignes. Leur poids propre est négligeable ou a déjà été réparti entre les nœuds.
- Les nœuds sont des articulations parfaites sans frottement. Chaque barre peut donc tourner librement à ses extrémités.
- Les charges extérieures et les réactions d’appui s’exercent uniquement aux nœuds.

On note $n$ le nombre de nœuds, $a$ le nombre de barres et $v$ le nombre de contraintes scalaires extérieures (un appui articulé compte pour $2$, un appui simple ou une bielle pour $1$). Les treillis réels comportent des assemblages soudés ou boulonnés. Le modèle à nœuds articulés permet néanmoins de bien estimer les efforts dans les barres si elles sont élancées et si les charges s’appliquent aux nœuds. Il sert de base au dimensionnement des barres.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 vincoli="A,cerniera;E,carrello" forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3;12 0,12 4,4 m,0.8" titolo="Treillis avec nœuds $n = 8$, éléments $a = 13$ et liaisons externes $v = 3$, chargés aux nœuds de la partie supérieure du chevreuil"}

:::

::::teorema{#aste-solo-sforzo-normale titolo="Les barres d’un treillis ne transmettent que des efforts normaux"}
Selon les hypothèses du modèle, chaque élément d’un treillis en équilibre est soumis à deux forces égales et opposées. Ceux-ci agissent à ses extrémités le long de son axe. L’élément est donc en traction ou en compression, et la seule force interne à n’importe quelle section est un effort normal qui est constante le long de l’élément. Un tel élément est appelé un **élément de deux forces**. Un seul chiffre décrit ainsi son chargement interne.

:::dimostrazione
Un corps en équilibre sous seulement deux forces doit avoir les deux forces sur la même droite d’action. Élément isolé $AB$. Aucune charge n’agit le long et son poids est négligeable, de sorte que les seules forces sur elle proviennent des articulations $A$ et $B$. Parce que les articulations sont sans frottement, elles ne transmettent aucun couple. Les deux forces sur l’élément sont donc $\vec{F}_A$ à $A$ et $\vec{F}_B$ à $B$. L’équilibre de la force donne $\vec{F}_B = -\vec{F}_A$. Prendre des moments autour de $A$ nécessite que le moment de $\vec{F}_B$ environ $A$ soit zéro, donc la droite d’action de $\vec{F}_B$ passe par $A$. Les deux forces agissent donc sur la droite $AB$, qui est l’axe d’un élément droit. Si la pièce est coupée à une section quelconque, l’équilibre de l’une ou l’autre des parties nécessite un effort normal égale à $|\vec{F}_A|$ à la coupe. L’effort normal est donc la même à chaque section.
:::
::::

:::definizione{#sforzo-nelle-aste titolo="Effort dans une barre et convention de signe"}
L’**élément de la force** $N_{AB}$ dans l’élément $AB$ est sa effort normal constant, positive dans **traction** et négative dans **compression**. Au nœud $A$, l’élément exerce la force
$$
\vec{N}_{AB} \text{ appliquée à } A = N_{AB}\,\hat{e}_{AB} ,
\qquad
\hat{e}_{AB} = \frac{\overrightarrow{AB}}{L_{AB}} ,
$$
où $\hat{e}_{AB}$ est le vecteur unitaire dirigé de $A$ vers $B$ et $L_{AB}$ est la longueur de l’élément. Un élément de traction *Tirs* ses articulations vers lui-même, tandis qu’un élément de compression *Pousser* les loin. Cette convention nous permet d’écrire les équations conjointes avec toutes les forces inconnues des éléments supposées traction. Le signe de chaque résultat identifie alors la traction ou la compression. Par exemple, $N_{AB} = -20\,\mathrm{kN}$ signifie que la partie $AB$ porte une force de compression de norme $20\,\mathrm{kN}$.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" reticolare=1 forze="-1.3 0,-1.3,0,;5.3 0,1.3,0," etichette="-1.1,0.35,N_AB;4.6,0.35,N_AB" riferimento=0 titolo="Élément en traction. Les articulations s’élèvent vers l’extérieur à ses extrémités avec des forces de norme $N_{AB} > 0$. L’élément exerce une force égale et opposée sur chaque nœud, dirigée vers l’élément"}

:::

## Décompte des barres et des contraintes

Avant de déterminer les efforts dans les barres, vérifier que le treillis est isostatique. Le décompte se déduit de celui effectué pour un système de solides.

:::richiamo{titolo="Contraintes dans un système de solides"}
Dans le plan, un système de $c$ solides indéformables possède $3c$ degrés de liberté avant la mise en place des liaisons. Si $s$ est le nombre de contraintes scalaires, $l$ le degré d’instabilité cinématique et $i$ le degré d’indétermination statique, alors $3c - s = l - i$. Une articulation reliant $k$ solides impose l’équivalent de $2(k - 1)$ contraintes scalaires. Le chapitre sur les liaisons et l’analyse cinématique utilise $n$ pour le nombre de corps. Ici $n$ indique le nombre de nœuds.
:::

::::teorema{#regola-2n titolo="La condition 2n = a + v"}
Considérer un treillis avec des articulations $n$, des éléments $a$ et des liaisons externe $v$. Soient $l$ et $i$ indiquent ses degrés d’instabilité cinématique et d’indétermination statique. Alors
$$
2n - (a + v) = l - i .
$$
La condition $2n = a + v$ est donc *nécessaire* pour que le treillis soit isostatique ($l = i = 0$). Si $2n > a + v$, le treillis est instable. Si $2n < a + v$, il est hyperstatique. Pour le treillis Pratt de portée $12\,\mathrm{m}$ soumis à trois forces $P$, on a $2n = 16$ et $a + v = 13 + 3 = 16$, donc la condition est vérifiée.

:::dimostrazione
Traitez chaque élément comme un solide indéformable. Il y a des corps $c = a$ et des degrés de liberté $3a$. Maintenant, comptez les contraintes scalaires. Au nœud $j$, les éléments $k_j$ se rencontrent à une articulation équivalente à des liaisons scalaires $2(k_j - 1)$. Il y a aussi des liaisons externes $v$. Chaque élément a deux extrémités, donc $\sum_j k_j = 2a$, donnant
$$
s = \sum_{j = 1}^{n} 2(k_j - 1) + v = 4a - 2n + v .
$$
La substitution en $3c - s = l - i$ donne $3a - 4a + 2n - v = l - i$, ou $2n - (a + v) = l - i$. Si $2n > a + v$, alors $l - i > 0$ et donc $l \geq 1$. Si $2n < a + v$, alors $i \geq 1$.
:::
::::

:::attenzione
La condition $2n = a + v$ n’est pas suffisante. Le treillis montrée a $n = 6$, $a = 9$ et $v = 3$, donnant $2n = a + v = 12$. Le premier panneau a deux diagonales et le second n’en a aucune. Le quadrilatère $BCGE$ peut changer de forme lorsque ses éléments tournent à leurs articulations, de sorte que le treillis est instable ($l = 1$). Un élément du premier panneau est redondant, de sorte que le treillis est également hyperstatique ($i = 1$). L’arrangement des éléments et les mesures d’appui doivent être vérifiés avec le décompte.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,0,3;E,3,3;G,6,3" aste="A-B;B-C;D-E;E-G;A-D;B-E;C-G;A-E;B-D" reticolare=1 vincoli="A,cerniera;C,carrello" quote="A,B,3 m,1.3;B,C,3 m,1.3" titolo="$2n = a + v$, mais le panneau $BCGE$ est un quadrilatère articulé par articulations. Le treillis a à la fois un mécanisme et une retenue redondante"}

:::

:::definizione{#travatura-semplice titolo="Treillis simple"}
Un **simples treillis** est construit en commençant par trois éléments formant un triangle et ajoutant une jointure à la fois, connectée aux nœuds existants par deux éléments *non collinéaire*. Le triangle comporte des articulations $3$ et des éléments $3$. Chaque étape ajoute un nœud et deux barres, donc pour un treillis simple
$$
a = 2n - 3 .
$$
Pratt, Howe et Warren, y compris les treillis de la travée $12\,\mathrm{m}$ portant trois forces $P$, sont des treillis simples. Ils peuvent être construits à partir du triangle à partir d’un appui et travailler vers l’autre.
:::

::::teorema{#travatura-semplice-isostatica titolo="Isostaticité des treillis simples"}
Une simple treillis agit comme un seul solide indéformable. Il est isostatique s’il a $v = 3$ correctement disposé les contraintes scalaires externes, ce qui signifie que les droites d’action de la réaction ne sont pas toutes parallèles ou simultanées à un seul point. La condition $2n = a + v$ tient alors parce que $a + v = 2n - 3 + 3$.

:::dimostrazione
Le triangle initial est rigide car trois longueurs latérales fixes déterminent un triangle. Supposons que la pièce déjà construite soit rigide, et ajoutez un nœud $P$ relié à deux de ses nœuds $Q_1$ et $Q_2$ par des éléments non collinéaires. Tout déplacement de $P$ par rapport à la partie existante qui conserve la longueur de $PQ_1$ doit être perpendiculaire à $PQ_1$. Un déplacement qui préserve la longueur de $PQ_2$ doit également être perpendiculaire à $PQ_2$. Les éléments sont non collinéaires, de sorte que les deux directions perpendiculaires diffèrent. Seul un déplacement nul satisfait aux deux exigences. Par récurrence, le treillis entière est rigide et a donc trois degrés de liberté de solide indéformable. Trois liaisons scalaires bien disposés le font déterminer statiquement, comme pour le solide indéformable dans le chapitre sur l’analyse cinématique.
:::
::::

## Réactions d’appui d’un treillis

Une simple treillis avec des appuis statiques déterminés se comporte comme un solide indéformable. Les réactions d’appui peuvent donc être calculées avant les forces de la membrure, en utilisant les équations d’équilibre pour l’ensemble du treillis.

:::osservazione{#reazioni-travatura titolo="Équations d’équilibre de l’ensemble du treillis"}
Si un treillis est rigide à l’intérieur et possède trois contraintes scalaires externes, ses trois équations d’équilibre global déterminent les trois réactions d’appui, tout comme pour une poutre. Le chapitre sur les équations d’équilibre et les réactions d’appui traite de la façon de choisir les équations et les points sur lesquels prendre des moments. Les forces des éléments sont internes et n’apparaissent pas dans ces équations. Pour le treillis Pratt de portée $12\,\mathrm{m}$, avec $P = 20\,\mathrm{kN}$, une articulation en $A$ et un appui simple en $E$,
$$
\begin{cases}
H_A = 0 \\[4pt]
12\,V_E - 20 \cdot 3 - 20 \cdot 6 - 20 \cdot 9 = 0 \\[4pt]
V_A + V_E - 3 \cdot 20 = 0
\end{cases}
$$
sont les équations pour l’équilibre de force horizontale, l’équilibre des moments autour de $A$ et l’équilibre de force verticale, respectivement. Les résultats sont $V_E = 30\,\mathrm{kN}$ et $V_A = 30\,\mathrm{kN}$, tous deux vers le haut, comme le suggère la symétrie.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" reazioni="A,1.5,0,H_A;A,0,1.5,V_A;E,0,1.5,V_E" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3" titolo="Diagramme du corps libre des treillis avec les appuis remplacés par les réactions $H_A$, $V_A$ et $V_E$"}

:::

## Méthode des nœuds

Une fois les réactions connues, chaque nœud est un point d’équilibre sous les forces de ses éléments connectés et de toute charge ou réaction appliquée là.

::::teorema{#equilibrio-del-nodo titolo="Équilibre d’un nœud"}
Soit $A$ soit un nœud avec les coordonnées $(x_A, y_A)$. Les éléments $AB_1, \dots, AB_k$ y se rencontrent, et les charges appliquées et les réactions d’appui ont résulté $(F_x, F_y)$. Les forces des éléments satisfont alors aux deux équations
$$
\begin{cases}
\displaystyle\sum_{j = 1}^{k} N_{AB_j}\,\frac{x_{B_j} - x_A}{L_{AB_j}} + F_x = 0 \\[12pt]
\displaystyle\sum_{j = 1}^{k} N_{AB_j}\,\frac{y_{B_j} - y_A}{L_{AB_j}} + F_y = 0
\end{cases}
$$
pour l’équilibre de la force horizontale et verticale. Les rapports $\dfrac{x_{B_j} - x_A}{L_{AB_j}}$ et $\dfrac{y_{B_j} - y_A}{L_{AB_j}}$ sont les cosinus de direction de la partie de $A$ vers $B_j$. Pour un élément avec des projections $3\,\mathrm{m}$ et $4\,\mathrm{m}$ et longueur $5\,\mathrm{m}$, il s’agit de $\pm\dfrac{3}{5}$ et $\pm\dfrac{4}{5}$.

:::dimostrazione
Isoler le nœud en coupant les éléments qui y se rencontrent. Les forces agissant à l’articulation sont les forces de l’élément, égales par définition à $N_{AB_j}\,\hat{e}_{AB_j}$, et les charges et réactions appliquées à $A$. Toutes ces forces passent par $A$, donc leurs moments autour de $A$ disparaissent et l’équation du moment tient identiquement. La résolution des deux équations restantes d’équilibre de force le long des axes donne le résultat indiqué.
:::
::::

:::osservazione{#metodo-dei-nodi titolo="Méthode des nœuds"}
La **méthode des articulations** applique l’équilibre à une articulation après l’autre. À chaque étape, sélectionnez un nœud avec au plus deux inconnus et, si deux forces de éléments sont inconnues, avec les deux éléments non collinéaires. Les deux équations articulaires peuvent alors déterminer les deux forces. Un point de départ habituel est une articulation soutenue après le calcul de ses réactions, ou une articulation éloignée des articulations où seuls deux éléments se rencontrent. Il y a des équations de nœud $2n$ et des inconnues de $a + v$. Pour un treillis déterminatrice statique, si les réactions $v = 3$ ont déjà été trouvées à partir de l’équilibre global, trois équations articulaires sont laissées sur un **vérification**. Cette méthode est pratique lorsque les forces de tous les éléments sont nécessaires.
:::

:::esempio{titolo="Treillis triangulaire"}
Le treillis montrée a une articulation à $A$, un rouleau à $B$, et une force vers le bas $P = 24\,\mathrm{kN}$ à $C$. Les éléments $AC$ et $BC$ ont une longueur $5\,\mathrm{m}$. Par symétrie, $H_A = 0$ et $V_A = V_B = 12\,\mathrm{kN}$. Au nœud $A$, l’élément $AB$ a un vecteur d’unité $(1, 0)$ et l’élément $AC$ a un vecteur d’unité $\left(\dfrac{4}{5}, \dfrac{3}{5}\right)$, donc
$$
\begin{cases}
N_{AB} + \dfrac{4}{5}\,N_{AC} = 0 \\[8pt]
\dfrac{3}{5}\,N_{AC} + 12 = 0
\end{cases}
\qquad\Longrightarrow\qquad
N_{AC} = -20\,\mathrm{kN},
\quad
N_{AB} = 16\,\mathrm{kN} .
$$
Élément $AC$ est en **compression** et accord $AB$ est en **traction**. Par symétrie, $N_{BC} = -20\,\mathrm{kN}$. Le nœud $C$ n’a pas été utilisé, son équilibre vertical donne donc un contrôle, $-\dfrac{3}{5}(-20) - \dfrac{3}{5}(-20) - 24 = 12 + 12 - 24 = 0$.

::struttura{nodi="A,0,0;B,8,0;C,4,3" aste="A-B;A-C;B-C" reticolare=1 vincoli="A,cerniera;B,carrello" forze="C,0,-1.6,P" quote="A,B,8 m,1;8 0,8 3,3 m,0.8" titolo="Treillis triangulaire avec force $P$ appliquée au sommet $C$"}

:::

## Barres à effort nul

Dans de nombreuses treillis, certains éléments ont une force zéro dans une condition de chargement particulière. L’identification avant calcul réduit le nombre d’inconnus.

::::teorema{#aste-scariche titolo="Barres à effort nul"}
Considérer un $K$ nœud sans charges appliquées ni appuis externes.

- Si seulement deux éléments non collinéaires se rencontrent à $K$, les deux sont **Éléments de la force zéro**, donc $N = 0$.
- Si trois éléments se rencontrent à $K$ et deux sont collinéaires, le troisième porte une force zéro et les deux éléments collinéaires ont la même effort normal.
- Si seulement deux éléments collinéaires se rencontrent à $K$, ils ont la même effort normal.

Les mêmes conclusions s’appliquent si une réaction de charge ou d’appui à l’articulation agit le long d’un des éléments. Traitez-le comme un élément supplémentaire dans cette direction. Par exemple, dans le treillis Pratt de portée $12\,\mathrm{m}$, les nœuds $B$ et $D$ relient chacun deux barres horizontales colinéaires et une barre verticale, sans charge appliquée. Les verticales $BF$ et $DH$ ont donc une force nulle.

:::dimostrazione
Dans le premier cas, résoudre l’équilibre articulaire perpendiculaire au premier élément. Seul le second élément contribue, avec le coefficient $\sin\theta \neq 0$, où $\theta$ est l’angle entre les deux éléments. Sa force doit donc être nulle. Le même raisonnement donne une force nulle au premier élément. Dans le second cas, projet perpendiculaire aux deux éléments collinéaires. Seul le troisième élément contribue, avec un coefficient non nul parce qu’il n’est pas collinéaire avec les autres, donc il porte aussi une force nulle. La projection le long des deux éléments collinéaires donne alors $N_1 - N_2 = 0$. Dans le troisième cas, il suffit de projeter le long de l’axe commun des éléments.
:::
::::

::struttura{nodi="K,0,0;A,-2.4,0;B,1.6,2.2;L,6,0;C,3.6,0;D,8.4,0;E,6,2.4" aste="K-A;K-B;L-C;L-D;L-E" reticolare=1 nomi=0 punti="0,0,K;6,0,K" etichette="-1.7,0.35,N_1 = 0;1.5,0.6,N_2 = 0;4.3,0.35,N_1;7.4,0.35,N_2 = N_1;6.4,1.6,N_3 = 0" riferimento=0 titolo="Des nœuds déchargés. Deux éléments non collinéaires se rencontrent à gauche. Trois éléments, dont deux collinéaires, se rencontrent à droite"}

:::osservazione{#aste-scariche-necessarie titolo="Rôle des barres à effort nul"}
Un élément qui porte une force zéro dans une condition de chargement peut porter la force sous une autre. De plus, le fait de retirer un élément d’un treillis à durée déterminée réduit $a + v$ à $2n - 1$. La condition $2n = a + v$ montre alors que le treillis est instable. Par exemple, dans le treillis de Pratt de la travée $12\,\mathrm{m}$, enlevant l’élément vertical $BF$ laisserait le nœud $B$ attaché seulement à deux éléments collinéaires, lui permettant de se déplacer verticalement.
:::

## Méthode des sections de Ritter

Lorsque quelques forces de éléments sont nécessaires, il est pratique de trouver chacune d’une seule équation sans résoudre les articulations en séquence.

:::definizione{#sezione-di-ritter titolo="Sections et points de calcul des moments"}
Une **Section amère** est une coupe qui divise un treillis en deux parties en croisant trois éléments dont les droites d’action ne sont ni simultanées ni toutes parallèles. Le **Point d’amorçage** de l’un des trois éléments est l’intersection des droites des deux autres. Si ces deux-là sont parallèles, leur intersection est un point à l’infini. Dans le treillis Pratt de la travée $12\,\mathrm{m}$, la coupe verticale entre $x = 3\,\mathrm{m}$ et $x = 6\,\mathrm{m}$ croise les éléments $FG$, $FC$ et $BC$. Le point Ritter pour $BC$ est $F$, celui pour $FG$ est $C$, et pour $FC$ il est le point à l’infini dans la direction horizontale.
:::

::::teorema{#metodo-di-ritter titolo="Méthode des sections de Ritter"}
Considérer une section Ritter et l’une des deux parties dans lesquelles elle divise le treillis. La force $N_k$ dans l’un des éléments de coupe suit une équation à un seul moment pour cette partie au sujet du point de rupture $R_k$ de l’élément :
$$
M_{R_k}^{\text{est}} + M_{R_k}(N_k) = 0 ,
$$
où les moments dans le sens antihoraire sont positifs, $M_{R_k}^{\text{est}}$ est le moment environ $R_k$ de toutes les charges et réactions agissant sur la partie isolée, et $M_{R_k}(N_k)$ est le moment de l’effort dans l’élément coupé, supposée traction et donc dirigée de la partie isolée vers la coupe. Chaque équation ne contient qu’une seule force de élément inconnue, de sorte qu’une erreur dans une force ne se propage pas aux autres.

:::dimostrazione
Choisir un centre de moment sur lequel les deux autres inconnus ont un bras de levier zéro. La partie isolée est en équilibre, de sorte que les équations d’équilibre tiennent sur n’importe quel point. Les forces sont les charges et les réactions d’appui à ses articulations et les trois forces exercées par les éléments coupés, chacun agissant le long de son propre élément. Les droites des deux éléments autres que $k$ passent par $R_k$, donc leurs moments autour de $R_k$ disparaissent. Ainsi, l’équation du moment autour de $R_k$ ne contient que le $N_k$ inconnu. Son bras moment est non nul parce que sa droite d’action ne passe pas par $R_k$.
:::
::::

:::osservazione{#ritter-aste-parallele titolo="Deux barres parallèles dans la section de coupure"}
Si deux des trois éléments coupés sont parallèles, le point Ritter du troisième élément est à l’infini. Remplacer l’équation du moment par l’équilibre de force de la partie isolée *perpendiculaire* par les deux éléments parallèles. Leurs forces se retirent de cette équation, ne laissant que le troisième. Pour les treillis à accords horizontaux, c’est l’équation d’équilibre de force verticale qui donne la force diagonale.
:::

:::esempio{titolo="Les forces éléments dans le deuxième panneau du treillis initial"}
Avec $P = 20\,\mathrm{kN}$ et $V_A = 30\,\mathrm{kN}$, considérez la partie à gauche de la coupe, contenant les articulations $A$, $B$ et $F$. En supposant que la traction est élevée, les forces des éléments coupés sont $N_{FG}$ à $F$ dirigée vers la droite, $N_{FC}$ à $F$ dirigée vers $C$ avec le vecteur $\left(\dfrac{3}{5}, -\dfrac{4}{5}\right)$ et $N_{BC}$ à $B$ dirigée vers la droite. Prenant des moments dans le sens antihoraire comme positifs,
$$
\begin{cases}
-30 \cdot 3 + 4\,N_{BC} = 0 \\[6pt]
-30 \cdot 6 + 20 \cdot 3 - 4\,N_{FG} = 0 \\[6pt]
30 - 20 - \dfrac{4}{5}\,N_{FC} = 0
\end{cases}
$$
sont les équations pour l’équilibre du moment autour de $F$, l’équilibre du moment autour de $C$ et l’équilibre de la force verticale, respectivement. Ils donnent $N_{BC} = 22.5\,\mathrm{kN}$ (traction), $N_{FG} = -30\,\mathrm{kN}$ (compression) et $N_{FC} = 12.5\,\mathrm{kN}$ (traction).

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" reazioni="A,0,1.5,V_A;E,0,1.5,V_E" tratteggi="4.6,-0.9 4.6,5.4" etichette="4.75,5.3,s" punti="3,4,,centro;6,0,,centro" titolo="Section $s$ et ses points Ritter : $F$ pour les éléments $BC$ et $C$ pour les éléments $FG$. Le point Ritter pour la diagonale $FC$ est à l’infini"}

:::

## Treillis à membrures parallèles

Dans les treillis à chaîne parallèle, les équations de section prennent une forme qui identifie immédiatement les éléments en traction et ceux en compression.

::::teorema{#correnti-e-diagonali titolo="Efforts dans les membrures et les diagonales"}
Considérer un treillis sous des charges verticales avec des accords horizontaux espacés de $h$. Une section verticale coupe l’accord supérieur, l’accord inférieur et une diagonale inclinée à l’angle $\alpha$ vers l’horizontale. Soit $V_s$ soit la somme des forces verticales externes (charges et réactions) à gauche de la coupe, positives vers le haut, et que $M_R$ soit leur moment autour d’un point $R$, pris comme positif *dans le sens horaire*. Alors

- l’accord inférieur porte la force $N_{\text{inférieur}} = \dfrac{M_{R_s}}{h}$, où $R_s$ est l’articulation supérieure de la diagonale coupée ;
- l’accord supérieur porte la force $N_{\text{haut}} = -\dfrac{M_{R_i}}{h}$, où $R_i$ est l’articulation inférieure-cord de la diagonale coupée ;
- la diagonale porte la force $N_d = \dfrac{V_s}{\sin\alpha}$ si elle descend de gauche à droite, et $N_d = -\dfrac{V_s}{\sin\alpha}$ si elle descend vers le haut.

Pour un treillis simplement supportée sous des charges descendantes, $M_R > 0$, donc l’accord inférieur est en traction et l’accord supérieur est en compression. La quantité $M_R$ est égale au moment fléchissant dans une poutre sur deux appuis ayant la même portée et les mêmes charges, à la section avec la coordonnée $x_R$. Comme on l’a vu dans le chapitre sur les forces et les moments internes, les accords portent le moment fléchissant comme un couple de forces avec bras de levier $h$, et la diagonale porte les forces verticales. Le moment fléchissant positif met les fibres inférieures en traction et égale le moment de la partie des forces agissant à sa gauche. Ainsi, $M_R$ indique un moment fléchissant. Le moment de réaction à un encastrement est indiqué par $M_A$ et un couple appliqué par $\mathcal{M}$.

:::dimostrazione
Appliquer la méthode de Ritter sur la partie gauche. Le point Ritter pour l’accord inférieur est $R_s$, une hauteur $h$ au-dessus de cet accord. La force de traction supposée dans l’accord inférieur agit à droite sur la partie gauche. A propos de $R_s$ il produit un moment dans le sens antihoraire $h\,N_{\text{inférieur}}$, tandis que les forces extérieures ont un moment dans le sens antihoraire $-M_{R_s}$. L’équilibre des moments donne $h\,N_{\text{inférieur}} - M_{R_s} = 0$. Pour l’accord supérieur, le point Ritter $R_i$ est une distance $h$ en dessous de l’accord. Sa force de traction vers la droite a un moment dans le sens antihoraire $-h\,N_{\text{haut}}$, et l’équation est $-h\,N_{\text{haut}} - M_{R_i} = 0$. Pour la diagonale, les accords sont parallèles, donc utilisez l’équilibre de force vertical. La force de traction supposée sur la partie gauche agit le long de la diagonale vers la partie droite. Son composante verticale est $-N_d \sin\alpha$ si la diagonale descend et $N_d \sin\alpha$ si elle descend. L’équation correspondante, $V_s - N_d\sin\alpha = 0$ ou $V_s + N_d\sin\alpha = 0$, donne le résultat indiqué.
:::
::::

:::esempio{titolo="Vérification sur le treillis initial"}
Dans la section de l’exemple précédent, $h = 4\,\mathrm{m}$, $R_s = F$ et $R_i = C$. Les forces à gauche donnent $M_{R_s} = 30 \cdot 3 = 90\,\mathrm{kN\,m}$, $M_{R_i} = 30 \cdot 6 - 20 \cdot 3 = 120\,\mathrm{kN\,m}$ et $V_s = 30 - 20 = 10\,\mathrm{kN}$. Diagonal $FC$ descend vers la droite et $\sin\alpha = \dfrac{4}{5}$, donc
$$
N_{BC} = \frac{90}{4} = 22.5\,\mathrm{kN},
\qquad
N_{FG} = -\frac{120}{4} = -30\,\mathrm{kN},
\qquad
N_{FC} = \frac{10}{\frac{4}{5}} = 12.5\,\mathrm{kN},
$$
en accord avec l’exemple en utilisant la méthode de Ritter.
:::

## Configurations usuelles des treillis

Les configurations couramment utilisées diffèrent dans la disposition de leurs diagonales. Pour chaque configuration, les relations de force de l’accord et de la diagonale identifient les éléments porteurs de traction.

:::definizione{#travature-tipo titolo="Treillis de Pratt, de Howe, de Warren et treillis en console"}
Considérer les treillis à chaîne parallèle simplement supportées à leurs extrémités et portant des charges symétriques vers le bas, telles que $V_s > 0$ sur la moitié gauche et $V_s < 0$ sur la droite. Par les relations de force de l’accord et de la diagonale, une diagonale intérieure qui descend *vers le bas* vers la travée moyenne est en traction, et une diagonale qui descend *vers le haut* vers la travée moyenne est en compression.

- Dans un treillis de **Pratt**, les diagonales intérieures descendent vers le centre de la travée et sont donc en **traction**. Les verticales sont soit en compression, soit avec une force zéro. C’est la disposition des treillis de la gamme $12\,\mathrm{m}$ dans les exemples. Ses extrémités inclinées $AF$ et $EH$ sont en compression.
- Dans un treillis **Comment**, les diagonales intérieures s’inclinent vers le milieu de la travée et sont donc en **compression**. Les verticales sont soit en traction, soit avec une force nulle.
- Dans un treillis **C’est pas vrai.**, les diagonales successives descendent alternativement, généralement sans verticales. De la prise en charge vers la travée médiane, les diagonales alternent entre compression et traction.
- Un treillis **Poutre en console** est fixée à un mur à une extrémité et libre à l’autre. Sous les charges descendantes, son accord supérieur est en traction et son accord inférieur est en compression.

La disposition Pratt est bien adaptée à l’acier car ses plus longs éléments, les diagonales, portent une traction et ne sont donc pas sensibles au flambage des éléments de compression.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;B-G;D-G" reticolare=1 vincoli="A,cerniera;E,carrello" forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3" titolo="Treillis Howe. Diagonaux $BG$ et $DG$ pente vers la partie médiane"}

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,1.5,2;G,4.5,2;H,7.5,2" aste="A-B;B-C;C-D;E-G;G-H;A-E;E-B;B-G;G-C;C-H;H-D" reticolare=1 vincoli="A,cerniera;D,carrello" forze="E,0,-1.2,P;G,0,-1.2,P;H,0,-1.2,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;9 0,9 2,2 m,0.8" titolo="Warren treillis avec diagonales alternées et sans verticales"}

::struttura{nodi="A,0,0;B,0,3;C,4,3;D,4,0;E,8,0" aste="A-B;B-C;C-E;A-D;D-E;C-D;A-C" reticolare=1 vincoli="A,cerniera,180;B,carrello,180" forze="E,0,-1.6,P" quote="A,D,4 m,1;D,E,4 m,1;0 0,0 3,3 m,-1.4" titolo="Poutre en console treillis fixé au mur par articulation $A$ et rouleau $B$"}

:::

:::osservazione{#montanti titolo="Efforts dans les montants"}
La force dans un élément vertical découle de l’équilibre de force verticale de son nœud final où aucune diagonale ne se rencontre. Dans le treillis Pratt chargée sur l’accord supérieur, la $CG$ verticale rencontre l’articulation $G$, où les deux éléments collinéaires $FG$ et $GH$ et chargent $P$ se rencontrent également, donc $N_{CG} = -P$. Les verticales $BF$ et $DH$ portent une force zéro selon les règles de l’élément de la force zéro. Si les mêmes charges agissent sur l’accord inférieur, la $BF$ verticale porte la charge à l’articulation $B$ et est en traction avec $N_{BF} = P$.
:::
