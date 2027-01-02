---
titolo: "Statique du point matériel et des systèmes. Équations fondamentales"
sommario: "Déterminer les conditions de repos d’un point matériel et d’un système de solides. Établir les équations fondamentales de la statique, montrer pourquoi elles suffisent dans le cas d’un solide et les utiliser pour calculer les réactions de liaison et les configurations d’équilibre."
---

## Équilibre d’un point matériel

:::definizione{#configurazione-di-equilibrio titolo="Configuration d’équilibre"}
Considérons un système matériel soumis à des liaisons fixes et à des forces qui dépendent uniquement de sa configuration. On appelle **configuration d’équilibre** toute configuration compatible avec les liaisons dans laquelle le système, placé à vitesse initiale nulle en chacun de ses points, se maintient à tout instant ultérieur.

Cette définition porte sur le repos. Dans tout ce chapitre, les vitesses et les accélérations des points sont donc nulles et les équations ne font intervenir que les forces et leurs points d’application. On détermine les configurations d’équilibre d’un système à un degré de liberté en résolvant une équation portant sur la coordonnée de Lagrange. Les autres équations donnent les réactions de liaison.
:::

:::teorema{#equilibrio-punto-libero titolo="Équilibre d’un point matériel libre"}
Soit $P$ soit une particule libre soumise aux forces $\vec{F}_1, \dots, \vec{F}_n$. Alors $P$ est en équilibre dans la position considérée si et seulement si le résultat des forces disparaît :
$$
\vec{R} = \sum_{i=1}^{n} \vec{F}_i = \vec{0} .
$$
La condition découle de la loi de Newton $m\,\vec{a}_P = \vec{R}$. En effet, si $\vec{R} = \vec{0}$, l’accélération est nulle et la particule au repos reste au repos ; si inversement la particule est au repos, alors $\vec{a}_P = \vec{0}$ et donc $\vec{R} = \vec{0}$. Dans le plan, l’état vectoriel est équivalent aux deux équations scalaires $R_x = 0$ et $R_y = 0$. Une particule de masse $m$ suspendue à un ressort vertical de $k$ constant et de longueur à vide $\ell_0$ est en équilibre lorsque la force élastique équilibre le poids, donc lorsque le ressort a une longueur $\ell_0 + \dfrac{m g}{k}$.
:::

:::definizione{#reazione-vincolare titolo="Forces actives et réactions de liaison"}
Les forces appliquées à une particule sont divisées en **forces actives**, appelées fonctions de la position (le poids, la force d’un ressort, une force assignée), et **réactions de liaison** $\vec{\Phi}$, exercées par les liaisons et inconnues. Si $\vec{F}$ indique le résultat des forces actives, l’équilibre de la particule contrainte est écrit comme suit :
$$
\vec{F} + \vec{\Phi} = \vec{0} .
$$
Une liaison est appelée **lisse** lorsque la réaction qu’elle exerce est orthogonale à la courbe ou à la surface sur laquelle la particule est forcée de rester ; tout au long de ce sujet, les liaisons sont lisses et bilatérales, sauf indication contraire. L’équation précédente contient les deux composantes inconnus de $\vec{\Phi}$ dans le plan, donc en soi elle ne détermine pas l’équilibre, et il est donc nécessaire de séparer la partie qui concerne les seules forces actives. Pour une particule reposant sur un plan horizontal lisse et soumise au poids seul, la réaction est $\vec{\Phi} = m g\,\hat{\jmath}$ et est normale au plan, comme la liaison sans frottement l’exige.
:::

::::teorema{#equilibrio-punto-vincolato titolo="Équilibre d’une particule sur une courbe ou une surface lisse"}
Soit $P$ soit une particule limitée à une courbe fixe lisse $\gamma$, et que $\vec{F}$ soit le résultat des forces actives. $P$ est alors en équilibre si et seulement si
$$
\vec{F} \cdot \hat{t} = 0 ,
$$
où $\hat{t}$ est le vecteur tangent de l’unité à $\gamma$ à $P$ ; dans ce cas, la réaction de liaison est $\vec{\Phi} = -\,\vec{F}$. Pour une particule contrainte à une surface lisse, la condition est que $\vec{F}$ soit orthogonale à la surface, c’est-à-dire que ses deux composants tangentiels disparaissent.

La condition $\vec{F} \cdot \hat{t} = 0$ est une équation scalaire unique dans la coordonnée qui localise $P$ sur $\gamma$, donc elle détermine les configurations d’équilibre sans que les réactions apparaissent. Une fois la configuration trouvée, la réaction est lue à partir de l’équation $\vec{\Phi} = -\,\vec{F}$. Pour une particule de masse $m$ sur un guide droit lisse incliné à $\alpha$ vers l’horizontale, avec un ressort de longueur à vide constante $k$ et zéro reliant le guide à l’extrémité supérieure, la condition donne $mg\sin\alpha - k s = 0$, donc la distance d’équilibre de l’extrémité est $s = \dfrac{mg\sin\alpha}{k}$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="1.41,-1.41,2.26,-2.26,F;1.41,-1.41,0.56,-0.56,Φ;1.41,-1.41,2.26,-0.56" punti="1.41,-1.41,pieno,P;0,0,pieno,O" etichette="2.45,-0.35,t" xmin=-2.8 xmax=3.4 ymin=-3.2 ymax=2.6 titolo="Particules sur un guide circulaire lisse : la réaction $\vec{\Phi}$ est orthogonale au guide, donc elle n’a aucune composante le long du vecteur tangent $\hat{t}$ ; l’équilibre exige que la force active $\vec{F}$ n’en ait pas non plus"}

:::dimostrazione
La particule est au repos si et seulement si le résultat de toutes les forces disparaît, c’est-à-dire $\vec{F} + \vec{\Phi} = \vec{0}$. Comme la liaison est lisse, la réaction est orthogonale à $\gamma$, donc $\vec{\Phi} \cdot \hat{t} = 0$. Projecter l’équation d’équilibre sur $\hat{t}$ puis obtenir
$$
\vec{F} \cdot \hat{t} + \vec{\Phi} \cdot \hat{t} = \vec{F} \cdot \hat{t} = 0 ,
$$
qui est la condition requise, nécessaire parce qu’elle a été dérivée de l’équilibre.

Inversement, laissez $\vec{F} \cdot \hat{t} = 0$. Définit $\vec{\Phi} = -\,\vec{F}$. Ce vecteur est orthogonal à $\hat{t}$, puisque $\vec{\Phi} \cdot \hat{t} = -\,\vec{F} \cdot \hat{t} = 0$, c’est donc une réaction que la liaison sans frottement peut exercer. Avec une telle réaction, le résultat de toutes les forces disparaît, donc la particule au repos reste au repos et la configuration est celle de l’équilibre.
:::
::::

## Liaisons unilatérales et détachement

Des liaisons qui empêchent le déplacement dans une seule direction, comme l’appui sur un plan, ajoutent une inégalité aux équations d’équilibre.

:::teorema{#vincolo-unilaterale titolo="Équilibre avec une liaison unilatérale"}
Soit $P$ soit une particule reposant sur une surface lisse qui ne peut que pousser, et que $\hat{n}$ soit le vecteur normal de l’unité vers la surface dirigée vers le côté sur lequel la particule est libre de se déplacer. La réaction est alors de la forme $\vec{\Phi} = \Phi\,\hat{n}$ avec $\Phi \ge 0$, et la configuration est une de l’équilibre si et seulement si
$$
\begin{cases}
\vec{F} \cdot \hat{t} = 0 \\[4pt]
\Phi = -\,\vec{F} \cdot \hat{n} \ge 0
\end{cases}
$$
La première condition permet de localiser les configurations dans lesquelles les forces actives sont orthogonales à la surface ; la seconde indique que dans ces configurations la force active doit appuyer contre la surface. Lorsque $\Phi$ s’avère négatif, la particule se détache de la liaison, et la valeur des données qui fait disparaître $\Phi$ est la **valeur de décollement**.

::struttura{linee="0,0 6,0" punti="2,0,P;4.6,0,P′" forze="2 0,0,-1.1,mg;4.6 0,0,-1.1,mg;4.6 0,0.9,0.9,F" reazioni="2 0,0,1.1,Φ" titolo="Sur la gauche, la force active presse sur l’appui et la réaction $\Phi = mg$ est positive ; sur la droite, la force $\vec{F}$ soulève la particule, et lorsque son composante verticale dépasse $mg$, la réaction requise s’avère négative, donc la particule se détache"}
:::

:::richiamo{titolo="Loi Coulomb-Morin pour frottement statique"}
Une liaison d’appui brute exerce une réaction $\vec{\Phi} = \Phi_n\,\hat{n} + \vec{\Phi}_t$, avec $\Phi_n \ge 0$ et avec le composant tangentiel limité par
$$
|\vec{\Phi}_t| \le f\,\Phi_n ,
$$
où $f$ est le coefficient de frottement statique. Les réactions admissibles forment le cône de la moitié de $\varphi = \arctan f$ ouvrant autour de la normale, appelé le cône de friction. Nous nous référons au sujet des liaisons, des degrés de liberté et des coordonnées de Lagrange.
:::

:::teorema{#equilibrio-con-attrito titolo="Équilibre avec frottement"}
Soit $P$ soit une particule reposant sur une surface rugueuse avec un coefficient de frottement statique $f$, et que $\vec{F}$ soit le résultat des forces actives, avec les composantes $F_n = \vec{F} \cdot \hat{n}$ et $\vec{F}_t$. La configuration est celle d’équilibre si et seulement si
$$
\begin{cases}
F_n \le 0 \\[4pt]
|\vec{F}_t| \le f\,|F_n|
\end{cases}
$$
La première condition indique que la force active presse contre la surface ; la seconde que la composante tangentielle que la liaison doit équilibrer tombe à l’intérieur du cône de friction. En présence de friction, l’équilibre se réalise dans un *ensemble* de configurations, donc la réponse à un problème de friction est une inégalité. Pour une particule reposant sur un plan incliné à $\alpha$, on obtient $mg\sin\alpha \le f\,mg\cos\alpha$, c’est-à-dire $\tan\alpha \le f$.

::grafico{assi=0 uguale=1 linee="-2.4,0 2.4,0" segmenti="0,0,0,2.6;0,0,-1.2,2.4;0,0,1.2,2.4" vettori="0,0,0.5,1.4,Φ;0,0,-0.5,-1.4,F" punti="0,0,pieno,P" etichette="0.5,1.95,φ;-1.75,2.75,cône de frottement" xmin=-2.8 xmax=2.8 ymin=-2 ymax=3.2 titolo="Cône de friction de la demi-ouverture $\varphi = \arctan f$ : l’équilibre est possible si la réaction requise, en face de la force active $\vec{F}$, tombe à l’intérieur du cône"}
:::

## Les équations fondamentales de la statique

:::definizione{#forze-interne-ed-esterne titolo="Forces internes et extérieures"}
Considérons un système de $N$ points matériels $P_1, \dots, P_N$. Les forces appliquées sont divisées en **forces internes**, exercées entre les points du système, et **forces extérieures**, exercées par des corps qui n’appartiennent pas au système. Un ensemble
$$
\vec{R}^{(e)} = \sum_{i=1}^{N} \vec{F}_i^{(e)} ,
\qquad
\vec{M}_O^{(e)} = \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(e)} ,
$$
et de façon analogue $\vec{R}^{(i)}$ et $\vec{M}_O^{(i)}$ pour les forces internes. La division dépend de quel ensemble de points est choisi comme système. Dans un système de deux tiges, par exemple, la force qu’une tige exerce sur l’autre est interne si le système est constitué des deux tiges et externe si le système est une seule tige.
:::

::::teorema{#forze-interne-nulle titolo="Résultat et moment des forces internes"}
Pour chaque système matériel, les forces internes ont un moment de résultat nul et un moment de résultat nul par rapport à chaque pôle $O$ :
$$
\vec{R}^{(i)} = \vec{0} ,
\qquad
\vec{M}_O^{(i)} = \vec{0} .
$$
Le résultat permet d’écrire les équations d’équilibre d’un système sans connaître les forces internes, qui dans les exercices sont les actions dans les articulations internes et les tensions des cordes. De telles forces disparaissent des équations de l’ensemble du système et réapparaissent lorsque les équations d’un de ses sous-systèmes sont écrites.

:::dimostrazione
Par le principe d’action et de réaction, la force $\vec{F}_{ij}$ que le point $P_j$ exerce sur $P_i$ et la force $\vec{F}_{ji}$ que $P_i$ exerce sur $P_j$ satisfont $\vec{F}_{ij} = -\,\vec{F}_{ji}$ et ont la même ligne d’action, la ligne $P_i P_j$. En somme sur toutes les paires, les termes annulent deux par deux, donc $\vec{R}^{(i)} = \vec{0}$. Pour les moments on résume les contributions d’une seule paire :
$$
(P_i - O) \wedge \vec{F}_{ij} + (P_j - O) \wedge \vec{F}_{ji} = (P_i - P_j) \wedge \vec{F}_{ij} ,
$$
où $\vec{F}_{ji} = -\,\vec{F}_{ij}$ a été utilisé. Le vecteur $P_i - P_j$ est parallèle à $\vec{F}_{ij}$, puisque la ligne d’action est la ligne $P_i P_j$, donc le produit vectoriel disparaît. En somme, toutes les paires que l’on obtient $\vec{M}_O^{(i)} = \vec{0}$.
:::
::::

::::teorema{#equazioni-cardinali titolo="Équations fondamentales de la statique"}
Si un système matériel est en équilibre, alors pour chaque pôle $O$, les forces extérieures satisfont aux **équations fondamentales de la statique**
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{M}_O^{(e)} = \vec{0}
\end{cases}
$$
Les deux équations sont des conditions nécessaires pour chaque système, quelles que soient les liaisons et la nature des corps. Dans les problèmes de plan, ils donnent trois équations scalaires, $R_x^{(e)} = 0$, $R_y^{(e)} = 0$ et $M_O^{(e)} = 0$, et dans l’espace 6. Ils sont l’outil avec lequel les réactions de liaison sont calculées et les équations d’équilibre d’un système de solides indéformables sont écrites. Pour une tige homogène de masse $m$ et de longueur $\ell$, articulée à $A$ et reposant sur un appui à rouleaux à $B$, les trois équations scalaires avec le pôle à $A$ sont :
$$
\begin{cases}
\Phi_{Ax} = 0 \\[4pt]
\Phi_{Ay} + \Phi_B - m g = 0 \\[4pt]
\ell\,\Phi_B - \dfrac{\ell}{2}\,m g = 0
\end{cases}
$$
et ils donnent $\Phi_B = \dfrac{m g}{2}$, $\Phi_{Ay} = \dfrac{m g}{2}$ et $\Phi_{Ax} = 0$.

:::dimostrazione
Que le système soit en équilibre. Chaque point $P_i$ est au repos, donc le résultat de toutes les forces agissant sur elle disparaît :
$$
\vec{F}_i^{(e)} + \vec{F}_i^{(i)} = \vec{0} ,
\qquad i = 1, \dots, N .
$$
Si l’on résume les relations $N$ on obtient $\vec{R}^{(e)} + \vec{R}^{(i)} = \vec{0}$, et depuis $\vec{R}^{(i)} = \vec{0}$ par le théorème sur les forces internes, il s’ensuit que $\vec{R}^{(e)} = \vec{0}$.

Multiplier la relation pour $P_i$ sur la gauche par $P_i - O$ comme produit vectoriel et en faire un summit obtient
$$
\sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(e)} + \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(i)} = \vec{M}_O^{(e)} + \vec{M}_O^{(i)} = \vec{0} ,
$$
et depuis $\vec{M}_O^{(i)} = \vec{0}$, il s’ensuit que $\vec{M}_O^{(e)} = \vec{0}$.
:::
::::

:::osservazione{#scelta-del-polo titolo="Choix du point de calcul des moments"}
Si $\vec{R}^{(e)} = \vec{0}$, par la formule pour le changement de pôle, on a $\vec{M}_{O'}^{(e)} = \vec{M}_O^{(e)}$ pour chaque paire de pôles, donc l’équation du moment écrite par rapport à un pôle et celle écrite par rapport à un autre ne sont pas indépendantes, et dans le plan les équations scalaires indépendantes restent trois. Le pôle est donc choisi là où il est pratique, et le choix standard est un point auquel les droites d’action de plusieurs réactions inconnues se rencontrent, parce que ces réactions ont un moment zéro et n’apparaissent pas dans l’équation. Dans une tige avec une articulation à $A$ et un appui à rouleaux à $B$, le pôle est pris à $A$, et l’équation du moment contient alors la réaction d’appui de rouleau seul.
:::

## Caractère suffisant des équations pour un solide

:::attenzione
Pour un système qui n’est pas un solide indéformable, les équations fondamentales sont nécessaires et insuffisantes. Considérer deux points $P_1$ et $P_2$ libres de glisser sur une droite horizontale lisse et reliés par un ressort de $k$ constant et de longueur à vide $\ell_0$, avec les forces $-\,F\,\hat{\imath}$ appliquées à $P_1$ et $F\,\hat{\imath}$ appliquées à $P_2$. Les deux forces ont la même ligne d’action et sont donc opposées, $\vec{R}^{(e)} = \vec{0}$ et $\vec{M}_O^{(e)} = \vec{0}$ *Peu importe* la distance $d$ entre les deux points. Cependant, l’équilibre n’est possible que pour
$$
d = \ell_0 + \frac{F}{k} ,
$$
c’est-à-dire lorsque la force élastique sur chaque point équilibre la force appliquée à ce point.
:::

:::richiamo{titolo="Unicité de la solution du problème du Cauchy"}
Soit $\dot{\vec{y}} = \vec{g}(t, \vec{y})$ soit un système d’équations différentielles avec $\vec{g}$ continu et localement Lipschitz par rapport à $\vec{y}$. Ensuite, pour chaque donnée initiale $\vec{y}(t_0) = \vec{y}_0$ il existe exactement une solution dans un voisinage de $t_0$. Nous nous référons au sujet des équations différentielles dans l’analyse mathématique 1.
:::

::::teorema{#sufficienza-corpo-rigido titolo="Les équations fondamentales de la statique suffisent pour un solide indéformable"}
Soit $C$ un solide indéformable et laissez une de ses configurations compatibles avec les liaisons être données. La configuration est alors celle de l’équilibre si et seulement si elle est
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{M}_G^{(e)} = \vec{0}
\end{cases}
$$
où $G$ est le centre de masse. Pour un solide indéformable dans le plan on obtient ainsi trois équations scalaires, et pour un solide indéformable libre dans l’espace six, autant qu’il y a des degrés de liberté. Le théorème est la raison pour laquelle dans les exercices on raisonne toujours sur les solides indéformables et les équations fondamentales suffisent pour les résoudre.

:::dimostrazione
La nécessité est le théorème sur les équations fondamentales de la statique. Pour la suffisance on utilise les équations fondamentales de la dynamique, énoncées dans le sujet sur la dynamique des systèmes, selon lequel pour chaque système matériel
$$
M\,\vec{a}_G = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{K}_G}{dt} = \vec{M}_G^{(e)} ,
$$
tenir, et pour un solide indéformable $\vec{K}_G = \mathbb{I}_G\,\vec{\omega}$. Le mouvement rigide est déterminé par la position de $G$ et par l’orientation du référentiel corporel, c’est-à-dire par six fonctions de temps, et les deux équations précédentes sont six équations différentielles de second ordre dans ces fonctions, solvables pour les dérivées secondaires parce que la masse $M$ est positive et que l’inertie tenseur $\mathbb{I}_G$ est inversible.

Considérer maintenant l’état de repos dans la configuration assignée, c’est-à-dire $\vec{v}_G \equiv \vec{0}$, $\vec{\omega} \equiv \vec{0}$ et la configuration constante. Cette fonction du temps satisfait les six équations, puisque le côté gauche est identiquement zéro et le côté droit est zéro par hypothèse, étant donné que dans la configuration assignée le résultat et le moment résultant des forces extérieures disparaissent. Puisque le problème de Cauchy avec la référence initiale de repos a exactement une solution, le repos est la solution *le* du mouvement, donc la configuration est celle de l’équilibre.
:::
::::

:::osservazione{#corpo-rigido-vincolato titolo="Solide soumis à des liaisons, inconnues et équations"}
Un solide plan soumis à des liaisons possède $n$ degrés de liberté résiduels et $r$ composantes inconnues de réaction. Les équations fondamentales donnent trois équations scalaires, donc le compte est $3 = n + r$ lorsque le problème est bien posé. Trois cas se produisent dans les exercices :

- $n = 0$ et $r = 3$ : la configuration est assignée et les trois équations déterminent les trois réactions, comme pour la tige avec une articulation et un appui à rouleaux.
- $n = 1$ et $r = 2$ : une coordination lagrangienne est inconnue ; l’une des trois équations la détermine et les deux autres donnent les réactions, comme pour la tige articulée à une extrémité.
- $r > 3$ : les réactions ne sont pas déterminées par les seules équations fondamentales, et le corps est dit hyperstatique.
:::

## Solides soumis à des liaisons et schéma du solide isolé

:::definizione{#diagramma-di-corpo-libero titolo="Schéma du solide isolé"}
Le **diagramme du corps libre** d’un corps est le dessin du corps isolé des liaisons et des autres corps, avec toutes les forces actives et toutes les réactions que les liaisons et les corps enlevés exercent sur lui, chacun tiré dans une direction choisie a priori. Les équations fondamentales sont écrites en lisant le diagramme, et une valeur négative d’un composant signifie que la vraie direction est opposée à celle tirée.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2.5 0,0,-1.2,mg;5 0,0,-1.2,F" quote="A,B,ℓ" titolo="Barre avec articulation à $A$ et appui à rouleaux à $B$, chargée par la force $\vec{F}$ à l’extrémité"}

::struttura{nodi="A,0,0;B,5,0" aste="A-B" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay;B,0,1.2,Φ_B" forze="2.5 0,0,-1.2,mg;5 0,0,-1.2,F" quote="A,B,ℓ" titolo="Diagramme du corps libre : trois composants de réaction inconnus et trois équations fondamentales"}
:::

:::richiamo{titolo="Réactions exercées par les liaisons planes"}
Dans le plan, les liaisons utilisées dans les exercices exercent les réactions suivantes : l’articulation fixe à $A$ une force des composantes $\Phi_{Ax}$ et $\Phi_{Ay}$ appliquée à $A$ ; l’appui du rouleau et le manchon sur un guide lisse a force orthogonale au guide ; la pince supporte une force de deux composantes et un couple $\Gamma_A$ ; la liaison une force dirigée le long de la tige de connexion ; la lisse appui unilatéral une force normale de direction assignée. Nous nous référons au sujet des liaisons, des degrés de liberté et des coordonnées de Lagrange.
:::

## Ressorts et fils

:::definizione{#forza-elastica titolo="Ressort idéal et force élastique"}
**ressort idéal** de la constante élastique $k$ et de la longueur naturelle $\ell_0$, reliant les points $A$ et $B$, exerce sur $B$ la force
$$
\vec{F}_B = -\,k\,\big(|B - A| - \ell_0\big)\,\frac{B - A}{|B - A|}
$$
et sur $A$, la force opposée. La force est dirigée le long de la droite qui les relie, elle est attrayante lorsque le ressort est étiré et repoussant lorsqu’il est comprimé ; sa norme est $k$ fois la variation de longueur. Dans le cas $\ell_0 = 0$, récurrent dans les exercices parce qu’il simplifie les calculs, la force sur $B$ devient $\vec{F}_B = -\,k\,(B - A)$, c’est-à-dire qu’elle est proportionnelle au vecteur joignant les deux points. Le travail et le potentiel de la force élastique sont traités dans le sujet sur le travail virtuel, le potentiel et l’équilibre.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera" linee="5,0 5.3,0.35 5.9,-0.35 6.5,0.35 7.1,-0.35 7.4,0 8,0" punti="8,0,D" forze="B,0.9,0,F_B" etichette="6.3,0.75,k" titolo="Ressort idéal entre la fin $B$ de la tige et le point fixe $D$ : la force sur $B$ est dirigée le long de $BD$ et égale $k$ fois l’allongement"}
:::

:::definizione{#filo-inestensibile titolo="Fil inextensible et tension"}
Un **fil idéal** est inextensible, sans masse et parfaitement flexible. Elle exerce sur les corps auxquels elle est attachée deux forces dirigées le long de la corde, de norme égale $T$, appelée la **tension**, orientée de chaque extrémité vers l’autre ; la tension satisfait $T \ge 0$, parce qu’une corde tire et ne pousse pas. Un **poulie idéale**, sans masse et avec une articulation lisse, change la direction de la corde laissant sa tension inchangée.

La corde est donc une liaison unilatérale, et par conséquent la condition $T \ge 0$ doit être vérifiée à la fin du calcul ; une valeur négative signifie que dans la configuration considérée la corde va desserrer et l’équilibre doit être réexaminé sans elle. Une particule de masse $m$ suspendue à une corde verticale fixée au plafond est en équilibre avec $T = m g$, et la même tension agit sur le plafond, dirigé vers le bas.
:::

## Systèmes de plusieurs solides

:::teorema{#equazioni-cardinali-per-sottosistemi titolo="Équations fondamentales de la statique de chaque sous-système"}
Soit un système matériel être en équilibre et soit $S$ n’importe quel sous-ensemble de ses points. Alors $S$ est en équilibre, donc les équations fondamentales tiennent pour $S$ avec les forces externes *à* $S$, parmi lesquelles apparaissent les actions que les points restants exercent sur $S$. Le résultat est tiré du théorème sur les équations fondamentales appliquées à $S$, étant donné que chaque point de $S$ est au repos.

De là naît la méthode de calcul pour les systèmes de plusieurs corps, dans laquelle on écrit d’abord les équations fondamentales de l’ensemble du système, où les actions internes n’apparaissent pas, puis celles d’un seul corps, où les actions des corps voisins apparaissent.
:::

:::definizione{#smontaggio titolo="Décomposition du système"}
Pour **décomposer le système** un système de solides indéformables signifie écrire le diagramme de corps libre de chaque corps, en remplaçant chaque connexion interne par les réactions que les deux corps échangent. Pour un système plan de solides indéformables $c$ on obtient des équations scalaires $3c$. Les inconnues sont les composantes des réactions externes, les composantes des réactions internes et les coordonnées de Lagrange de la configuration, et le problème est bien posé quand leur nombre est $3c$.

::struttura{nodi="A,0,0;B,2.5,2;C,5,0" aste="A-B;B-C" vincoli="A,cerniera;C,cerniera" cerniere="B" forze="1.25 1,0,-1,mg;3.75 1,0,-1,mg" quote="A,C,2ℓcosϑ,-3" titolo="Deux tiges articulées l’une à $B$ et articulées au sol à $A$ et à $C$ : le système a six inconnues de réaction et six équations"}

::struttura{nodi="A,0,0;B,2.5,2" aste="A-B" vincoli="A,cerniera" forze="1.25 1,0,-1,mg" reazioni="B,-0.9,0,X_B;B,0,-0.9,Y_B" titolo="Diagramme de corps libre de la tige $AB$ : à $B$ l’action de la tige $BC$ action, des composants $-X_B$ et $-Y_B$"}

::struttura{nodi="B,2.5,2;C,5,0" aste="B-C" vincoli="C,cerniera" forze="3.75 1,0,-1,mg" reazioni="B,0.9,0,X_B;B,0,0.9,Y_B" titolo="Diagramme de corps libre de la tige $BC$ : à $B$ l’action de la tige $AB$ action, des composants $X_B$ et $Y_B$"}
:::

:::osservazione{#azione-e-reazione-interna titolo="Action et réaction à une articulation interne"}
Dans une articulation interne à $B$ entre deux corps $C_1$ et $C_2$, la force exercée par $C_1$ sur $C_2$ a les composantes $X_B$ et $Y_B$ appliqués à $B$, et la force exercée par $C_2$ sur $C_1$ a les composantes $-X_B$ et $-Y_B$ appliqués au même point. L’articulation interne transmet une force et non un couple, puisque les deux corps peuvent tourner l’un par rapport à l’autre.

Dans les diagrammes de corps libres, il est pratique de dessiner les deux forces dans des directions opposées et d’utiliser les mêmes symboles, de sorte que le signe trouvé en résolvant les équations d’un corps tient automatiquement pour l’autre aussi.
:::

## Équilibre d’un système à un degré de liberté

:::teorema{#equilibrio-un-grado-di-liberta titolo="équation d’équilibre d’un système avec un degré de liberté"}
Laissez-vous donner un système plan de solides indéformables avec un degré de liberté, avec la coordination lagrangien $q$ et avec des liaisons sans frottement. Puis parmi les équations fondamentales $3c$ des corps qui le composent on peut choisir dans lequel il n’y a pas de réaction de liaison inconnue, et une telle équation a la forme
$$
h(q) = 0 ;
$$
ses solutions compatibles avec les liaisons sont les configurations d’équilibre, et les équations restantes déterminent les réactions.

L’équation est obtenue en choisissant le pôle au point où se rencontrent les droites d’action des réactions, ou en projetant la première équation fondamentale dans la direction orthogonale des réactions. Pour une tige articulée à une extrémité, l’équation est l’équation du moment par rapport à l’articulation ; pour un disque qui roule sans glissement sur un guide, c’est l’équation du moment par rapport au point de contact, par laquelle passe la ligne d’action de la réaction de contact.
:::

:::esempio{titolo="Tige articulée soumise à une force horizontale"}
Une tige homogène $OA$ de masse $m$ et de longueur $\ell$ est articulée à $O$ dans un plan vertical et à la fin $A$ la force horizontale $\vec{F} = F\,\hat{\imath}$ agit, avec $F > 0$. Soit $\vartheta$ soit l’angle que $OA$ fait avec la verticale vers le bas, mesurée dans le sens antihoraire, de sorte que
$$
A - O = \ell\sin\vartheta\,\hat{\imath} - \ell\cos\vartheta\,\hat{\jmath} ,
\qquad
G - O = \frac{\ell}{2}\sin\vartheta\,\hat{\imath} - \frac{\ell}{2}\cos\vartheta\,\hat{\jmath} .
$$
L’équation du moment par rapport à $O$ ne contient pas la réaction de l’articulation, puisque sa ligne d’action passe par $O$ et donne
$$
-\,\frac{mg\,\ell}{2}\sin\vartheta + F\,\ell\cos\vartheta = 0 ,
\qquad\text{par conséquent}\qquad
\tan\vartheta = \frac{2F}{mg} .
$$
Les configurations d’équilibre sont deux, $\vartheta_1 = \arctan\dfrac{2F}{mg}$ et $\vartheta_2 = \vartheta_1 + \pi$. La première équation fondamentale donne alors $\vec{\Phi}_O = -\,F\,\hat{\imath} + mg\,\hat{\jmath}$, la même chose dans les deux configurations.

::struttura{nodi="O,0,0;A,2.1,-2.5" aste="O-A" vincoli="O,cerniera,90" tratteggi="0,0 0,-3.3" forze="A,1,0,F;1.05 -1.25,0,-1,mg" etichette="0.45,-2.6,ϑ" titolo="Articulation à $O$ : à l’équilibre $\tan\vartheta = \dfrac{2F}{mg}$"}
:::

:::attenzione
Une solution de l’équation d’équilibre ne doit être acceptée que si elle est compatible avec les liaisons. Pour une particule reposant à l’intérieur d’un guide circulaire lisse limité à l’arc $|\vartheta| \le \dfrac{\pi}{3}$, avec une force horizontale $F$ et le poids $mg$, l’équation donne $\tan\vartheta = \dfrac{F}{mg}$ ; si $F > \sqrt{3}\,mg$ la solution tombe en dehors de l’arc et la particule n’a pas de configurations d’équilibre sur le guide.
:::

## Vérification du résultat

:::osservazione{#verifica-equazione-indipendente titolo="Vérifier avec une équation indépendante"}
Après avoir calculé les réactions et les configurations, il est pratique des remplacer par une équation qui n’a pas été utilisée pour les obtenir. Trois contrôles sont actuellement utilisés :

- l’équation du moment par rapport à un second pôle, écrite avec les réactions trouvées, doit donner $0$ ;
- les équations fondamentales d’un corps du système autre que celui utilisé doivent être satisfaites par les mêmes réactions internes ;
- un cas limite doit reproduire un résultat connu, comme c’est le cas pour $k \to 0$, où le ressort n’agit pas et la tige à articulations revient à la verticale, et pour $f \to 0$, où l’état d’équilibre par frottement devient celui de la liaison sans frottement.

Le contrôle avec le second pôle est un véritable contrôle lorsque des réactions inconnues apparaissent dans le calcul, car l’équation du moment par rapport au nouveau pôle les contient avec des bras de levier différents. Dans un système à un degré de liberté sans réactions inconnues dans l’équation de configuration, par contre, le changement de pôle reproduit la même équation, et l’un d’eux recourt ensuite à un cas limitatif ou à la comparaison entre deux sous-systèmes.
:::
