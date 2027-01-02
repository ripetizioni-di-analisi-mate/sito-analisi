---
titolo: "Propriétés et statique des fluides"
sommario: "Étudier les propriétés des fluides et l’isotropie de la pression. Établir l’équation différentielle de l’équilibre hydrostatique et en déduire la loi de variation de la pression avec la profondeur. Déterminer le plan de charge hydrostatique, utiliser des manomètres à colonne de liquide et étudier l’équilibre relatif d’un liquide dans un récipient en mouvement."
---

## Propriétés des fluides

Un fluide n’a pas de forme propre et continue à se déformer tant qu’il est soumis à une contrainte de cisaillement. C’est ce comportement qui le distingue d’un solide. Les grandeurs suivantes caractérisent le fluide et interviennent dans toute l’hydraulique.

:::definizione{#densita-e-peso-specifico titolo="Masse volumique et poids volumique"}
Considérons un fluide homogène de masse $m$ occupant un volume $V$. Sa **masse volumique** est le rapport
$$
\rho = \frac{m}{V} ,
$$
mesurée en $\mathrm{kg/m^3}$, et son **poids volumique** est son poids par unité de volume,
$$
\gamma = \frac{m\,g}{V} = \rho\,g ,
$$
mesurée en $\mathrm{N/m^3}$ ou $\mathrm{kN/m^3}$. Le rapport de la masse volumique du fluide à celle de l’eau est sa *densité relative*, $\delta$, un nombre sans dimension. Pour l’eau à $20\,^\circ\mathrm{C}$ nous utilisons $\rho = 1000\,\mathrm{kg/m^3}$, ce qui donne $\gamma = 9810\,\mathrm{N/m^3} = 9.81\,\mathrm{kN/m^3}$. Pour le mercure, $\delta = 13.6$ donne $\gamma_{\mathrm{Hg}} = 13.6 \cdot 9.81 = 133.4\,\mathrm{kN/m^3}$. Le poids spécifique entre dans les équations de la statique du fluide parce que la pression en un point dépend du poids du liquide au-dessus. Une huile avec $\delta = 0.88$ a $\gamma = 8.63\,\mathrm{kN/m^3}$ et produit donc $88\%$ de la pression d’eau à la même profondeur.
:::

:::definizione{#comprimibilita titolo="Module de compressibilité"}
Considérer un volume $V$ de liquide qui subit un changement de volume $\Delta V$ en réponse à une augmentation de la pression $\Delta p$. Les variations de pression et de volume ont des signes opposés, de sorte qu’un signe moins est inclus dans le rapport :
$$
\varepsilon = -\frac{\Delta p}{\dfrac{\Delta V}{V}} ,
$$
où $\varepsilon$ est le **module de compressibilité**, mesuré en $\mathrm{Pa}$. Les mesures de laboratoire pour l’eau donnent $\varepsilon \simeq 2.1 \cdot 10^9\,\mathrm{Pa}$. Une augmentation de pression de $1\,\mathrm{MPa}$, équivalente à une colonne d’eau d’environ $100\,\mathrm{m}$ élevée, réduit le volume de $0.048\%$. L’eau peut donc être traitée comme **incompressible**, avec $\rho$ constant dans les hydrostatiques et les problèmes de débit constant. La compressibilité est importante lorsqu’un calcul dépend de la vitesse à laquelle une perturbation de pression se déplace dans le liquide,
$$
c = \sqrt{\frac{\varepsilon}{\rho}} = \sqrt{\frac{2.1 \cdot 10^9}{1000}} = 1449\,\mathrm{m/s} ,
$$
comme dans l’étude du coup de bélier dans les conduites.
:::

:::esempio{titolo="Épreuve hydraulique d’une conduite"}
Une section de tuyau rigide contient $0.50\,\mathrm{m^3}$ d’eau et est portée à une pression d’essai de $\Delta p = 20\,\mathrm{MPa}$. La variation fractionnelle du volume est
$$
\frac{\Delta V}{V} = -\frac{\Delta p}{\varepsilon} = -\frac{20 \cdot 10^6}{2.1 \cdot 10^9} = -9.52 \cdot 10^{-3} ,
$$
une diminution de $0.952\%$. Pour atteindre la pression d’épreuve, il faut donc ajouter
$$
0.00952 \cdot 500\,\mathrm{L} = 4.76\,\mathrm{L}
$$
de l’eau jusqu’au tuyau même si elle est déjà pleine.
:::

## Viscosité

:::definizione{#viscosita titolo="Loi de Newton pour la viscosité"}
Considérer un fluide entre deux plaques parallèles à distance $s$. La plaque inférieure est stationnaire et la plaque supérieure se déplace dans son propre plan à la vitesse $V$. Les mesures en laboratoire montrent que le fluide adhère aux deux plaques, que la vitesse varie linéairement de $0$ à $V$, et que la force tangentielle nécessaire pour maintenir le mouvement est proportionnelle à $V$ et à la surface de la plaque $A$ et inversement proportionnelle à $s$. La contrainte de cisaillement entre les couches de fluide adjacentes est donc
$$
\tau = \mu\,\frac{dv}{dy} ,
$$
où $y$ est la distance par rapport à la plaque fixe. Cette relation s’appelle **Loi de Newton pour la viscosité**. Les liquides qui le satisfont sont *Nouvelletonie*. L’eau et l’air en sont des exemples. Le coefficient $\mu$ est le **viscosité dynamique**, mesuré en $\mathrm{Pa\,s}$, et le rapport
$$
\nu = \frac{\mu}{\rho}
$$
est la viscosité cinématique, mesurée en $\mathrm{m^2/s}$. Pour l’eau à $20\,^\circ\mathrm{C}$, $\mu = 1.0 \cdot 10^{-3}\,\mathrm{Pa\,s}$ et $\nu = 10^{-6}\,\mathrm{m^2/s}$. Les deux valeurs diminuent à mesure que la température augmente. La loi Newton donne la force de résistance sur les films fluides fins, où le gradient de vitesse est grand. La viscosité cinématique entre dans le nombre de Reynolds, qui distingue le laminaire de l’écoulement turbulent dans la cinématique fluide.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;0,1.2 6,1.2 6,1.55 0,1.55" acqua="0,0 6,0 6,1.2 0,1.2" frecce="0.7,1.2,2.7,1.2,V;0.7,0.9,2.2,0.9;0.7,0.6,1.7,0.6;0.7,0.3,1.2,0.3" tratteggi="0.7,0 2.7,1.2" quote="0 0,0 1.2,s,-0.5" etichette="4.4,1.9,plaque mobile;4.4,-0.65,plaque fixe;4.6,0.6,v(y)" riferimento=0 titolo="La vitesse varie linéairement entre les deux plaques plates. La contrainte de cisaillement est de $\tau = \mu\,\dfrac{V}{s}$ dans chaque couche"}
:::

:::esempio{titolo="Force exercée sur une plaque glissant sur un mince film d’huile"}
Une plaque de surface $A = 0.60\,\mathrm{m^2}$ glisse à la vitesse $V = 0.80\,\mathrm{m/s}$ sur un film d’huile d’épaisseur $s = 1.5\,\mathrm{mm}$ et de viscosité $\mu = 0.20\,\mathrm{Pa\,s}$. Le gradient de vitesse est constant et égal à $\dfrac{V}{s}$, donc
$$
\tau = \mu\,\frac{V}{s} = 0.20 \cdot \frac{0.80}{0.0015} = 107\,\mathrm{Pa} ,
\qquad
F = \tau\,A = 106.7 \cdot 0.60 = 64.0\,\mathrm{N} .
$$
Le même calcul donne le couple de résistance dans les roulements et les viscosimètres concentriques.
:::

:::osservazione{#fluido-perfetto titolo="Fluides parfaits et fluides au repos"}
Un fluide avec $\mu = 0$ est appelé **parfait**. Sa contrainte de cisaillement est nulle dans toutes les conditions. Dans un vrai fluide au repos, le gradient de vitesse disparaît, donc la loi Newton, donne une contrainte de cisaillement zéro partout. Les résultats de la statique des fluides s’appliquent donc également aux fluides idéaux et réels. La viscosité distingue les deux en mouvement, où elle produit les pertes de charge par frottement et locales étudiées dans le chapitre sur la perte de charge.
:::

## Tension superficielle et capillarité

:::definizione{#tensione-superficiale titolo="Tension superficielle"}
À une interface liquide-gaz, l’attraction nette des molécules voisines sur une molécule liquide est dirigée vers l’intérieur. L’interface se comporte donc comme une membrane sous tension. La force transmise sur une droite de l’interface, par unité de longueur de cette droite, est la **tension superficielle**, $\sigma$, mesurée en $\mathrm{N/m}$. Les mesures à l’interface eau-air à $20\,^\circ\mathrm{C}$ donnent $\sigma = 0.0728\,\mathrm{N/m}$. La tension de surface est importante sur l’échelle millimétrique, comme dans les tubes capillaires et les gouttelettes. Dans les réservoirs et les tuyaux, les forces de gravité et de pression sont de plus grande ampleur.
:::

:::osservazione{#capillarita titolo="Ascension capillaire et loi de Jurin"}
Considérer un tube de verre de diamètre $D$ immergé dans l’eau. L’eau mouille le verre, donc le ménisque est concave. La tension de surface agit autour du cercle de contact à l’angle de contact $\theta$ vers la verticale. Sa composante verticale est $\sigma\,\pi D \cos\theta$ et pointe vers le haut. Le liquide augmente jusqu’à ce que le poids de la colonne élevée balance ce composant, donnant
$$
\gamma\,\frac{\pi D^2}{4}\,h = \sigma\,\pi D \cos\theta ,
\qquad\text{qui donne}\qquad
h = \frac{4\,\sigma\cos\theta}{\gamma\,D} .
$$
Pour l’eau sur verre propre, nous prenons $\theta = 0$. Avec $D = 1.2\,\mathrm{mm}$ la hausse est $h = 24.7\,\mathrm{mm}$. Avec $D = 10\,\mathrm{mm}$, il tombe à $3.0\,\mathrm{mm}$, c’est pourquoi les piézomètres sont faits d’au moins un centimètre de diamètre. Le mercure ne contient pas de verre humide et a $\theta \simeq 130^\circ$, donc $\cos\theta$ est négatif et le niveau de liquide dans le tube tombe.
:::

## Pression dans un fluide au repos

:::definizione{#pressione titolo="Pression"}
Considérer un fluide au repos et un élément de surface $\Delta A$ qui soit se trouve sur un mur ou est imaginé à l’intérieur du fluide. Soit $\Delta \vec{F}$ soit la force que le fluide exerce dessus. Le stress du cisaillement disparaît au repos, de sorte que $\Delta \vec{F}$ est perpendiculaire à $\Delta A$ et pointe vers la surface. La **pression** au point est la limite
$$
p = \lim_{\Delta A \to 0} \frac{\Delta F}{\Delta A} ,
$$
mesurée en $\mathrm{Pa} = \mathrm{N/m^2}$. Les unités pratiques comprennent $\mathrm{kPa}$ et $\mathrm{bar} = 10^5\,\mathrm{Pa}$. La pression peut également être exprimée en tant que hauteur équivalente de colonne $\dfrac{p}{\gamma}$, en mètres d’eau ou en millimètres de mercure. Une colonne d’eau d’un mètre correspond à $9.81\,\mathrm{kPa}$.
:::

:::richiamo{titolo="Équilibre des forces et des moments"}
Un corps initialement au repos, sous les forces extérieures avec $\vec{R}$ résultant et le moment $\vec{M}_O$ résultant environ $O$, reste en équilibre si et seulement si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
Voir le chapitre sur les équations d’équilibre et les réactions de soutien dans les statiques.
:::

::::teorema{#isotropia-della-pressione titolo="Isotropie de la pression"}
Considérer un liquide au repos. À un point donné, la pression a la même valeur sur les éléments de surface de chaque orientation.

Il s’ensuit que la pression est une fonction scalaire de position, $p = p(x, y, z)$. La pression sur une paroi de toute inclinaison est la pression calculée à ce point. Ce résultat sous-tend le calcul des forces sur les surfaces planes et courbes dans le chapitre sur les forces hydrostatiques.

::schema{poligoni="0,0 2,0 0,1.5" forze="0 0.75,0.75,0,p_x;1 0,0,0.75,p_z;1 0.75,-0.55,-0.73,p_n" quote="0 0,2 0,dx,0.45;0 0,0 1.5,dz,-1.25" etichette="1.55,1.1,dl" riferimento=0 titolo="Pressions sur les trois faces d’un coin élémentaire d’épaisseur $b$"}

:::dimostrazione
Écrire les équations d’équilibre pour un petit coin de fluide et laisser ses dimensions approcher zéro. Le poids a tendance à zéro plus vite que les forces de pression, de sorte que les trois pressions doivent être égales dans la limite.

Prendre un coin fluide d’épaisseur $b$ avec son sommet au point d’intérêt. Ses deux jambes sont $dx$ et $dz$ et son hypoténuse a la longueur $d\ell$. Soit $p_x$ soit la pression sur la face normale à l’axe $x$, de l’aire $b\,dz$. Soit $p_z$ soit la pression sur la face normale à l’axe $z$, de l’aire $b\,dx$, et $p_n$ la pression sur la face inclinée de l’aire $b\,d\ell$. La force sur la face inclinée est normale à cette face et a une norme $p_n\,b\,d\ell$. Les aires des deux faces perpendiculaires aux axes sont les projections de la face inclinée. Les éléments de force sont donc $p_n\,b\,dz$ le long de $x$ et $p_n\,b\,dx$ le long de $z$, tous deux dirigés vers le coin. Le coin pèse $\gamma\,b\,\dfrac{dx\,dz}{2}$ et son poids agit vers le bas.

L’équilibre de la force le long de $x$ donne
$$
p_x\,b\,dz - p_n\,b\,dz = 0 ,
$$
donc $p_x = p_n$. L’équilibre de la force le long de $z$ donne
$$
p_z\,b\,dx - p_n\,b\,dx - \gamma\,b\,\frac{dx\,dz}{2} = 0 ,
$$
donc $p_z = p_n + \gamma\,\dfrac{dz}{2}$. Alors que $dz$ approche de zéro, le second terme disparaît, laissant $p_z = p_n$. L’inclinaison de la face était arbitraire, de sorte que les trois pressions sont égales pour chaque orientation. Leur valeur commune est la pression en ce moment.
:::
::::

## Équation de l’hydrostatique et loi de Stevin

L’isotropie donne une seule valeur de pression à chaque point. Il reste à déterminer comment cette valeur varie en fonction de la position.

:::richiamo{titolo="Gradient d’une fonction"}
Soit $p(x, y, z)$ une fonction différente sur un ensemble ouvert connecté. Son gradient est le vecteur
$$
\operatorname{grad} p = \left(\frac{\partial p}{\partial x},\; \frac{\partial p}{\partial y},\; \frac{\partial p}{\partial z}\right) ,
$$
et si le gradient disparaît partout, la fonction est constante. Voir le chapitre sur les dérivées partiels et la différenciation dans l’analyse mathématique 2.
:::

::::teorema{#equazione-indefinita titolo="Équation différentielle de l’équilibre hydrostatique"}
Considérer un fluide au repos de la masse volumique $\rho$ sous une force corporelle $\vec{f}$ par unité de masse. Puis à chaque point du liquide,
$$
\operatorname{grad} p = \rho\,\vec{f} .
$$
Si la gravité est la seule force de la caisse et que l’axe vertical $z$ pointe vers le haut, $\vec{f} = (0,\,0,\,-g)$, de sorte que
$$
\begin{cases}
\dfrac{\partial p}{\partial x} = 0 \\[6pt]
\dfrac{\partial p}{\partial y} = 0 \\[6pt]
\dfrac{\partial p}{\partial z} = -\gamma
\end{cases}
$$
La pression augmente dans la direction de la force corporelle, et les surfaces de pression constante sont perpendiculaires à $\vec{f}$. L’équation détermine la distribution de la pression dans tout fluide au repos, y compris dans un réservoir en mouvement, lorsque des forces d’inertie sont ajoutées à la gravité.

::schema{poligoni="0,0 1.2,0 1.2,1.2 0,1.2" forze="0.6 0,0,0.7,p;0.6 1.2,0,-0.7,p + dp" frecce="0.6,0.72,0.6,0.22,γ·dV" quote="0 0,1.2 0,dx,0.4;1.2 0,1.2 1.2,dz,0.4" riferimento=0 titolo="Équilibre vertical d’un élément fluide. Les forces de pression sur ses faces horizontales correspondent à une différence de pression $dp = -\gamma\,dz$ et l’élément pèse $\gamma\,dx\,dy\,dz$"}

:::dimostrazione
Ecrivez l’équilibre de force pour un petit élément fluide rectangulaire dont les faces opposées sont soumises à des pressions infiniment différentes.

Soit l’élément avoir des côtés $dx$, $dy$ et $dz$ parallèles aux axes de coordonnées. Soit $p$ la pression au centre de la face normale à $x$ avec la plus petite coordonnée. Sur la face opposée, à une distance de $dx$, la pression est de $p + \dfrac{\partial p}{\partial x}\,dx$ à la première commande. Les deux forces de pression pointent vers l’intérieur, de sorte que leur somme dans la direction $x$ est
$$
p\,dy\,dz - \left(p + \frac{\partial p}{\partial x}\,dx\right)dy\,dz = -\frac{\partial p}{\partial x}\,dx\,dy\,dz .
$$
Les forces de pression sur les quatre autres faces sont perpendiculaires à l’axe $x$ et n’ont aucune composante le long de $x$. L’élément a la masse $\rho\,dx\,dy\,dz$, de sorte que la composante $x$ de la force corporelle est $\rho\,f_x\,dx\,dy\,dz$. L’équilibre de la force le long de $x$ donne
$$
\left(-\frac{\partial p}{\partial x} + \rho\,f_x\right)dx\,dy\,dz = 0 ,
$$
Le volume est non nul, donnant $\dfrac{\partial p}{\partial x} = \rho\,f_x$. L’application du même argument le long de $y$ et $z$ donne les deux autres composants et donc $\operatorname{grad} p = \rho\,\vec{f}$.
:::
::::

::::teorema{#legge-di-stevin titolo="Loi fondamentale de l’hydrostatique"}
Considérer un liquide incompressible de poids spécifique constant $\gamma$ au repos dans un récipient sous gravité. Soit $z$ indiquer une élévation au-dessus d’un repère horizontal, mesurée verticalement vers le haut. A chaque point de ce corps de liquide,
$$
z + \frac{p}{\gamma} = \text{constante} ,
$$
et à un point de profondeur $h$ sous une surface libre à pression nulle, la pression est
$$
p = \gamma\,h .
$$
La **loi fondamentale de l’hydrostatique** réduit le calcul de la pression à une différence d’altitude, car la constante peut être évaluée à n’importe quel point où la pression est connue. Dans un réservoir ouvert contenant de l’eau à une profondeur de $3.00\,\mathrm{m}$, la pression du fond est de $9.81 \cdot 3.00 = 29.4\,\mathrm{kPa}$ quelle que soit la forme du réservoir.

:::dimostrazione
Avec la gravité comme seule force corporelle, l’équation différentielle donne $\dfrac{\partial p}{\partial x} = \dfrac{\partial p}{\partial y} = 0$. La pression dépend donc uniquement de $z$ et satisfait
$$
\frac{dp}{dz} = -\gamma .
$$
Puisque $\gamma$ est constant, l’intégration donne $p = -\gamma\,z + C$ avec $C$ ou
$$
z + \frac{p}{\gamma} = \frac{C}{\gamma} ,
$$
qui a la même valeur dans tout le liquide. Maintenant, laissez $z_0$ être l’élévation de la surface libre, où $p = 0$. La substitution donne $C = \gamma\,z_0$, donc à un point d’élévation $z$,
$$
p = \gamma\,(z_0 - z) = \gamma\,h ,
$$
où $h = z_0 - z$ est la profondeur sous la surface libre.
:::
::::

:::definizione{#carico-piezometrico titolo="Charge piézométrique"}
La somme
$$
h = z + \frac{p}{\gamma}
$$
est la **charge piézométrique** au point. Le premier terme est l’élévation au-dessus du repère horizontal spécifié dans le problème. Le second est la hauteur de pression, la hauteur de la colonne liquide qui produit la pression $p$. Les deux sont des longueurs, donc la charge piézométrique est mesurée en mètres. Sous la loi de la pression hydrostatique, la charge piézométrique est la même dans un corps de liquide au repos. Compte tenu de la charge et de l’élévation d’un point, sa pression est de $p = \gamma\,(h - z)$. Dans un liquide en mouvement, la charge piézométrique varie entre les sections transversales. Sa variation fournit une mesure de la perte de charge, comme discuté dans le chapitre sur l’équation de Bernoulli.
:::

:::osservazione{#trasmissione-della-pressione titolo="Transmission de la pression"}
Si une pression $p_0$ agit sur la surface libre d’un liquide au repos, la loi sur la pression hydrostatique donne $p = p_0 + \gamma\,h$ à chaque point à la profondeur $h$. Une augmentation de $p_0$ produit donc la même augmentation de pression dans tout le liquide. C’est **Principe Pascal**, la base de la presse hydraulique discutée dans le chapitre Physique 1 sur les fluides.
:::

:::attenzione
La charge piézométrique est constante dans tout le corps continu et homogène de liquide *un seul*. Si une vanne fermée sépare deux réservoirs reliés par un tuyau, ils contiennent des corps séparés de liquide, de sorte que leurs charges piézométriques diffèrent généralement. Si la surface libre en amont est à l’élévation $120.00\,\mathrm{m}$ et que la surface libre en aval est à $94.00\,\mathrm{m}$, leurs charges sont $120.00\,\mathrm{m}$ et $94.00\,\mathrm{m}$. À la vanne de la vanne à l’élévation $90.00\,\mathrm{m}$, la pression est donc $9.81 \cdot 30 = 294\,\mathrm{kPa}$ sur la face amont et $9.81 \cdot 4 = 39.2\,\mathrm{kPa}$ sur la face aval.
:::

## Plan de charge hydrostatique

:::definizione{#piano-dei-carichi-idrostatici titolo="Plan de charge hydrostatique"}
Soit $h$ soit la charge piézométrique d’un corps de liquide au repos. Le plan horizontal à l’élévation $z = h$ s’appelle le **plan de charge hydrostatique**. La pression manométrique est nulle dans ce plan. La loi sur la pression hydrostatique donne la pression à un point d’élévation $z$ comme
$$
p = \gamma\,(h - z) ,
$$
La pression manométrique est donc positive sous le plan de la charge, zéro dessus et négative au-dessus. Sa norme est égale à $\gamma$ fois la distance verticale du plan. Le plan de la charge coïncide avec la surface libre lorsque cette surface est exposée à l’atmosphère. Dans une citerne fermée où le gaz au-dessus du liquide a une pression manométrique $p_0$, le plan se trouve $\dfrac{p_0}{\gamma}$ au-dessus de la surface libre. Il se trouve sous la surface lorsque $p_0$ est négatif. Une seule élévation décrit ainsi le champ de pression dans tout le liquide. C’est pourquoi le plan de charge est tiré en premier dans les problèmes hydrostatiques.
:::

:::esempio{titolo="Réservoir fermé sous pression"}
Un réservoir fermé contient de l’eau à une profondeur de $3.20\,\mathrm{m}$, avec de l’air à la pression manométrique $p_0 = 25\,\mathrm{kPa}$ au-dessus. La hauteur de pression correspondant à la pression de l’air est
$$
\frac{p_0}{\gamma} = \frac{25}{9.81} = 2.55\,\mathrm{m} ,
$$
Ainsi, le plan de charge hydrostatique est $2.55\,\mathrm{m}$ au-dessus de la surface libre. La pression du fond est le produit de $\gamma$ et la distance verticale du bas vers ce plan :
$$
p = 9.81 \cdot (3.20 + 2.55) = 56.4\,\mathrm{kPa} .
$$
Ajouter la pression d’air à la contribution de la colonne d’eau donne le même résultat, $25 + 9.81 \cdot 3.20 = 56.4\,\mathrm{kPa}$.

::schema{acqua="0,0 5,0 5,3.2 0,3.2" solidi="-0.35,-0.35 5.35,-0.35 5.35,0 -0.35,0;-0.35,0 0,0 0,4 -0.35,4;5,0 5.35,0 5.35,4 5,4;-0.35,4 5.35,4 5.35,4.35 -0.35,4.35" pelo="0,5,3.2" pressioni="0 0,0 3.2,1.9,0.84,γ·(h−z)" tratteggi="-1.2,5.75 6.2,5.75" etichette="2.5,3.7,air  p_0 = 25 kPa;4.4,6.05,plan de charge hydrostatique" quote="5.35 3.2,5.35 5.75,2.55 m,0.75;0 3.2,0 0,3.20 m,-1.1" riferimento=0 titolo="Dans le réservoir fermé, le plan de charge hydrostatique se trouve $2.55\,\mathrm{m}$ au-dessus de la surface libre, et la pression sur la paroi varie linéairement avec la profondeur"}
:::

:::osservazione{#diagramma-delle-pressioni titolo="Diagramme des pressions"}
La pression sur une paroi plane verticale varie linéairement avec l’altitude. Son diagramme est donc un trapèze, ou un triangle lorsque la paroi s’étend jusqu’au plan de la charge. Dessiner les segments perpendiculaires à la paroi avec des longueurs proportionnelles à $p$. Dans le chapitre sur les forces hydrostatiques, ce diagramme donne à la fois la force résultante sur la paroi et l’emplacement du centre de poussée.
:::

## Pressions absolue et manométrique

:::definizione{#pressioni-assolute-e-relative titolo="Pression absolue et pression manométrique"}
La pression mesurée par rapport à un vide est la pression **absolue**. La pression mesurée par rapport à la pression atmosphérique est de la pression **manométrique**, de sorte que
$$
p_{\mathrm{rel}} = p_{\mathrm{abs}} - p_{\mathrm{atm}} .
$$
Au niveau de la mer, nous prenons $p_{\mathrm{atm}} = 101.3\,\mathrm{kPa}$, équivalent à une colonne d’eau de $10.33\,\mathrm{m}$ ou à une colonne de mercure d’environ $760\,\mathrm{mm}$. Les pressions de jauge sont utilisées dans l’hydraulique parce que la pression atmosphérique agit également sur l’extérieur des murs et des conteneurs. Sa contribution annule donc la force qui en résulte. La pression absolue est requise partout où la pression réelle est importante, comme pour vérifier la cavitation ou calculer l’aspiration de la pompe.
:::

:::osservazione{#limite-di-depressione titolo="Pression manométrique négative"}
La pression manométrique négative signifie que la pression absolue est inférieure à la pression atmosphérique. Il se produit au-dessus du plan de charge hydrostatique. La limite inférieure de la pression absolue d’un liquide est sa pression de vapeur. Pour l’eau à $20\,^\circ\mathrm{C}$, c’est $p_v = 2.34\,\mathrm{kPa}$ absolu. La pression manométrique la plus basse autorisée est donc de
$$
2.34 - 101.3 = -98.96\,\mathrm{kPa} ,
\qquad\text{i.e.}\qquad
-\frac{98.96}{9.81} = -10.09\,\mathrm{m}
$$
de hauteur d’eau. L’aspiration ne peut donc soulever une colonne d’eau qu’à une dizaine de mètres au maximum. Les tuyaux sont conçus pour fonctionner bien en dessous de cette limite d’aspiration. Comme la pression approche de la pression de vapeur, les bulles de vapeur se forment et le débit cavite, comme discuté dans les chapitres sur l’équation de Bernoulli et les longs tuyaux.
:::

## Mesure de la pression

:::osservazione{#piezometro titolo="Piézomètre"}
Un piézomètre est un tube de verre ouvert à l’atmosphère et relié au mur d’un réservoir ou d’un tuyau. Le liquide monte jusqu’au plan de la charge hydrostatique parce que la pression manométrique au ménisque est nulle. La lecture donne ainsi la charge piézométrique directement au robinet de pression, et la pression suit de $p = \gamma\,(h - z)$. Les piézomètres conviennent à des pressions modestes, car une pression de $100\,\mathrm{kPa}$ suffit déjà à une colonne d’eau $10.2\,\mathrm{m}$ haute.
:::

:::osservazione{#manometro-semplice titolo="Manomètre simple à colonne de liquide"}
Pour des pressions plus élevées, un tube en U est relié au robinet et rempli d’un manomètre plus dense, généralement du mercure. L’autre membre est ouvert à l’atmosphère. Tracer un chemin d’un ménisque à l’autre en utilisant deux règles. Dans un liquide donné au repos, la pression augmente de $\gamma\,\Delta z$ en descendant une distance $\Delta z$ et diminue de $\gamma\,\Delta z$ en ascendant. La pression est continue à travers l’interface parce que les deux liquides sont en contact. Soit $A$ indiquer le robinet, $z_1$ l’élévation de l’interface et $z_2$ l’élévation de la surface libre de mercure dans le membre ouvert. Cela donne
$$
p_A + \gamma\,(z_A - z_1) = \gamma_{\mathrm{Hg}}\,(z_2 - z_1) .
$$
Puisque $\gamma_{\mathrm{Hg}}$ est $13.6$ fois $\gamma$, une différence de niveau de mercure de $0.50\,\mathrm{m}$ correspond à une colonne d’eau de $6.80\,\mathrm{m}$. L’instrument peut donc rester compact.

::schema{nodi="A,0.6,0,-;B,5,0,-" condotte="A-B,0.5" acqua="1.4,0 1.6,0 1.6,3.4 1.4,3.4;4.4,0 4.6,0 4.6,-0.8 4.4,-0.8" poligoni="4.4,-0.8 4.4,-1.2 5.6,-1.2 5.6,0.5 5.4,0.5 5.4,-1.0 4.6,-1.0 4.6,-0.8" pelo="1.4,1.6,3.4;5.4,5.6,0.5" etichette="2.6,0.6,conduite;0.95,2.9,piézomètre;5.0,-1.75,mercure" quote="1.5 0,1.5 3.4,3.40 m,-0.7;5.6 -0.8,5.6 0.5,z_2 − z_1,0.8" riferimento=0 titolo="Piézomètre et manomètre simple à mercure reliés à la même conduite"}
:::

::::teorema{#manometro-differenziale titolo="Manomètre différentiel"}
Laisser les points $A$ et $B$ dans un liquide de poids spécifique $\gamma$, relié aux deux membres d’un tube en U contenant un liquide manométrique de gravité spécifique $\delta$. Soit $z_1$ soit l’élévation du ménisque sur le côté $A$ et $z_2$ que sur le côté $B$, et que $\Delta = z_2 - z_1$. La différence de charge piézométrique entre les deux points est alors
$$
h_A - h_B = \Delta\,(\delta - 1) .
$$
Le résultat ne dépend pas des élévations de $A$ et $B$. Un manomètre différentiel mesure donc les différences de charge piézométriques même entre les points à différentes élévations et peut mesurer les pertes de charge entre deux sections de tuyaux. Pour le mercure, $\delta = 13.6$, une différence de niveau de $1\,\mathrm{cm}$ correspond à une différence de charge de $12.6\,\mathrm{cm}$. Si un tube en U inversé au-dessus des deux robinets contient un liquide plus léger que l’eau, $\delta < 1$ et la différence de charge a le signe opposé à $\Delta$.

::schema{nodi="A,0,2.2,-;B,6,2.2,-" condotte="A-B,0.45" acqua="0.9,2.2 1.1,2.2 1.1,0.9 0.9,0.9;4.9,2.2 5.1,2.2 5.1,1.3 4.9,1.3" poligoni="0.9,0.9 0.9,0.4 5.1,0.4 5.1,1.3 4.9,1.3 4.9,0.6 1.1,0.6 1.1,0.9" tratteggi="1.1,0.9 2.7,0.9;4.9,1.3 2.3,1.3" punti="1,2.2,A;5,2.2,B" etichette="3.0,0.05,fluide manométrique δ;0.45,1.55,eau;5.55,1.55,eau" quote="2.5 0.9,2.5 1.3,Δ,0.4" riferimento=0 titolo="Manomètre différentiel points de connexion $A$ et $B$. La différence $\Delta$ dans les niveaux de ménisque donne $h_A - h_B = \Delta\,(\delta - 1)$"}

:::dimostrazione
Tracer un chemin de $A$ à $B$, en appliquant la loi sur la pression hydrostatique à chacun des trois segments.

Pour la colonne d’eau descendant de $A$ au premier ménisque, la loi sur la pression hydrostatique donne
$$
p_1 = p_A + \gamma\,(z_A - z_1) .
$$
Dans le liquide manomètre de poids spécifique $\delta\gamma$, passer du premier ménisque au second donne
$$
p_2 = p_1 + \delta\gamma\,(z_1 - z_2) .
$$
Pour la colonne d’eau montant du deuxième ménisque à $B$, nous obtenons
$$
p_B = p_2 + \gamma\,(z_2 - z_B) .
$$
Substituer les deux premières relations au troisième et diviser par $\gamma$ donne
$$
\frac{p_B}{\gamma} = \frac{p_A}{\gamma} + z_A - z_1 + \delta\,(z_1 - z_2) + z_2 - z_B ,
$$
par conséquent
$$
h_A - h_B = \left(z_A + \frac{p_A}{\gamma}\right) - \left(z_B + \frac{p_B}{\gamma}\right) = (z_2 - z_1)\,(\delta - 1) = \Delta\,(\delta - 1) .
$$
Les élévations $z_A$ et $z_B$ s’annulent, ne laissant que la différence dans les élévations du ménisque.
:::
::::

:::osservazione{#manometro-metallico titolo="Manomètre à tube de Bourdon"}
Un manomètre Bourdon mesure la déformation d’un tube métallique enroulé de section elliptique. La pression interne tend à redresser le tube. Son extrémité libre déplace un pointeur sur une échelle graduée. La jauge est étalonnée en laboratoire contre un manomètre à colonne liquide. Il lit la pression manométrique à son point d’installation, de sorte que la lecture doit être ajustée au point d’intérêt en ajoutant la correction d’élévation $\gamma\,\Delta z$.
:::

:::osservazione{#barometro titolo="Baromètre de Torricelli"}
Si un tube fermé à une extrémité est rempli de mercure et inversé dans un bassin, le mercure tombe jusqu’à ce qu’il atteigne l’équilibre. L’espace fermé au-dessus du ménisque ne contient que de la vapeur de mercure à une pression négligeable. La surface libre du bassin est à pression atmosphérique. Application de la loi sur la pression hydrostatique au mercure donne
$$
p_{\mathrm{atm}} = \gamma_{\mathrm{Hg}}\,h = 133.4 \cdot 0.760 = 101.4\,\mathrm{kPa} ,
$$
où $h$ est la différence d’élévation entre le ménisque dans le tube et la surface libre dans le bassin. Cet instrument est à l’origine de la pratique consistant à exprimer $p_{\mathrm{atm}}$ en millimètres de mercure.
:::

## Couches de liquides non miscibles

:::osservazione{#fluidi-sovrapposti titolo="Couches de liquides non miscibles"}
Deux liquides immiscibles au repos se déposent avec le plus dense ci-dessous. Leur interface est horizontale car elle est une surface de pression constante, et ces surfaces sont horizontales dans un liquide au repos sous la gravité. Appliquer la loi sur la pression hydrostatique séparément à chaque liquide en utilisant son propre poids spécifique. Les deux calculs donnent la même pression à l’interface. Pour une couche supérieure d’épaisseur $s_1$ et un poids spécifique $\gamma_1$ au-dessus d’un liquide de poids spécifique $\gamma_2$, la pression d’une profondeur $h_2$ sous l’interface est
$$
p = \gamma_1\,s_1 + \gamma_2\,h_2 .
$$
Chaque liquide a son propre plan de charge hydrostatique. Le plan du liquide inférieur se trouve $\dfrac{\gamma_1 s_1}{\gamma_2}$ au-dessus de l’interface, sous la surface libre si le liquide supérieur est plus léger. La quantité $\dfrac{\gamma_1 s_1}{\gamma_2}$ est l’*hauteur équivalente*, la profondeur du liquide inférieur qui produirait la même pression que la couche supérieure.
:::

:::esempio{titolo="Couche d’huile sur de l’eau dans un réservoir ouvert"}
Un réservoir ouvert contient de l’huile de densité spécifique $0.82$ et de l’épaisseur $1.80\,\mathrm{m}$ au-dessus d’une couche d’eau de profondeur $2.50\,\mathrm{m}$. La pression à l’interface est
$$
p_i = 0.82 \cdot 9.81 \cdot 1.80 = 14.5\,\mathrm{kPa} ,
$$
et en bas c’est
$$
p_f = 14.5 + 9.81 \cdot 2.50 = 39.0\,\mathrm{kPa} .
$$
La couche d’huile est équivalente à $0.82 \cdot 1.80 = 1.476\,\mathrm{m}$ de l’eau. Le plan de charge hydrostatique de l’eau se trouve donc $2.50 + 1.476 = 3.976\,\mathrm{m}$ au-dessus du fond, ou $0.32\,\mathrm{m}$ au-dessous de la surface de l’huile. L’eau dans un piezomètre connecté au fond monte à cette élévation.

::schema{acqua="0,0 4,0 4,2.5 0,2.5" poligoni="0,2.5 4,2.5 4,4.3 0,4.3" solidi="-0.35,-0.35 4.35,-0.35 4.35,0 -0.35,0;-0.35,0 0,0 0,4.6 -0.35,4.6;4,0 4.35,0 4.35,4.6 4,4.6" linee="0,2.5 4,2.5" pelo="0,4,4.3" tratteggi="-0.9,3.976 4.9,3.976" etichette="2.0,3.4,huile δ = 0.82;2.0,1.25,eau;2.6,4.85,plan de charge hydrostatique pour l’eau" quote="0 4.3,0 2.5,1.80 m,-0.8;0 2.5,0 0,2.50 m,-0.8" riferimento=0 titolo="Huile au-dessus de l’eau. Le plan de charge hydrostatique pour l’eau se trouve sous la surface libre de l’huile"}
:::

## Équilibre relatif d’un liquide en mouvement<span id="liquides-en-mouvement-de-corps-solide"></span>

Un liquide peut être au repos par rapport à son contenant même lorsque celui-ci se déplace. Les forces d’inertie agissent alors en plus de la gravité, et l’équation différentielle de l’hydrostatique s’applique sans modification.

::::teorema{#traslazione-rigida titolo="Liquide en translation d’ensemble"}
Considérer un conteneur qui se traduit par une accélération horizontale constante $\vec{a} = (a,\,0,\,0)$ et qui tient un liquide au repos par rapport à lui. Les surfaces de pression constante sont des plans parallèles inclinés à angle
$$
\tan\theta = \frac{a}{g}
$$
à l’horizontale. Le niveau est inférieur dans la direction de l’accélération, et la pression est
$$
p = p_0 - \rho\,a\,(x - x_0) - \gamma\,(z - z_0) ,
$$
où $p_0$ est la pression au point $(x_0,\,z_0)$. La surface libre est l’un de ces plans. Dans un réservoir accélérant, il tombe vers l’avant et monte vers l’arrière, avec une différence de niveau égale à $\tan\theta$ fois la longueur du réservoir.

::schema{acqua="0,0 4,0 4,0.8 0,1.6" solidi="-0.3,-0.3 4.3,-0.3 4.3,0 -0.3,0;-0.3,0 0,0 0,2 -0.3,2;4,0 4.3,0 4.3,2 4,2" linee="0,1.6 4,0.8" tratteggi="0,1.2 4,1.2" frecce="1.2,2.5,2.6,2.5,a" etichette="3.2,1.03,θ;1.6,1.65,surface libre" quote="4 0.8,4 1.6,Δz,0.95" riferimento=0 titolo="Tank en traduction de corps rigide. La surface libre est un plan avec la pente $\tan\theta = \dfrac{a}{g}$, et la droite en tirets marque le niveau au repos"}

:::dimostrazione
Écrire les équations d’équilibre dans le référentiel fixé au réservoir, où le liquide est au repos et la force d’inertie doit être incluse dans les forces de la caisse.

Pour un observateur se déplaçant avec le conteneur, le liquide est au repos. La force corporelle par unité de masse est la somme des contributions gravitationnelles et inertielles, à savoir $\vec{f} = (-a,\,0,\,-g)$. L’équation hydrostatique donne alors
$$
\begin{cases}
\dfrac{\partial p}{\partial x} = -\rho\,a \\[6pt]
\dfrac{\partial p}{\partial z} = -\rho\,g
\end{cases}
$$
Les deux dérivées sont constants, donc l’intégration donne
$$
p = p_0 - \rho\,a\,(x - x_0) - \rho\,g\,(z - z_0) .
$$
Sur une surface de pression constante $dp = 0$, donc $a\,dx + g\,dz = 0$, ou
$$
\frac{dz}{dx} = -\frac{a}{g} .
$$
Ce rapport est constant. Les surfaces à pression constante sont donc des plans avec pente de norme $\dfrac{a}{g}$. Le signe moins signifie que l’altitude diminue à mesure que $x$ augmente, c’est-à-dire dans la direction de l’accélération.
:::
::::

:::osservazione{#rotazione-rigida titolo="Liquide en rotation de corps solide"}
Considérer un réservoir cylindrique vertical de rayon $R$ tournant à vitesse angulaire constante $\omega$, avec le liquide en rotation de corps rigide. Dans le référentiel rotatif, la force d’inertie par unité de masse est $\omega^2 r$, dirigée vers l’extérieur. L’équation hydrostatique donne ensuite $\dfrac{\partial p}{\partial r} = \rho\,\omega^2 r$ et $\dfrac{\partial p}{\partial z} = -\gamma$, qui s’intègrent à
$$
p = p_0 + \rho\,\frac{\omega^2 r^2}{2} - \gamma\,(z - z_0) .
$$
Les surfaces de pression constante sont donc des paraboloïdes de révolution,
$$
z = z_v + \frac{\omega^2 r^2}{2 g} ,
$$
où $z_v$ est l’élévation du sommet sur l’axe. La surface libre est un tel paraboloide, de sorte que le niveau à la jante dépasse celui sur l’axe par $\dfrac{\omega^2 R^2}{2 g}$. Le volume de liquide est inchangé, et la valeur moyenne de $r^2$ sur un disque de rayon $R$ est
$$
\frac{1}{\pi R^2}\int_0^R r^2\,2\pi r\,dr = \frac{R^2}{2} ,
$$
Ainsi, l’élévation moyenne de la surface libre est égale au niveau au repos. Le sommet tombe de $\dfrac{\omega^2 R^2}{4 g}$ en dessous du niveau au repos, et la jante augmente de la même quantité.

::schema{acqua="-1,0 1,0 1,0.8 0.8,0.62 0.6,0.48 0.4,0.38 0.2,0.32 0,0.3 -0.2,0.32 -0.4,0.38 -0.6,0.48 -0.8,0.62 -1,0.8" solidi="-1.12,-0.12 1.12,-0.12 1.12,0 -1.12,0;-1.12,0 -1,0 -1,1.05 -1.12,1.05;1,0 1.12,0 1.12,1.05 1,1.05" tratteggi="-1.3,0.55 1.3,0.55" frecce="0,1.75,0.55,1.75,ω" etichette="0,1.3,niveau au repos" quote="1.3 0.3,1.3 0.8,Δz,0.3" riferimento=0 titolo="En rotation rigide du corps, la surface libre est un paraboloide. Le bord monte de $\dfrac{\omega^2 R^2}{4g}$, et le sommet tombe de la même quantité"}
:::
