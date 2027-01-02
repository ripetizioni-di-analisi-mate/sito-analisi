---
titolo: "Liaisons et analyse cinématique des structures"
sommario: "Classer les liaisons planes selon les déplacements qu’elles empêchent et les réactions qu’elles exercent. Utiliser le décompte des contraintes, la matrice cinématique et les centres de rotation pour distinguer les structures instables, isostatiques et hyperstatiques."
---

## Appuis extérieurs

Dans le chapitre consacré à la cinématique plane du solide, nous avons étudié les liaisons à travers leur effet sur le centre de rotation. Nous allons maintenant classer et dénombrer les liaisons pour déterminer si une structure peut se déplacer.

:::definizione{#vincolo titolo="Liaisons, contraintes scalaires et multiplicité"}
Une **liaison** est un dispositif qui empêche certains déplacements d’un solide. Une liaison *extérieure* limite les déplacements par rapport au sol, tandis qu’une liaison *intérieure* limite les déplacements relatifs de deux solides. Une **contrainte scalaire** interdit une composante du déplacement, qu’il s’agisse du déplacement d’un point dans une direction donnée ou d’une rotation. La **multiplicité** d’une liaison est le nombre de contraintes scalaires équivalentes, autrement dit le nombre de conditions indépendantes qu’elle impose aux déplacements.

On suppose les liaisons bilatérales et sans frottement et les déplacements infinitésimaux. Dans ces conditions, à chaque composante de déplacement empêchée correspond une composante de réaction de la liaison. Il s’agit d’une force dans la direction du déplacement interdit ou d’un moment si la rotation est empêchée. Une liaison de multiplicité $m$ introduit donc $m$ inconnues de réaction dans les équations d’équilibre.
:::

:::definizione{#vincoli-esterni titolo="Appuis extérieurs dans le plan"}
- **Appui simple** (ou appui mobile) en $A$. Le point $A$ peut glisser le long de la surface de contact et le solide peut tourner autour de $A$, mais $A$ ne peut pas se déplacer perpendiculairement à la surface. La multiplicité vaut $1$. La réaction $R_A$ est normale à la surface et sa droite d’action passe par $A$.
- **Bielle** en $A$. Il s’agit d’une barre rigide non chargée, articulée sur le solide en $A$ et au sol à son autre extrémité. Elle empêche $A$ de se déplacer suivant l’axe de la bielle. Sa multiplicité est $1$ et sa réaction est dirigée suivant cet axe. Pour les déplacements infinitésimaux, la bielle équivaut à un appui à rouleaux dont le déplacement est perpendiculaire à la bielle.
- **Articulation** en $A$. Les deux composantes du déplacement de $A$ sont bloquées et la rotation est libre. La multiplicité vaut $2$. La droite d’action de la réaction passe par $A$. Sa direction est quelconque et ses composantes sont $H_A$ et $V_A$.
- **Appui à deux bielles parallèles** en $A$. Deux bielles parallèles articulées à leurs extrémités empêchent la rotation et la translation parallèle aux bielles, tout en autorisant la translation perpendiculaire. La multiplicité vaut $2$. On peut représenter la réaction par une force parallèle aux bielles dont la droite d’action est inconnue ou, de façon équivalente, par une force parallèle appliquée en $A$ et un moment.
- **Encastrement** en $A$. Tous les déplacements du solide sont bloqués. Sa multiplicité est $3$. La réaction comprend deux composantes de force $H_A$ et $V_A$ et un moment $M_A$.

Le symbole de l’appui permet ainsi de repérer les inconnues de réaction. Une poutre repose sur une articulation en $A$ et sur un appui à rouleaux en $B$ placé sur une surface horizontale. Le bâti exerce sur elle les composantes $H_A$ et $V_A$ et la réaction verticale $R_B$, soit trois inconnues.

::struttura{nodi="A,0,0,-;A2,1.4,0,-;B,2.6,0,-;B2,4,0,-;C,5.2,0,-;C2,6.6,0,-;D,7.8,0,-;D2,9.2,0,-;E,10.4,0,-;E2,11.8,0,-" aste="A-A2;B-B2;C-C2;D-D2;E-E2" vincoli="A,carrello;B,pendolo;C,cerniera;D,doppio-pendolo;E,incastro,180" etichette="0.7,-1.5,appui à rouleaux;3.3,-1.5,bielle;5.9,-1.5,appui articulé;8.5,-1.5,appui à deux bielles parallèles;11.1,-1.5,encastrement" riferimento=0 titolo="Appuis extérieurs. L’appui à rouleaux et la bielle ont pour multiplicité $1$, l’appui articulé et l’appui à deux bielles parallèles ont pour multiplicité $2$ et l’encastrement a pour multiplicité $3$."}

:::

## Liaisons internes

:::definizione{#vincoli-interni titolo="Liaisons internes"}
Une liaison interne relie deux solides et empêche certains de leurs déplacements *relatifs*.
- **Articulation interne** en $C$. Le déplacement de $C$ est le même qu’on le considère comme un point du premier ou du second solide. La rotation relative est libre. La multiplicité vaut $2$. En $C$, les deux solides exercent l’un sur l’autre des forces opposées de direction quelconque, de composantes $X_C$ et $Y_C$.
- **Bielle interne**. Cette barre non chargée est articulée au point $P_1$ du premier solide et au point $P_2$ du second. Elle maintient constante la distance entre $P_1$ et $P_2$. Le déplacement relatif selon l’axe de la bielle est donc nul. La multiplicité vaut $1$ et la force transmise est dirigée suivant l’axe.
- **Liaison interne par deux bielles parallèles**. Les deux bielles parallèles reliant les solides empêchent la rotation relative et le déplacement relatif suivant leur axe. Le glissement relatif dans la direction perpendiculaire reste possible. La multiplicité vaut $2$.
- **Liaison rigide**. Elle empêche tout déplacement relatif, si bien que les deux éléments se comportent comme un seul solide. La multiplicité vaut $3$. Deux éléments soudés en un nœud rigide, comme la traverse et le poteau d’un portique, appartiennent au même solide.

::struttura{nodi="P,0,0,-;C,2,0,-;Q,4,0,-;P1,0,-1.6,-;R,2,-1.6,-;Q1,4,-1.6,-;P3,0,-3.2,-;S,2,-3.2,-;Q3,4,-3.2,-" aste="P-C;C-Q;P1-R;R-Q1;P3-S;S-Q3" cerniere="C" interni="R,pendolo,0;S,doppio-pendolo,0" etichette="2,0.55,articulation interne;2,-1.05,bielle interne;2,-2.55,liaison interne par deux bielles parallèles" riferimento=0 titolo="Liaisons internes entre deux tronçons de poutre. L’articulation interne a pour multiplicité $2$, la bielle interne a pour multiplicité $1$ et la liaison interne à deux bielles horizontales parallèles a pour multiplicité $2$."}

:::

::::teorema{#cerniera-tra-piu-corpi titolo="Articulation commune à plusieurs solides"}
Une articulation interne joignant les corps $k$ est équivalente à des articulations simples $k - 1$ et possède donc une multiplicité $2(k - 1)$. Une articulation fixe reliant les corps $k$ a une multiplicité $2k$.

Un exemple typique est un portique ou un nœud de treillis où plusieurs éléments reliés à une articulation se rencontrent. Trois barres se réunissant à une articulation commune donnent des contraintes scalaires $s = 2 \cdot (3 - 1) = 4$, et deux barres reliées à la même articulation fixe donnent $s = 4$.

:::dimostrazione
Le point commun $P$ a un déplacement comme point de chacun des corps $k$. L’articulation exige que tous ces déplacements soient égaux. Prendre le premier corps comme référence et exigez le déplacement de $P$ sur chacun des autres corps $k - 1$ pour être égal à celui du premier. Cela donne des égalités vectorielles $k - 1$ ou des conditions scalaires $2(k - 1)$. Les conditions sont indépendantes car chaque paire d’égalités contient les paramètres d’un corps différent. Les rotations restent libres, donc la multiplicité est $2(k - 1)$. Si l’articulation est fixée, le déplacement de $P$ sur chacun des corps $k$ doit disparaître, ce qui donne des égalités de vecteur $k$ ou des conditions scalaires $2k$.
:::
::::

## Décompte des contraintes et classification des structures

:::definizione{#gradi-di-liberta titolo="Degrés de liberté et contraintes scalaires d’une structure"}
Un solide indéformable dans le plan a $3$ degrés de liberté. Son déplacement est déterminé par les deux composants $u_O$ et $v_O$ au point de référence $O$ et par sa rotation $\varphi$. Une structure comprenant des solides indéformables $n$ a donc $3n$ degrés de liberté avant que des liaisons ne soient imposées. Soit $s$ indique le nombre de contraintes scalaires, la somme des multiplicités de toutes les contraintes externes et internes.

Compter les corps en séparant la structure de chaque branchement interne autre qu’un nœud rigide. Les éléments qui y sont joints appartiennent rigidement au même organe. Un portique à deux colonnes rigidement relié à une traverse, fixé à la base de la colonne de gauche et supporté sur un rouleau à la base de la colonne de droite, est un corps avec $s = 3 + 1 = 4$.
:::

:::definizione{#grado-di-labilita titolo="Degrés d’instabilité cinématique et d’indétermination statique"}
Le **degré d’instabilité cinématique** $l$ est le nombre de paramètres indépendants nécessaires pour décrire les déplacements infinitésimaux compatibles avec les liaisons. Si $l = 0$, le seul déplacement compatible est zéro. Le **degré d’indétermination statique** $i$ est le nombre de systèmes indépendants de réactions d’appui ou de connexion qui sont en équilibre en l’absence de charges. Si $i > 0$, l’équilibre ne détermine pas uniquement les réactions : tout multiple d’un système auto-équilibre peut être ajouté à une solution.

Ainsi, $l$ compte les mouvements indépendants autorisés par les contraintes, et $i$ compte les contraintes scalaires redondantes. Une poutre en console avec un rouleau à son extrémité libre a $l = 0$ car l’encastrement seul empêche chaque déplacement. Il a $i = 1$ parce que la réaction du rouleau et les réactions à bout fixe qui l’équilibrent forment un système en équilibre sans aucune charge appliquée.
:::

:::definizione{#classificazione-strutture titolo="Structures non stables, isostatiques et hyperstatiques"}
Une structure est
- **instable** si $l > 0$ : les liaisons permettent au moins un mouvement, et l’équilibre n’est possible que pour des charges particulières ;
- **à déterminer statiquement** si $l = 0$ et $i = 0$ : aucun mouvement n’est possible et les équations d’équilibre donnent un ensemble unique de réactions pour toute charge ;
- **hyperstatique** si $l = 0$ et $i > 0$ : aucun mouvement n’est possible, mais les équations d’équilibre ne déterminent pas seules les réactions.

Une structure instable peut également avoir $i > 0$ et est alors à la fois instable et hyperstatique. Les réactions des structures statiques sont calculées dans le chapitre sur l’équilibre statique.
:::

## Matrice cinématique, mobilité et degré d’hyperstaticité<span id="matrice-cinématique-et-relation-entre-instabilité-et-indétermination-statique"></span>

Chaque contrainte scalaire impose une équation linéaire sur les paramètres de déplacement. Ensemble, ces équations déterminent le comportement cinématique de la structure.

:::definizione{#matrice-cinematica titolo="Matrice cinématique"}
Pour le corps $j$, choisissez un point de référence $O_j$ et prenez ses composants de déplacement $u_j$ et $v_j$ et la rotation $\varphi_j$ comme paramètres. De la cinématique des systèmes planaires rigides, le déplacement du point $P$ du corps $j$ est
$$
u_P = u_j - \varphi_j\,(y_P - y_{O_j}) ,
\qquad
v_P = v_j + \varphi_j\,(x_P - x_{O_j}) .
$$
Un rouleau ou une liaison à deux forces à $P$ avec une réaction dirigée le long du vecteur $\hat n = (n_x, n_y)$ impose $n_x u_P + n_y v_P = 0$. Une contrainte contre la rotation impose $\varphi_j = 0$. Une liaison interne impose les conditions correspondantes au déplacement relatif des deux corps. Cela donne des équations linéaires homogènes de $s$ dans les paramètres de $3n$, écrit $A\,\mathbf{q} = \mathbf{0}$. La matrice $A$, avec les lignes $s$ et les colonnes $3n$, est la **matrice cinématique** de la structure.

Pour une poutre $AB$ de la plage $L$ avec une articulation à $A$, un rouleau à $B$ sur une surface horizontale et un point de référence à $A$, les conditions sont $u_A = 0$, $v_A = 0$ et $v_B = v_A + \varphi L = 0$. Ainsi
$$
A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & L \end{pmatrix} ,
\qquad
\det A = L \neq 0 ,
$$
et le système n’a que la solution zéro, de sorte que la poutre ne peut pas bouger.
:::

:::richiamo{titolo="Rang et systèmes linéaires homogènes"}
Soit $A$ une matrice avec des lignes $m$, des colonnes $k$ et un rang $r$. Les solutions de $A\,\mathbf{q} = \mathbf{0}$ forment un sous-espace de dimension $k - r$, et la transposante $A^{T}$ a le même rang $r$. Voir le chapitre sur les systèmes linéaires et le classement en Algèbre linéaire.
:::

::::teorema{#relazione-labilita-iperstaticita titolo="Relation entre les degrés de liberté, les liaisons, l’instabilité et l’indétermination statique"}
Considérer une structure plane comprenant des solides indéformables $n$ avec des contraintes scalaires bilatérales sans frottement $s$, et soit $r$ être le rang de sa matrice cinématique $A$. Alors
$$
l = 3n - r ,
\qquad
i = s - r ,
$$
et donc
$$
3n - s = l - i .
$$
En particulier, la structure est isostatique si et seulement si $s = 3n$ et $\det A \neq 0$.

Cette relation donne un degré lorsque l’autre est connu. Une poutre avec un encastrement à $A$ et une articulation à $B$ a $3n - s = 3 - 5 = -2$. L’encastrement seul empêche chaque déplacement, donc $l = 0$ et donc $i = 2$.

:::dimostrazione
La preuve utilise le fait que la matrice de coefficients des équations d’équilibre est la transposition de $A$.

Les déplacements compatibles avec les liaisons sont les solutions de $A\,\mathbf{q} = \mathbf{0}$, qui forment un sous-espace de dimension $3n - r$. Par conséquent, $l = 3n - r$.

Considérer la réaction $R$ d’un rouleau au point $P$ du corps $j$ dirigé le long de $\hat n$. Dans les équations d’équilibre du corps $j$, à savoir l’équilibre de force horizontale, l’équilibre de force verticale et l’équilibre des moments autour du point de référence $O_j$, la réaction a des coefficients
$$
n_x ,
\qquad
n_y ,
\qquad
n_y\,(x_P - x_{O_j}) - n_x\,(y_P - y_{O_j}) ,
$$
où le troisième coefficient est le bras de levier signé de la force autour du point de référence. La condition cinématique pour le même rouleau est
$$
n_x u_P + n_y v_P = n_x u_j + n_y v_j + \big[\, n_y\,(x_P - x_{O_j}) - n_x\,(y_P - y_{O_j}) \,\big]\,\varphi_j = 0 ,
$$
Ainsi, la ligne correspondante de $A$ a les mêmes coefficients dans les colonnes pour $u_j$, $v_j$ et $\varphi_j$, et zéros ailleurs. Le même argument s’applique à une liaison contre la rotation, dont le moment de réaction n’apparaît que dans l’équation du moment, et à une liaison interne. Sa rangée a des coefficients opposés pour les deux corps, tout comme sa réaction agit dans des directions opposées sur eux. Soit $\mathbf{R}$ indiquer le vecteur des réactions $s$ et $\mathbf{f}$ le vecteur des résultats de charge et des moments. Les équations d’équilibre $3n$ peuvent ensuite être écrites
$$
A^{T}\,\mathbf{R} + \mathbf{f} = \mathbf{0} .
$$
Les systèmes de réaction auto-équilibres sans charges appliquées sont les solutions de $A^{T}\mathbf{R} = \mathbf{0}$. La matrice $A^{T}$ a des colonnes $s$ et classe $r$, de sorte que son espace de solution a des dimensions $s - r$ et $i = s - r$. La soustraction des deux égalités donne $l - i = 3n - s$.

Si la structure est isostatique, alors $l = i = 0$, donc $r = 3n = s$ et $A$ sont carrés avec un déterminant non nul. Inversement, si $s = 3n$ et $\det A \neq 0$, alors $r = 3n$ et donc $l = i = 0$.
:::
::::

:::osservazione{#condizione-necessaria titolo="Le décompte des contraintes donne une condition nécessaire"}
Puisque $l \ge 0$ et $i \ge 0$, la relation $3n - s = l - i$ implique $l \ge 3n - s$ et $i \ge s - 3n$. Il y a trois cas.
- Si $s < 3n$, la structure est instable, avec $l \ge 3n - s$.
- Si $s > 3n$, la structure a $i \ge s - 3n$ et est soit hyperstatique ou à la fois instable et hyperstatique.
- Si $s = 3n$, alors $l = i$. La structure est isostatique si $l = 0$ et à la fois instable et hyperstatique si $l > 0$.

Ainsi, $s = 3n$ est *nécessaire* pour la détermination statique mais pas *suffisante*. Pour en arriver à une conclusion, nous devons vérifier $l = 0$ à partir du rang de la matrice cinématique ou par la méthode des centres.
:::

:::attenzione
Le nombre $s = 3n$ seul n’établit pas la déterminance statique. Une poutre sur trois rouleaux avec des directions de déplacement horizontales a $n = 1$ et $s = 3 = 3n$, mais il peut se traduire horizontalement car aucun des rouleaux ne retient le déplacement horizontal. Ainsi, $l = 1$ et, à partir de la relation ci-dessus, $i = 1$. Les trois réactions verticales apparaissent dans seulement deux équations d’équilibre effectif, l’équilibre de force vertical et l’équilibre des moments. Une force horizontale appliquée à la poutre ne peut être équilibrée.
:::

## Centre de rotation imposé par les liaisons

La matrice cinématique augmente avec le nombre de corps. La méthode des centres atteint la même conclusion par construction géométrique, à partir des emplacements autorisés pour le centre de rotation par chaque liaison.

:::richiamo{titolo="Centre de rotation et effet des liaisons"}
Un déplacement infinitésimal rigide avec $\varphi \neq 0$ est une rotation autour d’un point unique $C$, le centre de rotation. Le déplacement de tout point $P$ est perpendiculaire à $CP$. Une translation est une rotation autour du point à l’infini dans la direction perpendiculaire aux déplacements. Pour un corps soumis à un déplacement non nul :
- une articulation à $A$ exige que le centre soit $A$ ;
- un rouleau ou un lien à deux forces à $A$ exige que le centre se trouve sur la droite d’action de sa réaction, peut-être au point à l’infini sur cette ligne ;
- un appui de liaison parallèle ne permet que la translation perpendiculaire aux liens, de sorte que le centre est le point à l’infini dans la direction des liens ;
- un encastrement ne permet pas de déplacement non nul.

Voir le chapitre sur la cinématique plane du solide indéformable.
:::

::::teorema{#corpo-con-due-centri titolo="Solide à deux centres de rotation distincts"}
Si les liaisons exigent le centre de rotation d’un solide indéformable pour coïncider avec deux points distincts, soit fini ou à l’infini, alors le corps est stationnaire.

Une poutre avec une articulation à $A$ et un rouleau à $B$ sur une surface horizontale est stationnaire. Son centre devrait être $A$ et se trouver sur la verticale à travers $B$, qui ne passe pas par $A$.

:::dimostrazione
Un déplacement non nul n’a qu’un seul centre. Si $\varphi \neq 0$, le centre est le point unique avec un déplacement nul. Si $\varphi = 0$, le corps se déplace en translation par $\vec{t} \neq \vec{0}$ et le centre est le point unique à l’infini dans la direction perpendiculaire à $\vec{t}$. Deux centres distincts ne sont donc possibles que lorsque le déplacement est nul.
:::
::::

::::teorema{#tre-vincoli-semplici titolo="Solide soumis à trois contraintes scalaires"}
Un solide indéformable retenu par trois rouleaux ou deux liaisons de force, avec des droites de réaction d’action $r_1$, $r_2$ et $r_3$, est isostatique si et seulement si les trois droites n’ont pas de point commun, fini ou à l’infini. De même, ils ne doivent pas être simultanés ni tous parallèles.

Une articulation est équivalente à deux liaisons dans des directions différentes dont les axes passent par l’articulation, et un appui de liaison parallèle est équivalent à deux liaisons parallèles. Deux cas courants suivent :
- un corps avec une articulation à $A$ et un rouleau à $B$ est isostatique si et seulement si la droite de réaction du rouleau ne passe pas par $A$ ;
- un corps avec un appui de liaison parallèle et un rouleau est isostatique si et seulement si la réaction du rouleau n’est pas parallèle aux liaisons.

:::dimostrazione
Si les trois droites passent par un point fini $C$, la rotation autour de $C$ déplace chaque point contraint perpendiculairement à la droite qui l’attache à $C$, donc dans sa direction de déplacement autorisée. La rotation est donc compatible avec les trois liaisons et le corps est instable. Si les trois droites sont parallèles, la translation perpendiculaire à elles est compatible avec les trois liaisons et le corps est de nouveau instable.

Inversement, supposons que les trois droites n’ont pas de point commun et que le corps subit un déplacement non nul. Le centre de rotation devrait alors se trouver sur $r_1$, $r_2$ et $r_3$ en raison des liaisons imposées par les rouleaux et les liaisons. Cela donnerait un point commun aux trois droites, contrairement à l’hypothèse. Par conséquent, $l = 0$, et depuis $s = 3 = 3n$, la relation $3n - s = l - i$ donne $i = 0$.
:::
::::

## Liaisons mal disposées

:::definizione{#vincoli-mal-disposti titolo="Liaisons mal disposées"}
Les liaisons sont **mal arrangé** lorsque leur nombre est suffisant, avec $s \ge 3n$, mais elles permettent toujours un déplacement non nul. La matrice cinématique a alors le rang $r < 3n$. Pour $s = 3n$, nous avons $\det A = 0$, et la structure est à la fois instable et hyperstatique, avec $l = i \ge 1$. Pour un seul corps, les arrangements typiques découlent du théorème pour trois contraintes scalaires :
- trois rouleaux ou deux liaisons de force avec des droites de réaction parallèles ;
- trois rouleaux ou deux liaisons de force avec des droites de réaction en même temps à un point ;
- une articulation et un rouleau dont la droite de réaction passe par l’articulation ;
- un appui de liaison parallèle et un rouleau dont la réaction est parallèle aux liaisons.

Pour une structure multicorps, un exemple typique est une arche avec trois articulations collinéaires.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello,0" tratteggi="0,0 5,0.9;-0.6,0 5.8,0" frecce="5,0,5,0.85,v_B" titolo="Articulation en $A$ et appui à rouleaux en $B$ dont la réaction horizontale passe par $A$. La poutre peut tourner autour de $A$ parce que $B$ peut se déplacer verticalement le long de sa surface d’appui"}

::struttura{nodi="A,0,0;D,4,0;B,8,0" aste="A-D;D-B" vincoli="A,pendolo,225;B,pendolo,315;D,carrello" tratteggi="0,0 4,4;8,0 4,4;4,0 4,4" punti="4,4,C,centro" titolo="Trois contraintes scalaires avec des droites de réaction simultanées à $C$. La poutre peut tourner autour de $C$"}

:::

## Chaînes de solides et méthode des centres

:::richiamo{titolo="Théorèmes des chaînes cinématiques"}
Si deux corps $1$ et $2$ subissent des déplacements avec des rotations qui ne sont pas à la fois zéro, leurs centres absolus $C_1$ et $C_2$ et le centre relatif $C_{12}$ sont collinéaires. Avec des centres absolus finis, $\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}}$ tient (premier théorème). Pour trois corps $1$, $2$ et $3$, les centres relatifs $C_{12}$, $C_{23}$ et $C_{13}$ sont collinéaires (théorème secondaire). Voir le chapitre sur la cinématique plane du solide indéformable.
:::

:::teorema{#centri-relativi titolo="Centre relatif imposé par une liaison interne"}
Soient $1$ et $2$ soient deux corps qui subissent un déplacement relatif non nul.
- S’ils sont reliés par une articulation interne à $C$, leur centre relatif est $C_{12} = C$.
- Si elles sont reliées par une liaison interne à deux forces, $C_{12}$ se trouve sur l’axe de la liaison.
- Si elles sont reliées par une connexion parallèle interne, $C_{12}$ est le point à l’infini dans la direction des liens, car leur déplacement relatif est une translation perpendiculaire à ces liens.

Ceci s’ensuit en appliquant les conditions que les appuis externes imposent à un centre de rotation au déplacement relatif des deux corps.
:::

::::teorema{#metodo-dei-centri titolo="Méthode des centres"}
Supposons qu’une structure multicorps puisse déplacer. Déterminer ses centres absolus à partir des appuis externes et ses centres relatifs à partir des liaisons internes. Si ces conditions, avec les théorèmes de la chaîne cinématique, exigent que chaque corps ait deux centres distincts, chaque corps est stationnaire et la structure est cinématiquement stable.

En pratique, énumérez les emplacements possibles du centre pour chaque corps : points, droites ou droites spécifiés à travers des centres connus. Un corps est stationnaire si ces emplacements possibles n’ont pas de raison d’être communs.

:::dimostrazione
Par le théorème sur un corps avec deux centres distincts, le déplacement de chaque corps est zéro. Le seul déplacement compatible avec les liaisons est donc zéro, donc $l = 0$.
:::
::::

:::osservazione{#corpo-fermo-come-suolo titolo="Un solide immobile peut être assimilé au bâti"}
Une fois qu’un corps est connu pour être stationnaire, ses connexions internes avec d’autres corps agissent comme des appuis externes pour ces corps. Une articulation interne fixée à un corps fixe devient une articulation fixe pour l’autre corps, et une connexion interne à un lien parallèle devient un appui externe à lien parallèle. L’analyse peut donc se dérouler par étapes. Identifier une partie de la structure attachée au sol de manière statique et donc stationnaire, la traiter comme faisant partie du sol, puis examiner les corps qui y sont reliés.

Si un ensemble de centres compatibles avec toutes les liaisons peut être trouvé pour un mouvement, la structure est instable, et le premier théorème de chaîne cinématique relie les rotations des corps.
:::

:::esempio{titolo="Poutre Gerber composée de deux solides"}
La poutre montrée comprend la poutre en console $AC$, fixé à $A = (0, 0)$, et la poutre $CD$, relié à la poutre en console par l’articulation interne $C = (3, 0)$ et supporté à $D = (7, 0)$ par un rouleau à déplacement horizontal. Nous avons $n = 2$ et $s = 3 + 2 + 1 = 6 = 3n$. La poutre en console est stationnaire en raison de son encastrement. Le point $C$ est donc stationnaire, de sorte que l’articulation interne agit comme une articulation fixe pour le solide $CD$. Le centre de $CD$ devrait être $C$ et se trouver sur la verticale à travers $D$, qui ne passe pas par $C$. $CD$ est donc aussi stationnaire, $l = 0$ et, de $3n - s = l - i$, $i = 0$. La poutre est donc **à déterminer statiquement**.

::struttura{nodi="A,0,0;C,3,0;D,7,0" aste="A-C;C-D" vincoli="A,incastro,180;D,carrello" cerniere="C" quote="A,C,3 m;C,D,4 m" titolo="Poutre Gerber comprenant une poutre en console fixe $AC$ et une poutre supportée $CD$"}

:::

## Arcs à trois articulations, poutres Gerber et portiques

::::teorema{#arco-a-tre-cerniere titolo="Arc à trois articulations"}
Laisser deux solides indéformables $1$ et $2$ être fixés au sol à $A$ et $B$ et reliés par une articulation interne à $C$. La structure est isostatique si et seulement si $A$, $B$ et $C$ ne sont pas collinéaires. Si elles sont collinéaires, la structure est à la fois instable et hyperstatique, avec $l = i = 1$.

La forme des deux corps n’affecte pas ce résultat, donc le théorème s’applique aux arcs, aux portiques à trois articulations et aux poutres inclinées.

::struttura{nodi="A,0,0;D,0,4;C,3,4;E,6,4;B,6,0" aste="A-D;D-C;C-E;E-B" vincoli="A,cerniera;B,cerniera" cerniere="C" tratteggi="0,0 3,4 6,0" quote="A,B,6 m,0.9;B,E,4 m" titolo="Portique à trois articulations : $A$, $B$ et $C$ ne sont pas collinéaires, de sorte que le portique est isostatique"}

::struttura{nodi="A,0,0;C,4,0;B,8,0" aste="A-C;C-B" vincoli="A,cerniera;B,cerniera" cerniere="C" tratteggi="0,0 4,1.2 8,0" frecce="4,0,4,1.15,v_C" quote="A,C,4 m;C,B,4 m" titolo="Trois articulations colinéaires : avec $\varphi_2 = -\varphi_1$ les deux segments se déplacent dans la configuration en tirets, de sorte que la poutre est instable"}


:::dimostrazione
Ici $n = 2$ et $s = 2 + 2 + 2 = 6 = 3n$, il suffit donc de déterminer si $l = 0$. Supposons qu’il y ait un déplacement non nul. Si le corps $1$ est stationnaire, le point $C$ est stationnaire et le corps $2$ a deux centres distincts, $B$ et $C$. Ainsi, le corps $2$ est aussi stationnaire. Le même argument s’applique aux corps échangés. Si les deux corps se déplacent, leurs centres absolus sont $C_1 = A$ et $C_2 = B$ et le centre relatif est $C_{12} = C$. Par le premier théorème de chaîne cinématique, les trois points doivent être collinéaires. Ainsi, si $A$, $B$ et $C$ ne sont pas collinéaires, le seul déplacement est zéro et la structure est isostatique.

Si au lieu de cela $A$, $B$ et $C$ se trouvent sur une droite $r$, faire tourner les corps autour de $A$ et $B$ par $\varphi_1$ et $\varphi_2$. Vue comme un point sur l’un ou l’autre corps, $C$ se déplace perpendiculairement à $r$. Soient $a$ et $b$ soient les coordonnées signées de $C$ le long de $r$, mesurées à partir de $A$ et $B$. Le déplacement de $C$ est $\varphi_1 a$ comme point du corps $1$ et $\varphi_2 b$ comme point du corps $2$. En prenant $\varphi_2 = \dfrac{a}{b}\,\varphi_1$, les deux déplacements sont égaux, il y a donc un déplacement non nul selon le paramètre $\varphi_1$. Par conséquent, $l = 1$ et, à partir de la relation $3n - s = l - i$, $i = 1$.
:::
::::

:::definizione{#trave-gerber titolo="Poutre Gerber"}
Une **Poutre Gerber** est une poutre droite sur plusieurs appuis, qui est déterminé statiquement par des articulations internes. Une poutre continue avec une articulation et des rouleaux $k - 1$, pour un total de appuis $k$, est un corps avec $s = k + 1$ et est hyperstatique au degré $i = k - 2$. Chaque articulation interne ajoute un corps et deux contraintes scalaires, augmentant $3n - s$ par un. Pour atteindre $3n - s = 0$ nous avons donc besoin de articulations internes $k - 2$.

Le nombre de articulations ne donne qu’une condition nécessaire. Les articulations doivent être placées de manière à pouvoir être analysées par étapes, en commençant par une *poutre porteuse* fixé au sol de manière statique, puis en passant par le *portées prises en charge* qui y repose. Par exemple, une poutre sur quatre appuis avec une articulation fixe à l’extrémité gauche et les deux articulations internes dans la première portée est instable.
:::

:::osservazione{#maglia-chiusa titolo="Portiques à boucles fermées"}
Le décompte suppose qu’aucun corps ne contient une boucle fermée. Un portique fermé avec des nœuds rigides peut être ouvert en coupant n’importe quelle section. La coupe élimine une connexion rigide, équivalente à trois contraintes scalaires, et laisse un corps ouvert. Les deux faces coupées appartiennent au même solide indéformable. Les trois liaisons de la connexion ne suppriment donc plus de mouvement et augmentent le degré d’indétermination statique de trois. Un portique fermé à quatre faces avec une articulation et un rouleau a donc $l = 0$ et $i = 3$. Chaque articulation insérée dans la boucle réduit $i$ par une. Avec trois articulations non colinéaires, la boucle est déterminée statiquement, comme un triangle composé de trois barres reliées à des articulations.

::struttura{nodi="A,0,0;B,5,0;C,5,3;D,0,3" aste="A-B;B-C;C-D;D-A" vincoli="A,cerniera;B,carrello" quote="A,B,5 m,0.9;B,C,3 m" titolo="Portique fermé avec nœuds rigides : liaisons externes $n = 1$, $s = 3$ et liaisons $3$ de la connexion rigide fermant la boucle, donnant $l = 0$ et $i = 3$"}

:::
