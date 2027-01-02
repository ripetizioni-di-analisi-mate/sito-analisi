---
titolo: "Treillis plans"
sommario: "Préciser les hypothèses du modèle de treillis et calculer les efforts et les déformations des barres à partir des équations d’équilibre des nœuds et de la méthode des sections."
---

## De la structure aux barres articulées

:::definizione{#aste-due-forze titolo="Barres soumises à deux forces"}
Un **treillis plan idéal** se compose de barres rectilignes reliées à leurs extrémités par des articulations. Les axes des barres reliées à un même nœud passent par un point unique, où s’appliquent également les charges et les réactions. On néglige le poids des barres ou, par une approximation explicite du modèle, on le remplace par des charges nodales équivalentes. Une articulation permet aux barres qu’elle relie de tourner l’une par rapport à l’autre. Elle transmet donc une force sans transmettre de couple.

Isoler une barre $AB$ soumise uniquement à des forces à ses extrémités. Le moment de la force appliquée en $A$ par rapport à $A$ est nul. L’équilibre impose que la force appliquée en $B$ ait aussi un moment nul par rapport à ce point. Sa droite d’action passe donc par $A$. Les deux forces agissent donc suivant $AB$. Pour assurer l’équilibre en translation, elles doivent avoir la même intensité et des sens opposés. Une barre ainsi chargée est une **barre soumise à deux forces**.

Une coupe à travers une section transversale intérieure expose un effort normal $N_{AB}$ qui est constante le long de la membrure parce qu’aucune autre charge n’agit entre ses extrémités. L’effort tranchant et le moment fléchissant sont zéro. Le signe $N_{AB}>0$ indique une traction. Dans ce cas, l’élément tire les deux nœuds vers le centre. Avec $N_{AB}<0$, l’élément est en compression et pousse ses nœuds vers l’extérieur.
:::

:::esempio{titolo="Triangulation d’un pont"}
Dans une échelle modélisée avec des éléments horizontaux, verticaux et diagonaux, le **accord supérieur** peut être distingué de l’accord inférieur. Les éléments droits sont appelés verticales. Une poutre de plancher peut livrer sa part de la charge du pont au nœud où un accord et une diagonale se rencontrent. Le modèle reçoit ensuite la charge à un nœud, permettant à chaque élément d’être analysé en fonction de sa effort normal. La distance entre les accords est la profondeur du treillis. Dans la méthode des sections, il fournit le bras moment entre deux forces horizontales.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,0,3;E,4,3;F,8,3" aste="A-B;B-C;A-D;B-E;C-F;D-E;E-F;D-B;E-C" vincoli="A,cerniera;C,carrello" reticolare=1 forze="B,0,-1.1,P_B;C,0,-1.1,P_C" quote="A,B,4 m;B,C,4 m;8.55 3,8.55 0,3 m,-0.55" titolo="Étendue à deux panneaux avec des forces appliquées aux nœuds inférieures"}
:::

:::attenzione{titolo="Force appliquée entre deux nœuds"}
Une force verticale appliquée à mi-chemin le long d’un accord horizontal agit directement sur l’élément. Si le segment de l’accord est traité comme une poutre à bout d’articulation, une force centrale de norme $P$ produit un moment de norme $\dfrac{PL}{4}$ à mi-span où $L$ est la norme. Un modèle avec des efforts normaux seulement ne capte pas cette flexion locale. Un modèle de treillis peut encore représenter la trajectoire de charge globale si les éléments porteurs de charges transversales entre les nœuds sont analysés séparément pour leur réponse locale.
:::

:::esempio{titolo="Nœuds et membrures d’un pont ferroviaire"}
La photographie du pont au-dessus de la rivière Gauley montre les accords le long des bords supérieur et inférieur du treillis latérale. Les verticales et les diagonales se rencontrent aux nœuds. Pour l’analyse globale, les charges de pont sont transférées aux nœuds et chaque élément est représenté par son axe.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/ponte-reticolare.webp" alt="Vue latérale d’un pont en acier à treillis montrant ses accords, ses verticales et ses diagonales" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Nœuds et membrures d’un pont ferroviaire. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Railroad_Bridge-27527.jpg">Ken Thomas</a>, <a href="https://creativecommons.org/publicdomain/mark/1.0/">domaine public</a>.</figcaption></figure>
:::

## Stabilité, appuis et nombre de barres

:::osservazione{#stabilita-reticolare titolo="Nombre de barres et disposition des nœuds"}
Soit $j$ soit le nombre de nœuds, $m$ le nombre de éléments et $r$ le nombre de composants de réaction scalaire. Chaque nœud donne deux équations parce que les forces simultanées dans le plan ont deux composantes. Chaque élément introduit un effort normal inconnue, de sorte que le système d’équilibre a des lignes $2j$ et des colonnes $m+r$.

Un treillis déterminatrice statique nécessite $m+r=2j$ et un ensemble complet d’équations indépendantes. Le premier chèque est un compte. La seconde dépend de la géométrie réelle. Si les nombres sont d’accord, la matrice d’équilibre est carrée et donne une solution unique pour chaque chargement d’nœud à condition que son rang soit $2j$. Une matrice singulière admet une combinaison non nulle de forces internes et de réactions en équilibre avec une charge appliquée nulle. Certaines charges articulaires se situent alors en dehors de la gamme de la matrice et ne peuvent être compensées par les actions autorisées dans le modèle.
:::

:::esempio{titolo="Panneaux avec et sans diagonale"}
Considérer un rectangle formé par des éléments reliés par des articulations, avec une articulation à $A$ et un rouleau à $B$ sur une surface horizontale, de sorte que sa réaction est verticale. L’élément inférieur $AB$ reste stationnaire. Les deux verticales peuvent tourner ensemble sans changer de longueur alors que l’élément supérieur se déplace en translation parallèlement à l’élément inférieur. Le rectangle peut donc devenir un parallélogramme. Pour cette structure $j=4$, $m=4$ et $r=3$, donc $m+r=7<8=2j$.

::struttura{nodi="A,0,0;B,4,0;C,4,3;D,0,3" aste="A-B;B-C;C-D;D-A" vincoli="A,cerniera;B,carrello" reticolare=1 tratteggi="0,0 0.9,2.862 4.9,2.862 4,0" titolo="Le quadrilatère articulé par nœud peut se déformer en un parallélogramme"}

L’ajout d’une diagonale entre $A$ et $C$ corrige également la distance $AC$. Les triangles $ABC$ et $ACD$ ont désormais des longueurs latérales prescrites. Les deux sont rigides à condition que chacun ait trois sommets non collinéaires distincts. Le panneau triangulé a donc $m=5$ et satisfait $m+r=8$. Les trois composantes de réaction limitent les trois mouvements planaires du solide indéformable : l’articulation fixe $A$ et la réaction verticale à $B$ a un bras $AB$ moment environ $A$.

::struttura{nodi="A,0,0;B,4,0;C,4,3;D,0,3" aste="A-B;B-C;C-D;D-A;A-C" vincoli="A,cerniera;B,carrello" reticolare=1 titolo="La diagonale partagée divise le panneau en deux triangles"}
:::

:::esempio{titolo="Un appui à rouleaux avec une direction de réaction inefficace"}
Gardez les cinq éléments du panneau triangulé, mais placez le rouleau à $B$ contre un guide vertical. Sa réaction à $B$ est donc horizontale. Sa droite d’action coïncide avec $AB$ et passe par l’articulation à $A$. Toutes les réactions ont un moment zéro sur $A$. Une force horizontale au nœud supérieure a cependant un bras de levier égal à la hauteur du panneau. L’équilibrage de cette charge nécessite un moment extérieur opposé que les réactions spécifiées ne peuvent fournir. Le compte est toujours correct, mais la matrice est singulière. Kinématiquement, une petite rotation autour de $A$ déplace $B$ verticalement, ce qui est précisément la direction que le guide laisse libre.
:::

## Équilibre et déplacements admissibles

:::definizione{#compatibilita-reticolare titolo="Élongation de la partie compatible avec les déplacements articulaires"}
Soient $\mathbf u_A$ et $\mathbf u_B$ soient les déplacements des deux nœuds de la partie $AB$. Pour les déplacements infinitésimaux, l’allongement est la projection de $\mathbf u_B-\mathbf u_A$ sur le vecteur $\mathbf e_{AB}$ de l’unité de la partie non déformée. Ainsi,
$$
\delta L_{AB}=(\mathbf u_B-\mathbf u_A)\cdot \mathbf e_{AB}.
$$
Pour en tirer cette expression, écrivez la longueur du segment déplacé comme norme de $L_{AB}\mathbf e_{AB}+\mathbf u_B-\mathbf u_A$. Le terme linéaire utilisé dans l’expansion de cette norme est la projection indiquée. Parce que seul le terme linéaire est retenu, l’expression décrit le mouvement infinitésimal. Pour un déplacement fini, calculez la nouvelle distance entre les nœuds directement.

Si chaque projection disparaît et que les déplacements articulaires satisfont les appuis, un vecteur de déplacement non nul décrit un mécanisme infinitésimal. Par exemple, le nœud $B$ peut se trouver entre les nœuds fixes $A$ et $C$ sur la même droite horizontale. Un déplacement vertical infinitésimal de $B$ a une projection nulle le long de l’un ou l’autre des éléments. Les longueurs ne changent que pour le second ordre dans le déplacement. Une barre verticale reliant $B$ à un nœud stationnaire changerait de longueur en premier ordre et empêcherait ce mécanisme dans un modèle avec des éléments inextensibles.
:::

:::osservazione{titolo="Directions des barres dans les équations d’équilibre"}
La colonne de matrice d’équilibre pour $AB$ contient $\mathbf e_{AB}$ dans les lignes pour $A$ et $-\mathbf e_{AB}$ dans les lignes pour $B$. Son produit terme à terme avec le vecteur de tous les déplacements articulaires est donc $-\delta L_{AB}$. Pour une réaction à rouleaux, la colonne ne comporte qu’une paire de composantes non nuls, donnés par le vecteur de l’unité dans la direction de réaction. Son produit scalaire avec les déplacements donne le déplacement dans la direction retenue. Si $Q$ est la matrice d’équilibre, la condition $Q^{\mathsf T}\mathbf u=\mathbf 0$ recueille toutes les conditions de compatibilité pour les éléments inextensibles et les appuis stationnaires. La transposition relie ainsi les descriptions statiques et cinématiques de la même géométrie.

Si le rang de $Q$ est $\rho$, il existe des combinaisons indépendantes de forces et de réactions de éléments $m+r-\rho$ qui peuvent s’équilibrer sans charges externes. Le nombre de mécanismes indépendants infinitésimaux est $2j-\rho$. Les deux chiffres peuvent être positifs. Pour le panneau triangulé avec son rouleau contre un guide vertical, des réactions horizontales égales et opposées peuvent être compensées par un effort normal dans la partie inférieure même sans charge appliquée. La même géométrie admet une rotation infinitésimale autour de l’articulation. Il y a donc à la fois une force interne redondante et un mouvement libre, même si $m+r=2j$.
:::

## Réactions d’appui et méthode des nœuds

::::teorema{#metodo-dei-nodi titolo="Méthode des nœuds"}
Considérer un treillis plan idéale en équilibre. Pour le nœud $A$, laissez $\mathbf F_A$ être le résultat de charges et de réactions appliquées directement à $A$. Pour chaque élément $AB$, laissez $L_{AB}$ être sa longueur et $\mathbf e_{AB}$ le vecteur unitaire de $A$ à $B$. L’élément exerce la force $N_{AB}\mathbf e_{AB}$ sur le nœud $A$. Les composants suivent les coordonnées communes, donnant
$$
L_{AB}=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2},\qquad
\mathbf e_{AB}=\frac{(x_B-x_A,\ y_B-y_A)}{L_{AB}}.
$$
A le nœud $A$, les équations sont
$$
\begin{cases}
\displaystyle \sum_B N_{AB} e_{AB,x}+F_{A,x}=0,\\[6pt]
\displaystyle \sum_B N_{AB} e_{AB,y}+F_{A,y}=0.
\end{cases}
$$

:::dimostrazione
Isoler le nœud et remplacer chaque élément par la force qu’il exerce le long de son axe. Toutes les droites d’action passent par le nœud, donc chaque force n’a aucun moment à ce sujet. Les deux équations d’équilibre de force restent, obtenues en projetant la somme des forces sur les axes $x$ et $y$. Au nœud $B$, le même élément a le vecteur d’unité opposé parce que $\mathbf e_{BA}=-\mathbf e_{AB}$. La force scalaire $N_{AB}$ a néanmoins la même valeur aux deux nœuds, puisque son signe décrit l’état de l’ensemble de l’élément.
:::
::::

:::osservazione{titolo="Choix de l’ordre de résolution"}
Isoler d’abord le treillis complète pour déterminer les réactions externes. Les forces internes se produisent dans des paires de paires égales, opposées, collinéaires et annulent donc à la fois l’équilibre de la force et du moment. Avec une articulation à $A$ et une réaction verticale à $B$, prenant des moments autour de $A$ laisse la réaction à la roue comme le seul inconnu à condition que son bras moment soit non nul. L’équilibre de la force donne alors les réactions horizontales et verticales de l’articulation.

Une fois les réactions connues, recherchez un nœud avec au plus deux forces inconnues. Si deux forces sont inconnues, leurs instructions doivent être indépendantes. Si les éléments sont parallèles, les deux colonnes des composantes à vecteur unitaire sont proportionnelles et l’équilibre articulaire donne au plus une condition scalaire indépendante sur les deux inconnues. Ensuite, passez à un nœud adjacente, où la force de élément nouvellement déterminée est connue. Certaines treillis nécessitent que les équations d’équilibre de plusieurs nœuds soient résolues simultanément. Le compte local identifie une courte séquence de solution lorsqu’il en existe ; le système complet peut encore être résolu s’il ne le fait pas.
:::

:::esempio{titolo="Nœud supérieur reliant deux diagonales"}
Dans un treillis triangulaire de la portée $6\,\mathrm m$ et de la hauteur $4\,\mathrm m$, le nœud supérieure $C$ a une coordonnée horizontale $3\,\mathrm m$. Appliquer une charge verticale de $40\,\mathrm{kN}$ à $C$. La charge a la moitié du bras de levier environ $A$ de la réaction à $B$, de sorte que les deux réactions verticales sont égales à $20\,\mathrm{kN}$. Les vecteurs extérieurs de $C$ sont $\left(-\dfrac35,-\dfrac45\right)$ vers $A$ et $\left(\dfrac35,-\dfrac45\right)$ vers $B$.

::struttura{nodi="A,0,0;B,6,0;C,3,4" aste="A-B;A-C;B-C" vincoli="A,cerniera;B,carrello" reticolare=1 forze="C,0,-1.25,40 kN" quote="A,3 0,3 m;3 0,B,3 m;6.5 4,6.5 0,4 m,-0.55" titolo="Géométrie et chargement d’un treillis en triangle isocèle chargé au sommet"}

L’équilibre horizontal nécessite $N_{AC}=N_{BC}$. L’équilibre vertical nécessite $-\dfrac45(N_{AC}+N_{BC})-40\,\mathrm{kN}=0$. Il s’ensuit que $N_{AC}=N_{BC}=-25\,\mathrm{kN}$. Au nœud $A$, la diagonale comprimée exerce une force avec la composante horizontal $-15\,\mathrm{kN}$. Comme la réaction horizontale est nulle, l’équilibre nécessite $N_{AB}=15\,\mathrm{kN}$. L’accord inférieur tire donc le nœud $A$ à droite.

::struttura{nodi="C,0,0,-" reticolare=1 forze="C,0,-1.4,P" etichette="0.16,0.12,C" frecce="0,0,-1.8,-2.4,N_AC;0,0,1.8,-2.4,N_BC" titolo="Les vecteurs unitaires des deux efforts normaux se dirigent d’abord vers l’écart du nœud."}
:::

## Barres à effort nul et transmission des charges

::::teorema{#aste-scariche titolo="Repérage des barres à effort nul"}
Si un nœud non chargé sans réaction relie deux éléments non collinéaires, les deux ont un effort normal nul. Si trois éléments se rencontrent à un nœud sans force extérieure et deux sont collinéaires, le troisième porte une force zéro à condition qu’il pointe dans une direction différente.

:::dimostrazione
Dans le premier cas, une combinaison linéaire de vecteurs dans deux directions indépendantes ne peut disparaître que lorsque les deux coefficients sont nuls. Dans le second cas, le projet force sur une normale aux deux éléments collinéaires. Les projections des deux éléments collinéaires disparaissent. Le vecteur unité du troisième élément a une projection non nulle, donc son coefficient doit être zéro. L’identification d’un élément de force zéro réduit le nombre d’inconnus aux nœuds voisines.
:::
::::

:::esempio{titolo="Montant d’une ferme de toiture"}
La figure montre les éléments horizontaux $AB$ et $BC$ et l’élément vertical $BD$. Au nœud inférieure non chargée $B$, l’équilibre vertical donne $N_{BD}=0$ parce que les deux autres éléments sont horizontaux. Si une force vers le bas de norme $P$ est suspendue à partir de $B$ articulaire, l’équation devient $N_{BD}-P=0$. La partie verticale est alors en traction et transfère la charge au nœud $D$. La géométrie est identique dans les deux modèles ; le résultat change parce que le vecteur de chargement change.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,4,3" aste="A-B;B-C;A-D;B-D;C-D" vincoli="A,cerniera;C,carrello" reticolare=1 forze="D,0,-1.1,P_D" quote="A,B,4 m;B,C,4 m" titolo="La force de la partie verticale $BD$ est nulle pour ce seul cas de charge"}

Un élément de force zéro pour un cas de charge particulier fait toujours partie de la géométrie de la structure. Dans la ferme de toiture, la suppression du montant vertical permet aux deux barres colinéaires $AB$ et $BC$ d’accompagner un déplacement vertical infinitésimal du nœud $B$. Dans une analyse d’équilibre, on peut définir $N_{BD}=0$ pour le cas de charge spécifié. Dans une analyse de stabilité, l’élément vertical compte parce qu’il empêche cette mouvement.
:::

## Sections de Ritter et choix du point de calcul des moments

::::teorema{#metodo-delle-sezioni titolo="Méthode des sections"}
Choisir une section qui coupe plusieurs éléments et sépare le treillis en deux parties. Sur la partie isolée, chaque élément de coupe exerce un effort normal le long de sa propre droite d’action. Si les droites d’action de deux forces inconnues se croisent à $O$, prendre des moments autour de $O$ élimine les deux inconnues. Un troisième inconnu peut être trouvé directement si sa droite d’action a un bras de levier non nul autour de $O$. Si les deux droites à éliminer sont parallèles, projetez plutôt les forces perpendiculaires à leur direction commune.

:::dimostrazione
Ajouter les équations d’équilibre pour toutes les nœuds d’un côté de la coupe. L’élément force interne à cette partie annuler par paires parce qu’ils sont égaux, opposés et collinéaires. Les forces restantes sont les charges et les réactions externes de cette partie et les forces dans les éléments qui traversent la coupure. Une force a un moment zéro sur n’importe quel point de sa droite d’action, donc prendre des moments sur $O$ élimine les deux premiers inconnus. Le coefficient du troisième inconnu est son bras de levier signé. Si deux droites sont parallèles, la projection sur leur normale commune enlève les deux forces et donne la troisième si sa composante normale est non nulle.
:::
::::

:::esempio{titolo="Coupure de trois barres dans un même panneau"}
La section montrée coupe l’accord inférieur $AB$, diagonale $DB$ et l’accord supérieur $DE$. Les droites d’action de $AB$ et $DB$ passent par $B$. L’équilibre des moments autour de $B$ donne donc la force en $DE$ directement, avec le bras de levier $3\,\mathrm m$. Comme les deux accords sont horizontaux, l’équilibre vertical donne la force diagonale. Une fois sa composante horizontale connue, l’équilibre horizontal donne aussi la force de l’accord inférieur. La méthode des nœuds n’est nécessaire que si des forces sont nécessaires dans des éléments supplémentaires.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,0,3;E,4,3;F,8,3" aste="A-B;B-C;A-D;B-E;C-F;D-E;E-F;D-B;E-C" vincoli="A,cerniera;C,carrello" reticolare=1 forze="E,0,-1.0,P_E;F,0,-1.0,P_F" tratteggi="2,-0.8 2,3.9" etichette="2.2,4,s" quote="A,B,4 m;B,C,4 m;8.55 3,8.55 0,3 m,-0.55" titolo="Coupe de deux membrures et d’une diagonale"}

Avec $P_E=12\,\mathrm{kN}$ et $P_F=18\,\mathrm{kN}$, le résultat est $V_A=6\,\mathrm{kN}$. Isoler la partie gauche et supposer que les forces dans les éléments coupés pointent à droite le long de leurs droites d’action respectives. Le moment de $V_A$ autour de $B$ est dans le sens horaire et correspond à $-4V_A$ dans les unités indiquées. Le moment de la force horizontale $N_{DE}$ est $-3N_{DE}$. Donc $N_{DE}=-8\,\mathrm{kN}$. La composante verticale de la force diagonale extérieure est $-\dfrac35 N_{DB}$, ce qui donne $6-\dfrac35N_{DB}=0$ et $N_{DB}=10\,\mathrm{kN}$. La composante horizontale de la force diagonale est $8\,\mathrm{kN}$ et équilibre la force dans l’accord supérieur. L’accord inférieur $AB$ porte une force zéro.

::struttura{nodi="A,0,0;D,0,3;B,4,0;U,2,0,-;V,2,1.5,-;W,2,3,-" aste="A-D;A-U;D-V;D-W" reazioni="A,0,0.85,V_A" frecce="2,0,3.05,0,N_AB;2,1.5,3.05,0.7125,N_DB;2,3,3.05,3,N_DE" tratteggi="2,-0.65 2,3.75;3.05,0.7125 4,0" punti="4,0,O,centro" titolo="Corps libre à gauche avec les forces de éléments coupés et le centre du moment $O=B$"}
:::

## Vérification des efforts calculés dans les barres

:::osservazione{titolo="Vérification indépendante sur un solide isolé"}
Substituer un inconnu à l’équation utilisée pour la trouver satisfait automatiquement à cette équation. Pour vérifier le signe ou la direction unité-vecteur, isoler un corps libre différent. Pour les treillis triangulaires analysées par la méthode des nœuds, le nœud $C$ donne les forces diagonales et l’équilibre horizontal à $A$ donne la force de l’accord. Nœud $B$ fournit une vérification directe. Le vecteur unitaire de la diagonale $BC$ est $\left(-\dfrac35,\dfrac45\right)$ de $B$ vers $C$. Ainsi,
$$
\begin{cases}
-15-\dfrac35(-25)=0,\\[6pt]
20+\dfrac45(-25)=0,
\end{cases}
$$
où les forces sont exprimées en $\mathrm{kN}$. La première équation vérifie l’équilibre horizontal de l’accord et des forces diagonales. La seconde vérifie la direction de la diagonale de la composante verticale contre la réaction du rouleau.

Pour le calcul d’une section, un contrôle similaire utilise une jointure d’extrémité d’un élément de coupe ou la partie du côté opposé de la coupe. De l’autre côté, les efforts normaux conservent leurs signes scalaires calculés, mais les vecteurs unitaires se retournent vers l’autre. Le renversement du signe scalaire donnerait le même vecteur de force sur les deux moitiés et violerait l’action et la réaction. Garder la force scalaire signée distincte de son vecteur unitaire évite cette erreur.
:::

:::esempio{titolo="Lorsque la symétrie fournit une vérification"}
Avec une articulation à gauche, une réaction verticale à droite et seulement des charges verticales appliquées, la réaction horizontale est nulle. Dans un treillis géométriquement symétrique sous charge verticale symétrique, les réactions verticales s’apparententent et les éléments correspondants portent des forces égales si la solution est unique. Cela donne un contrôle car le reflet du système de force produit une autre solution compatible avec les mêmes réactions d’appui. Pour une charge horizontale appliquée au-dessus des appuis, la hauteur de la charge entre dans la balance du moment. Même si le nœud chargé se trouve à l’échelle médiane, les deux réactions verticales diffèrent généralement.
:::

## Contraintes et variations de longueur

:::osservazione{#variazione-lunghezza titolo="De l’effort normal à la déformation axiale"}
Une fois l’effort normal connue, on peut calculer la variation de la longueur de la membrure. Soit $A$ soit sa surface transversale, $L$ sa longueur originale, et $E$ Young, son module. Dans un élément prismatique sous charge axiale pure, la contrainte normale moyenne est de $\sigma=\dfrac NA$. Pour les petites déformations dans un matériau linéairement élastique, la déformation longitudinale est $\varepsilon=\dfrac{\sigma}{E}$. Si ces quantités restent constantes le long de la membrure, l’intégration de la déformation sur sa longueur donne $\varepsilon L$. Ainsi,
$$
\Delta L=\frac{NL}{EA}.
$$
Le produit $EA$ est la rigidité axiale et a les dimensions de la force. La variation de longueur est positive en traction et négative en compression. La formule indique le changement de distance entre les deux nœuds mesurées dans la direction initiale de l’élément. Trouver le déplacement vertical d’un nœud exige aussi que ce changement soit lié aux directions des autres éléments et aux mouvements autorisés par les appuis.

::struttura{nodi="A,0,0,-;B,6,0,-" aste="A-B" frecce="0,0,-1.2,0,N;6,0,7.2,0,N" etichette="0,0.38,A;6,0.38,B" quote="A,B,L" titolo="Élément isolé en traction avec les forces opposées à ses extrémités"}
:::

:::esempio{titolo="Un tirant et une barre comprimée"}
Si l’accord inférieur d’un treillis triangulaire a $L=6\,\mathrm m$, $N=24\,\mathrm{kN}$ et $EA=36\,000\,\mathrm{kN}$, son changement de longueur est
$$
\Delta L=\frac{24\cdot 6}{36\,000}\,\mathrm m
=0.004\,\mathrm m=4\,\mathrm{mm}.
$$
Avec $N=-15\,\mathrm{kN}$, $L=2\,\mathrm m$ et $EA=30\,000\,\mathrm{kN}$, le résultat est plutôt $\Delta L=-1\,\mathrm{mm}$. La première valeur représente l’allongement d’une le tirant. La seconde représente le raccourcissement élastique d’une étrier. Pour une tige mince, le chapitre sur la stabilité élastique examine la charge à laquelle la flèche latérale peut se développer. Le changement de longueur axiale calculé ici se réfère à la configuration droite.
:::
