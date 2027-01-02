---
titolo: "Structures composées, poutres Gerber, portiques et arcs à trois articulations"
sommario: "Calculer les réactions d’appui et les efforts transmis par les liaisons internes d’un assemblage de solides. Étudier les poutres Gerber et les portiques constitués d’un ou de plusieurs solides et déterminer la poussée d’un arc à trois articulations."
---

## Structures composées et efforts aux articulations internes

Pour un solide unique dans le plan, on dispose de trois équations d’équilibre. Une structure composée de plusieurs solides comporte davantage d’inconnues. On obtient les équations supplémentaires en écrivant l’équilibre de chaque solide.

:::definizione{#struttura-composta titolo="Structure composée"}
Une **structure composée** est composé de solides indéformables planaires $n \geq 2$ reliés par des connexions internes (branches, liaisons et liaisons parallèles) et fixés au sol par des appuis externes. Les structures considérées ici sont isostatiques. Le nombre $s$ de liaisons scalaires indépendants est égal à $3n$, et les liaisons sont disposés correctement. Le chapitre sur les liaisons et l’analyse cinématique explique comment vérifier leur disposition.

Les corps sont considérés comme rigides, les liaisons sans frottement et bilatérales, et l’autopoids négligeable. On peut citer comme exemples typiques la poutre Gerber, qui se compose de segments de poutre droite et collinéaire reliés par des articulations, le portique à trois articulations et l’arc à trois articulations.
:::

:::definizione{#forze-nella-cerniera titolo="Forces transmises par une articulation interne"}
Une articulation interne $C$ connectant le corps $1$ au corps $2$ empêche le déplacement relatif des deux points connectés tout en permettant une rotation relative. Les deux corps peuvent donc transmettre une force dans n’importe quelle direction à $C$, mais pas de couple. Soient $X_C$ et $Y_C$ indiquent les composantes de la force que le corps $1$ exerce sur le corps $2$, prises comme positives le long des axes de coordonnées. Par le **principe d’action et de réaction**, le corps $2$ exerce une force égale et opposée sur le corps $1$ au même point, avec les composantes $-X_C$ et $-Y_C$.

Les deux inconnues $X_C$ et $Y_C$ correspondent aux deux contraintes scalaires imposées par l’articulation. Une articulation joignant des corps $k$ est équivalente à des articulations simples $k - 1$ et introduit des inconnues $2(k - 1)$.
:::

:::definizione{#diagramma-di-corpo-libero-dei-corpi titolo="Décomposition de la structure en solides"}
Vers **séparer la structure en organismes**, dessinez chaque corps isolément, montrant ses charges appliquées, les réactions à ses appuis extérieurs et les forces à ses connexions internes. Chaque force interne agit dans des directions opposées sur les deux corps qu’elle relie. Le diagramme de corps libre qui en résulte pour chaque corps fournit ses équations d’équilibre.

::struttura{nodi="A,0,0;B,0,4;C,3,4,-;C2,6.2,4,-;D,9.2,4;E,9.2,0" aste="A-B;B-C;C2-D;D-E" vincoli="A,cerniera;E,cerniera" carichi="B,C,0.6,0.6,q;C2,D,0.6,0.6,q" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;E,1.1,0,H_E;E,0,1.1,V_E;C,-0.9,0,X_C;C,0,-1.1,Y_C;C2,0.9,0,X_C;C2,0,1.1,Y_C" etichette="2.7,4.3,C;6.35,4.3,C" punti="3,4;6.2,4" titolo="Portique à trois articulations séparé en corps $ABC$ et $CDE$. Les forces de $C$ agissent dans des directions opposées sur les deux corps"}

:::

::::teorema{#equilibrio-dei-corpi titolo="Équilibre d’une structure composée"}
Une structure composée de solides indéformables $n$ est en équilibre si et seulement si chaque corps, isolé avec ses charges appliquées, ses réactions externes et ses forces de connexion interne, satisfait aux trois équations d’équilibre planaire. Cela donne des équations scalaires $3n$. Les trois équations d’équilibre pour l’ensemble de la structure suivent en ajoutant celles pour les corps individuels, de sorte qu’elles ne fournissent pas d’équations indépendantes supplémentaires.

Pour une structure isostatique, le nombre d’inconnus (réactions externes et forces internes) est $s = 3n$, égal au nombre d’équations, et le système a une solution unique. Un portique à trois articulations a $n = 2$, quatre composantes de réaction externe, et deux composantes de force à $C$, donnant six inconnues et six équations.

:::dimostrazione
Une structure est en équilibre lorsque chacun de ses corps reste au repos. Isoler chaque solide indéformable avec toutes les forces agissant sur lui donne la situation étudiée dans le chapitre sur les équations d’équilibre de la statique. Un solide indéformable est en équilibre si et seulement si la force résultante et le moment résultant des forces appliquées disparaissent. Cela prouve la première proposition.

Pour prouver la deuxième déclaration, ajouter les équations pour les différents corps. A chaque connexion interne, les deux forces agissent au même point dans des directions opposées, de sorte que leur somme est nulle et leurs moments autour de n’importe quel point se résument également à zéro. L’ajout des équations d’équilibre de force donne donc l’équation d’équilibre de force pour l’ensemble de la structure, qui ne contient que des charges appliquées et des réactions externes. Le même argument s’applique aux équations du moment où les moments sont pris à peu près au même point.
:::
::::

:::attenzione
Les trois équations d’équilibre pour toute la structure ne peuvent pas déterminer plus de trois réactions externes. Pour un portique à trois articulations, les réactions externes sont $H_A$, $V_A$, $H_E$ et $V_E$. Toute autre équation d’équilibre global, même une qui prend des moments environ un quatrième point, est une combinaison des trois autres. Par exemple, si une charge verticale $q$ sur la traverse est la seule charge, l’équilibre global donne $V_A$ et $V_E$, avec la seule relation $H_A + H_E = 0$. La recherche de $H_A$ nécessite une équation pour une partie de la structure.
:::

## Équation auxiliaire à une articulation

Séparer chaque corps introduit les forces de l’articulation comme des inconnus. Si seules les réactions externes sont nécessaires, on peut écrire une équation à chaque articulation interne qui élimine les forces internes.

::::teorema{#equazione-ausiliaria titolo="Équation de moment nul à une articulation interne"}
Soit $C$ soit une articulation interne qui divise une structure en équilibre en deux parties réunies seulement à $C$. Les moments autour de $C$ de toutes les forces externes (charges appliquées et réactions d’appui externe) agissant sur l’une ou l’autre partie, totalisent alors à zéro :
$$
\sum M_C^{\text{partie}} = 0 .
$$
Pour une structure avec des articulations internes $k$ de ce type, les trois équations globales et les équations auxiliaires $k$ donnent un système qui ne comporte que les réactions externes. Un portique à trois articulations a quatre réactions externes. L’équation auxiliaire à $C$ fournit la quatrième équation.

:::dimostrazione
Prendre des moments pour l’une des deux parties de l’articulation elle-même. Cette partie est un solide indéformable en équilibre, donc le moment résultant de $C$ de toutes les forces agissant sur elle est zéro. Ces forces comprennent la force exercée par l’autre partie à $C$. Sa droite d’action passe par le centre du moment, donc son moment autour de $C$ est zéro. Seules les forces extérieures agissant sur la partie isolée restent, et leurs moments autour de $C$ somme à zéro.
:::
::::

:::esempio{titolo="Portique soumis à une force horizontale"}
Un portique porte-porte a une articulation supporte $A$ et $E$ à la même altitude, des colonnes de hauteur $3\,\mathrm{m}$, une traverse de longueur $6\,\mathrm{m}$, et une articulation interne $C$ à l’échelle médiane. Au nœud $B$ en haut de la colonne de gauche, une force horizontale $F = 12\,\mathrm{kN}$ agit à droite. Prendre des moments pour toute la structure environ $A$ et écrire l’équation auxiliaire pour la partie $CDE$ environ $C$ donne
$$
\begin{cases}
6\,V_E - 3\,F = 0 \\[4pt]
3\,V_E + 3\,H_E = 0
\end{cases}
$$
donc $V_E = 6\,\mathrm{kN}$ et $H_E = -6\,\mathrm{kN}$. L’équilibre de force horizontal et vertical pour toute la structure donne ensuite $H_A = -F - H_E = -6\,\mathrm{kN}$ et $V_A = -V_E = -6\,\mathrm{kN}$. Les deux articulations supportent la poussée vers la gauche avec une force de $6\,\mathrm{kN}$ et partagent ainsi la charge $F$.
:::

## Poutres Gerber

:::definizione{#trave-gerber titolo="Poutre Gerber"}
Une **Poutre Gerber** est une poutre droite constitué de plusieurs segments reliés par des articulations internes et supportés de façon à ce que la structure soit isostatique. Pour les segments $n$, des liaisons scalaires $3n$ sont requis. Les articulations internes $n - 1$ fournissent $2(n - 1)$ d’entre elles, de sorte que les appuis externes doivent fournir $n + 2$, un de plus que pour un simple poutre pour chaque articulation interne.

Une poutre continue sur plusieurs appuis est généralement hyperstatique. Une poutre Gerber est isostatique, de sorte que ses réactions suivent de l’équilibre seul.
:::

::struttura{nodi="A,0,0;C,4,0;B,8,0" aste="A-C;C-B" cerniere="C" vincoli="A,incastro,180;B,carrello" forze="6 0,0,-1.8,P" quote="A,C,4 m,0.8;C,6 0,2 m,0.8;6 0,B,2 m,0.8" titolo="Poutre Gerber avec poutre en console $AC$ fixé à $A$ et poutre $CB$ supporté à $C$ et $B$, force de transport $P = 20\,\mathrm{kN}$"}

:::definizione{#trave-portante-e-portata titolo="Tronçons porteurs et tronçons suspendus"}
Un segment d’une poutre Gerber est un **Débat d’appui** si ses appuis externes seuls le font déterminer statiquement. C’est un **segment suspendu** s’il porte sur un autre segment à travers une articulation interne. Dans la figure, la poutre en console $AC$ est le segment appui car son encastrement le retient complètement. Poutre $CB$ est le segment suspendu car sans articulation $C$ son seul appui restant serait le rouleau à $B$.

Pour la portée suspendue, l’articulation $C$ agit comme un appui d’articulation externe. Le segment $CB$ peut donc être analysé comme une poutre sur deux appuis par $C$ et $B$.
:::

:::teorema{#ordine-di-calcolo titolo="Ordre de calcul pour une poutre Gerber"}
Pour calculer les réactions d’une poutre Gerber, commencer par les tronçons suspendus qui n’en supportent aucun autre, puis remonter aux tronçons porteurs. Pour chaque segment suspendu, calculez ses réactions d’appui, y compris la force de l’articulation. Appliquer cette force dans la direction opposée comme charge ponctuelle à l’extrémité du segment d’appui. Cette procédure découle du théorème d’équilibre pour une structure composée et du principe d’action et de réaction.
:::

:::esempio{titolo="Étude de la poutre Gerber représentée sur la figure"}
Le segment suspendu $CB$ porte la force $P = 20\,\mathrm{kN}$ à l’échelle médiane, donc $V_B = Y_C = 10\,\mathrm{kN}$, où $Y_C$ est la force que la poutre en console exerce sur la poutre $CB$. Poutre en console $AC$ porte donc une force vers le bas à $C$ de norme $10\,\mathrm{kN}$, et son équilibre donne
$$
\begin{cases}
V_A - Y_C = 0 \\[4pt]
M_A - 4\,Y_C = 0
\end{cases}
\qquad\Longrightarrow\qquad
V_A = 10\,\mathrm{kN}, \quad M_A = 40\,\mathrm{kN\,m} .
$$
Le moment de réaction à l’encastrement est dans le sens antihoraire. Pour vérifier, le moment qui en résulte autour de $B$ des forces agissant sur l’ensemble de la poutre est $M_A - 8\,V_A + 2\,P = 40 - 80 + 40 = 0$.

::struttura{nodi="A,0,0;C1,4,0,-;C2,5,1.6,-;B,9,1.6" aste="A-C1;C2-B" vincoli="A,incastro,180" forze="7 1.6,0,-1.8,P;C1,0,-1.1,Y_C" reazioni="C2,0,1.1,Y_C;B,0,1.1,V_B;A,0,1.1,V_A" coppie="A,1,M_A" etichette="3.9,0.35,C;4.75,1.95,C" punti="4,0;5,1.6" titolo="La plage de suspension $CB$, montrée ci-dessus, est analysée en premier. Force $Y_C$ agit alors sur la poutre en console $AC$ dans la direction opposée"}

:::

:::attenzione
Le segment suspendu n’exerce pas toujours une force à la baisse sur le segment d’appui. Si le segment suspendu surplombe son appui extérieur, il peut avoir tendance à se soulever à l’articulation. Par exemple, laissez l’articulation $C$ être à $x = 2\,\mathrm{m}$ et le rouleau $B$ à $x = 4\,\mathrm{m}$, avec une force vers le bas de $10\,\mathrm{kN}$ à l’extrémité libre à $x = 5\,\mathrm{m}$. Prendre des moments pour le segment suspendu environ $C$ donne $V_B = 15\,\mathrm{kN}$ et donc $Y_C = 10 - 15 = -5\,\mathrm{kN}$. L’articulation maintient le segment suspendu vers le bas, tandis qu’une force vers le haut de $5\,\mathrm{kN}$ agit sur le segment d’appui.
:::

## Bielles internes et bielles parallèles

Les articulations sont une façon de connecter les corps. En général, une connexion interne transmet les éléments de force et de moment associés aux mouvements relatifs qu’elle retient.

:::definizione{#pendolo-interno titolo="Bielle interne"}
Un **bielle interne** est un élément droit articulé aux deux extrémités qui rejoint deux corps. Il ne retient que le changement de distance entre ses points d’attache, il impose donc une seule contrainte scalaire et transmet une force le long de son axe. L’inconnu est l’effort normal $N$ dans la liaison, considérée comme positive en traction. Un exemple est un arc **le tirant**, qui relie les deux ressorts et porte la poussée.
:::

::::teorema{#asta-scarica-incernierata titolo="Barre non chargée articulée aux deux extrémités"}
Considérer un solide indéformable joint au reste d’une structure uniquement par les articulations $P$ et $Q$ et ne portant aucune charge appliquée. Les forces exercées sur elle aux deux articulations sont égales et opposées et agissent le long de la droite $PQ$. Le corps agit donc comme un élément à deux forces, même si son axe est courbé, et introduit seulement un inconnu.

:::dimostrazione
Seules les deux forces de l’articulation agissent sur le corps. L’équilibre des moments autour de $P$ exige que la force appliquée à $Q$ ait un moment zéro autour de $P$, donc sa droite d’action passe par $P$ et coïncide avec la ligne $PQ$. L’équilibre de la force exige alors que la force à $P$ soit opposée à celle à $Q$.
:::
::::

:::definizione{#doppio-pendolo-interno titolo="Liaison interne par deux bielles parallèles"}
Une **liaison interne par deux bielles parallèles** rejoint deux organismes par deux bielles parallèles. Il limite la translation relative parallèle aux liens et la rotation relative tout en permettant la translation relative perpendiculaire aux liens. Il impose donc deux contraintes scalaires et transmet une force parallèle aux liens et à un couple. Lorsque les liaisons sont parallèles à l’axe d’une poutre, la connexion transmet l’effort normal et le moment fléchissant, sans force transversale.

::struttura{nodi="A,0,0;C,4,0;B,7,0" aste="A-C;C-B" interni="C,doppio-pendolo,0" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.6,0.6,q" quote="A,C,4 m,0.8;C,B,3 m,0.8" titolo="Poutre avec une connexion interne parallèle à $C$ et des liaisons parallèles à l’axe de la poutre. Les deux segments transmettent une force horizontale et un couple"}

:::

::::teorema{#equazione-ausiliaria-doppio-pendolo titolo="équations auxiliaires pour les liaisons internes et les liaisons parallèles"}
Considérer une structure en équilibre divisée en deux parties par une seule connexion interne. Les équations suivantes s’appliquent aux forces externes (charges et réactions) agissant sur l’une ou l’autre partie.

- Si deux liaisons parallèles tournent dans la direction $\vec{d}$, les éléments des forces dans la direction perpendiculaire à la somme $\vec{d}$ à zéro.
- Si la connexion est un seul lien avec l’axe $r$, la somme des moments autour de n’importe quel point sur $r$ est zéro.

Dans la poutre indiquée, les liaisons parallèles ne transmettent aucune force verticale, de sorte que le rouleau $B$ porte la charge entière sur le segment $CB$, donnant $V_B = q \cdot \overline{CB}$.

:::dimostrazione
Dans le premier cas, écrire l’équilibre de force pour la partie isolée dans la direction perpendiculaire aux liaisons. La force transmise par la connexion est parallèle à $\vec{d}$, et son couple ne contribue pas à l’équilibre de la force. Seules les forces extérieures entrent donc dans l’équation. Pour le deuxième cas, prenez un moment sur un point sur $r$. La force de liaison agit le long de $r$, donc son moment est zéro.
:::
::::

## Portiques et ossatures composées de plusieurs solides<span id="portiques-et-portiques-de-portails-composés-de-plusieurs-corps"></span>

:::definizione{#portale-a-tre-cerniere titolo="Portique à trois articulations"}
Un **portique à trois articulations** est constitué de deux corps en L, chacun constitué d’une colonne et d’une partie de la poutre de croisement. Ils sont articulés au sol aux bases $A$ et $E$ et reliés par une articulation interne $C$ dans la poutre de croisement. Le portique est $n = 2$ et $s = 2 + 2 + 2 = 6$. Il est isostatique à condition que les articulations $A$, $C$ et $E$ ne soient pas placées sur une droite.

Les trois équations d’équilibre global et l’équation auxiliaire à $C$ déterminent les quatre réactions externes. Les forces de l’articulation découlent ensuite de l’équilibre de chaque corps.
:::

:::osservazione{#imposte-alla-stessa-quota}
Lorsque les articulations supportent les $A$ et $E$ à la même altitude, les réactions horizontales $H_A$ et $H_E$ ont un bras à zéro moment autour des $A$ et $E$. D’où l’équation du moment autour de $A$ ne contient que $V_E$, et celle autour de $E$ ne contient que $V_A$. Les réactions verticales peuvent donc être trouvées comme pour une poutre sur deux appuis par $A$ et $E$. L’équation d’articulation auxiliaire à $C$ pour chaque partie contient alors une seule réaction horizontale inconnue.

Lorsque les appuis de l’articulation sont à différentes élévations, l’équation du moment autour de $A$ contient également $H_E$, dont le bras de levier est égal à la différence d’élévation. Résoudre cette équation avec l’équation auxiliaire pour la partie contenant $E$. Les deux inconnues sont $H_E$ et $V_E$.
:::

:::definizione{#telaio-zoppo titolo="Portique à poteau articulé aux deux extrémités"}
Un **portique avec une colonne à articulation** a une colonne articulée à sa base et à la poutre de croisement. Si cette colonne ne porte aucune charge, le théorème d’un élément déchargé articulé aux deux extrémités indique qu’il ne transmet qu’un effort normal. Le portique se réduit ensuite à un corps en L soutenu par une articulation et un lien, et ses réactions découlent des trois équations d’équilibre du corps en L.

::struttura{nodi="A,0,0;B,0,4;C,5,4;D,5,0" aste="A-B;B-C;C-D" cerniere="C" vincoli="A,cerniera;D,cerniera" forze="B,1.3,0,F" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;D,0,1.1,V_D" quote="A,B,4 m,0.8;B,C,5 m,-0.6" titolo="Portique avec colonne à articulation. La colonne $CD$ est articulée à $C$ et $D$ et ne porte aucune charge appliquée, de sorte que la réaction à $D$ est verticale"}

Avec $F = 10\,\mathrm{kN}$ à $B$, prendre des moments pour l’ensemble du portique environ $A$ donne $5\,V_D - 4\,F = 0$, ou $V_D = 8\,\mathrm{kN}$ vers le haut. Les autres réactions sont $V_A = -8\,\mathrm{kN}$, $8\,\mathrm{kN}$ vers le bas, et $H_A = -10\,\mathrm{kN}$, $10\,\mathrm{kN}$ vers la gauche.
:::

:::attenzione
Une colonne à articulations ne sert de élément à deux forces que lorsqu’elle ne porte pas de charge appliquée. Avec une charge sur la colonne, telle que la pression du vent, les forces de l’articulation ne doivent plus agir le long de son axe. La colonne $CD$ de la figure, sous une charge horizontale de $3\,\mathrm{kN/m}$, transmet une force horizontale à $C$, de sorte que le portique doit être séparé en ses deux corps.
:::

## Arcs à trois articulations et poussée

:::definizione{#arco-a-tre-cerniere titolo="Arc à trois articulations"}
Un **arche à trois articulations** est composé de deux éléments incurvés ou droits à la pièce, articulés au sol aux **à ressorts** $A$ et $B$ et reliés par une articulation interne $C$ au **couronne**. La distance horizontale entre les ressorts est la **Étendue** $L$. L’élévation de la couronne au-dessus de la droite reliant les ressorts est l’**augmentation** $f$.

Sous des charges verticales, les ressorts exercent également des forces horizontales dirigées vers l’intérieur. Leur norme commune $H$ est appelée la **poussée**. Cette poussée distingue une arche d’une poutre. Les culbutements doivent résister, ou une le tirant doit la porter.
:::

::struttura{nodi="A,0,0;C,6,4;B,12,0" aste="0 0-1 1.222;1 1.222-2 2.222;2 2.222-3 3;3 3-4 3.556;4 3.556-5 3.889;5 3.889-6 4;6 4-7 3.889;7 3.889-8 3.556;8 3.556-9 3;9 3-10 2.222;10 2.222-11 1.222;11 1.222-12 0" cerniere="C" vincoli="A,cerniera;B,cerniera" carichi="0 4.6,12 4.6,0.9,0.9,q" reazioni="A,1.6,0,H;A,0,1.6,V_A;B,-1.6,0,H;B,0,1.6,V_B" quote="A,B,L,0.8;6 0,C,f,-0.6" titolo="Arche parabolique à trois articulations sous un uniforme $q$ de charge sur la projection horizontale. Les ressorts exercent une poussée vers l’intérieur $H$"}

::::teorema{#spinta-arco titolo="Réactions d’appui et poussée d’un arc à trois articulations"}
Considérer un arc à trois articulations avec ressorts $A$ et $B$ à la même altitude sous des charges verticales seules. Soient $V_A^0$ et $V_B^0$ soient les réactions et $M_C^0$ le moment fléchissant à la section avec la coordonnée $x_C$ dans la **équivalent simple poutre pris en charge**, une poutre de la portée $L$ portant les mêmes charges verticales aux mêmes coordonnées horizontales. Alors
$$
V_A = V_A^0 ,
\qquad
V_B = V_B^0 ,
\qquad
H = \frac{M_C^0}{f} ,
$$
où $H$ est la poussée, avec $H_A = H$ agissant à droite et $H_B = -H$ agissant à gauche. Si la charge $q$ est uniforme sur la projection horizontale et que la couronne est à l’échelle médiane, $M_C^0 = \dfrac{qL^2}{8}$,
$$
H = \frac{qL^2}{8f} .
$$
Par exemple, avec $q = 10\,\mathrm{kN/m}$, $L = 16\,\mathrm{m}$ et $f = 4\,\mathrm{m}$, les résultats sont $V_A = V_B = 80\,\mathrm{kN}$ et $H = \dfrac{10 \cdot 256}{32} = 80\,\mathrm{kN}$. La poussée est inversement proportionnelle à la montée, de sorte qu’une arche plus plate développe une poussée plus grande qu’une plus grande.

:::dimostrazione
Les réactions horizontales tombent des équations pour les réactions verticales, et la poussée suit de l’équation auxiliaire à $C$. L’équilibre de force horizontale de l’arc entier donne $H_A + H_B = 0$ parce que les charges appliquées sont verticales. Écrire $H_A = H$ et $H_B = -H$. Les ressorts sont à la même altitude, de sorte que les réactions horizontales ont un bras à zéro moment autour de $A$ et $B$. Les équations de moment autour de $A$ et $B$ sont donc les mêmes que pour la poutre équivalent simplement supporté. D’où $V_A = V_A^0$ et $V_B = V_B^0$.

Maintenant écrivez l’équation auxiliaire pour la partie $AC$ sur $C$, prenant des moments dans le sens antihoraire comme positifs. La réaction $V_A$ agit à $A$ à une distance de $x_C$ à gauche de $C$ et a un moment $-V_A\,x_C$. La réaction $H$ agit à $A$ une distance $f$ sous $C$ et a un moment $H f$. Les charges verticales de la partie $AC$ ont le même moment environ $C$ que dans la poutre équivalent, car leurs bras de levier dépendent uniquement de leurs coordonnées horizontales. L’ajout de ce moment à $-V_A^0\,x_C$ donne le négatif du moment fléchissant $M_C^0$ dans la poutre équivalent. Par définition, ce moment fléchissant est le moment environ $C$ des forces à gauche de $C$, avec une traction dans les fibres inférieures prises comme positives. L’équation auxiliaire est donc $H f - M_C^0 = 0$, qui donne $H = \dfrac{M_C^0}{f}$. Pour la charge uniforme, $V_A^0 = \dfrac{qL}{2}$ et
$$
M_C^0 = \frac{qL}{2} \cdot \frac{L}{2} - \frac{qL}{2} \cdot \frac{L}{4} = \frac{qL^2}{8} .
$$
:::
::::

:::osservazione{#meta-scarica}
Si la moitié de l’arc est déchargée, le théorème d’un élément déchargé articulé aux deux extrémités implique que sa réaction de ressort agit le long de la droite joignant le ressort à la couronne. Trois forces agissent alors sur l’autre moitié : le résultat des charges appliquées, sa réaction de ressort et la force transmise à $C$. Les droites d’action de trois forces non parallèles en équilibre doivent se rencontrer à un moment donné. La réaction au ressort de la moitié chargée passe donc par le point $K$ où la ligne $BC$ se croise la droite d’action de la charge.

::struttura{nodi="A,0,0;C,6,4;B,12,0" aste="0 0-1 1.222;1 1.222-2 2.222;2 2.222-3 3;3 3-4 3.556;4 3.556-5 3.889;5 3.889-6 4;6 4-7 3.889;7 3.889-8 3.556;8 3.556-9 3;9 3-10 2.222;10 2.222-11 1.222;11 1.222-12 0" cerniere="C" vincoli="A,cerniera;B,cerniera" forze="3 3,0,-2,P" tratteggi="12,0 3,6;0,0 3,6;3,3 3,6" punti="3,6,K" quote="A,3 0,3 m,0.8;3 0,B,9 m,0.8" titolo="La moitié de $CB$ est déchargée. La réaction à $B$ agit le long de $BC$, et la réaction à $A$ passe par le point $K$"}

Avec $L = 12\,\mathrm{m}$, $f = 4\,\mathrm{m}$ et $P = 12\,\mathrm{kN}$ à $x = 3\,\mathrm{m}$, la poutre équivalent donne $V_A = 9\,\mathrm{kN}$ et $V_B = 3\,\mathrm{kN}$. La droite $BC$ augmente de $4\,\mathrm{m}$ pour chaque $6\,\mathrm{m}$ horizontalement, donc $H = \dfrac{6}{4}\,V_B = 4.5\,\mathrm{kN}$, en accord avec la formule $H = \dfrac{M_C^0}{f} = \dfrac{3 \cdot 6}{4}\,\mathrm{kN}$. La droite $AK$ a la pente $\dfrac{6}{3} = 2$, et en effet $\dfrac{V_A}{H_A} = \dfrac{9}{4.5} = 2$.
:::

## Charges appliquées aux articulations

:::osservazione{#carico-nella-cerniera}
Une force appliquée directement à une articulation interne doit être attribuée à l’un des corps connectés, par exemple à la portée suspendue, à l’extrémité de la portée d’appui ou à la goupille d’articulation traitée comme un corps séparé. Les réactions externes sont indépendantes de ce choix parce que la force apparaît dans les équations globales au même point que le corps qui la reçoit. Les forces de l’articulation changent, car la force appliquée est désormais incluse d’un côté de la connexion ou de l’autre.

Considérer une poutre Gerber avec la poutre en console $AC$ fixe, articulation $C$ à $x = 2\,\mathrm{m}$, rouleau $B$ à $x = 6\,\mathrm{m}$, et forcez $P = 12\,\mathrm{kN}$ à $C$. Chaque affectation donne $V_B = 0$, $V_A = 12\,\mathrm{kN}$ et $M_A = 24\,\mathrm{kN\,m}$. Si $P$ agit sur le segment $CB$, l’articulation transmet $Y_C = 12\,\mathrm{kN}$. Si elle agit sur la poutre en console, $Y_C = 0$.

Pour un couple appliqué, son affectation fait partie des données problématiques. Une articulation ne transmet pas de couple, de sorte qu’un couple appliqué « à $C$ » agit sur un seul des deux corps, qui doit être spécifié.
:::

## Méthode de résolution et vérification

:::osservazione{#procedura-strutture-composte}
Pour analyser une structure de composé isostatique, procéder comme suit.

- Identifier les corps et les liaisons, vérifier que $s = 3n$ et vérifier que les liaisons sont bien disposés.
- Dessiner le diagramme libre de la structure entière avec les réactions externes positives le long des axes de coordonnées. Remplacer chaque charge répartie par son résultat, segment par segment. Une charge s’étendant sur une articulation doit être divisée entre les deux corps.
- Écrire les équations globales et une équation auxiliaire pour chaque connexion interne. Choisir des centres de moment pour réduire le nombre d’inconnus par équation. Prendre des moments sur un appui d’articulation élimine ses deux composants de réaction.
- Séparer la structure en corps et déterminer les forces de connexion interne de l’équilibre d’un corps.
- Indiquer la direction de chaque réaction.
:::

:::osservazione{#verifica-globale}
Une fois tous les inconnus déterminés, une équation d’équilibre non utilisée dans la solution doit donner zéro. Un contrôle habituel consiste à prendre des moments pour toute la structure à propos d’un point différent, ou de vérifier l’équilibre du corps qui n’a pas été utilisé pour trouver les forces d’articulation. La seconde vérification vérifie également les directions assignées aux forces internes. Sur la deuxième caisse, les forces de l’articulation doivent avoir les signes opposés à ceux qui sont assignés sur la première.

Pour le portique avec force horizontale $F = 12\,\mathrm{kN}$ dans l’exemple de l’équation auxiliaire, prendre des moments pour l’ensemble du portique environ $C$ donne
$$
-3\,V_A + 3\,H_A + 3\,V_E + 3\,H_E + 0 \cdot F = 18 - 18 + 18 - 18 = 0 ,
$$
parce que la force $F$ agit à l’élévation de $C$ et a donc un bras à zéro moment autour de $C$.
:::
