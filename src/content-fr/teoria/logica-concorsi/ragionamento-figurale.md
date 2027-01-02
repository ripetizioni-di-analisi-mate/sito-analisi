---
titolo: "Raisonnement figuratif et spatial"
sommario: "Décrire les transformations d’une figure (rotation, symétrie, remplissage, nombre et position des éléments). Compléter des suites et des matrices de figures, trouver l’intrus, reconnaître les rotations, les images miroir et les patrons du cube, puis compter les triangles, les carrés et les cubes unités."
---

## Transformations d’une figure

:::definizione{#caratteristiche-di-una-figura titolo="Cases et caractéristiques d’une figure"}
Dans les questions de raisonnement figuratif, chaque dessin apparaît dans une boîte appelée **case**. Quelques **caractéristiques** décrivent le contenu d’une cellule :

- la *forme* des figures (cercle, carré, triangle, flèche ou lettre) ;
- le *remplissage* (non rempli, gris, solide ou rayé) ;
- le *nombre* d’exemplaires d’une figure ;
- la *position* de la figure dans la cellule (centre, en haut à gauche, à droite,...) ;
- la *orientation*, ou la direction dans laquelle la figure est tournée (une flèche pointant vers le haut ou vers la droite).

Le passage d’une cellule à la suivante change une ou plusieurs caractéristiques et laisse les autres inchangés. Dans la séquence ci-dessous, la forme, le nombre et le remplissage restent les mêmes. Seule l’orientation de la flèche change.

::figura{tipo="serie" celle="freccia pieno | freccia pieno r90 | freccia pieno r180" titolo="Trois cases où seule l’orientation de la flèche change"}
:::

:::definizione{#rotazione titolo="Rotation"}
Une **rotation** tourne la figure à travers un angle donné autour du centre de la cellule sans changer sa forme. La direction est *sens horaire* si la figure tourne dans la même direction que les aiguilles d’une horloge et *sens antihoraire* si elle tourne dans la direction opposée. Les angles de ces questions sont presque toujours $45°$, $90°$ et $180°$.

::figura{tipo="serie" celle="freccia pieno | freccia pieno r45 | freccia pieno r90 | freccia pieno r180 | freccia pieno r-90" titolo="La flèche originale et ses rotations dans le sens horaire $45°$, $90°$ et $180°$ et dans le sens antihoraire $90°$"}

Deux rotations dans le même angle dans des directions opposées s’annulent, et une rotation dans $360°$ renvoie une figure à sa position d’origine. Par conséquent, la rotation de $90°$ dans le sens antihoraire donne le même résultat que la rotation de $270°$ dans le sens horaire, et une rotation par $180°$ donne le même résultat dans l’une ou l’autre direction. Une flèche pointée vers le haut a tourné les points $90°$ dans le sens antihoraire, tout comme si elle avait été tournée dans le sens horaire trois fois par $90°$.
:::

:::definizione{#simmetria-assiale titolo="Symétrie axiale"}
Une **symétrie axiale** produit l’*image en miroir* de la figure. La réflexion sur une ligne verticale change de gauche à droite. La réflexion sur une ligne horizontale change en haut et en bas.

::figura{tipo="serie" celle="lettera:F | lettera:F specchio | lettera:F specchio-o" titolo="La lettre F et ses images par symétrie d’axe vertical et d’axe horizontal"}

Les deux traits horizontaux de la lettre F s’étendent à droite de sa tige. Dans sa réflexion sur une ligne verticale, ils s’étendent à gauche. Dans sa réflexion sur une ligne horizontale, la tige reste à gauche et les traits sont en bas.
:::

:::definizione{#riempimento-numero-posizione titolo="Remplissage, nombre et position"}
Trois autres transformations se produisent fréquemment.

- Un **changement de remplissage** conserve la forme et change l’ombrage à l’intérieur, souvent dans un ordre répétitif (non rempli, gris, solide, non rempli,...).
- Un **changement du nombre d’éléments** ajoute ou supprime des copies d’une figure, souvent une à la fois.
- Un **déplacement** déplace une figure d’une position dans une cellule à une autre. La figure se déplace habituellement dans le sens horaire ou dans le sens antihoraire autour du bord de la cellule, une position à la fois.

::figura{tipo="serie" celle="stella | stella grigio | stella pieno | stella righe" titolo="Une même forme avec quatre remplissages différents, vide, grisé, plein et rayé"}

::figura{tipo="serie" celle="punto no | punto n | punto ne | punto e | punto se" titolo="Le point avance d’une position à la fois sur le bord de la case dans le sens horaire"}
:::

:::osservazione{#descrivere-la-trasformazione titolo="Décrire le changement d’une case à la suivante"}
Pour trouver la règle, comparez les cellules adjacentes une caractéristique à la fois, dans la forme de l’ordre, le remplissage, le nombre, la position et l’orientation. Décrire le changement de chaque fonction en mots. La liste des modifications donne la règle. Dans la séquence ci-dessous la forme et remplir restent les mêmes, l’orientation change par $90°$ dans le sens horaire à chaque étape, et la figure reste au centre. La règle est donc - le triangle droit tourne dans le sens horaire $90°$.Le triangle de la quatrième cellule a tourné dans le sens horaire $270°$ depuis le premier, ce qui équivaut à $90°$ dans le sens antihoraire.

::figura{tipo="serie" celle="squadra grigio | squadra grigio r90 | squadra grigio r180 | squadra grigio r-90" titolo="Le triangle droit tourne dans le sens horaire $90°$ d’une cellule à la suivante"}
:::

## Suites de figures

:::definizione{#serie-di-figure titolo="Suites de figures"}
Une **suite de figures** est une rangée de cellules construites selon une règle qui prend chaque cellule à la suivante. La question montre les premières cellules et une cellule avec un point d’interrogation, et demande quelle option continue la séquence. La réponse est la cellule obtenue en appliquant la règle à la dernière cellule montrée.

::figura{tipo="serie" celle="cerchio piccolo x1 | cerchio piccolo x2 | cerchio piccolo x3 | cerchio piccolo x4 | ?" titolo="Un cercle est ajouté à chaque étape, de sorte que la cinquième cellule contient des cercles $5$"}

La forme et le remplissage restent les mêmes dans toute la séquence, tandis que le nombre de cercles augmente d’un à chaque étape. Par conséquent, la cellule manquante contient cinq cercles non remplis.
:::

:::teorema{#regole-indipendenti titolo="Plusieurs règles appliquées simultanément"}
Lorsque plusieurs caractéristiques changent, chacune suit habituellement sa propre règle, indépendamment des autres. La cellule manquante peut ensuite être construite une fois en appliquant la règle correspondante à chaque fonction. Cela fonctionne parce que les règles concernent différentes caractéristiques, et la valeur choisie pour une caractéristique n’affecte pas les autres.

::figura{tipo="serie" celle="freccia pieno; punto no | freccia pieno r90; punto no; punto ne | freccia pieno r180; punto no; punto ne; punto se | ?" titolo="La flèche tourne $90°$ dans le sens horaire, avec une augmentation du nombre de points"}

Dans la séquence, la flèche tourne dans le sens horaire $90°$ à chaque étape, ce qui indique qu’elle se trouve dans la quatrième cellule. Le nombre de points augmente d’un, et les points apparaissent dans les coins dans le sens horaire à partir du haut à gauche. Par conséquent, la quatrième cellule contient une flèche pointée à gauche et quatre points, un dans chaque coin.
:::

:::osservazione{#cicli titolo="Règles cycliques"}
Beaucoup de règles répètent après un certain nombre d’étapes, appelé la *période*. Un remplissage qui se déroule à travers un cycle non rempli, gris et solide a la période $3$. Un point qui se déplace autour des quatre coins d’une cellule a la période $4$. Pour trouver ce qui apparaît dans une cellule éloignée, utilisez le reste après avoir divisé le nombre d’étapes par la période. Si le point commence dans le coin supérieur gauche de la première cellule et se déplace vers le coin suivant dans le sens horaire dans chaque cellule, il a pris des mesures de $9$ par la dixième cellule. Depuis $9 = 2 \cdot 4 + 1$, il a fait deux circuits complets et déplacé une étape de plus, donc il est en haut à droite.
:::

:::attenzione{#rotazioni-invisibili titolo="Rotations qui laissent une figure inchangée"}
Une rotation ne change *pas* toujours l’apparence d’une figure. Un carré a pivoté par $90°$ et un croix a pivoté par $90°$ coïncident avec leurs figures originales, de sorte qu’une rotation par $90°$ ne peut pas être détectée dans une séquence de carrés. Pour cette raison, les séquences de rotation utilisent des figures dont l’orientation est visible, comme une flèche, un triangle droit ou une figure à point près d’un côté.
:::

## Matrices de figures

:::definizione{#matrice-di-figure titolo="Matrice de figures"}
Une **matrice de figures** est une grille de cellules, généralement $3 \times 3$, la cellule inférieure droite manquante. Les cellules suivent une règle le long des lignes, en bas des colonnes, ou dans les deux sens. Comme les deux premières lignes sont complètes, la règle peut être déduite d’elles et appliquée à la troisième ligne.
:::

:::teorema{#regola-per-riga titolo="Règles par ligne et par colonne"}
Deux types de règles sont particulièrement courants dans les matrices.

- **Trois valeurs dans chaque ligne.** Chaque ligne contient chacune des trois valeurs d’une caractéristique exactement une fois, comme les trois formes cercle, carré, et triangle. La valeur manquante dans la troisième ligne est celle qui n’est pas encore apparue.
- **Progression le long d’une rangée.** D’une cellule à l’autre, la fonction change toujours de la même manière, par exemple par une rotation par $90°$ ou l’ajout d’un élément. Parfois, la troisième cellule est obtenue des deux premières par une opération comme l’ajout de leur nombre d’éléments.

Les deux règles peuvent s’appliquer à différentes caractéristiques en même temps, l’une sur les lignes et l’autre sur les colonnes.

::figura{tipo="matrice" celle="cerchio | quadrato grigio | triangolo pieno | quadrato | triangolo grigio | cerchio pieno | triangolo | cerchio grigio | ?" titolo="Chaque ligne contient un cercle, un carré et un triangle. Chaque colonne a son propre remplissage."}

La troisième rangée manque un carré, et le remplissage de la troisième colonne est solide. Par conséquent, la cellule manquante contient un carré solide.
:::

:::definizione{#sovrapposizione titolo="Superposition, réunion et différence symétrique"}
Dans les matrices **surposition**, la troisième cellule de chaque rangée est formée en superposant les deux premières.

- Pour la **réunion**, la troisième cellule contient chaque élément présent dans au moins une des deux premières cellules.
- Pour la **différence symétrique**, la troisième cellule ne contient que les éléments présents dans l’une des deux premières cellules. Les éléments présents dans les deux annulent.

Ce sont les mêmes deux opérations introduites dans le sujet sur les ensembles et les diagrammes de Venn, appliquées aux ensembles de segments ou de points dessinés dans les cellules.

::figura{tipo="serie" celle="linea; linea r45 | linea; linea r90 | linea; linea r45; linea r90" titolo="Dans la réunion, le segment vertical commun apparaît une seule fois avec les deux autres"}

::figura{tipo="serie" celle="linea; linea r45 | linea; linea r90 | linea r45; linea r90" titolo="Dans la différence symétrique, le segment vertical commun disparaît"}
:::

:::attenzione{#unione-o-differenza titolo="Vérification de l’opération sur deux lignes"}
La différence d’union et de symétrie ne donne le même résultat que lorsque les deux premières cellules n’ont *pas* d’éléments en commun. Pour distinguer les opérations, regardez dans les lignes complètes un élément apparaissant dans les deux premières et deuxième cellules. Si elle apparaît dans la troisième cellule, l’opération est l’union. Si elle manque, l’opération est une différence symétrique.
:::

## La figure intruse

:::definizione{#figura-estranea titolo="La figure intruse"}
Les questions **Trouver la figure intruse** montrent cinq chiffres. Quatre suivent une règle commune, et la réponse est celle qui ne le fait pas. Comme dans une séquence, recherchez la règle en comparant une fonction à la fois.

::figura{tipo="opzioni" celle="triangolo | quadrato grigio | pentagono | esagono pieno | stella" titolo="Quatre figures sont des polygones convexes. Le contour de l’étoile présente des creux orientés vers le centre."}

Dans ces cinq figures, le remplissage et le nombre de côtés varient sans motif. Les coins du triangle, carré, pentagone et hexagone pointent tous vers l’extérieur. L’étoile a cinq coins qui pointent vers l’intérieur. La figure intruse est donc E.
:::

:::osservazione{#relazioni-interne titolo="Règles reliant les parties d’une figure"}
Souvent, la règle commune est une relation entre deux parties de la cellule. Trois relations sont particulièrement courantes.

- Un nombre est égal à un autre, comme lorsque le nombre de points est égal au nombre de côtés du polygone.
- Une direction, comme quand une flèche pointe vers un point.
- Une symétrie, comme lorsque la figure a un axe sur lequel elle coïncide avec sa propre réflexion.

::figura{tipo="opzioni" celle="freccia r45; punto ne | freccia r180; punto s | freccia r90; punto o | freccia r-90; punto o | freccia; punto n" titolo="Dans quatre cellules, la flèche pointe vers le point. Dans la cellule C, elle se situe loin de lui."}

Dans les cellules A, B, D et E, la flèche pointe vers le point. Dans la case C, la flèche pointe vers la droite et le point se trouve à gauche. C est donc la figure intruse.
:::

:::attenzione{#una-sola-regola titolo="Une règle qui isole une seule figure"}
Une particularité qui distingue une figure des autres ne suffit *pas* pour conclure qu’elle est l’intruse. La règle doit être respectée pour les quatre autres chiffres. Si « chiffre non rempli » était choisi comme règle dans l’exemple du polygone, deux chiffres seraient exclus, le carré gris et l’hexagone solide, de sorte que la règle ne répond pas à la question.
:::

## Rotations et symétries des figures planes

:::teorema{#rotazione-o-specchio titolo="Figures après rotation et images en miroir"}
Considérer une figure sans axes de symétrie, comme les lettres F, R, G ou L. Les rotations ne peuvent jamais transformer la figure en son image miroir. Deux réflexions successives, l’une sur l’axe vertical et l’autre sur l’axe horizontal, sont équivalentes à une rotation par $180°$.

::figura{tipo="opzioni" celle="lettera:F r90 | lettera:F r180 | lettera:F specchio | lettera:F specchio r90 | lettera:F r-90" titolo="Les figures A, B et E sont des rotations de la lettre F. Les figures C et D sont des images miroirs, avec D également pivoté"}

Pour voir pourquoi, tracez le contour de la lettre. En suivant la tige du F vers le haut de son pied, les deux traits horizontaux sont sur votre droite. Rotation de la lettre entière laisse les coups sur votre droite lorsque vous suivez la tige. Dans l’image miroir, les coups sont sur votre gauche lorsque vous suivez la tige, et aucune rotation ne peut les ramener à votre droite.
:::

:::osservazione{#riconoscere-lo-specchio titolo="Reconnaître une image en miroir"}
Pour décider si une figure a été tournée ou réfléchie, choisissez une partie de référence, comme la tige du F ou le côté du R. Tourner mentalement le chiffre pour ramener cette partie à sa position initiale. Si le reste de la figure coïncide alors avec l’original, la figure est tournée. Si le reste est du côté opposé, la figure est une image miroir. Dans la figure D de l’exemple, la tige est horizontale. Rotation de la figure $90°$ dans le sens antihoraire fait la tige verticale et place les coups sur la gauche, de sorte que D est une image miroir.
:::

:::attenzione{#figure-simmetriche titolo="Figures possédant un axe de symétrie"}
Pour une figure à axe de symétrie, on distingue une image miroir *ne peut pas* d’une rotation. Une flèche pointée vers le haut coïncide avec sa propre réflexion sur l’axe vertical, et sa réflexion sur l’axe horizontal est une flèche pointée vers le bas, qui est la flèche originale tournée par $180°$. Pour cette raison, les questions sur les rotations et les réflexions utilisent des lettres ou des figures composites sans axes de symétrie, comme une flèche avec un point à côté.
:::

## Patrons de cube

:::definizione{#sviluppo-del-cubo titolo="Patron d’un cube"}
Le **patron** d’un cube est la figure plane obtenue en coupant le cube le long de quelques-unes de ses arêtes et en posant ses six faces à plat. Il se compose de six carrés réunis le long de leurs côtés. Le pliage des carrés le long de leurs bords communs réassemble le cube. Il existe des filets cubes différents $11$, dont la croix latin est la plus connue.

::figura{tipo="sviluppo" schema=".x..|xxxx|.x.." celle="punto | cerchio | croce pieno | anello | quadrato grigio | x" titolo="Patron en croix latine avec un symbole sur chaque face"}

Dans ces questions, les faces portent des symboles qui ressemblent à ceux d’une rotation à travers $90°$, comme un cercle, une croix ou un carré. Ainsi, seuls les faces sont des questions adjacentes. L’orientation du dessin sur chaque face ne fait aucune différence.
:::

:::teorema{#facce-opposte titolo="Faces opposées"}
Deux règles tiennent pour un filet qui se replie dans un cube.

- Si trois faces se trouvent consécutivement en ligne droite, les première et troisième sont **opposé**, parce que la face médiane se replie entre elles comme le bas d’une boîte entre deux murs.
- Si quatre faces forment un Z, avec deux faces en ligne droite suivie d’une autre paire en ligne parallèle un pas sur, la première et la dernière sont opposées.

Dans le filet croisé latin, la rangée horizontale contient le cercle, la croix solide, l’anneau et le carré gris. Le cercle et l’anneau sont les première et troisième faces en une ligne droite de trois, donc ils sont opposés. Pour la même raison, la croix solide et le carré gris sont opposés. Dans la colonne verticale, la croix solide et la croix diagonale sont en ligne droite, de sorte que le point et la croix diagonale sont opposés. Deux faces opposées ne se présentent jamais ensemble dans une vue du cube, ce qui exclut de nombreuses options.
:::

:::teorema{#sviluppi-che-non-si-chiudono titolo="Dispositions qui ne permettent pas de former un cube"}
Six carrés réunis le long de leurs bords ne forment *pas* toujours un filet cube. Trois arrangements communs ne se replient pas dans un cube :

- quatre carrés forment un bloc $2 \times 2$ ;
- cinq carrés sont en rang droit ;
- quatre carrés sont disposés en rangée droite et les deux autres sont fixés sur le même côté de la rangée.

Dans le premier cas, quatre faces se rencontrent au même point, alors que seulement trois se rencontrent à chaque sommet d’un cube. Dans le deuxième cas, quatre faces en rang se enveloppent tout autour du cube, et le cinquième chevauche le premier. Dans le troisième cas, les deux carrés fixés sur le même côté finissent sur la même face, laissant l’autre face découvert.

::figura{tipo="sviluppo" schema="xx..|xxxx" celle="- | - | - | - | - | -" titolo="Ce pliage ne donne pas un cube. Les deux faces du haut sont du même côté de la rangée de quatre."}

::figura{tipo="sviluppo" schema="x...|xxxx|..x." celle="- | - | - | - | - | -" titolo="Ce patron donne un cube. Les deux faces hors de la rangée se situent de part et d’autre de celle-ci."}
:::

:::teorema{#facce-attorno-a-un-vertice titolo="Faces qui se rejoignent en un sommet"}
Si trois faces touchent à un point du filet, ils se rencontrent à un sommet quand le cube est replié et conservent leur ordre dans le sens horaire vu de l’extérieur du cube. Dans un dessin du cube, les faces visibles sont les faces supérieure, avant et droite. Dans le sens horaire autour du sommet le plus proche du spectateur, la commande est en haut, à droite, puis en avant.

Dans le filet de croix latin, le point, le cercle et la croix se rencontrent au coin supérieur gauche de la croix. Leur ordre dans le sens horaire est le cercle, le point, la croix. Par conséquent, un cube avec le point sur le dessus peut avoir la croix sur la droite et le cercle en avant. Un cube avec le point sur le dessus, la croix devant, et le cercle sur la droite *ne peut pas* être obtenu de ce filet.

::figura{tipo="cubi" celle="punto / cerchio / croce pieno | punto / croce pieno / cerchio" etichette="oui,no" titolo="Le premier cube peut être obtenu à partir du filet croisé latin. La seconde a les mêmes trois faces dans l’ordre opposé"}
:::

:::osservazione{#metodo-per-i-cubi titolo="Résoudre des questions sur les cubes"}
Les questions qui demandent quel cube peut être formé à partir d’un filet peuvent être vérifiées en deux étapes.

1. Écrire les trois paires de faces opposées dans la marge et éliminer les cubes montrant les deux faces de n’importe quelle paire opposée.
2. Pour les cubes restants, vérifiez l’ordre des trois faces visibles autour du sommet. Si ces faces se rencontrent en un point sur le net, lisez leur ordre là-bas. Sinon, suivez les faces pendant que vous pliez le filet mentalement jusqu’à ce qu’ils se rencontrent.
:::

## Dénombrement de figures

:::teorema{#contare-triangoli titolo="Triangles ayant un sommet commun"}
Considérer un triangle dans lequel les segments du sommet supérieur divisent la base en parties $k$. Chaque triangle de la figure a le sommet supérieur et deux points de départ sur la base, choisis parmi les points de division $k + 1$. Le nombre de paires de points est
$$
\frac{k\,(k + 1)}{2},
$$
donc c’est le nombre de triangles. Avec trois segments intérieurs, la base est divisée en parties $k = 4$ et il y a des triangles $\dfrac{4 \cdot 5}{2} = 10$.

::figura{tipo="linee" segmenti="0,10,10,10;0,10,5,0;10,10,5,0;5,0,2.5,10;5,0,5,10;5,0,7.5,10" titolo="Trois segments du sommet divisent la base en parties $4$, donnant des triangles $10$"}

Le nombre de pièces peut également être vérifié. Il existe des triangles $4$ composés d’une seule partie, $3$ composés de deux parties adjacentes, $2$ composés de trois parties, et le triangle entier, pour un total de $4 + 3 + 2 + 1 = 10$.
:::

:::teorema{#contare-quadrati titolo="Carrés dans un quadrillage"}
Dans une grille carrée de petits carrés $n \times n$, le nombre de carrés de longueur du côté $1$ est $n^2$. Pour la longueur du côté $2$ le nombre est $(n-1)^2$, et ainsi de suite jusqu’à la totalité du carré. Le nombre total de carrés est de
$$
1^2 + 2^2 + \dots + n^2 .
$$
Cette règle tient parce que le coin supérieur gauche d’un carré de longueur du côté $\ell$ peut occuper des positions $n - \ell + 1$ le long d’une rangée et le même nombre le long d’une colonne. Dans une grille $3 \times 3$, il y a des carrés $9 + 4 + 1 = 14$. Le compte des petits carrés donne $9$.

::figura{tipo="linee" segmenti="1,1,10,1;1,4,10,4;1,7,10,7;1,10,10,10;1,1,1,10;4,1,4,10;7,1,7,10;10,1,10,10" titolo="Une grille $3 \times 3$ : $9$ carrés de longueur du côté $1$, $4$ de longueur du côté $2$ et $1$ de longueur du côté $3$"}
:::

:::osservazione{#conteggio-ordinato titolo="Dénombrement systématique"}
Lorsqu’il n’y a pas de modèle régulier, compter les chiffres par taille, en commençant par le plus petit, et enregistrer les sous-totals dans la marge. Dans un carré avec les deux diagonales tracées, il y a des petits triangles $4$, chacun contenant un côté du carré, et des triangles $4$ composés de deux petits triangles adjacents, chacun couvrant la moitié du carré. Le nombre total de triangles est donc $8$.

::figura{tipo="linee" segmenti="1,1,10,1;10,1,10,10;10,10,1,10;1,10,1,1;1,1,10,10;10,1,1,10" titolo="Un carré avec les deux diagonales tracées contient $4$ petits triangles et $4$ triangles qui couvrent chacun la moitié du carré"}
:::

:::definizione{#costruzioni-di-cubetti titolo="Construction par couches de cubes unités"}
Une structure composée de cubes identiques peut être décrite par un **vue de dessus** : une grille dont les entrées indiquent le nombre de cubes empilés dans chaque colonne. Chaque cube repose sur la table ou sur un autre cube, de sorte que le nombre dans chaque carré est la hauteur de sa pile. Le nombre total de cubes est la somme des nombres dans la grille.

::figura{tipo="matrice" celle="lettera:2 | lettera:1 | lettera:3 | lettera:1 | lettera:0 | lettera:2 | lettera:3 | lettera:2 | lettera:1" titolo="Vue supérieure d’une structure sur une base $3 \times 3$ : le nombre dans chaque carré est la hauteur de sa pile"}

La structure montrée contient des cubes $2 + 1 + 3 + 1 + 0 + 2 + 3 + 2 + 1 = 15$. Pour compléter un cube $3 \times 3 \times 3$, qui contient des cubes $27$, il faut en ajouter $27 - 15 = 12$. Le même nombre est obtenu en ajoutant, pour chaque carré, la différence entre $3$ et le nombre indiqué.
:::

## Méthodes rapides pour les questions chronométrées

:::osservazione{#metodi-rapidi titolo="Annotations en marge et élimination de réponses"}
Quelques habitudes cohérentes rendent les questions de raisonnement figuratif plus rapides à résoudre.

- **Une caractéristique à la fois** : comparer les cellules d’abord par forme, puis par remplissage, nombre, position et orientation. Noter la règle pour chaque fonction de la marge.
- **Élimination** : pour chaque fonction, supprimer les options qui n’ont pas la valeur requise. Habituellement, une seule option reste après deux fonctionnalités.
- **Période** : pour les règles cycliques, trouver la période et utiliser le reste après division pour déterminer où le chiffre sera dans une cellule éloignée.
- **Matrices** : Inférer la règle des deux premières lignes et la vérifier dans les colonnes. Pour les superpositions, vérifiez ce qui arrive aux éléments communs.
- **Images miroirs** : ramener mentalement une partie de référence à sa position initiale et vérifier de quel côté le reste de la figure est allumé.
- **Cubes** : d’abord vérifier les paires de faces opposés, puis l’ordre horaire des faces autour d’un sommet.
- **Compte** : chiffres par taille ou par nombre de pièces. Pour une grille, utilisez la somme des carrés.
:::
