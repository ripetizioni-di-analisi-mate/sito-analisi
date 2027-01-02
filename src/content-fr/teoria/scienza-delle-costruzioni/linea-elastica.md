---
titolo: "Déformée et flèche des poutres"
sommario: "Déterminer la déformée, la rotation des sections droites et les flèches à partir du diagramme des moments fléchissants, y compris pour des charges définies par tronçons et des poutres de rigidité variable."
---

## Géométrie de la poutre déformée

:::definizione{#modello-eulero-bernoulli titolo="Poutre d’Euler-Bernoulli"}
Une poutre initialement rectiligne fléchit lorsque les fibres longitudinales d’un côté s’allongent et que celles du côté opposé se raccourcissent. Dans le modèle d’**Euler-Bernoulli**, les sections droites restent planes et perpendiculaires à la déformée de l’axe. Cette hypothèse décrit la flexion des poutres élancées en petites déformations. Elle permet de déduire directement l’angle de chaque section de la forme de l’axe. Dans une poutre profond, ou lorsque le cisaillement contribue sensiblement au déplacement, la rotation de la section peut différer de l’angle de la tangente par rapport à l’axe déformé.

Prendre l’axe $x$ à droite et laisser $v(x)$ indiquer un déplacement transversal, positif vers le bas. L’axe global $y$ pointe toujours vers le haut, de sorte que l’ordonnée de la déformée est $y(x)=-v(x)$. Pour les petites pentes, la rotation de section transversale, positive dans le sens antihoraire, est de $\varphi(x)=-v'(x)$. Par exemple, si $v$ augmente à droite, les pentes tangente vers le bas et $\varphi$ sont négatives. La pente est sans dimension et les petits angles correspondants sont mesurés en radians.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" tratteggi="0,0 1,0 2,-0.1 3,-0.3 4,-0.62 5,-1.02 6,-1.48" frecce="4,0,4,-0.62,v;3.3,-0.38,4.75,-0.87,tangente" titolo="Le déplacement est positif vers le bas et la tangente tourne dans le sens horaire."}

Le **Flèche** est le déplacement vertical d’une section transversale spécifiée. Il est donc nécessaire d’identifier la section lors de la comparaison des valeurs à l’échelle médiane, sous la charge ou à l’extrémité. L’emplacement de la flèche maximale dépend des appuis et du chargement. Avec une charge asymétrique, la section la plus basse d’une poutre peut être bien éloignée de la portée médiane et du point de charge.
:::

:::esempio{titolo="Calcul de la rotation à partir des cotes mesurées"}
Deux sections séparées par une distance $0.5\,\mathrm m$ ont des flèches de $2\,\mathrm{mm}$ et $3\,\mathrm{mm}$. La pente moyenne de $v$ entre eux est de $\dfrac{0.001}{0.5}=0.002$. La rotation moyenne correspondante est d’environ $-0.002\,\mathrm{rad}$. Il s’agit d’une estimation locale de la rotation lorsque la distance entre les sections est faible par rapport à l’échelle de longueur sur laquelle la courbure varie. Le modèle suppose que le point de mesure suit l’axe de la poutre. Un déplacement mesuré près d’une connexion peut comprendre une fixation d’appui ou une déformation locale de la connexion. Il faut alors la distinguer de la flèche due uniquement à la flexion de l’élément.
:::

:::esempio{titolo="De la poutre réelle à sa déformée"}
L’axe de chaque poutre longitudinal fournit la droite de référence pour le modèle. La déformée décrit le déplacement vertical de cet axe. Trouver sa forme nécessite la distribution du moment fléchissant et les conditions de déplacement aux appuis.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/travi-da-sotto.webp" alt="Vue latérale des éléments en acier sous un pont" width="1280" height="720" loading="lazy" decoding="async"><figcaption>De la poutre réelle à sa déformée élastique. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Steel_Bridge_Inspection_-_Going_underneath_the_bridge_to_take_a_look.jpg">Oregon Department of Transportation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption></figure>
:::

## Courbure, moment et rigidité

::::teorema{#linea-elastica titolo="Équation de la déformée"}
Soit $E$ Young, le module et $I$ le moment quadratique autour de l’axe de flexion. Pour une poutre Euler-Bernoulli linéairement élastique avec de petites pentes et flexion dans un plan principal,
$$
EI(x)v''(x)=-M(x).
$$
Le produit $EI$ est le **rigidité flexurale**. Au même moment, une section avec une plus grande rigidité flexurale a une plus petite grandeur de courbure. Le moment positif place les fibres inférieures en traction et les fibres supérieures en compression. Avec cette convention, la tangente à la déformée tourne dans le sens antihoraire et $v''<0$.

:::dimostrazione
Considérer une fibre à une distance de $y$ de l’axe neutre. Si la courbe géométrique $\kappa$ est positive, une fibre avec $y>0$ raccourcit. La cinématique de section transversale donne donc $\varepsilon_x=-y\kappa$. La loi Hooke, c’est $\sigma_x=-Ey\kappa$. Avec la convention de signe adoptée, le moment positif est $-\int_A y\sigma_x\,\mathrm dA$, donc $M=E\kappa\int_A y^2\,\mathrm dA=EI\kappa$. Puisque l’ordonnée de l’axe déformé est $-v$, sa courbure géométrique de premier ordre est $-v''$. Il s’ensuit que $EI v''=-M$.
:::

::struttura{nodi="A,0,0;B,6,0" aste="A-B" tratteggi="0,0 1,-0.37 2,-0.60 3,-0.68 4,-0.60 5,-0.37 6,0" etichette="3,-1.12,M positif;3,0.35,axe initial" titolo="Avec un moment fléchissant positif, la poutre déformé est concave vers le haut"}

Dans les expressions dimensionnelles, $M$ est mesuré en $\mathrm{kN\,m}$, et $EI$ en $\mathrm{kN\,m^2}$. Le rapport a des dimensions de longueur inverse. L’intégration donne une fois un changement de pente, et l’intégration donne deux fois un déplacement.
::::

:::osservazione{titolo="Moment fléchissant nul et déformée rectiligne"}
Si le moment fléchissant est identiquement zéro sur un intervalle et $EI>0$, alors $v''=0$ pendant tout cet intervalle. L’axe déformé est un segment droit qui peut être incliné ou déplacé. Par exemple, dans la partie déchargée d’une poutre en console au-delà de la charge du dernier point, la flèche continue de varier si la pente où les deux segments se rencontrent est non nulle. Si $M$ disparaît à un point isolé, la courbure s’y évanouit. La déformée a un point d’inflexion si $M$ change de signe à travers ce point.
:::

:::esempio{titolo="Détermination du signe de courbure sans intégration"}
Une poutre sur deux appuis porte une force de point vers le bas à l’échelle moyenne. Le moment est positif à chaque section intérieure, de sorte que la courbe représentative de la fonction de flèche $v$ est concave vers le bas. L’élévation physique est de $-v$, donc la poutre déformé lui-même est concave vers le haut. Pour une poutre en console avec une force de pointe vers le bas, le moment fléchissant interne est négatif et $v''$ est positif. La pente commence à zéro à l’extrémité encastrée et augmente le long de la poutre en console. Ces conclusions découlent du diagramme du moment et des conditions d’appui avant que les constantes d’intégration ne soient évaluées.
:::

## Conditions aux appuis et aux extrémités d’une poutre

:::definizione{#condizioni-vincolari titolo="Conditions aux limites"}
Les conditions d’appui précisent les déplacements que la poutre peut subir. Un **Encastrement fixe** limite la translation et la rotation, imposant $v=0$ et $v'=0$. Un appui simple fixe empêche le déplacement vertical et permet la rotation. Si cet appui est à l’extrémité de la poutre sans couple appliqué, alors $M=0$ se tient aussi. Sur un appui intermédiaire, une poutre qui continue sans interruption sur l’appui peut transmettre le moment. A une extrémité libre sans forces concentrées ni couples, $M=0$ et $T=0$. Si des charges sont appliquées à la fin, les valeurs de $M$ et $T$ immédiatement à l’intérieur de la poutre sont obtenues par équilibre du segment final.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-0.87,P" quote="A,B,L" titolo="L’extrémité encastrée prescrit le déplacement et la rotation, et la force de pointe prescrit le cisaillement de l’extrémité"}

En commençant par un $M(x)$ connu, l’équation $EI v''=-M$ nécessite deux constantes d’intégration par segment. Les conditions cinématiques et d’appariement déterminent ces constantes. À partir de la charge, on obtient une équation du quatrième ordre, de sorte qu’une poutre à un segment nécessite quatre conditions de limite. Les valeurs prescrites de $M$ et $T$ entrent ensuite également les équations pour les constantes. Pour une poutre en console sans charges de pointe concentrées, deux conditions sont imposées à $A$ et deux à $B$. Pour une poutre sur deux appuis aux deux extrémités sans couple de bout appliqué, imposer $v=0$ et $M=0$ à chaque appui.
:::

:::esempio{titolo="Appui à une cote imposée"}
Si un appui se règle vers le bas par $\delta_B>0$, sa condition devient $v(B)=\delta_B$. Pour une poutre non chargé simplement supporté dont l’appui gauche reste stationnaire, un champ linéaire $v(x)=\dfrac{\delta_B x}{L}$ peut satisfaire les contraintes. La deuxième dérivée disparaît, donc la poutre se déplace sans développer un moment fléchissant. Dans une poutre hyperstatique, les conditions de déplacement peuvent empêcher le mouvement du solide indéformable. L’établissement seul peut alors induire des réactions et des forces internes.
:::

:::attenzione{titolo="Distinguer les appuis intermédiaires des articulations internes"}
Une poutre continue passant au-dessus d’un rouleau intermédiaire peut avoir une flèche nulle et un moment non nul à cette section. Le rouleau empêche le déplacement vertical, tandis que le matériau continu transmet le moment d’un segment à l’autre. Une articulation interne, par contre, peut avoir une flèche non nulle s’il n’y a pas d’appui externe à l’articulation. Les deux segments ont alors la même élévation à l’articulation, mais peuvent avoir des pentes différentes. Pour une poutre multispanne, le type de connexion entre les segments détermine s’il faut imposer un moment fléchissant zéro ou une pente continue.
:::

## Continuité, articulations et discontinuités

:::osservazione{#continuita titolo="Raccordement de tronçons adjacents"}
Lorsque la loi du moment ou de la rigidité change, définissez $v_1$ pour le segment de gauche et $v_2$ pour la droite. Si la section $x=a$ appartient à une poutre continue, le déplacement et la rotation doivent avoir chacun une valeur unique. Imposer à la fois $v_1(a)=v_2(a)$ et $v'_1(a)=v'_2(a)$. La courbure, cependant, peut sauter. En particulier, si $EI$ change pendant que le moment reste continu et non nul, le rapport $-\dfrac{M}{EI}$ change. La continuité s’applique à la tangente, alors qu’un changement de courbure affecte la vitesse à laquelle la tangente tourne.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-C;C-B" vincoli="A,incastro,180" etichette="1.35,0.35,EI_1;4.6,0.35,EI_2" forze="B,0,-0.9,P" quote="A,C,a;C,B,b" titolo="Déplacement et pente restent continus à un changement de section"}

À une **articulation intérieure**, les deux segments partagent le déplacement de leur point commun. Le moment fléchissant disparaît des deux côtés de l’articulation si aucun des deux segments n’a de couple appliqué là. Les deux pentes peuvent différer parce que l’articulation permet une rotation relative. Exiger des pentes égales ajouterait une condition appropriée à une connexion rigide. Les conditions doivent être comptées sur la structure réelle car l’articulation modifie le nombre de déplacements indépendants.
:::

::::teorema{#salti titolo="Sauts dus à une force ponctuelle ou à un couple appliqué"}
Soit $[f]_a=f(a^+)-f(a^-)$ indiquer le saut de gauche à droite. Dans une poutre continue, une force de point vers le bas $P$ produit $[T]_a=-P$. Un couple ponctuel dans le sens antihoraire $\mathcal M$ produit $[M]_a=-\mathcal M$. Si $EI$ est constant dans la section, il s’ensuit que
$$
[EI v''']_a=P,\qquad [EI v'']_a=\mathcal M.
$$
Une force de point produit donc un saut dans la dérivée de la courbure lorsque $EI$ est constant. Un couple produit un saut dans la courbure elle-même. Pour une poutre intact, $v$ et $v'$ restent continus dans les deux cas.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-1.03,P" coppie="C,1,M_c" quote="A,C,a;C,B,b" titolo="Force de pointe et couple ponctuel à l’intérieur"}

:::dimostrazione
Isoler un petit segment entourant la section et écrire l’équilibre de force verticale. Comme la longueur du segment tend vers zéro, le résultat de toute charge répartie limitée tend vers zéro. La force de pointe et les efforts tranchants sur les deux faces coupées restent. Avec la direction positive adoptée pour $T$, cela donne $T(a^-)-T(a^+)-P=0$. L’équilibre des moments implique les deux moments de fin, le couple appliqué, et les termes proportionnels au moment bras des forces. Le moment où les bras disparaissent dans la limite, donnant $M(a^+)-M(a^-)+\mathcal M=0$. L’utilisation de $EI v''=-M$ et $(EI v'')'=-T$ donne les deux relations pour la fonction de flèche.
:::
::::

:::esempio{titolo="Grandeurs continues lors d’un changement de charge"}
Considérer une charge uniforme agissant uniquement sur la partie gauche de la poutre, jusqu’à la section $x=a$. L’intensité de charge $q$ saute à $a$. Sur un intervalle arbitrairement court autour de $a$, le résultat de la charge est proportionnel à la longueur de l’intervalle. Sa limite est zéro, donc il ne provoque pas de saut en cisaillement. Le moment est également continu parce qu’aucun couple ponctuel n’y agit. Pour une rigidité constante, les trois premiers dérivées de $v$, ainsi que $v$ lui-même, doivent donc correspondre. C’est le quatrième dérivée qui change de valeur. Si une force ponctuelle agit également là, sa contribution reste dans la limite et le troisième dérivée a le saut correspondant.
:::

## De l’intensité de la charge à la déformée

::::teorema{#carichi-distribuiti titolo="Équation du quatrième ordre de la poutre"}
Sur les segments sans charge ponctuelle, l’équilibre donne $M'=T$ et $T'=-q$, avec $q>0$ positif vers le bas. Substituer $M=-EI v''$ donne
$$
\bigl(EI(x)v''(x)\bigr)''=q(x).
$$
Pour une rigidité constante, l’équation devient $EI\,v^{(4)}=q$. Si la rigidité varie continuellement, les dérivées agissent sur le produit complet. Lorsque $M$ est disponible directement à partir de l’équilibre, en commençant par $v''=-\dfrac{M}{EI}$ sauvegarde souvent les étapes d’intégration.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0,1.06,q_B" quote="A,B,L" titolo="Charge triangulaire en augmentant vers l’extrémité de la poutre en console"}

:::dimostrazione
La dérivée de $-EI v''$ est égale à l’effort tranchant. La différenciation donne $-(EI v'')''=T'$. La deuxième équation d’équilibre donne $T'=-q$, donc les deux moins signe annulent. Une fonction candidate résout le problème si elle satisfait à l’équation de régulation de chaque segment, aux conditions d’appui et à toute condition de correspondance.
:::
::::

:::esempio{titolo="Charge triangulaire et degré du polynôme"}
Pour une poutre en console de rigidité constante chargé par $q(x)=kx$, l’équation est $v^{(4)}(x)=\dfrac{kx}{EI}$. L’intégration quatre fois produit un terme de cinquième degré $\dfrac{kx^5}{120EI}$. Les quatre constantes sont issues de $v(0)=v'(0)=0$ et, en l’absence de charges ponctuelles concentrées, $v''(L)=v'''(L)=0$. L’application de l’état de cisaillement donne d’abord $EI v'''(x)=\dfrac{kx^2}{2}-\dfrac{kL^2}{2}$. La condition du moment donne alors $EI v''(x)=\dfrac{kx^3}{6}-\dfrac{kL^2x}{2}+\dfrac{kL^3}{3}$. Deux intégrations avec les conditions de $A$ donnent $v(L)=\dfrac{11kL^5}{120EI}$. Puisque l’intensité de charge à l’extrémité est de $q_B=kL$, la flèche est proportionnelle à $\dfrac{q_BL^4}{EI}$.
:::

:::osservazione{titolo="Constantes de dimensions physiques différentes"}
Lorsque $EI\,v(x)$ est écrit comme un polynôme dans $x$, chaque coefficient a des unités qui dépendent de la puissance qu’il multiplie. Par exemple, le terme constant a des unités de $\mathrm{kN\,m^3}$, tandis que le coefficient de $x$ a des unités de $\mathrm{kN\,m^2}$. La même distinction dimensionnelle s’applique au système d’équations de limites. Une condition de flèche équivaut à des termes qui correspondent aux dimensions du déplacement. Une condition sur la pente équivaut à des quantités sans dimension. Avant de remplacer les nombres, choisissez systématiquement de diviser chaque expression par $EI$ ou de la garder sur le côté gauche. Cela permet de vérifier les dimensions de chaque terme dans la primitive.
:::

## Quatre configurations usuelles de poutres

::::teorema{#frecce-notevoli titolo="Flèches de poutres avec rigidité flexurale constante"}
Les déformations suivantes s’appliquent aux poutres prismatiques de calibrage $L$ avec une rigidité constante $EI$ et des charges vers le bas. Les valeurs positives indiquent un déplacement vers le bas.

- Poutre en console avec une force de pointe $P$. Au bout, $v=\dfrac{PL^3}{3EI}$ et $v'=\dfrac{PL^2}{2EI}$.
- Poutre en console avec une charge uniforme $q$ sur toute sa portée. Au bout, $v=\dfrac{qL^4}{8EI}$ et $v'=\dfrac{qL^3}{6EI}$.
- Poutre sur deux appuis avec une force $P$ à l’échelle moyenne. Au milieu de la période, $v=\dfrac{PL^3}{48EI}$.
- Poutre sur deux appuis avec une charge uniforme $q$ sur toute sa portée. Au milieu de la période, $v=\dfrac{5qL^4}{384EI}$.

::struttura{nodi="A,0,0;C,2.5,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-0.92,P" quote="A,C,mi-portée;C,B,mi-portée" titolo="La force et les appuis de la travée médiane produisent une forme symétrique déformée"}

:::dimostrazione
Pour une poutre en console avec une force de pointe, prendre une coupe à une distance $x$ de l’extrémité encastrée. L’équilibre du segment final donne $M=-P(L-x)$. L’intégration de la courbure avec la pente zéro et le déplacement à l’extrémité encastrée donne
$$
\begin{aligned}
EI\,v'(x)&=P\left(Lx-\frac{x^2}{2}\right),\\[6pt]
EI\,v(x)&=P\left(\frac{Lx^2}{2}-\frac{x^3}{6}\right).
\end{aligned}
$$
La substitution de $x=L$ donne les deux valeurs indiquées. Pour une poutre sur deux appuis avec une force de point central, $M=\dfrac{Px}{2}$ sur la demi-échelle gauche. Intégrer en utilisant $v(0)=0$ et $v'\left(\dfrac L2\right)=0$. Pour une charge uniforme, suivre la même procédure en utilisant la fonction de moment quadratique. Pour la poutre en console, c’est $M=-\dfrac{q(L-x)^2}{2}$, alors que pour la poutre sur deux appuis, c’est $M=\dfrac{qx(L-x)}{2}$.
:::
::::

:::osservazione{titolo="Rôle de la portée et choix des unités"}
Le doublement de la portée tout en maintenant la force et la rigidité constante augmente les déformations de charge ponctuelle d’un facteur de huit pour les deux configurations de poutre énumérées. Avec une intensité de charge uniforme fixe $q$, le facteur est de seize. La différence est due au fait que la charge totale appliquée augmente également dans le deuxième cas. Avec des forces en $\mathrm{kN}$, longueurs en $\mathrm m$, et rigidité en $\mathrm{kN\,m^2}$, le résultat est en mètres. Multiplier par mille pour exprimer le déplacement en millimètres. La conversion à la fin maintient les puissances de la portée en cohérence avec les unités de $EI$.
:::

:::esempio{titolo="Comparaison de charges de même résultante"}
Une force de portée moyenne et une charge uniforme sur une poutre sur deux appuis peuvent avoir le même résultat $P$. Dans ce cas, $q=\dfrac PL$. Le rapport entre la déformation de la travée médiane sous la charge uniforme et celle sous la force de pointe est de $\dfrac{5\cdot48}{384}=\dfrac58$. Le diagramme du moment explique la différence. La charge répartie a la même droite d’action globale, mais une coupe à l’intérieur de la poutre isole seulement une partie de cette charge. Le moment de la coupe diffère donc du moment en raison d’une force ponctuelle. Cela explique pourquoi une charge peut être remplacée par son résultat lors du calcul des réactions d’appui, alors que la flèche nécessite le diagramme du moment de la charge réelle.
:::

## Rigidité en flexion variable

::::teorema{#rigidezza-variabile titolo="Intégration à rigidité variable"}
Si $EI(x)>0$ et le moment sont connus, la courbure de premier ordre est $-\dfrac{M(x)}{EI(x)}$. L’intégration d’une section $a$ avec déplacement et pente connus donne
$$
\begin{aligned}
v'(x)&=v'(a)-\int_a^x\frac{M(s)}{EI(s)}\,\mathrm ds,\\[6pt]
v(x)&=v(a)+(x-a)v'(a)-\int_a^x(x-s)\frac{M(s)}{EI(s)}\,\mathrm ds.
\end{aligned}
$$
La variable $s$ identifie la section à laquelle la courbure est évaluée. Le facteur $x-s$ est la distance entre cette section et le point où la flèche est recherchée. Dans une poutre en console, un changement local donné de pente affecte davantage la flèche de la pointe lorsqu’elle se produit plus près de l’extrémité encastrée.

::struttura{nodi="A,0,0;C,2.2,0;B,5.4,0" poligoni="0,-0.17 2.2,-0.17 2.2,0.17 0,0.17;2.2,-0.09 5.4,-0.09 5.4,0.09 2.2,0.09" vincoli="A,incastro,180" forze="B,0,-0.9,P" etichette="1.0,0.35,EI_1;3.45,0.35,EI_2" quote="A,C,a;C,B,b" titolo="Poutre en console avec deux valeurs de rigidité flexurale et une force de pointe"}

:::dimostrazione
La première égalité intègre $v''=-\dfrac{M}{EI}$ avec la valeur initiale $v'(a)$. La différenciation de la deuxième égalité recouvre la première parce que la contribution à limite supérieure contient le facteur $x-x=0$. Substituer $x=a$ récupère $v(a)$. La même vérification s’applique aux changements de rigidité en étape finie lorsque l’intégration est effectuée séparément sur chaque segment.
:::
::::

:::esempio{titolo="Contributions inégales de deux tronçons"}
Pour une poutre en console de longueur $4\,\mathrm m$ avec $P=12\,\mathrm{kN}$ à l’extrémité, la flèche est $P\int_0^4\dfrac{(4-s)^2}{EI(s)}\,\mathrm ds$. Avec $EI_1=12\,000\,\mathrm{kN\,m^2}$ entre $0$ et $2\,\mathrm m$ et $EI_2=6\,000\,\mathrm{kN\,m^2}$ entre $2$ et $4\,\mathrm m$, l’intégration des numérateurs donne $\dfrac{56}3$ et $\dfrac83$, respectivement, dans $\mathrm{m^3}$. Le segment plus rigide apporte donc la contribution la plus importante car il est plus proche de l’extrémité encastrée. L’ajout des deux contributions donne une flèche vers le bas de $24\,\mathrm{mm}$.
:::

:::esempio{titolo="Déplacement du tronçon rigide vers l’encastrement"}
Deux poutres en console ont la même portée, la même force de pointe et deux segments de longueur égale. Le segment le plus rigide se trouve près de l’extrémité encastrée dans une poutre et près de l’extrémité dans l’autre. Les diagrammes de moment sont identiques parce que les deux structures sont isostatiques. Dans la partie intégrale de la flèche de la pointe, le facteur de pondération est proportionnel à $(L-s)^2$ et diminue vers la pointe. Placer la plus grande valeur de $EI$ où le poids est plus élevé produit une réduction plus grande de l’intégrale. Cette conclusion s’applique à la charge de pointe à l’étude. Pour d’autres structures ou d’autres lieux de mesure, un changement de rigidité locale affecte le déplacement différemment.
:::

## Superposition, symétrie et emplacement de la flèche maximale

:::esempio{#sovrapposizione titolo="Superposition d’une force de portée moyenne et d’une charge uniforme"}
Dans la gamme élastique linéaire, la géométrie de référence, la rigidité et les appuis restent fixes. Les équations de flèche et leurs conditions de limite homogènes peuvent être superposées. Ainsi, pour une poutre sur deux appuis avec une force de portée moyenne $P$ et une charge uniforme vers le bas $q$,
$$
v\left(\frac L2\right)=\frac{PL^3}{48EI}+\frac{5qL^4}{384EI}.
$$
La géométrie, la rigidité, les appuis et les charges sont symétriques, donc $v(x)=v(L-x)$. La différenciation au milieu donne $v'\left(\dfrac L2\right)=-v'\left(\dfrac L2\right)$, et la pente disparaît. Pour une poutre à charge centrale avec des rigidités différentes dans ses deux moitiés, la symétrie nécessite un contrôle supplémentaire. Les réactions peuvent être égales parce qu’elles découlent de l’équilibre, tandis que la déformée peut être asymétrique.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.58,0.58,q" forze="C,0,-1.12,P" quote="A,C,mi-portée;C,B,mi-portée" titolo="Deux charges symétriques sur le même poutre sur deux appuis"}

Pour un tassement d’appui prescrit, la solution pour les charges sur les appuis fixes peut être ajoutée à la solution pour le tassement seul. La première solution a des déplacements d’appui nuls, et la seconde a le déplacement d’appui prescrit. Leur somme satisfait donc à la condition de déplacement réelle. Les conditions de limite doivent être superposées avec les charges appliquées. Si un appui change de position entre deux modèles, leurs solutions ne peuvent généralement pas être ajoutées pour résoudre une configuration d’appui unique.
:::

:::osservazione{titolo="Recherche du point le plus bas de la poutre"}
Sur chaque intervalle lisse, résoudre $v'(x)=0$ pour les points fixes intérieurs. Comparer les déplacements résultants avec ceux aux extrémités et aux interfaces de segment, y compris les articulations. Puisque $v$ est positif à la baisse, sa plus grande valeur donne la section la plus basse. Pour les déplacements absolus les plus importants, il faut également tenir compte des déplacements vers le haut. Pour une poutre continue avec un moment positif dans tout son intérieur, $v''<0$. La pente diminue, donc elle peut avoir au plus un zéro intérieur. Un couple appliqué ou un changement dans le signe du moment peut modifier ce comportement, donc extreme doit être trouvé à partir de la fonction de flèche pour le chargement réel.

::grafico{curve="t,t*(4-t)*(16+4*t-t^2)/96,0,4" xmin=-0.4 xmax=4.4 ymin=-0.15 ymax=1.05 nomi="x,v" punti="0,0,pieno,A;2,0.833333,pieno,C;4,0,pieno,B" legenda="\text{forme symétrique déformée à l’échelle}" titolo="Forme défectueuse avec flèche zéro aux appuis et tangent horizontal à l’échelle moyenne"}
:::
