---
titolo: "Équations différentielles d’équilibre d’une poutre"
sommario: "Établir les relations entre l’effort normal, l’effort tranchant, le moment fléchissant et les charges réparties à partir de l’équilibre d’un élément infinitésimal de poutre. Les utiliser pour calculer, tracer et vérifier les diagrammes des efforts intérieurs."
---

## Charges réparties et élément de poutre

Dans le chapitre sur les efforts intérieurs et les moments, on a déterminé $N$, $T$ et $M$ section par section en écrivant l’équilibre d’une partie de la poutre. Ici, on écrit l’équilibre d’un élément infinitésimal de poutre pour établir les équations différentielles reliant les efforts intérieurs et les moments aux charges appliquées.

:::richiamo{titolo="Convention de signe pour N, T et M"}
Pour une poutre horizontale dont l’axe $x$ est orienté vers la droite, l’effort normal $N$ est positif en traction, l’effort tranchant $T$ est positif s’il tend à faire tourner un élément dans le sens horaire et le moment fléchissant $M$ est positif s’il met les fibres inférieures en traction. Sur la face droite d’un tronçon de poutre, les sens positifs sont donc les suivants, $N$ vers la droite, $T$ vers le bas et $M$ dans le sens antihoraire. Sur la face gauche, les sens sont inversés. Voir le chapitre sur les forces et les moments internes.
:::

