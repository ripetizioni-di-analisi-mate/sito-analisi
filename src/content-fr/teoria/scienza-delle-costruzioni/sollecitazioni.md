---
titolo: "Effort normal, effort tranchant et moment fléchissant"
sommario: "L’équilibre d’une section donne les efforts intérieurs et les moments et explique les pentes, les discontinuités, les valeurs extrêmes et les changements de signe dans les diagrammes des poutres et des portiques."
---

## Efforts intérieurs, moments et conventions de signe

:::definizione{#convenzione-ntm titolo="Convention de signe pour une poutre horizontale"}
Pour étudier les efforts intérieurs d’une poutre en un point donné, pratiquer une coupe fictive. La partie retirée exerçait sur la partie conservée une distribution de forces à travers la surface de coupe. L’équilibre de la partie isolée détermine la résultante de ces forces et leur moment par rapport au point où l’axe de la poutre coupe la section.

Considérer une poutre horizontale avec l’axe $x$ vers la droite et l’axe $y$ vers le haut. Sur la face coupée du segment gauche, utilisez les directions positives suivantes.

- Le **Effort normal** $N$ est positif à droite. Sur les deux segments, les flèches positives séparent les faces, donc $N>0$ signifie traction.
- Le **effort tranchant** $T$ est positif vers le bas. Sur les faces opposées d’un élément de poutre, les deux flèches positives ont tendance à tourner l’élément dans le sens horaire.
- Le **moment fléchissant** $M$ est positif dans le sens antihoraire. Pour la flexion de la poutre horizontale autour d’un axe principal, $M>0$ met les fibres du bas en traction.

Inverser toutes les flèches du segment de droite. La même force ou le même moment interne a donc le même signal quel que soit le segment isolé, à condition que les directions appropriées à la face choisie soient utilisées. Les forces sont exprimées en kilonewtons et les moments en kilonewtonmètres.

::struttura{nodi="A,0,0;B,3,0;C,4,0;D,7,0" aste="A-B;C-D" nomi=0 reazioni="B,0.8,0,N;B,0,-0.8,T;C,-0.8,0,N;C,0,0.8,T" coppie="B,1,M;C,-1,M" titolo="Sens positifs sur les deux faces de la coupure représentées séparément"}
:::

:::esempio{titolo="Traction et compression sur la face droite"}
Considérer un élément droit sous deux forces opposées le long de son axe. Si l’extrémité droite porte une force de droite de $8\,\mathrm{kN}$, le segment droit exige une force de gauche de $8\,\mathrm{kN}$ sur la face de coupe. C’est la direction positive sur la face gauche du segment droit, donc $N=8\,\mathrm{kN}$. Si la force extérieure à l’extrémité droite pointe à gauche, la taille de coupe a besoin d’une force vers la droite et $N=-8\,\mathrm{kN}$. Dans les deux cas, l’isolement du segment de gauche donne la même valeur. Comme les forces se trouvent le long de l’axe, le moment de cisaillement et de flexion est zéro.
:::

:::esempio{titolo="Éléments longitudinaux sous un tablier de pont"}
La vue latérale montre les éléments d’acier sous la chaussée. Le modèle structurel distingue les éléments longitudinaux qui longent le pont des éléments transversaux qui les relient. Pour dessiner les diagrammes d’une poutre, isoler l’élément, ses appuis et les charges transférées des éléments adjacents. L’effort tranchant de section transversale est réalisée dans ce modèle structural idéalisé.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/travi-da-sotto.webp" alt="Vue latérale d’un pont en acier montrant les éléments structuraux sous la chaussée" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Poutres longitudinales sous le tablier d’un pont. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Steel_Bridge_Inspection_-_Going_underneath_the_bridge_to_take_a_look.jpg">Oregon Department of Transportation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption></figure>
:::

## Méthode des sections

::::teorema{#metodo-sezione titolo="Équilibre d’un tronçon de poutre"}
Supposons que les réactions d’appui soient connues pour une structure plane en équilibre. Couper la poutre à l’intérieur et isoler la portion à gauche. Soient $F_{x,\mathrm{gauche}}$ et $F_{y,\mathrm{gauche}}$ soient les forces externes qui en résultent, positives le long des axes de coordonnées, et que $M_{\mathrm{gauche}}$ soit la somme des moments extérieurs autour de la section, positives dans le sens antihoraire. Alors
$$
N=-F_{x,\mathrm{gauche}},
\qquad
T=F_{y,\mathrm{gauche}},
\qquad
M=-M_{\mathrm{gauche}}.
$$
Sur le segment de droite, les directions de la coupe sont inversées, de sorte que les sommes externes correspondantes donnent $N=F_{x,\mathrm{droite}}$, $T=-F_{y,\mathrm{droite}}$ et $M=M_{\mathrm{droite}}$. Écrire l’équilibre des moments au droit de la coupe élimine les deux forces inconnues $N$ et $T$. Le couple interne à la coupe apparaît directement dans l’équation du moment.

:::dimostrazione
Le segment isolé doit rester en équilibre lorsque la partie enlevée est remplacée par les trois résultats de la section. Pour le segment gauche, le résultat axial est $F_{x,\mathrm{gauche}}+N$ et le résultat vertical est $F_{y,\mathrm{gauche}}-T$. Le moment qui en résulte pour l’effort tranchant est $M_{\mathrm{gauche}}+M$. Chaque somme est zéro, en donnant les expressions indiquées. Puisque la poutre est en équilibre, les sommes externes pour les deux segments sont égales et opposées lorsqu’elles sont prises à peu près au même point. Un calcul à partir de la droite récupère donc les mêmes trois valeurs.
:::
::::

:::esempio{titolo="Coupure d’une console en partant de la droite"}
Une poutre en console de longueur $5\,\mathrm{m}$ porte une force vers le bas $P=8\,\mathrm{kN}$ à l’extrémité. Couper la poutre à une distance $3\,\mathrm{m}$ de l’extrémité encastrée et isoler le segment de pointe. Sa seule force externe est la charge de pointe, donc $F_{y,\mathrm{droite}}=-8\,\mathrm{kN}$ et $T=8\,\mathrm{kN}$. Son bras moment autour de la section est $2\,\mathrm{m}$, donnant un moment extérieur dans le sens horaire de $-16\,\mathrm{kN\,m}$. Sur la face coupée du segment droit, un moment positif est dans le sens horaire, de sorte que l’équilibre nécessite une valeur négative de $M$. Cela donne $M=-16\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;S,3,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-0.9,P" quote="A,S,3 m;S,B,2 m" titolo="Console coupée en S avec charge verticale à l’extrémité"}
:::

:::osservazione{titolo="Choix du tronçon à isoler"}
Si la coupe se trouve près de la pointe libre, le segment droit peut contenir seulement quelques charges connues, ce qui rend inutile de trouver les réactions d’appui. Si une seule réaction connue agit à gauche, le segment de gauche donne une expression plus courte. Pour un intervalle entier, conservez la coordonnée de coupe comme variable. Commencez une nouvelle expression chaque fois que la portion isolée prend une force de pointe ou un couple, ou lorsque la coupe atteint une région avec une distribution de charge différente.
:::

## Équations locales et aires algébriques

::::teorema{#relazioni-diagrammi titolo="Relations entre charge, effort tranchant et moment fléchissant"}
Soit $q(x)$ soit l’intensité de charge transversale répartie, positive vers le bas. Soit $p(x)$ la charge axiale par unité de longueur, positive à droite. Dans un intervalle où ces charges sont continues et où il n’y a pas de forces concentrées ou de couples,
$$
N'(x)=-p(x),
\qquad
T'(x)=-q(x),
\qquad
M'(x)=T(x).
$$
La pente du diagramme $M$ est donc donnée par les valeurs de $T$ sur le même intervalle. Si $q$ est uniforme et non nul, $T$ est linéaire et $M$ est un polynôme quadratique.

:::dimostrazione
Comparer deux sections à distance $h>0$. Le déplacement de la coupe de $x$ à $x+h$ ajoute la charge axiale répartie de l’intensité $p$ et la charge transversale de l’intensité $q$ sur le segment gauche. Les différences dans les forces internes satisfont
$$
\begin{aligned}
N(x+h)-N(x)&=-\int_x^{x+h}p(u)\,\mathrm du,\\[6pt]
T(x+h)-T(x)&=-\int_x^{x+h}q(u)\,\mathrm du.
\end{aligned}
$$
Dans l’équation du moment, les forces verticales agissant déjà sur le segment original acquièrent chacune un bras de levier supplémentaire $h$. Leur contribution au changement de $M$ est de $hT(x)$. La nouvelle charge répartie incluse a un bras de levier de $x+h-u$ à la position $u$, donnant
$$
M(x+h)-M(x)=hT(x)-\int_x^{x+h}(x+h-u)q(u)\,\mathrm du.
$$
Le second terme est de l’ordre $h^2$ parce que $q$ est limité près de $x$, l’intervalle a la longueur $h$ et le bras moment est au plus $h$. Diviser les trois différences par $h$ et prendre la limite. Les deux premières moyennes approchent leurs intensités de charge respectives, tandis que le troisième solde quitte $T(x)$.
:::
::::

:::osservazione{#aree-ntm titolo="Variations sur des intervalles réguliers"}
Entre deux sections dont les coordonnées sont $a$ et $b$ et sont reliées par un intervalle régulier, le changement d’effort tranchant est le négatif de l’aire signée sous $q$. Le changement de moment est l’aire signée sous $T$. Par exemple, si $T$ varie linéairement de $6\,\mathrm{kN}$ à $-2\,\mathrm{kN}$ sur une longueur $4\,\mathrm{m}$, sa moyenne algébrique est $2\,\mathrm{kN}$. Le changement de moment est donc $8\,\mathrm{kN\,m}$, même si le moment diminue sur une partie de l’intervalle. Les relations d’aire permettent de vérifier les valeurs à chaque limite d’intervalle.
:::

:::esempio{titolo="Résultante d’une partie d’une charge triangulaire"}
Sur une longueur de $6\,\mathrm{m}$, l’intensité augmente linéairement de zéro à $6\,\mathrm{kN/m}$. Pour une coupe intérieure à la coordonnée $x$, la partie à gauche de la coupe atteint une intensité de $x$ en kilonewtons par mètre. Son résultat est $\dfrac{x^2}{2}$ en kilonewtons et agit à une distance $\dfrac{2x}{3}$ du début de la charge. Son bras moment autour de l’effort tranchant est donc $\dfrac{x}{3}$. Si $V_A$ est la réaction verticale à l’origine, alors $T(x)=V_A-\dfrac{x^2}{2}$ et $M(x)=V_Ax-\dfrac{x^3}{6}$, avec des coordonnées en mètres et moment en kilonewton-mètres. Une charge linéairement variable donne donc un cisaillement quadratique et un moment cube.

::struttura{nodi="A,0,0;S,3,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0,1,6 kN/m" quote="A,S,3 m;S,B,3 m" titolo="Charge triangulaire et coupure intérieure S"}
:::

## Sauts et limites à gauche et à droite

::::teorema{#salti-diagrammi titolo="Sauts dans les diagrammes"}
Considérer un point intérieur de la coordonnée $a$ avec un effort normal $F_x$ positive à droite, une force transversale $P$ positive vers le bas et un couple $\mathcal M$ positif dans le sens antihoraire. Le changement dans chaque section résultant de gauche à droite est
$$
\begin{aligned}
N(a^+)-N(a^-)&=-F_x,\\[6pt]
T(a^+)-T(a^-)&=-P,\\[6pt]
M(a^+)-M(a^-)&=-\mathcal M.
\end{aligned}
$$
Les symboles $a^-$ et $a^+$ indiquent des sections immédiatement avant et après le point d’application de charge. Une réaction d’appui ascendant entre dans la deuxième formule avec $P<0$ et produit donc un saut ascendant en $T$.

:::dimostrazione
Isoler un élément court contenant la section $a$ et envisagez l’équilibre de la force. Sa face gauche porte $-N(a^-)$ dans la direction axiale et $T(a^-)$ dans la direction transversale positive. Sa face droite porte $N(a^+)$ et $-T(a^+)$. Comme la longueur de l’élément tend vers zéro, les charges réparties limitées ont zéro résultat. Seules les forces concentrées restent, donnant les deux premières égalités. Pour des moments sur la section $a$, les bras de levier de force ont tendance à zéro. Les trois termes restants sont $-M(a^-)$, $M(a^+)$ et $\mathcal M$. L’équilibre des moments donne donc l’égalité finale.
:::
::::

:::esempio{titolo="Force et couple dans une même section"}
Supposons que juste à gauche d’une section $T=7\,\mathrm{kN}$ et $M=15\,\mathrm{kN\,m}$. Si une force vers le bas de $10\,\mathrm{kN}$ et un couple de $6\,\mathrm{kN\,m}$ agissent dans le sens antihoraire à la section, le cisaillement se transforme en $-3\,\mathrm{kN}$ et le moment devient $9\,\mathrm{kN\,m}$. Sans le couple, les deux limites unidirectionnelles de $M$ seraient toutes deux égales à $15\,\mathrm{kN\,m}$, même si les pentes de chaque côté ont des signes opposés. La force de pointe produit un coin dans le diagramme du moment, tandis que le couple produit une discontinuité.
:::

## Lecture conjointe des diagrammes

:::esempio{titolo="Poutre sur deux appuis soumise à une charge ponctuelle en travée"}
Une poutre de longueur $5\,\mathrm{m}$ est simplement supporté aux deux extrémités et porte une force vers le bas de $10\,\mathrm{kN}$ à une distance de $2\,\mathrm{m}$ de l’appui gauche. Prendre des moments sur le premier appui donne $V_B=4\,\mathrm{kN}$, et l’équilibre vertical donne $V_A=6\,\mathrm{kN}$. Faites une coupe avant la charge de point. Seule la réaction $V_A$ agit sur le segment gauche, donc $T=6\,\mathrm{kN}$ et $M(x)=6x$, avec $x$ en mètres et moment en kilonewton-mètres. Au-delà de la charge ponctuelle, l’effort tranchant est $-4\,\mathrm{kN}$ et le moment devient $M(x)=6x-10(x-2)$.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-0.95,10 kN" quote="A,C,2 m;C,B,3 m" titolo="Poutre sur deux appuis avec charge ponctuelle en C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" diagramma="0,0,2,0,6;2,0,5,0,-4" segni=1 titolo="Effort tranchant en kilonewtons avec un saut de −10 en C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" diagramma="0,0,2,0,6*s;2,0,5,0,12-4*s" verso=-1 titolo="Moment fléchissant en kilonewtons-mètres, tracé du côté des fibres tendues"}

Le changement de moment sur le premier intervalle est $6\cdot2=12\,\mathrm{kN\,m}$ et sur le second il est $-4\cdot3=-12\,\mathrm{kN\,m}$. À partir de zéro à l’appui gauche, le diagramme atteint $12\,\mathrm{kN\,m}$ sous la charge et retourne à zéro à l’appui droit. La somme des aires signées sous le diagramme de cisaillement vérifie que les deux moments de fin sont zéro. Le moment positif est tracé sous l’axe de la poutre parce que les fibres du fond sont en traction. La position au-dessous de l’axe reflète la convention de tracé. Lire le signe en utilisant le côté traction et l’échelle montrée dans la figure.
:::

:::osservazione{titolo="Coordonnées globales et locales"}
Une expression peut utiliser la coordonnée globale $x$ ou une coordonnée locale $s$ mesurée à partir du début de l’intervalle. Au premier point du deuxième intervalle dans l’exemple, $x=2\,\mathrm{m}$ et $s=0$. Ainsi, $M=12-4s$ quand des mètres et des kilonewton-mètres sont utilisés. Le coefficient de $s$ est toujours égal à $T$, alors que le terme constant donne le moment au début de l’intervalle. Une origine locale à chaque intervalle est pratique lors de la construction d’un diagramme à la pièce à partir de valeurs limites connues.
:::

## Extrema, articulations et conditions aux extrémités

:::osservazione{#valori-ai-vincoli titolo="Conditions aux limites"}
En l’absence d’un couple appliqué, le moment est zéro à l’extrémité articulée ou simplement supportée d’une poutre. À une extrémité libre sans force appliquée ou couple, les trois sections résultants approchent zéro à l’intérieur de la poutre. A une extrémité encastrée, le moment est généralement non nul car l’appui peut exercer un couple. Une articulation intérieure idéale permet une rotation relative et transmet une force avec deux composantes. Si aucun couple n’agit directement à la fin d’un élément qui rencontre l’articulation, ce élément a un moment zéro à l’articulation.
:::

:::attenzione{titolo="Appui intermédiaire d’une poutre continue"}
Une poutre pris en charge à $A$ et $B$ s’étend au-delà de $B$ comme un porte-à-faux de la longueur $2\,\mathrm{m}$. Au bout $C$, une force $P=10\,\mathrm{kN}$ agit vers le bas. Pour une coupe juste à droite de $B$, le moment des charges externes sur le segment de pointe de la coupe tend vers $-20\,\mathrm{kN\,m}$. Puisque la réaction verticale à $B$ n’est pas accompagnée par un couple ponctuel, le moment a la même limite à gauche. Le rouleau à $B$ permet une rotation par rapport au sol. La section transversale de la poutre est continue et peut donc transmettre le moment par l’appui.

::struttura{nodi="A,0,0;B,5,0;C,7,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.25,P" quote="A,B,5 m;B,C,2 m" titolo="Poutre continue avec appui intermédiaire et force à l’extrémité du porte-à-faux"}

::struttura{nodi="A,0,0;B,5,0;C,7,0" aste="A-C" diagramma="0,0,5,0,-4*s;5,0,7,0,-20+10*s" verso=-1 titolo="Un moment fléchissant en kilonewton-mètres. La valeur à B est −20"}
:::

:::osservazione{#estremi-momento titolo="Localisation des sections les plus sollicitées"}
Dans un intervalle régulier, un moment extrême peut survenir là où $T=0$. Les signes de cisaillement de chaque côté distinguent un maximum, un minimum, et un point stationnaire sans extrémum. Une charge ponctuelle peut changer de $T$ de positif à négatif sans valeur de cisaillement zéro à la charge elle-même. Si $M$ est continu, il a encore un maximum local. Dans un couple appliqué, calculer séparément les deux limites unidirectionnelles du moment. Pour trouver le maximum de $\lvert M\rvert$, comparez les grandeurs des valeurs à sens unique aux limites des intervalles et les valeurs intérieures où la monotonicité change.
:::

## Axes locaux dans les portiques

:::definizione{#assi-locali titolo="Repère local d’une barre"}
Dans un portique, les éléments peuvent pointer dans différentes directions. Pour chaque élément, prenez la coordonnée locale $s$ de son nœud de départ à son nœud de fin. Rotation du vecteur longitudinal de l’unité dans le sens antihoraire d’un quart de tour pour obtenir le vecteur transversal positif de l’unité. Sur le segment précédant la coupe, $N$ positif agit le long de $s$, $T$ positif agit en face du vecteur transversal, et $M$ positif est dans le sens antihoraire. Pour une colonne orientée vers le haut, les points vectoriels transversaux positifs sont laissés. Une force verticale qui contribue au cisaillement dans une poutre horizontale peut contribuer à l’effort normal dans la colonne.

::struttura{nodi="A,0,0;B,0,3;C,4,3" aste="A-B;B-C" vincoli="A,incastro" forze="C,0,-0.8,P" frecce="0,1,0,2,s_AB;0,1,-0.85,1,y_AB;2,3,3.1,3,s_BC;2,3,2,3.8,y_BC" quote="A,B,3 m;B,C,4 m,-1.25" titolo="Axes locaux du poteau et de la poutre d’un portique en porte-à-faux"}
:::

:::esempio{titolo="Force verticale sur un portique en console"}
La colonne $AB$ est haute $3\,\mathrm{m}$ et la poutre $BC$ est long $4\,\mathrm{m}$. À $C$, une force $P=12\,\mathrm{kN}$ agit vers le bas. Orienter les éléments de $A$ à $B$ et de $B$ à $C$ et isoler la portion au-delà de chaque coupe. Dans la poutre, la force est transversale, de sorte que $T=12\,\mathrm{kN}$ et $N=0$. Son bras moment sur l’effort tranchant est $4-s$, avec $s$ en mètres de $B$. Le moment est donc $M(s)=-12(4-s)$ en kilonewton-mètres. Dans la colonne, la force est entièrement axiale et agit en face de la direction locale, donc $N=-12\,\mathrm{kN}$ et $T=0$. Sa droite d’action reste une distance horizontale constante de $4\,\mathrm{m}$ par rapport à chaque section de colonne. Ainsi $M=-48\,\mathrm{kN\,m}$ dans tout ce élément.

::struttura{nodi="A,0,0;B,0,3;C,4,3" aste="A-B;B-C" diagramma="0,0,0,3,-48;0,3,4,3,-48+12*s" verso=-1 etichette="0,-0.5," titolo="Moment fléchissant du portique en kilonewtons-mètres, tracé du côté des fibres tendues"}

Au nœud rigide $B$, le moment à la fin de $AB$ est égal au moment au début de $BC$. Les moments réels exercés par les deux éléments sur le nœud sont opposés parce qu’ils se réfèrent à des faces de bout avec des orientations opposées. Les éléments axiaux et cisaillement peuvent différer entre les éléments parce que leur direction locale change.
:::

## Sections critiques dans les diagrammes

:::esempio{titolo="Section de moment maximal sous chargement partiel"}
Considérer une poutre de longueur $8\,\mathrm{m}$ simplement supporté. Une charge uniformément répartie de $6\,\mathrm{kN/m}$ agit entre les coordonnées $2\,\mathrm{m}$ et $6\,\mathrm{m}$. Son résultat est $24\,\mathrm{kN}$ et par symétrie agit au milieu de l’échelle. Les réactions d’appui sont donc $12\,\mathrm{kN}$ chacune. Avant le début de la charge, le cisaillement est $12\,\mathrm{kN}$ et le moment à $x=2\,\mathrm{m}$ est $24\,\mathrm{kN\,m}$. Sous la charge, laissez $s=x-2$ être la distance en mètres du début du segment chargé. Le cisaillement et le moment sont
$$
T(s)=12-6s,
\qquad
M(s)=24+12s-3s^2,
$$
en kilonewtons et en kilonewtonmètres, respectivement. Le cisaillement passe par zéro lorsque $s=2$, à la coordonnée $4\,\mathrm{m}$. Elle est positive avant cette section et négative après elle. Le moment atteint donc sa valeur maximale de $36\,\mathrm{kN\,m}$. À $s=4$ le moment revient à $M=24\,\mathrm{kN\,m}$ parce que les aires positives et négatives sous le diagramme de cisaillement annulent. Il diminue ensuite linéairement au bon appui. Aux limites de l’intervalle de charge, le chargement et le cisaillement sont continus avec un changement de pente. Le moment et sa dérivée restent donc continus aux deux frontières.
:::

:::esempio{titolo="Moment constant entre deux couples opposés"}
Une poutre de longueur $7\,\mathrm{m}$ simplement supporté porte un couple de $9\,\mathrm{kN\,m}$ dans le sens horaire à une distance de $2\,\mathrm{m}$ par rapport à l’origine et un couple de $5\,\mathrm{m}$ dans le sens antihoraire à égalité par rapport à l’origine. Les couples se résument à zéro et la charge ne comprend aucune force nette. Comme les deux appuis sont distincts, les deux réactions verticales sont nulles. Le cisaillement disparaît donc partout. Le moment est constant sur chacun des trois intervalles, mais sa valeur change à chaque couple. En commençant par zéro à l’appui gauche, il monte à $9\,\mathrm{kN\,m}$ dans le sens horaire et retourne à zéro dans le sens antihoraire. Chaque section entre les couples a la même valeur maximale de $M$. L’exemple montre qu’une région peut être en flexion avec un cisaillement zéro à chaque section.
:::

## Vérification de l’équilibre à partir des diagrammes

:::osservazione{#controllo-diagrammi titolo="Équilibre du tronçon opposé"}
Pour vérifier une valeur interne, calculez la même quantité en isolant le segment opposé. Considérer la poutre de longueur $5\,\mathrm{m}$ simplement supporté avec une force de $10\,\mathrm{kN}$ à une distance de $2\,\mathrm{m}$ de la gauche. À la section $3\,\mathrm{m}$, l’analyse de gauche donne $T=6-10=-4\,\mathrm{kN}$ et $M=6\cdot3-10\cdot1=8\,\mathrm{kN\,m}$. Seule la réaction ascendante de $4\,\mathrm{kN}$ agit à droite de la section. Le cisaillement est le négatif de cette force, donnant $-4\,\mathrm{kN}$. Le moment fléchissant est égal au moment extérieur du segment droit sur la coupe, qui est $4\cdot2=8\,\mathrm{kN\,m}$. Cette vérification utilise un équilibre impliquant différentes forces et peut révéler des erreurs de signe manquées en comparant des formules dérivées de la même équation.
:::

:::osservazione{titolo="Vérification à une articulation interne"}
Pour une poutre à articulation interne, son moment zéro peut être utilisé avant que toutes les réactions d’appui ne soient connues. Si le tronçon de droite possède également un appui à son extrémité droite, écrire l’équilibre des moments à l’articulation élimine les deux composantes de la force transmise. Cela donne la réaction d’appui appropriée. L’équilibre vertical donne alors la force de l’articulation verticale, qui agit sur la partie gauche dans la direction opposée. Une coupe qui s’approche de l’articulation doit ensuite donner un moment tendant à zéro des deux côtés. Le cisaillement peut être non nul car l’articulation transmet une force verticale. Si aucune force transversale externe n’agit à l’articulation, le cisaillement a la même limite des deux côtés. La force transmise est interne, donc elle peut apparaître dans l’équilibre d’un segment sans provoquer un saut dans le diagramme global.
:::

:::osservazione{titolo="Contrôles locaux et fermeture du diagramme"}
Sur chaque intervalle, vérifiez que les pentes sont d’accord avec le chargement. Sous une charge positive vers le bas, le cisaillement doit diminuer et le cisaillement constant doit donner un moment linéaire. À chaque charge ponctuelle, comparer les deux limites latérales avec la force appliquée ou le couple. Enfin, le changement de bout en bout du moment fléchissant peut être obtenu en ajoutant les aires signées sous $T$ et les sauts dans $M$. Ceci vérifie l’ensemble du diagramme indépendamment de la vérification sur une seule valeur. Les diagrammes qui en résultent fournissent les résultats de section pour les calculs de contrainte et, par moment fléchissant, pour trouver la déformée.
:::
