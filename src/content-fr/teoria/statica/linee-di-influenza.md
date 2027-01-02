---
titolo: "Lignes d’influence"
sommario: "Étudier la variation d’une réaction d’appui, d’un effort tranchant ou d’un moment fléchissant lorsqu’une charge se déplace sur une poutre. Construire la ligne d’influence à l’aide des équations d’équilibre ou du principe de Müller-Breslau et déterminer les effets extrêmes des charges mobiles."
---

## Charge unitaire mobile et ligne d’influence

Dans les chapitres précédents, les charges avaient des positions fixes. Ici, la charge se déplace et nous étudions comment une grandeur donnée évolue en fonction de sa position.

:::definizione{#carico-unitario-viaggiante titolo="Charge unitaire mobile"}
Considérer une force verticale descendante de norme $1$ à la coordonnée $\xi$ sur une poutre horizontale. La coordonnée $\xi$ est mesurée le long de l’axe $x$ de la poutre et peut prendre n’importe quelle valeur entre ses extrémités, d’où le nom **charge unitaire mobile**. Il représente une charge qui change de position, comme un véhicule sur un pont, un chariot roulant qui se déplace le long de sa piste ou une foule sur une passerelle.

Traiter la charge unitaire comme sans dimension. Sa réponse est alors sans dimension pour les forces (réactions et cisaillements) et a des dimensions de longueur, en $\mathrm{m}$, pour les moments. Le multipliage par une norme de charge réelle dans $\mathrm{kN}$ donne respectivement $\mathrm{kN}$ et $\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2.5 0,0,-1.5,1" quote="A,2.5 0,ξ,1;A,B,L,1.6" titolo="Poutre de réglage de la portée $L$ simplement pris en charge avec la charge unitaire mobile à $\xi$"}
:::

:::definizione{#linea-di-influenza titolo="Droite d’influence"}
Soit $X$ soit une réponse d’une structure isostatique, telle qu’une réaction d’appui, un effort tranchant $T$ ou un moment fléchissant $M$ à une section fixe $S$. La fonction **droite d’influence** pour $X$ est
$$
\eta_X(\xi) = \text{valeur } X \text{ lorsque la charge unitaire agit uniquement sur la structure à } \xi .
$$
Son graphique, aussi appelé droite d’influence, est tracé le long de l’axe de la poutre, avec des coordonnées positives au-dessus de l’axe et négatives en dessous. L’ordonnée $\eta_X(\xi)$ donne la valeur de $X$ lorsque la charge unitaire est à $\xi$. Ainsi, une charge ponctuelle $P$ à $\xi$ produit la réponse $P\,\eta_X(\xi)$, comme suit du théorème pour évaluer une réponse à partir de sa droite d’influence.

Pour la poutre sur deux appuis montré, avec une articulation à $A$ et un rouleau à $B$, prenant des moments environ $A$ avec la charge à $\xi$ donne $V_B\,L - 1 \cdot \xi = 0$, donc
$$
\eta_{V_B}(\xi) = \frac{\xi}{L} .
$$
La réaction du rouleau est nulle lorsque la charge est directement au-dessus de l’articulation. Il augmente linéairement et atteint $1$ lorsque la charge est sur le rouleau.
:::

:::attenzione
Une droite d’influence et un diagramme de force ou de moment interne décrivent différentes fonctions. Dans le diagramme, la charge reste fixe et la section varie. Dans la droite d’influence, la section reste fixe et la charge se déplace. Pour la poutre sur deux appuis avec $L = 6\,\mathrm{m}$ et la section $S$ à $x = 2\,\mathrm{m}$, la droite d’influence pour l’effort tranchant à $S$ a la valeur à $\xi = 4\,\mathrm{m}$ donnée par
$$
\eta_{T}(4) = \frac{1}{3} ,
$$
alors que le diagramme d’effort tranchant produit par une charge unitaire fixée à $x = 2\,\mathrm{m}$, évalué à la section $x = 4\,\mathrm{m}$, donne $-\dfrac{1}{3}$.
:::

## Méthode d’équilibre

La façon la plus directe d’obtenir une droite d’influence est d’appliquer l’équilibre avec la charge en position générale, laissant $\xi$ comme paramètre.

::::teorema{#linee-lineari-a-tratti titolo="Lignes d’influence des poutres isostatiques"}
Considérer une poutre horizontale isostatique constitué d’un ou plusieurs solides indéformables reliés par des articulations, avec des liaisons bilatérales sans frottement. Soit $X$ soit une réaction d’appui ou le résultat interne $M$ ou $T$ à une section $S$ avec la coordination $s$. Alors

- $\eta_X$ est linéaire sur chaque intervalle sur lequel la charge reste sur le même corps et sur le même côté de $S$ ;
- $\eta_X$ est continu, sauf pour $\eta_T$, qui a un saut à $\xi = s$ de norme $1$ :
$$
\lim_{\xi \to s^+} \eta_T(\xi) - \lim_{\xi \to s^-} \eta_T(\xi) = 1 .
$$

Une ligne d’influence est donc linéaire à la pièce. Pour le dessiner, il suffit de trouver les coordonnées où sa pente change : les extrémités, les appuis, les articulations internes et la section $S$.

:::dimostrazione
La position de charge entre dans les équations d’équilibre uniquement en tant que terme linéaire.

Écrire l’équilibre pour chaque corps avec la charge unitaire à $\xi$ sur le corps $k$. Les inconnus sont les réactions d’appui et les forces d’articulation interne. Leurs coefficients dépendent uniquement de la géométrie, et la matrice du système est inversible parce que la structure est isostatique. Les côtés droites disparaissent sauf ceux pour le corps $k$ : $-1$ en équilibre de force vertical et $-(\xi - x_k)$ en équilibre moment sur un point $x_k$ sur ce corps. Le vecteur côté droit est donc une fonction affine de $\xi$ alors que la charge reste sur le corps $k$, donc la solution est affine aussi.

Lorsque la charge agit à une articulation interne, le système de force externe sur l’ensemble de la structure est le même que la charge soit attribuée à le solide gauche ou à le solide droite. Les réactions d’appui sont donc d’accord, de sorte que leurs droites d’influence sont continues même aux articulations.

Déterminer le moment et l’effort tranchant à $S$ de l’équilibre de la portion à gauche de $S$. Ils incluent les réactions sur cette portion, qui sont des fonctions d’affine de $\xi$, et une contribution de charge uniquement pour $\xi < s$ : $-(s - \xi)$ au moment et $-1$ à l’effort tranchant. Le terme $-(s - \xi)$ disparaît pour $\xi = s$, donc $\eta_M$ est continu. Le terme $-1$ est présent pour $\xi < s$ et absent pour $\xi > s$, donc $\eta_T$ a un saut vers le haut à $S$ de norme $1$.
:::
::::

:::esempio{titolo="Réactions d’une poutre sur deux appuis"}
Pour une poutre de calage $L$ simplement supporté avec une articulation à $A$ et un rouleau à $B$, la charge unitaire à $\xi$ agit verticalement, donc $H_A = 0$. Les équations pour l’équilibre de force verticale et l’équilibre des moments autour de $A$ sont
$$
\begin{cases}
V_A + V_B - 1 = 0 \\
V_B\,L - 1 \cdot \xi = 0
\end{cases}
$$
et donner
$$
\eta_{V_A}(\xi) = \frac{L - \xi}{L} ,
\qquad
\eta_{V_B}(\xi) = \frac{\xi}{L} .
$$
Les deux droites sont des segments droits : $\eta_{V_A}$ diminue de $1$ à $A$ à $0$ à $B$, tandis que $\eta_{V_B}$ augmente de $0$ à $1$. À chaque position de charge, leur somme est de $1$, comme l’exige l’équilibre de force vertical.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,(1/6)*s" segni=1 titolo="Droite d’influence pour $V_B$ sur une poutre sur deux appuis avec $L = 6\,\mathrm{m}$, donnée par $\eta_{V_B}(\xi) = \dfrac{\xi}{6}$"}
:::

## Moment et effort tranchant dans une section d’une poutre sur deux appuis<span id="moment-et-effort-tranchant-à-une-section-dune-poutre-sur-deux-appuis"></span>

Utiliser la convention de signe du chapitre sur les forces et moments internes : $M > 0$ lorsque les fibres inférieures sont en traction, et $T > 0$ lorsque l’effort tranchant tend à faire tourner l’élément de poutre dans le sens horaire.

::::teorema{#linee-trave-appoggiata titolo="Influencer les droites pour M et T dans une poutre sur deux appuis"}
Considérer une poutre de portée $L$ simplement supporté avec une articulation à $A$ ($x = 0$) et un rouleau à $B$ ($x = L$). Soit $S$ soit la section à la coordonnée $a$, avec $0 < a < L$ et $b = L - a$. Alors
$$
\eta_M(\xi) =
\begin{cases}
\dfrac{b}{L}\,\xi & \text{si } 0 \le \xi \le a \\[8pt]
\dfrac{a}{L}\,(L - \xi) & \text{si } a \le \xi \le L
\end{cases}
\qquad
\eta_T(\xi) =
\begin{cases}
-\dfrac{\xi}{L} & \text{si } 0 \le \xi < a \\[8pt]
\dfrac{L - \xi}{L} & \text{si } a < \xi \le L
\end{cases}
$$
La droite d’influence du moment est un triangle avec son sommet à la section et son maximum d’ordonnée $\eta_M(a) = \dfrac{ab}{L}$. La droite d’influence de l’effort tranchant se compose de deux segments parallèles de la pente $-\dfrac{1}{L}$, les coordonnées passant de $-\dfrac{a}{L}$ à $\dfrac{b}{L}$ par un saut de $1$ à $S$. Pour $L = 6\,\mathrm{m}$ et $a = 2\,\mathrm{m}$, l’ordonnée maximale de $\eta_M$ est $\dfrac{2 \cdot 4}{6} = \dfrac{4}{3}\,\mathrm{m}$, et $\eta_T$ saute de $-\dfrac{1}{3}$ à $\dfrac{2}{3}$.

:::dimostrazione
Prendre la portion qui ne contient *pas* la charge en équilibre, car elle ne porte qu’une seule réaction d’appui.

Si la charge est à droite de $S$ ($\xi > a$), les seules forces et les seuls moments sur la partie $AS$ sont la réaction $V_A = \dfrac{L - \xi}{L}$ et les résultats internes à $S$. Prendre des moments sur $S$ et summing des forces verticales donne
$$
M = V_A\,a = \frac{a}{L}\,(L - \xi) ,
\qquad
T = V_A = \frac{L - \xi}{L} ,
$$
car l’effort tranchant positif agit vers le bas sur la partie gauche. Si la charge est à gauche de $S$ ($\xi < a$), considérer la partie $SB$, ne portant que $V_B = \dfrac{\xi}{L}$ et les résultats internes à $S$. Sur la partie droite, l’effort tranchant positif agit vers le haut, donc
$$
M = V_B\,b = \frac{b}{L}\,\xi ,
\qquad
T + V_B = 0 \;\Longrightarrow\; T = -\frac{\xi}{L} .
$$
A $\xi = a$, les deux expressions pour le moment donnent $\dfrac{ab}{L}$, alors que les expressions d’effort tranchant diffèrent par $\dfrac{L - a}{L} + \dfrac{a}{L} = 1$.
:::
::::

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,(2/3)*s;2,0,6,0,4/3+(-1/3)*s" segni=1 titolo="Droite d’influence du moment à $S$ ($\mathrm{m}$), avec $L = 6\,\mathrm{m}$ et $a = 2\,\mathrm{m}$. L’ordonnée maximale est $\dfrac{ab}{L} = \dfrac{4}{3}$"}

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,(-1/6)*s;2,0,6,0,2/3+(-1/6)*s" segni=1 titolo="Droite d’influence de l’effort tranchant à $S$, avec $L = 6\,\mathrm{m}$ et $a = 2\,\mathrm{m}$. Le saut de $1$ prend l’ordonnée de $-\dfrac{1}{3}$ à $\dfrac{2}{3}$"}

:::osservazione{#costruzione-grafica titolo="Construction graphique des droites d’influence M et T"}
Prolongez la branche droite de $\eta_M$ vers la verticale jusqu’à $A$. Il répond à cette verticale à l’ordonnée $a$. De même, l’extension de la branche gauche à la verticale par $B$ donne l’ordonnée $b$. Pour tracer la droite d’influence du moment, marquez $a$ sur la verticale à travers $A$ et l’ordonné $b$ sur la verticale à travers $B$. Rejoindre chaque point à l’appui opposé et conserver la partie de chaque segment jusqu’à la verticale à travers $S$. Les segments se rencontrent au sommet, de l’ordonnée $\dfrac{ab}{L}$. De même, les deux branches de $\eta_T$ sont situées sur les droites $\eta = -\dfrac{\xi}{L}$ et $\eta = \dfrac{L - \xi}{L}$, passant par les appuis, avec des coordonnées $-1$ à $B$ et $1$ à $A$.
:::

## Poutres avec porte-à-faux et consoles

:::osservazione{#travi-con-sbalzi titolo="Poutres avec porte-à-faux"}
Dans une poutre à un ou deux porte-à-faux, une charge sur un porte-à-faux agit sur le même solide indéformable qu’une charge dans l’intervalle de gravité. Par le théorème pour les poutres isostatiques, les expressions trouvées pour $\xi$ entre les appuis s’appliquent également sur les porte-à-faux. Les droites d’influence pour les réactions et pour $M$ et $T$ à une section à l’intérieur de la portée s’étendent donc en droites droites au-delà des appuis.

Considérer une poutre avec une articulation à $A$ ($x = 0$), un rouleau à $B$ ($x = 6\,\mathrm{m}$) et un porte-à-faux $BC$ de longueur $2\,\mathrm{m}$. L’ordonnée de $\eta_{V_A} = \dfrac{6 - \xi}{6}$ est $-\dfrac{1}{3}$ avec la charge à $C$, et celle de $\eta_{V_B} = \dfrac{\xi}{6}$ est $\dfrac{4}{3}$. Une charge sur le porte-à-faux tend à soulever la poutre à $A$, de sorte que l’appui doit également freiner le mouvement vers le haut. C’est pourquoi on suppose des restrictions bilatérales.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,1+(-1/6)*s;6,0,8,0,(-1/6)*s" segni=1 titolo="Droite d’influence pour $V_A$ sur une poutre avec porte-à-faux. L’ordonnée est négative, $-\dfrac{1}{3}$, lorsque la charge est à $C$"}
:::

:::teorema{#sezione-sullo-sbalzo titolo="Section située sur un porte-à-faux ou une console"}
Soit $S$ soit une section à la coordonnée $s$ sur un porte-à-faux de droite ou une poutre en console encastrée à gauche, avec l’extrémité droite libre. Alors
$$
\eta_M(\xi) =
\begin{cases}
0 & \text{si } \xi < s \\
-(\xi - s) & \text{si } \xi > s
\end{cases}
\qquad
\eta_T(\xi) =
\begin{cases}
0 & \text{si } \xi < s \\
1 & \text{si } \xi > s
\end{cases}
$$
Cela découle de l’équilibre de la portion libre à droite de $S$. Si la charge se situe en dehors de cette partie, les résultats internes à $S$ sont nuls. Si la charge est à $\xi > s$ sur la portion, l’équilibre moment autour de $S$ donne $M = -1 \cdot (\xi - s)$ et l’équilibre vertical donne $T - 1 = 0$. Pour la poutre avec porte-à-faux qui vient d’être pris en considération, la section $D$ à $x = 7\,\mathrm{m}$ donne $\eta_M = -1\,\mathrm{m}$ lorsque la charge est à $C$. Les charges dans la plage $AB$ n’affectent pas les résultats internes sur le porte-à-faux.
:::

:::esempio{titolo="Poutre en console"}
Pour une poutre en console de longueur $L$, fixé à $A$ ($x = 0$) et libre à droite, l’équilibre avec la charge à $\xi$ donne
$$
\begin{cases}
V_A - 1 = 0 \\
M_A - 1 \cdot \xi = 0
\end{cases}
$$
$\eta_{V_A}(\xi) = 1$ et $\eta_{M_A}(\xi) = \xi$, avec $M_A$ dans le sens antihoraire. Le moment de réaction à bout fixe augmente linéairement avec la distance de la charge à l’appui. Pour la section $S$ à $x = 1.5\,\mathrm{m}$ dans une poutre en console de longueur $4\,\mathrm{m}$, le résultat d’une section sur un porte-à-faux donne la droite affichée, avec l’ordonnée $-2.5\,\mathrm{m}$ à l’extrémité libre.

::struttura{nodi="A,0,0;S,1.5,0;B,4,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,1.5,0,0;1.5,0,4,0,(-1)*s" segni=1 titolo="Ligne d’influence du moment en $S$ pour une console de longueur $4\,\mathrm{m}$, avec $S$ à une distance $1.5\,\mathrm{m}$ de l’encastrement ($\mathrm{m}$)"}
:::

## Méthode cinématique et principe de Müller-Breslau

La méthode d’équilibre nécessite une équation pour chaque segment. Le principe des travaux virtuels donne la forme de toute la droite d’influence dans une seule construction.

:::richiamo{titolo="Principe des travaux virtuels"}
Hypothèses : un système de solides indéformables avec des liaisons bilatérales sans frottement et des déplacements virtuels infinitésimaux compatibles avec les liaisons.

Le système est en équilibre si et seulement si le travail virtuel des forces appliquées est nul pour tout déplacement virtuel compatible. Voir le chapitre sur le principe des travaux virtuels.
:::

:::definizione{#sconnessione-e-spostamento-coniugato titolo="Relâcher une contrainte et son déplacement conjugué"}
Pour déterminer $X$ par travail virtuel, relâchez la contrainte qui fournit $X$ et traitez $X$ comme une force généralisée appliquée. Le **déplacement conjugué** $\delta_X$ est la quantité cinématique pour laquelle le travail virtuel de $X$ est $X\,\delta_X$.

- Pour la réaction verticale $V$ à un appui, retirer la liaison verticale. Ensuite, $\delta_X$ est le déplacement vertical du point, positif vers le haut.
- Pour le moment de réaction $M_A$ à un encastrement, remplacer l’appui par une articulation. Ensuite, $\delta_X$ est la rotation $\varphi$ du corps à $A$, positive dans le sens antihoraire.
- Pour le moment fléchissant $M$ à $S$, introduire une articulation à $S$. Ensuite, $\delta_X = \Delta\varphi = \varphi_s - \varphi_d$, la rotation du segment gauche moins la rotation du segment droit.
- Pour l’effort tranchant $T$ à $S$, introduire à $S$ une liaison parallèle avec ses liaisons parallèles à l’axe de la poutre. Cela ne permet que le glissement vertical relatif. Puis $\delta_X = \Delta v = v_d - v_s$, le déplacement vertical du segment droit moins celui du segment gauche.

Les signes suivent des conventions pour $M$ et $T$. Un moment positif agit dans le sens antihoraire sur le segment gauche et dans le sens horaire sur la droite, de sorte que son travail est $M\,\varphi_s - M\,\varphi_d$. L’effort tranchant positif agit vers le bas sur le segment gauche et vers le haut sur la droite, de sorte que son travail est $-T\,v_s + T\,v_d$.
:::

::::teorema{#teorema-di-muller-breslau titolo="Principe de Müller-Breslau"}
Soit $X$ soit une réaction d’appui ou la valeur de $M$ ou $T$ à une section $S$ d’une poutre isostatique constitué de solides indéformables avec des liaisons bilatérales sans frottement. Faire la libération correspondant à $X$ et considérer le mouvement infinitésimal du mécanisme résultant pour lequel le déplacement conjugué est $\delta_X = 1$. Alors
$$
\eta_X(\xi) = v(\xi) ,
$$
où $v(\xi)$ est le déplacement vertical, positif vers le haut, du point de la poutre à la coordonnée $\xi$. En d’autres termes, la droite d’influence pour $X$ est le diagramme de déplacement vertical du mécanisme sous un déplacement conjugué d’unité.

:::dimostrazione
Appliquer le principe des travaux virtuels à la structure libérée, en prenant le mouvement infinitésimal du mécanisme comme son déplacement virtuel.

Puisque la structure est isostatique, en supprimant la contrainte scalaire qui fournit $X$ donne un mécanisme avec un degré de liberté. Ses possibles mouvements infinitésimaux sont tous proportionnels. Choisir celui pour lequel $\delta_X = 1$. Avec la charge unitaire à $\xi$, la structure originale est en équilibre. Si la structure libérée porte la charge et la force généralisée $X$ comme force appliquée, elle reste en équilibre avec les mêmes réactions aux autres liaisons. Son mouvement est compatible avec ces liaisons sans frottement. Le travail de leurs réactions est donc nul. La charge unitaire est dirigée vers le bas et son travail vaut donc $-1 \cdot v(\xi)$. Par le principe des travaux virtuels,
$$
X \cdot 1 - 1 \cdot v(\xi) = 0 ,
$$
donc $X = v(\xi)$. Par définition, la valeur de $X$ avec la charge unitaire à $\xi$ est $\eta_X(\xi)$, donc $\eta_X(\xi) = v(\xi)$.
:::
::::

:::osservazione{#forma-della-linea-di-influenza titolo="Forme de la ligne d’influence déduite du mécanisme"}
Chaque corps du mécanisme tourne autour de son centre instantané par rapport au sol, de sorte que son déplacement vertical est $v = \varphi\,(x - x_C)$, où $x_C$ est la coordination horizontale de ce centre. Les propriétés suivantes permettent de dessiner directement la droite d’influence :

- sur chaque solide indéformable, la droite est droite, avec une pente égale à sa rotation $\varphi$ ;
- la droite est zéro aux autres articulations fixes et rouleaux, qui servent de centres de rotation, et a une pente zéro le long du segment fixe ;
- à la section où l’on recherche $M$, la droite a un angle, avec une différence de pente de $1$ ;
- à la section où $T$ est recherché, les deux branches sont parallèles parce que la connexion par liaison parallèle empêche la rotation relative, et la droite saute par $1$.

Les coordonnées peuvent être trouvées à partir des rotations des corps, ou en appliquant la méthode d’équilibre à un point sur chaque segment.
:::

:::esempio{titolo="Moment dans une section de poutre sur deux appuis"}
Pour obtenir le moment à $S$ ($x = a$) dans la poutre sur deux appuis, introduire une articulation à $S$. Le segment $AS$ tourne autour de $A$ à $\varphi_1$, tandis que le segment $SB$ tourne autour de $B$ à $\varphi_2$. Les déplacements des deux segments doivent être d’accord avec $S$. Les conditions à remplir ensemble sont les suivantes :
$$
\begin{cases}
\varphi_1\,a = \varphi_2\,(a - L) \\
\varphi_1 - \varphi_2 = 1
\end{cases}
$$
donnant $\varphi_1 = \dfrac{b}{L}$ et $\varphi_2 = -\dfrac{a}{L}$. Le déplacement de $S$ est de $v(a) = \varphi_1\,a = \dfrac{ab}{L}$, en accord avec l’ordonné trouvé par équilibre. La figure montre le mécanisme pour $L = 6\,\mathrm{m}$ et $a = 2\,\mathrm{m}$. La configuration déplacée, dessinée en tirets, coïncide avec la droite d’influence du moment à $S$.

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-S;S-B" cerniere="S" vincoli="A,cerniera;B,carrello" tratteggi="0,0 2,1.3333 6,0" punti="2,1.3333,S',pieno" etichette="0.9,1.05,φ_1;4.3,1.05,φ_2" titolo="Mécanisme avec articulation à $S$ et rotation relative $\varphi_1 - \varphi_2 = 1$. Le déplacement de $S$ est $\dfrac{ab}{L} = \dfrac{4}{3}\,\mathrm{m}$"}
:::

## Poutres Gerber

Les corps dans une poutre Gerber sont disposés en ordre. Le segment d’appui est relié au sol par des appuis isostatiques, et le segment suspendu repose sur lui à une articulation interne. Le principe Müller-Breslau donne directement la forme de leurs droites d’influence.

:::teorema{#linee-trave-gerber titolo="Lignes d’influence des poutres Gerber"}
Considérer une poutre Gerber composé d’une portée d’appui et d’une portée suspendue, joints à l’articulation interne $C$. Alors

- la droite d’influence pour une réponse de la portée suspendue (une de ses réactions, ou $M$ ou $T$ à l’une de ses sections) est nulle sur toute la portée d’appui ;
- sur la travée suspendue, la droite d’influence pour une réponse de la travée d’appui est le segment droit de l’ordonnée à $C$ à zéro à l’appui du sol de la travée suspendue.

Cela découle du principe de Müller-Breslau. Une libération dans la travée suspendue laisse la travée d’appui sur ses appuis isostatiques, donc elle reste au repos et la droite d’influence est zéro au-dessus. Une libération dans la travée d’appui laisse la travée suspendue articulée à $C$ et supportée au sol. La portée suspendue tourne donc autour de son appui au sol, et sa droite d’influence est droite et atteint zéro là.
:::

:::esempio{titolo="Poutre Gerber à travée suspendue"}
Dans la poutre montrée, la portée d’appui $AC$ a une articulation à $A$, un rouleau à $B$ et un porte-à-faux $BC$. La portée suspendue $CD$ est connectée à $C$ et repose sur un rouleau à $D$.

::struttura{nodi="A,0,0;B,6,0;C,8,0;D,12,0" aste="A-C;C-D" cerniere="C" vincoli="A,cerniera;B,carrello;D,carrello" quote="A,B,6 m;B,C,2 m;C,D,4 m" titolo="Poutre Gerber avec étrier d’appui $AC$ et étrier suspendu $CD$"}

La réaction $V_D$ appartient à la plage de temps en suspension. L’enlèvement du rouleau à $D$ laisse $AC$ stationnaire, tandis que $CD$ tourne autour de $C$. Avec $v(D) = 1$, le résultat est $\eta_{V_D} = 0$ sur $AC$ et $\eta_{V_D} = \dfrac{\xi - 8}{4}$ sur $CD$.

Le moment fléchissant à $B$ appartient à la portée d’appui. Lorsqu’une articulation est introduite à $B$, le segment $AB$ reste stationnaire car il a une articulation à $A$ et un rouleau à $B$. Le segment $BC$ tourne autour de $B$ à $\varphi_d = -1$ parce que $\varphi_s - \varphi_d = 1$ et $\varphi_s = 0$. La courbe $CD$ tourne autour de $D$. Le déplacement de $C$ est de $v(C) = -1 \cdot 2 = -2\,\mathrm{m}$, donc
$$
\eta_{M_B}(\xi) =
\begin{cases}
0 & \text{si } 0 \le \xi \le 6 \\
-(\xi - 6) & \text{si } 6 \le \xi \le 8 \\
-\dfrac{12 - \xi}{2} & \text{si } 8 \le \xi \le 12
\end{cases}
$$
Un contrôle d’équilibre avec la charge à $C$ est direct. La charge agit sur le porte-à-faux à une distance $2\,\mathrm{m}$ de $B$, donnant $M_B = -2\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0;C,8,0;D,12,0" aste="A-C;C-D" cerniere="C" vincoli="A,cerniera;B,carrello;D,carrello" diagramma="0,0,6,0,0;6,0,8,0,(-1)*s;8,0,12,0,-2+(1/2)*s" segni=1 titolo="Droite d’influence du moment à $B$ ($\mathrm{m}$), zéro sur $AB$ et à son minimum à $C$, avec l’ordonnée $-2$"}
:::

## Calcul de la réponse à des charges données à l’aide des lignes d’influence<span id="évaluation-des-réponses-aux-charges-spécifiées-en-utilisant-des-droites-dinfluence"></span>

:::richiamo{titolo="Intégrale définie"}
Hypothèse : $f$ est continu sur $[c, d]$.

Proposition : l’intégrale $\displaystyle\int_c^d f(\xi)\,d\xi$ correspond à l’aire signée entre le graphique de $f$ et l’axe, positive où $f > 0$ et négative où $f < 0$. Voir le chapitre sur les intégrales définies dans l’analyse mathématique 1.
:::

::::teorema{#valore-con-la-linea-di-influenza titolo="Calcul d’une réponse à partir de sa ligne d’influence"}
Soit $\eta_X$ soit la droite d’influence pour une réponse $X$ d’une poutre isostatique. Si le point vers le bas charge $P_1, \dots, P_n$ agir aux coordonnées $\xi_1, \dots, \xi_n$ et qu’une charge répartie vers le bas $q(\xi)$ agit sur l’intervalle $[c, d]$, alors
$$
X = \sum_{i=1}^{n} P_i\,\eta_X(\xi_i) + \int_c^d q(\xi)\,\eta_X(\xi)\,d\xi .
$$
Pour une charge uniforme $q$, l’intégrale est $q\,\mathcal{A}$, où $\mathcal{A}$ est l’aire signée sous la droite d’influence sur l’intervalle chargé. Un couple $\mathcal{M}$ appliqué dans le sens antihoraire à $\xi_0$ contribue à $-\mathcal{M}\,\eta_X'(\xi_0)$, où $\eta_X'$ est la pente de la droite d’influence à $\xi_0$.

:::dimostrazione
Appliquer le travail virtuel au mécanisme dans le principe Müller-Breslau, avec $\delta_X = 1$ et déplacements $v(\xi) = \eta_X(\xi)$. Le travail de la force $P_i$ dirigée vers le bas vaut $-P_i\,\eta_X(\xi_i)$. La charge répartie est constituée de forces élémentaires $q(\xi)\,d\xi$, dont le travail total est $-\displaystyle\int_c^d q(\xi)\,\eta_X(\xi)\,d\xi$. Le couple travaille $\mathcal{M}\,\varphi(\xi_0)$, où la rotation du corps sur lequel il agit est la pente $\varphi(\xi_0) = \eta_X'(\xi_0)$. Le travail total est de zéro, donc
$$
X - \sum_{i=1}^{n} P_i\,\eta_X(\xi_i) - \int_c^d q(\xi)\,\eta_X(\xi)\,d\xi + \mathcal{M}\,\eta_X'(\xi_0) = 0 ,
$$
selon les besoins.
:::
::::

:::esempio{titolo="Moment à une section sous une charge ponctuelle et une charge uniforme"}
Une poutre sur deux appuis avec $L = 6\,\mathrm{m}$ porte une charge ponctuelle $P = 12\,\mathrm{kN}$ à $\xi = 4\,\mathrm{m}$ et une charge uniforme $q = 3\,\mathrm{kN/m}$ sur toute la portée. Pour la section $S$ à $x = 2\,\mathrm{m}$, la droite d’influence du moment a un pic $\dfrac{4}{3}\,\mathrm{m}$, un coordonnées $\eta_M(4) = \dfrac{2}{6}\,(6 - 4) = \dfrac{2}{3}\,\mathrm{m}$ et une aire $\mathcal{A} = \dfrac{1}{2} \cdot 6 \cdot \dfrac{4}{3} = 4\,\mathrm{m^2}$. Par conséquent
$$
M_S = 12 \cdot \frac{2}{3} + 3 \cdot 4 = 8 + 12 = 20\,\mathrm{kN\,m} .
$$
L’équilibre direct donne $V_A = 12 \cdot \dfrac{2}{6} + 3 \cdot 3 = 13\,\mathrm{kN}$ et $M_S = 13 \cdot 2 - 3 \cdot 2 \cdot 1 = 20\,\mathrm{kN\,m}$, le même résultat.
:::

## Positions critiques des charges mobiles

La conception d’un pont ou d’une poutre de piste de grue nécessite les valeurs les plus élevées et les moins élevées d’une réponse au fur et à mesure que les charges se déplacent. Les droites d’influence les déterminent sans tester toutes les positions de charge possibles.

:::teorema{#posizione-piu-sfavorevole titolo="Charge ponctuelle et charge répartie de longueur variable"}
Soit $\eta_X$ soit la droite d’influence pour $X$, avec $\eta_{\max}$ maximum et $\eta_{\min}$ minimum.

- Une force mobile $P$ produit la réponse maximale $P\,\eta_{\max}$ à l’ordonnée maximale et la réponse minimale $P\,\eta_{\min}$ à l’ordonnée minimale.
- Une charge uniforme $q$ de longueur variable peut couvrir toute combinaison de segments de poutre. Il produit le $q\,\mathcal{A}^+$ maximum lorsqu’il occupe précisément les portions où $\eta_X > 0$ et le minimum $q\,\mathcal{A}^-$ lorsqu’il occupe précisément celles où $\eta_X < 0$. Les quantités $\mathcal{A}^+$ et $\mathcal{A}^-$ sont les aires signées positives et négatives sous la droite d’influence.

Cela découle de la formule utilisée pour la réponse à l’aide d’une droite d’influence. Chaque portion chargée contribue à $X$ un montant $q\displaystyle\int \eta_X\,d\xi$, positif où $\eta_X > 0$ et négatif où $\eta_X < 0$. Une charge de modèles de longueur variable foules ou neige, qui peut couvrir n’importe quelle partie d’une structure. Pour une poutre avec porte-à-faux avec la section $S$ dans la portée principale, charger la portée seule maximise le moment, tandis que charger seulement la porte-à-faux minimise.
:::

:::richiamo{titolo="Théorème fondamental de l’analyse"}
Hypothèses : $f$ est continu sur un intervalle $I$ et $c \in I$.

État : la fonction $F(z) = \displaystyle\int_c^z f(\xi)\,d\xi$ est différentiable sur $I$ et $F'(z) = f(z)$. Voir le chapitre sur les intégrales définies dans l’analyse mathématique 1.
:::

::::teorema{#carico-di-lunghezza-assegnata titolo="Charge répartie de longueur spécifiée"}
Soit $\eta_X$ une fonction continu. Une charge uniforme $q$ de la longueur prescrite $c$ couvre l’intervalle $[z, z + c]$ et se déplace le long de la poutre, selon que $z$ varie. Réponse
$$
X(z) = q \int_z^{z + c} \eta_X(\xi)\,d\xi
$$
est stationnaire lorsque les coordonnées de la droite d’influence aux deux extrémités de la charge sont égales, $\eta_X(z) = \eta_X(z + c)$. Si la droite d’influence est triangulaire et que $c$ est inférieure à la longueur de sa base, le maximum se produit à la position unique donnant des coordonnées d’extrémité égales, l’intervalle chargé chevauchant le pic.

:::dimostrazione
Écrire $X(z) = q\,\big(F(z + c) - F(z)\big)$, où $F$ est une primitive de $\eta_X$. Par le théorème fondamental du calcul,
$$
X'(z) = q\,\big(\eta_X(z + c) - \eta_X(z)\big) ,
$$
qui disparaît si et seulement si les coordonnées aux extrémités sont égales. Pour une droite triangulaire, tandis que la charge est entièrement sur la branche montante, $\eta_X(z + c) > \eta_X(z)$ et $X$ augmente. Quand il est entièrement sur la branche tombante, $X$ diminue. Lorsque la charge chevauche le pic, $\eta_X(z)$ augmente et $\eta_X(z + c)$ diminue avec $z$ augmente. Ainsi $X'$ change signe juste une fois, de positif à négatif, et le point stationnaire est le maximum.
:::
::::

:::esempio{titolo="Charge de longueur spécifiée sur une poutre sur deux appuis"}
Une poutre sur deux appuis avec $L = 10\,\mathrm{m}$ porte une charge $q = 8\,\mathrm{kN/m}$ de longueur $c = 5\,\mathrm{m}$. Pour la section $S$ à $x = 4\,\mathrm{m}$, la droite d’influence du moment a des branches $\eta = 0.6\,\xi$ et $\eta = 0.4\,(10 - \xi)$ et un pic $2.4\,\mathrm{m}$. L’équation des coordonnées finales donne
$$
0.6\,z = 0.4\,(10 - z - 5) \quad\Longrightarrow\quad z = 2\,\mathrm{m} ,
$$
Ainsi, l’intervalle chargé passe de $2\,\mathrm{m}$ à $7\,\mathrm{m}$, avec des coordonnées d’extrémité égales $1.2\,\mathrm{m}$. Un $S$ traversant la verticale divise l’aire trapézoïdale sous la droite d’influence sur cet intervalle :
$$
\mathcal{A} = \frac{1.2 + 2.4}{2} \cdot 2 + \frac{2.4 + 1.2}{2} \cdot 3 = 3.6 + 5.4 = 9\,\mathrm{m^2} ,
$$
donc $M_{S,\max} = 8 \cdot 9 = 72\,\mathrm{kN\,m}$. Le fait de centrer la charge sur la section, de $1.5\,\mathrm{m}$ à $6.5\,\mathrm{m}$, donnerait $71\,\mathrm{kN\,m}$.

::grafico{f="min(0.6*x,0.4*(10-x))+0*sqrt(x*(10-x))" xmin=-0.5 xmax=10.8 ymin=-0.4 ymax=3 area="min(0.6*x,0.4*(10-x));0;2;7" segmenti="2,0,2,1.2;7,0,7,1.2;4,0,4,2.4" punti="4,2.4,pieno" etichette="4,2.7,2.4;2,1.5,1.2;7,1.5,1.2" nomi="ξ,η" titolo="La droite d’influence du moment à $S$ et la position de la charge de longueur $5\,\mathrm{m}$ qui maximise $M_S$. Les coordonnées sont égales aux extrémités de charge"}
:::

:::osservazione{#convoglio-di-carichi titolo="Train de charges mobiles"}
Un **convoi de charges** est constitué par des forces ponctuelles $P_1, \dots, P_n$ à des espacements fixes, comme pour les essieux d’un véhicule. Si $z$ est la position de la première force et $d_i$ la distance de la première à la force $i$, la réponse est
$$
X(z) = \sum_{i=1}^{n} P_i\,\eta_X(z + d_i) .
$$
Chaque terme est linéaire à la pièce dans $z$, donc $X(z)$ est aussi linéaire à la pièce. Son maximum se produit à un point d’arrêt de l’un des segments linéaires, lorsqu’une force se trouve à un coin de la ligne d’influence ou entre ou quitte la poutre. Pour une droite triangulaire, tester chaque force à son tour au pic. Deux forces de $10\,\mathrm{kN}$ espacées de $3\,\mathrm{m}$ sur la poutre sur deux appuis dans l’exemple précédent donnent $10 \cdot 2.4 + 10 \cdot 1.2 = 36\,\mathrm{kN\,m}$ lorsque la première force est à $S$ et la seconde à $x = 7\,\mathrm{m}$, et $10 \cdot 0.6 + 10 \cdot 2.4 = 30\,\mathrm{kN\,m}$ lorsque la seconde est à $S$ et la première à $x = 1\,\mathrm{m}$. Le maximum est donc $36\,\mathrm{kN\,m}$.
:::