:::definizione{#carichi-distribuiti titolo="Charges réparties le long de l’axe"}
Trois types de chargement distribué peuvent agir sur une poutre droite. Chacun est spécifié en fonction de la position $x$ :

- **charge transversale** $q(x)$, en $\mathrm{kN/m}$, perpendiculaire à l’axe et positif vers le bas ;
- la **charge axiale** $p(x)$, en $\mathrm{kN/m}$, dirigé le long de l’axe et positif à droite, c’est-à-dire dans le sens de l’augmentation de $x$ ;
- le **couple distribué** $m(x)$, en $\mathrm{kN\,m/m}$, positif dans le sens antihoraire.

Sur un segment de longueur $dx$, il y a une force vers le bas $q\,dx$, une force vers la droite $p\,dx$ et un couple $m\,dx$. L’autopoids d’une poutre homogène est une charge uniforme $q$. Un couple distribué se produit lorsqu’une charge est appliquée hors de l’axe de la poutre. Par exemple, une charge axiale $p$ répartie le long du bord supérieur à une distance de $e$ par rapport à l’axe est équivalente à la même charge appliquée le long de l’axe avec le couple $m = -p\,e$ réparti dans le sens horaire. Dans de nombreux problèmes $p$ et $m$, il ne reste que $q$.
:::

:::definizione{#concio titolo="Élément de poutre"}
L’**élément de poutre** est la partie de la poutre entre les sections aux coordonnées $x$ et $x + dx$. Elle porte les charges réparties sur ce segment et les forces et moments de section transmis par des parties adjacentes de la poutre : $N$, $T$ et $M$ sur la face gauche et $N + dN$, $T + dT$ et $M + dM$ sur la face droite. L’élément est en équilibre parce que la poutre entier est en équilibre. Dans la limite comme $dx \to 0$, ses équations d’équilibre donnent les équations d’équilibre différentiel.

::struttura{nodi="S,0,0,-;D,3,0,-" aste="S-D" carichi="S,D,0.55,0.55,q(x)" forze="-1 0,-0.9,0,;0 0,0,0.9,;4 0,0.9,0,;3 0,0,-0.9," coppie="0 0,-1,M;3 0,1,M+dM" etichette="-1.05,0.3,N;-0.35,-0.75,T;4.05,0.3,N+dN;3.6,0.75,T+dT" quote="S,D,dx,1.2" riferimento=0 titolo="Élément de poutre entre les sections $x$ et $x+dx$, montrant des forces et des moments internes positifs"}

:::

## Équations différentielles d’équilibre

Écrire les trois équations d’équilibre planaire pour l’élément et diviser par sa longueur.

::::teorema{#equazioni-indefinite titolo="Équations différentielles d’équilibre"}
Considérer une poutre horizontale droit et un intervalle $[a, b]$ sans forces concentrées et couples, sur lesquels les charges réparties $p$, $q$ et $m$ sont continues. Ensuite, $N$, $T$ et $M$ sont différenciables sur $(a, b)$, avec
$$
\frac{dN}{dx} = -p ,
\qquad
\frac{dT}{dx} = -q ,
\qquad
\frac{dM}{dx} = T - m .
$$
En l’absence de couples distribués, la troisième équation devient $\dfrac{dM}{dx} = T$. Ce sont des *équations d’équilibre différentiel* parce qu’ils tiennent à chaque point de l’intervalle. Ils ont deux usages. L’intégration des charges donne $N$, $T$ et $M$, et les équations fournissent des contrôles sur les pentes et les courbes des diagrammes existants. Par exemple, sur un segment avec $q = 4\,\mathrm{kN/m}$, l’effort tranchant diminue de $4\,\mathrm{kN}$ pour chaque mètre parcouru vers la droite.

:::dimostrazione
Écrire l’équilibre pour le segment entre $x$ et $x + \Delta x$, puis laisser $\Delta x$ avoir tendance à zéro. Sur la face gauche, $N(x)$ agit à gauche, $T(x)$ vers le haut et $M(x)$ dans le sens horaire. Sur la face droite, $N(x + \Delta x)$ agit vers la droite, $T(x + \Delta x)$ vers le bas et $M(x + \Delta x)$ dans le sens antihoraire. Les équations pour l’équilibre de force horizontale, l’équilibre de force verticale et l’équilibre des moments autour du centre de gravité de la face droite sont
$$
\begin{cases}
N(x + \Delta x) - N(x) + \displaystyle\int_x^{x + \Delta x} p(t)\,dt = 0 \\[10pt]
T(x) - T(x + \Delta x) - \displaystyle\int_x^{x + \Delta x} q(t)\,dt = 0 \\[10pt]
M(x + \Delta x) - M(x) - T(x)\,\Delta x + \displaystyle\int_x^{x + \Delta x} q(t)\,(x + \Delta x - t)\,dt + \displaystyle\int_x^{x + \Delta x} m(t)\,dt = 0
\end{cases}
$$
Dans la troisième équation, $T(x)$ agit verticalement à une distance $\Delta x$ du centre du moment et produit un moment dans le sens horaire. La charge $q(t)\,dt$ a un bras de levier $x + \Delta x - t$ et produit un moment dans le sens antihoraire. Les forces sur la face droite passent par le centre du moment et ne contribuent pas.

Diviser chaque équation par $\Delta x$. Puisque $p$, $q$ et $m$ sont continus, le théorème moyen de valeur pour les intégrales montre que $\dfrac{1}{\Delta x}\displaystyle\int_x^{x + \Delta x} q(t)\,dt$ tend vers $q(x)$ comme $\Delta x \to 0$. Le même argument s’applique aux $p$ et $m$. La valeur absolue du terme contenant le bras moment est au plus $\max|q| \cdot \dfrac{\Delta x^2}{2}$, donc le diviser par $\Delta x$ donne une quantité qui tend vers zéro. Les quotients de différence de $N$, $T$ et $M$ ont donc des limites, ce qui donne
$$
\frac{dN}{dx} + p = 0 ,
\qquad
-\frac{dT}{dx} - q = 0 ,
\qquad
\frac{dM}{dx} - T + m = 0 ,
$$
qui sont les trois équations indiquées.
:::
::::

:::teorema{#equazione-del-momento titolo="Équation du second ordre pour le moment fléchissant"}
Selon les hypothèses des équations d’équilibre différentiel, si les couples distribués disparaissent ou sont constants, alors
$$
\frac{d^2M}{dx^2} = -q .
$$
Ceci suit en différenciant $\dfrac{dM}{dx} = T - m$ et en remplaçant $\dfrac{dT}{dx} = -q$. Le moment fléchissant peut alors être trouvé à partir de la charge en intégrant deux fois et imposant deux conditions sur $M$ pour déterminer les deux constantes. Si $q$ est constant, $M(x) = -\dfrac{q\,x^2}{2} + c_1 x + c_2$. Pour une poutre sur deux appuis à ses extrémités, les conditions $M(0) = 0$ et $M(L) = 0$ donnent $c_2 = 0$ et $c_1 = \dfrac{qL}{2}$.
:::

:::richiamo{titolo="Théorème fondamental de l’analyse"}
Soit $f$ une fonction continue sur $[a, b]$, et soit $G$ une fonction telle que $G' = f$ sur $[a, b]$. Alors
$$
\int_a^b f(x)\,dx = G(b) - G(a) .
$$
Voir le chapitre sur les intégrales dans l’analyse mathématique 1.
:::

:::teorema{#forma-integrale titolo="Forme intégrale des équations d’équilibre différentiel"}
Soit $[a, b]$ soit un segment de poutre sans forces et couples ponctuels et de couples distribués. Alors
$$
N(b) - N(a) = -\int_a^b p\,dx ,
\qquad
T(b) - T(a) = -\int_a^b q\,dx ,
\qquad
M(b) - M(a) = \int_a^b T\,dx .
$$
Ces relations découlent des équations d’équilibre différentiel par le théorème fondamental du calcul. En termes, le changement d’effort tranchant entre deux sections est le négatif de la charge résultante entre eux, tandis que le changement de moment fléchissant est l’aire signée sous le diagramme d’effort tranchant. Dans une poutre de calage $L$ simplement supporté sous une charge uniforme $q$, l’effort tranchant est $\dfrac{qL}{2}$ à l’appui gauche et zéro au centre. Comme $M(0) = 0$, le moment de la portée moyenne est égal à la surface du triangle, $\dfrac{1}{2} \cdot \dfrac{L}{2} \cdot \dfrac{qL}{2} = \dfrac{qL^2}{8}$.
:::

## Forces et couples ponctuels

Une force concentrée est la limite d’une charge répartie agissant sur un intervalle de rétrécissement avec un résultat fixe. Les forces ou les moments internes peuvent avoir une discontinuité de saut à leur point d’application.

::::teorema{#salti titolo="Discontinuités au droit des forces et des couples ponctuels"}
Dans la section avec la coordination $x_0$, supposons qu’une force verticale $F$ se produit, positive vers le bas comme $q$, avec une force horizontale $F_x$, positive vers la droite, et un couple $\mathcal{M}$, positive dans le sens antihoraire. La mention des limites de gauche et de droite par $x_0^-$ et $x_0^+$, respectivement, donne
$$
N(x_0^+) - N(x_0^-) = -F_x ,
\qquad
T(x_0^+) - T(x_0^-) = -F ,
\qquad
M(x_0^+) - M(x_0^-) = -\mathcal{M} .
$$
Les forces ou moments internes non affectés par une action concentrée restent continus à $x_0$. Au droit d’une force verticale, le moment est continu et l’effort tranchant présente un saut. Au droit d’un couple, l’effort tranchant est continu et le moment présente un saut. Les réactions d’appui sont des forces concentrées ou des couples et provoquent des sauts du même type. Sur l’appui gauche d’une poutre sur deux appuis, la réaction $V_A$ agit vers le haut, correspondant à $F = -V_A$, de sorte que l’effort tranchant passe de $0$ à $T(0^+) = V_A$.

:::dimostrazione
Appliquer l’équilibre au segment entre $x_0 - \varepsilon$ et $x_0 + \varepsilon$ comme dans la preuve des équations d’équilibre différentiel, incluant maintenant les charges ponctuelles à $x_0$. L’équilibre vertical de la force donne
$$
T(x_0 - \varepsilon) - T(x_0 + \varepsilon) - F - \int_{x_0 - \varepsilon}^{x_0 + \varepsilon} q\,dt = 0 .
$$
Comme $\varepsilon \to 0$, l’intégrale tend vers zéro parce que $q$ est limité, donnant le saut en effort tranchant. De même, l’équilibre horizontal donne le saut en $N$. L’équilibre des moments autour du centre de gravité de la face droite comprend $M(x_0 + \varepsilon) - M(x_0 - \varepsilon)$, le couple $\mathcal{M}$, le moment de $T(x_0 - \varepsilon)$ avec bras $2\varepsilon$, le moment de force $F$ avec bras $\varepsilon$, et les intégrales des charges réparties. Chaque terme sauf les deux premiers tend vers zéro, donc $M(x_0^+) - M(x_0^-) + \mathcal{M} = 0$.
:::
::::

:::osservazione{#punto-angoloso titolo="Coin dans le diagramme du moment fléchissant à un point de charge"}
A une force concentrée $F$ le moment est continu, mais sa dérivée, l’effort tranchant, saute par $-F$. Le graphique de $M$ a donc un **coin**. Pour un $F$ vers le bas, sa pente diminue de $F$. Pour une poutre de portée $5\,\mathrm{m}$ simplement supporté transportant $F = 10\,\mathrm{kN}$ à une distance $2\,\mathrm{m}$ de $A$ appui, les réactions sont $V_A = 6\,\mathrm{kN}$ et $V_B = 4\,\mathrm{kN}$. L’effort tranchant est $6\,\mathrm{kN}$ à gauche de la force et $-4\,\mathrm{kN}$ à droite. Le moment augmente avec la pente $6\,\mathrm{kN}$ à $M = 12\,\mathrm{kN\,m}$ sous la charge, puis diminue avec la pente $-4\,\mathrm{kN}$ à zéro à $B$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0,-1.2,F" diagramma="0,0,2,0,6*s;2,0,5,0,12-4*s" verso=-1 titolo="Diagramme $M$ ($\mathrm{kN\,m}$) du moment fléchissant pour $F = 10\,\mathrm{kN}$, montrant le coin à la charge"}

:::

## Conditions aux limites

L’intégration des équations d’équilibre différentiel sur un segment introduit des constantes arbitraires. Les liaisons et les charges ponctuelles fournissent les conditions qui les déterminent.

:::teorema{#condizioni-al-contorno titolo="Conditions aux limites aux appuis"}
Les conditions suivantes sont maintenues aux extrémités de la poutre et aux articulations internes. Ils suivent les relations de saut, prenant les forces internes et les moments hors de la poutre comme zéro.

- Déchargement de **fin libre** : $N = 0$, $T = 0$, $M = 0$. Si l’extrémité droite $x = L$ porte une force vers le bas $F$ et un couple dans le sens antihoraire $\mathcal{M}$, alors $T(L^-) = F$ et $M(L^-) = \mathcal{M}$. À l’extrémité gauche de $x = 0$ les conditions correspondantes sont $T(0^+) = -F$ et $M(0^+) = -\mathcal{M}$.
- **Appui final** (pin ou rouleau) : $M = 0$, ou, si un couple est appliqué, $M = \mathcal{M}$ à l’extrémité droite et $M = -\mathcal{M}$ à l’extrémité gauche. L’effort tranchant à l’appui est inconnu et correspond à la réaction : $T(0^+) = V_A$ à gauche, $T(L^-) = -V_B$ à droite. Un rouleau à réaction verticale ne transmet aucune force horizontale. Si aucune charge horizontale n’agit à cette fin, $N = 0$ est aussi maintenu.
- **Encastrement** : il n’y a pas de condition prescrite sur les résultats internes, car l’appui peut transmettre des valeurs de $N$, $T$ et $M$. Leurs valeurs à l’extrémité encastrée donnent les réactions d’appui.
- Déchargement **articulation interne** : $M = 0$ car l’articulation ne transmet aucun moment.

Pour une poutre sur deux appuis aux $x = 0$ et $x = L$ sans couples appliqués aux appuis, les conditions de moment sont
$$
\begin{cases}
M(0) = 0 \\
M(L) = 0
\end{cases}
$$
et ils suffisent pour déterminer les deux constantes d’intégration dans $\dfrac{d^2M}{dx^2} = -q$. Pour une poutre en console, les deux conditions sont imposées sur l’effort tranchant et le moment à l’extrémité libre.
:::

:::osservazione{#tratti-e-costanti titolo="Intégration par tronçons"}
Lorsqu’une poutre transporte des forces concentrées ou des couples, ou que sa charge répartie change, le divise en **segments** dont les limites coïncident avec ces changements. Sur chaque segment, l’intégration de $\dfrac{dT}{dx} = -q$ et $\dfrac{dM}{dx} = T$ introduit deux constantes. Les conditions sont les conditions limites et les conditions d’appariement des segments adjacents, qui spécifient la continuité ou un saut connu en $T$ et $M$. Pour une poutre isostatique, il y a autant de conditions que de constantes. Les réactions peuvent alors être lues à partir des sauts en effort tranchant aux appuis. Une poutre sur deux appuis avec une charge de point de portée moyenne a deux segments et quatre constantes. Les conditions sont $M(0) = 0$, $M(L) = 0$, continuité de $M$ à la charge, et le saut d’effort tranchant $-F$.
:::

:::esempio{titolo="Poutre sur deux appuis sous charge uniforme"}
Considérer une poutre de span $L = 6\,\mathrm{m}$ avec une articulation à $A$ ($x = 0$), un rouleau à $B$ ($x = 6\,\mathrm{m}$) et une charge uniforme $q = 4\,\mathrm{kN/m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.6,0.6,q" quote="A,B,6 m,1" titolo="Poutre simplement appuyée sous charge uniforme $q = 4\,\mathrm{kN/m}$"}

Intégration de $\dfrac{dT}{dx} = -4$ et $\dfrac{dM}{dx} = T$ donne
$$
T(x) = c_1 - 4x ,
\qquad
M(x) = c_2 + c_1 x - 2x^2 .
$$
Les conditions $M(0) = 0$ et $M(6) = 0$ donnent $c_2 = 0$ et $6c_1 - 72 = 0$, donc $c_1 = 12\,\mathrm{kN}$ et
$$
T(x) = 12 - 4x ,
\qquad
M(x) = 12x - 2x^2 .
$$
Les réactions sont $V_A = T(0) = 12\,\mathrm{kN}$ et $V_B = -T(6) = 12\,\mathrm{kN}$, toutes deux vers le haut. L’effort tranchant disparaît à $x = 3\,\mathrm{m}$, où le moment fléchissant atteint son maximum $M = 18\,\mathrm{kN\,m} = \dfrac{qL^2}{8}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,12-4*s" segni=1 titolo="Diagramme de l’effort tranchant $T$ ($\mathrm{kN}$), droite de pente $-q$"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,12*s-2*s^2" verso=-1 titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$), parabole dont le maximum est atteint lorsque $T = 0$"}

:::

## Charges uniformes et triangulaires

Lorsque la charge sur un segment est un polynôme, elle peut être intégrée à la main et le degré de chaque diagramme est connu à l’avance.

:::teorema{#grado-delle-curve titolo="Degré polynôme des diagrammes sous charges polynômes"}
Soit $[a, b]$ soit un segment sans charges ponctuelles ou des couples distribués, sur lequel $q$ est un polynôme de degré $n$. Puis sur $[a, b]$, l’effort tranchant est un polynôme de degré $n + 1$ et le moment est un polynôme de degré $n + 2$. Ceci découle des équations d’équilibre différentiel parce que l’intégration augmente le degré d’un polynôme par un. Trois cas se produisent fréquemment.

- Segment déchargé ($q = 0$) : constante $T$ et linéaire $M$.
- Charge uniforme : $T$ linéaire et $M$ parabolique.
- Charge triangulaire : $T$ et $M$ paraboliques et cubiques.

Les degrés des diagrammes permettent de vérifier le calcul. Par exemple, l’effort tranchant calculé doit être constant sur un segment déchargé, et le moment doit être parabolique sous une charge uniforme.
:::

:::esempio{titolo="Poutre en console sous charge triangulaire"}
Une poutre en console de la plage $L$ est fixé à $A$ ($x = 0$) et libre à $B$ ($x = L$). La charge est $q_0$ à la prise en charge fixe et diminue linéairement à zéro à l’extrémité libre, $q(x) = q_0\left(1 - \dfrac{x}{L}\right)$. Il n’y a pas de charge ponctuelle à l’extrémité libre, de sorte que les conditions limites sont $T(L) = 0$ et $M(L) = 0$. Intégration de $x$ à $L$ donne
$$
T(x) = \int_x^L q(t)\,dt = \frac{q_0\,(L - x)^2}{2L} ,
\qquad
M(x) = -\int_x^L T(t)\,dt = -\frac{q_0\,(L - x)^3}{6L} .
$$
Le moment est négatif, donc les fibres supérieures sont en traction. Sa valeur absolue est maximale à l’encastrement, où elle vaut $M(0) = -\dfrac{q_0 L^2}{6}$. Avec $q_0 = 6\,\mathrm{kN/m}$ et $L = 3\,\mathrm{m}$, le résultat est $M(0) = -9\,\mathrm{kN\,m}$. Les réactions sont $V_A = T(0) = \dfrac{q_0 L}{2} = 9\,\mathrm{kN}$ vers le haut et un moment de réaction dans le sens antihoraire $M_A = 9\,\mathrm{kN\,m}$, puisque le couple $M_A$ fait sauter le moment de $0$ à $-M_A$.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,3,0,-(3-s)^3/3" verso=-1 titolo="Diagramme de moment fléchissant $M$ ($\mathrm{kN\,m}$) pour la poutre en console avec $q_0 = 6\,\mathrm{kN/m}$. La courbe cubique est tirée au-dessus de la poutre du côté traction"}

:::

:::esempio{titolo="Poutre sur deux appuis sous charge triangulaire"}
Considérer une poutre de calibrage $L$ simplement supporté avec la charge $q(x) = \dfrac{q_0\,x}{L}$, zéro à $A$ et égal à $q_0$ à $B$. L’intégration deux fois avec $M(0) = 0$ donne
$$
T(x) = c_1 - \frac{q_0\,x^2}{2L} ,
\qquad
M(x) = c_1 x - \frac{q_0\,x^3}{6L} ,
$$
et la condition $M(L) = 0$ donne $c_1 = \dfrac{q_0 L}{6}$. Les réactions sont $V_A = \dfrac{q_0 L}{6}$ et $V_B = -T(L) = \dfrac{q_0 L}{3}$. Le résultat $\dfrac{q_0 L}{2}$ est divisé dans le rapport $1 : 2$ car il agit sur les deux tiers du trajet le long de la plage. L’effort tranchant disparaît à $x = \dfrac{L}{\sqrt{3}} \approx 0.577\,L$, plus près de l’extrémité plus chargée. Avec $q_0 = 6\,\mathrm{kN/m}$ et $L = 6\,\mathrm{m}$, l’effort tranchant est $T(x) = 6 - \dfrac{x^2}{2}$, qui disparaît à $x = 2\sqrt{3} \approx 3.46\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,6-s^2/2" segni=1 titolo="Diagramme de l’effort tranchant $T$ ($\mathrm{kN}$) sous charge triangulaire, parabole qui s’annule en $x = 2\sqrt{3}\,\mathrm{m}$"}

:::

## Charges trapézoïdales, paraboliques et sinusoïdales

Les équations d’équilibre différentiel sont linéaires dans les charges. L’effort tranchant et le moment produits par une somme de charges sont donc égaux aux sommes de l’effort tranchant et du moment produits par les charges individuelles.

:::esempio{titolo="Charge trapézoïdale"}
Une charge trapézoïdale égale à $q_A$ à $A$ et $q_B$ à $B$ est donnée par
$$
q(x) = q_A + \left(q_B - q_A\right)\frac{x}{L} ,
$$
et est la somme d’une charge uniforme $q_A$ et d’une charge triangulaire qui est nulle à $A$ et égale à $q_B - q_A$ à $B$. Pour une poutre sur deux appuis, les réactions sont donc
$$
V_A = \frac{q_A L}{2} + \frac{(q_B - q_A)\,L}{6} = \frac{(2q_A + q_B)\,L}{6} ,
\qquad
V_B = \frac{(q_A + 2q_B)\,L}{6} .
$$
L’effort tranchant est un polynôme quadratique. Il disparaît à la racine de $V_A - q_A x - \dfrac{(q_B - q_A)\,x^2}{2L} = 0$ entre $0$ et $L$. Poser $q_A = q_B$ récupère la charge uniforme.
:::

:::esempio{titolo="Charge parabolique"}
La charge $q(x) = \dfrac{4q_0\,x\,(L - x)}{L^2}$ est nulle aux extrémités et atteint $q_0$ à l’échelle moyenne, avec le résultat $\dfrac{2}{3}\,q_0 L$. Pour une poutre sur deux appuis, l’intégration avec $M(0) = 0$ et $M(L) = 0$ donne
$$
T(x) = \frac{q_0 L}{3} - \frac{2q_0\,x^2}{L} + \frac{4q_0\,x^3}{3L^2} ,
\qquad
M(x) = \frac{q_0 L\,x}{3} - \frac{2q_0\,x^3}{3L} + \frac{q_0\,x^4}{3L^2} .
$$
L’effort tranchant est cubique et le moment est quartique. Par symétrie, l’effort tranchant disparaît à l’échelle moyenne, où le moment atteint sa valeur maximale $\dfrac{5\,q_0 L^2}{48}$.
:::

:::esempio{titolo="Charge sinusoïdale"}
Pour une poutre sur deux appuis, la charge $q(x) = q_0 \sin\dfrac{\pi x}{L}$ peut être intégrée en utilisant les primitives du sinus et du cosinus :
$$
T(x) = \frac{q_0 L}{\pi}\cos\frac{\pi x}{L} + c_1 ,
\qquad
M(x) = \frac{q_0 L^2}{\pi^2}\sin\frac{\pi x}{L} + c_1 x + c_2 .
$$
Les conditions $M(0) = 0$ et $M(L) = 0$ donnent $c_2 = 0$ et $c_1 L = 0$, donc $c_1 = 0$. Le moment a la même forme que la charge, avec un maximum de $\dfrac{q_0 L^2}{\pi^2}$ à l’échelle médiane, et les réactions d’appui sont $\dfrac{q_0 L}{\pi}$. Une charge arbitraire sur une poutre sur deux appuis peut être élargie en une série de termes $\sin\dfrac{k\pi x}{L}$, dont chacun peut être traité de la même manière.
:::

## Moment fléchissant maximal

Le calibrage d’une poutre nécessite la valeur maximale de $|M|$. Les équations d’équilibre différentiel identifient les sections à examiner.

:::teorema{#momento-massimo titolo="Position du maximum du moment fléchissant"}
Soit $[a, b]$ soit un intervalle sans charges ponctuelles et sans couples distribués. Aux points intérieurs où $T = 0$ le moment est stationnaire. Si $q > 0$ là-bas, le moment a un maximum local parce que $\dfrac{d^2M}{dx^2} = -q < 0$. Pour l’ensemble de la poutre, le maximum et le minimum de $M$ peuvent donc se produire à trois types de sections :

- points intérieurs des segments où $T = 0$ ;
- les sections où l’effort tranchant change de signe à un saut, à une charge ponctuelle ou à un appui intermédiaire ;
- les extrémités des segments, y compris les extrémités de la poutre et les points où un couple appliqué provoque un saut en moment.

Le résultat est obtenu à partir de $\dfrac{dM}{dx} = T$ et du théorème de valeur extrême appliqué à $M$ sur chaque segment. En présence de couples répartis, $\dfrac{dM}{dx} = T - m$. Les points stationnaires sont donc ceux où $T = m$. Pour trouver la valeur maximale, remplacer la coordonnée par $M$, ou utiliser la forme intégrale pour évaluer l’aire sous le diagramme d’effort tranchant entre une extrémité et le point en question. Pour la poutre sur deux appuis sous la charge triangulaire $q(x) = \dfrac{q_0\,x}{L}$, l’effort tranchant disparaît à $x = \dfrac{L}{\sqrt{3}}$, où
$$
M_{\max} = \frac{q_0 L}{6} \cdot \frac{L}{\sqrt{3}} - \frac{q_0}{6L} \cdot \frac{L^3}{3\sqrt{3}} = \frac{q_0 L^2}{9\sqrt{3}} \approx 0.064\,q_0 L^2 .
$$
:::

:::attenzione
Un point où l’effort tranchant disparaît peut donner un maximum local du moment fléchissant différent du maximum de $|M|$ sur la poutre. Pour une poutre en console de la portée $L$ sous charge uniforme $q$, fixé à $x = 0$, l’effort tranchant est $T(x) = q\,(L - x)$. Il disparaît seulement à la fin libre, où $M = 0$. La valeur maximale de $|M|$ est $\dfrac{qL^2}{2}$ et se produit à l’encastrement, un paramètre du segment. Pour une poutre avec porte-à-faux, le moment d’appui négatif doit être comparé au moment positif maximal dans l’échelle.
:::

## Tracé et vérification des diagrammes

Les équations d’équilibre différentiel peuvent être utilisées pour esquisser les diagrammes à partir de quelques valeurs et pour vérifier les diagrammes obtenus en prenant des parties de la poutre en équilibre.

:::osservazione{#regole-dei-diagrammi titolo="Règles de tracé des diagrammes de T et M"}
Lorsqu’il n’y a pas de couples répartis, les équations d’équilibre différentiel, les relations de saut et les conditions limites donnent les propriétés suivantes.

- La pente du diagramme d’effort tranchant est $-q$, donc sur les segments déchargés $T$ est constante. Sous une charge uniforme vers le bas, le diagramme est une droite inclinée vers la droite.
- La pente du diagramme du moment est $T$. Le moment augmente donc à droite où $T > 0$ et diminue où $T < 0$. Où $T = 0$, sa tangente est horizontale.
- Comme $\dfrac{d^2M}{dx^2} = -q$, la concavité du moment dépend de la charge. Pour $q > 0$, la fonction $M$ est concave vers le bas. Le diagramme du moment est cependant tracé du côté traction, avec des valeurs positives en dessous de l’axe. La courbe tracée se courbe donc vers le haut, contre la charge.
- Au droit d’une force ponctuelle, $T$ présente un saut de $-F$ et la courbe de $M$ présente un point anguleux. Dans le sens antihoraire, $\mathcal{M}$, $M$ saute en continu par $-\mathcal{M}$ et $T$.
- Aux extrémités libres déchargées, aux appuis d’extrémité ou de rouleau, et aux articulations internes, le moment est zéro à moins qu’un couple ne soit appliqué là.
- Le changement de $M$ entre deux sections est l’aire signée sous le diagramme d’effort tranchant entre eux.
:::

:::esempio{titolo="Diagrammes d’une poutre avec porte-à-faux"}
Une poutre a une articulation à $A$ ($x = 0$), un rouleau à $B$ ($x = 4\,\mathrm{m}$) et un porte-à-faux s’étendant jusqu’à l’extrémité libre $C$ ($x = 6\,\mathrm{m}$), où une force vers le bas $F = 4\,\mathrm{kN}$ agit.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.5,F" quote="A,B,4 m,1;B,C,2 m,1" titolo="Poutre avec porte-à-faux avec force $F = 4\,\mathrm{kN}$ à l’extrémité libre"}

Il n’y a pas de charges réparties, donc l’effort tranchant est constant et le moment linéaire sur chacun des segments $AB$ et $BC$. À la fin libre, $T(6^-) = F = 4\,\mathrm{kN}$ et $M(6) = 0$. Travailler à gauche avec la pente $4\,\mathrm{kN}$ donne un moment à $B$ de $M(4) = 0 - 4 \cdot 2 = -8\,\mathrm{kN\,m}$. Le moment à $A$ est zéro, donc le long de $AB$ le moment est une droite de $0$ à $-8\,\mathrm{kN\,m}$ avec la pente $T = -2\,\mathrm{kN}$. Le saut en effort tranchant à $B$ est de $4 - (-2) = 6\,\mathrm{kN}$, donc $V_B = 6\,\mathrm{kN}$ vers le haut, et $V_A = T(0^+) = -2\,\mathrm{kN}$, ou $2\,\mathrm{kN}$ vers le bas. Prendre des moments sur $A$ confirme le résultat, $6 \cdot 4 - 4 \cdot 6 = 0$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-2;4,0,6,0,4" segni=1 titolo="Diagramme de l’effort tranchant $T$ ($\mathrm{kN}$), constant sur chaque tronçon, avec un saut de $6\,\mathrm{kN}$ en $B$"}

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-2*s;4,0,6,0,-8+4*s" verso=-1 titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$), linéaire sur chaque tronçon et tracé du côté des fibres supérieures"}

:::
