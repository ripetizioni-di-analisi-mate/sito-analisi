---
titolo: "Cinématique des fluides, débit et équation de continuité"
sommario: "Décrire un champ de vitesses, tracer les lignes de courant et délimiter les tubes de courant. Calculer le débit et la vitesse moyenne et appliquer l’équation de continuité dans un tube de courant ou à une jonction. Étudier les coefficients de correction, le nombre de Reynolds et la forme locale de l’équation de continuité."
---

## Champ des vitesses

En statique des fluides, le liquide est au repos et la pression ne dépend que de l’altitude. Dans un fluide en mouvement, la vitesse varie d’un point à l’autre et, en général, au cours du temps. La cinématique décrit ces variations sans faire intervenir les forces qui les produisent.

:::definizione{#campo-di-velocita titolo="Champ des vitesses"}
Considérons un fluide en mouvement dans une région de l’espace. Le **champ des vitesses** attribue à chaque point $P = (x, y, z)$ de la région et à chaque instant $t$ la vitesse de la particule du fluide occupant ce point à cet instant :
$$
\vec{v}(x, y, z, t) = v_x\,\hat{i} + v_y\,\hat{j} + v_z\,\hat{k} .
$$
Cette description est **Eulérien** car elle fixe des points dans l’espace et observe le fluide qui passe à travers eux. La description *Lagrangien* suit les particules individuelles au fil du temps. La première description est utilisée pour les produits hydrauliques, car les quantités mesurées ou spécifiées dans la conception, telles que le débit, la pression et la charge, se réfèrent à des sections fixes d’un tuyau ou d’un canal. Dans un tuyau droit à débit constant, la vitesse à un point fixe ne change pas avec le temps et dépend uniquement de cette distance de l’axe.
:::

:::definizione{#traiettoria-e-linea-di-corrente titolo="Trajectoires et lignes de courant"}
La **trajectoire** d’une particule est la courbe qu’elle décrit au cours du temps. Elle s’obtient en résolvant le problème à condition initiale
$$
\frac{d\vec{x}}{dt} = \vec{v}(\vec{x}, t), \qquad \vec{x}(t_0) = \vec{x}_0 .
$$
Une **ligne de courant** à l’instant $t$ est une courbe tangente en tout point au vecteur vitesse à cet instant. Dans un écoulement plan, la condition de tangence s’écrit
$$
\frac{dx}{v_x} = \frac{dy}{v_y} ,
$$
soit $\dfrac{dy}{dx} = \dfrac{v_y}{v_x}$. Il s’agit d’une équation différentielle du premier ordre en $y(x)$, où $t$ est un paramètre fixé. Une trajectoire suit une particule sur un intervalle de temps. Une ligne de courant décrit le champ à un instant donné. On peut visualiser les lignes de courant en dispersant des particules flottantes dans le fluide et en les photographiant avec un temps de pose court. Chaque particule laisse une courte stries dans sa direction de vitesse. La teinture injectée à un point fixe ne trace la même courbe que lorsque l’écoulement est permanent.
:::

:::esempio{titolo="Lignes de courant d’un champ de vitesses donné"}
Considérer le champ de vitesse du plan $\vec{v} = (k\,x,\,-k\,y)$ avec $k = 0.5\,\mathrm{s^{-1}}$ et les coordonnées en mètres. Les lignes de courant satisfont
$$
\frac{dy}{dx} = \frac{-k\,y}{k\,x} = -\frac{y}{x} ,
$$
qui est séparable. Ainsi $\dfrac{dy}{y} = -\dfrac{dx}{x}$, et l’intégration donne $\ln|y| = -\ln|x| + c$. Les lignes de courant sont donc l’hyperboles $x\,y = \mathrm{constante}$. À $(2;\,1)$, les composants de vitesse sont $1.00\,\mathrm{m/s}$ et $-0.50\,\mathrm{m/s}$, donnant une norme $1.12\,\mathrm{m/s}$. La ligne de courant par ce point est $x\,y = 2$.
:::

## Écoulements permanents, non permanents et uniformes

Les deux classifications suivantes distinguent la variation avec le temps de la variation le long du flux. Les deux sont utilisés dans les sujets suivants.

:::definizione{#moto-permanente titolo="Écoulements permanents et non permanents"}
Un écoulement est **permanent**, ou stationnaire, lorsque la vitesse et la pression en chaque point fixe sont indépendantes du temps.
$$
\frac{\partial \vec{v}}{\partial t} = \vec{0} .
$$
Dans le cas contraire, l’écoulement est **non permanent**. En débit constant, une particule peut changer de vitesse en se déplaçant parce que la vitesse dépend de la position. Les mesures à une section transversale fixe restent constantes au fil du temps. Le débit dans un tuyau fourni par un réservoir à charge constante est stable. Un réservoir d’évacuation, la fonctionnement d’une vanne de vanne et une onde de crue qui passe sont des exemples d’écoulement instable. La plupart des calculs de canalisations et de canaux supposent un débit constant. Cette hypothèse doit donc être exprimée pour chaque problème.
:::

:::osservazione{#traiettorie-nel-permanente titolo="Trajectoires et lignes de courant en régime permanent"}
En écoulement permanent, le champ $\vec{v}$ est indépendant de $t$, de sorte que ses lignes de courant sont les mêmes à chaque instant. La vitesse d’une particule initialement située sur une ligne de courant est tangente à cette ligne. Sa vitesse reste tangente en se déplaçant, de sorte que la trajectoire suit la ligne de courant. Dans un écoulement instable, les deux familles de courbes diffèrent généralement parce que la ligne de courant change de forme pendant que la particule bouge.
:::

:::definizione{#moto-uniforme titolo="Écoulements uniformes et non uniformes"}
Choisir une coordonnée $s$ le long du flux. Le débit est de **uniforme** si la vitesse ne varie pas avec $s$ :
$$
\frac{\partial \vec{v}}{\partial s} = \vec{0} ,
$$
c’est-à-dire si toutes les sections transversales ont la même forme, la même surface et la même distribution de vitesse. Dans le cas contraire, l’écoulement est **non uniforme**. Dans un tuyau cylindrique à diamètre constant, loin de l’entrée et des virages, un débit constant est également uniforme et les lignes de courant sont droites et parallèles à l’axe. Dans un chenal à coupe et pente constantes, un écoulement uniforme a une profondeur constante le long du chenal, comme on l’a vu dans le chapitre sur l’écoulement à surface libre.
:::

## Tubes de courant et écoulements unidimensionnels

:::definizione{#tubo-di-flusso titolo="Tube de courant"}
Soit $\ell$ une courbe fermée dans le fluide, transversale aux lignes de courant. Les lignes de courant passant par les points de $\ell$ forment une surface appelée **surface latérale**. La région fluide qu’elle renferme est un **tube de courant**. La vitesse est tangente partout à la surface latérale. Son composant normal est zéro, donc aucun fluide ne traverse la surface. Un tube de courant se comporte ainsi comme un conduit avec des parois imperméables. Tout fluide entrant dans une extrémité part par l’autre. Cette propriété est utilisée pour calculer l’équation de continuité. Un tuyau sous pression est un tube à écoulement dont la surface latérale est la paroi du tuyau.

::schema{acqua="0,0.5 2,0.7 4,1.1 6,1.5 6,3.1 4,2.9 2,2.6 0,2.4" tratteggi="0,0.5 0,2.4;6,1.5 6,3.1" linee="0,1.1 2,1.3 4,1.7 6,2.1;0,1.8 2,2.0 4,2.3 6,2.6" frecce="0.2,1.2,1.4,1.3,v_1;5.0,2.4,6.3,2.5,v_2" etichette="-0.7,1.45,A_1;6.8,1.25,A_2" riferimento=0 titolo="Streamtube entre les sections transversales des aires $A_1$ et $A_2$. Aucun fluide ne traverse la surface latérale formée par des lignes de courant"}
:::

:::definizione{#corrente-lineare titolo="Écoulement unidimensionnel et section droite"}
Le débit est appelé **unidimensionnel**, ou progressivement varié, lorsque les lignes de courant sont droites et parallèles ou divergent seulement légèrement et ont un grand rayon de courbure. Une surface plane perpendiculaire aux lignes de courant est appelée **section droite**. Dans un tuyau circulaire, il s’agit d’un cercle de diamètre $D$. Dans un canal, c’est la section transversale mouillée. Dans l’accélération du débit unidimensionnelle normale aux lignes de courant est négligeable. La pression à travers une section varie donc hydrostatiquement avec l’élévation, tout comme elle le fait dans un fluide au repos. Par conséquent, la charge piézométrique $h = z + \dfrac{p}{\gamma}$ est constante dans la section et l’équation de Bernoulli, peut être appliquée au débit, comme discuté dans le chapitre correspondant. Lorsque la courbe de ligne de courant est brusque, comme dans un coude ou juste en aval d’un orifice, le débit n’est pas unidimensionnel et la distribution de la pression à travers la section n’est pas hydrostatique.

::schema{nodi="A,0,0,-;B,7,0,-" condotte="A-B,1.0" tratteggi="3.5,-0.5 3.5,0.5" frecce="1.0,0,2.2,0,v" etichette="3.5,0.82,A" riferimento=0 titolo="Écoulement unidimensionnel dans un tuyau cylindrique. La section transversale de l’aire $A$ est perpendiculaire aux lignes de courant"}
:::

## Débit et vitesse moyenne

:::richiamo{titolo="Flux d’un champ de vecteurs à travers une surface"}
Soit $A$ soit une surface lisse orientée par l’unité normale $\hat{n}$, et que $\vec{v}$ soit un champ vecteur continu sur $A$. Le flux de $\vec{v}$ à $A$ est
$$
\Phi = \int_A \vec{v} \cdot \hat{n}\,dA .
$$
Voir le chapitre 2 de l’analyse mathématique sur les surfaces, le flux et les théorèmes Gauss et Stokes.
:::

:::definizione{#portata titolo="Débit volumique"}
Soit $A$ une surface traversée par le fluide. Soit $\hat{n}$ soit l’unité normale à $A$ pointant dans le sens du débit. Le **débit** volumétrique est le volume de fluide traversant $A$ par unité de temps, ou équivalent au flux de vitesse passant par $A$ :
$$
Q = \int_A \vec{v} \cdot \hat{n}\,dA ,
$$
mesurée en $\mathrm{m^3/s}$. Les petits débits sont exprimés en litres par seconde, avec $1\,\mathrm{L/s} = 10^{-3}\,\mathrm{m^3/s}$. Si $A$ est une section transversale d’un écoulement unidimensionnel, la vitesse est normale à chaque point, donc $\vec{v} \cdot \hat{n} = v$ et
$$
Q = \int_A v\,dA .
$$
Le produit $v\,dA$ est l’élément de croisement de volume $dA$ en une seconde. Les particules commençant à $dA$ voyagent à une distance $v$ dans ce temps, balayant un cylindre avec la base $dA$ et la hauteur $v$. Le débit est une quantité de conception pour les travaux hydrauliques car elle détermine les dimensions requises des tuyaux et des canaux.
:::

:::definizione{#portata-massica titolo="Débit massique"}
Le **débit massique** est la masse de fluide traversant la surface $A$ par unité de temps :
$$
Q_m = \int_A \rho\,\vec{v} \cdot \hat{n}\,dA ,
$$
mesurée en $\mathrm{kg/s}$. Si la masse volumique est uniforme sur la section, $Q_m = \rho\,Q$. Pour l’eau avec $\rho = 1000\,\mathrm{kg/m^3}$, un débit de $45\,\mathrm{L/s}$ correspond à un débit massique de $45\,\mathrm{kg/s}$. Le débit massique entre dans le bilan massique des fluides compressibles et le calcul des forces exercées par les fluides qui coulent sur les parois dans le chapitre sur l’équation intégrale de la quantité de mouvement.
:::

:::definizione{#velocita-media titolo="Vitesse moyenne"}
Dans une section de l’aire $A$, la **vitesse moyenne** est le rapport
$$
v = \frac{Q}{A} = \frac{1}{A}\int_A v\,dA .
$$
C’est la vitesse uniforme qui donnerait la même débit sur toute la section. Dans les calculs de canalisation et de canal, $v$ indique toujours cette vitesse moyenne. Lorsque les deux vitesses se produisent ensemble, $u$ indique la vitesse de pointe. Connaissant le débit, $Q = A\,v$ donne la vitesse ou l’aire de section nécessaire pour faire passer ce débit à une vitesse donnée. Pour $Q = 120\,\mathrm{L/s}$ à une vitesse de $1.50\,\mathrm{m/s}$, la surface doit être $A = 0.0800\,\mathrm{m^2}$, ce qui nécessite un diamètre d’au moins $0.319\,\mathrm{m}$.
:::

:::attenzione
La relation $Q = A\,v$ tient pour une section normale aux lignes de courant. La même débit passe par une section oblique parce que le liquide entrant dans la section normale sort par la section oblique. Cependant, le fait de multiplier l’aire oblique par l’valeur absolue de la vitesse surestime le débit. Dans un tuyau de diamètre $200\,\mathrm{mm}$ avec vitesse moyenne $1.43\,\mathrm{m/s}$, le débit est $0.0450\,\mathrm{m^3/s}$. Une section inclinée à $30^\circ$ à la section normale a la surface $\dfrac{0.0314}{\cos 30^\circ} = 0.0363\,\mathrm{m^2}$, et le multiplier par la vitesse donne $0.0519\,\mathrm{m^3/s}$. Le flux à travers la section est toujours $0.0450\,\mathrm{m^3/s}$ parce que la vitesse fait un angle $30^\circ$ avec sa normale et le produit scalaire introduit le facteur $\cos 30^\circ$.

::schema{nodi="A,0,0,-;B,7,0,-" condotte="A-B,1.0" tratteggi="2.6,-0.5 2.6,0.5;5.18,-0.5 4.6,0.5" frecce="1.0,0,2.0,0,v" etichette="2.6,0.82,A;5.0,0.82,A′" riferimento=0 titolo="Le même débit passe par la section normale de l’aire $A$ et la section oblique de l’aire $A'$"}
:::

## Équation de continuité

::::teorema{#equazione-di-continuita titolo="Équation de continuité dans un tube de courant"}
Considérer un écoulement permanent d’un fluide incompressible dans un tube de courant. Soient $A_1$ et $A_2$ soient les aires de deux sections transversales avec les vitesses moyennes $v_1$ et $v_2$. Les débits dans les deux sections sont égaux.
$$
Q = A_1 v_1 = A_2 v_2 .
$$
Les vitesses moyennes sont donc inversement proportionnelles aux aires. La vitesse augmente dans une contraction et diminue dans une expansion. Pour un tuyau circulaire avec $A = \dfrac{\pi D^2}{4}$,
$$
\frac{v_2}{v_1} = \frac{A_1}{A_2} = \left(\frac{D_1}{D_2}\right)^{\!2} ,
$$
Donc, réduire de moitié le diamètre quadruple la vitesse moyenne. Pour un tuyau de diamètre $300\,\mathrm{mm}$ avec une vitesse moyenne $0.700\,\mathrm{m/s}$, le débit est $0.0495\,\mathrm{m^3/s}$. Dans la section avec le diamètre $150\,\mathrm{mm}$, la vitesse moyenne devient $2.80\,\mathrm{m/s}$.

:::dimostrazione
Comparer les volumes entrant et sortant de la région entre les deux sections transversales pendant $dt$. Le volume de cette région est constant.

Prendre comme volume de contrôle la région $V$ limitée par la surface latérale du tube de courant et ses deux sections d’extrémité. Pendant $dt$, la section de passage en volume $1$ est $A_1 v_1\,dt$ parce que les particules de cette section voyagent à une distance $v_1\,dt$. De même, le volume qui quitte la section $2$ est $A_2 v_2\,dt$. Aucun fluide ne traverse la surface latérale, car la vitesse est tangente à lui à chaque point.

Le liquide est incompressible, donc la masse volumique est constante et la masse en $V$ est proportionnelle au volume du fluide en $V$. Ce volume est celui de $V$ lui-même et est fixé dans le temps. L’écoulement est permanent, de sorte que la masse en $V$ est indépendante du temps. Les volumes entrant et sortant pendant le même intervalle $dt$ sont donc égaux :
$$
A_1 v_1\,dt = A_2 v_2\,dt ,
$$
La division par $dt$ donne $A_1 v_1 = A_2 v_2$. Les deux sections croisées étaient arbitraires, donc le débit est la même dans chaque section du tube de courant.
:::
::::

:::esempio{titolo="Écoulement dans un rétrécissement de conduite"}
Un tuyau transportant $Q = 80\,\mathrm{L/s}$ a un diamètre $300\,\mathrm{mm}$ et se termine dans une buse d’où sort l’eau à la vitesse $8.00\,\mathrm{m/s}$. La vitesse moyenne dans le tuyau est de
$$
v_1 = \frac{Q}{A_1} = \frac{0.0800}{0.0707}\,\mathrm{m/s} = 1.13\,\mathrm{m/s} ,
$$
alors que la surface de sortie est $A_2 = \dfrac{Q}{v_2} = \dfrac{0.0800}{8.00} = 0.0100\,\mathrm{m^2}$, ce qui correspond à un diamètre de $0.113\,\mathrm{m}$. Le débit est $80\,\mathrm{L/s}$ aux deux sections, tandis que la vitesse moyenne augmente sept fois.

::schema{nodi="A,0,0,-;B,3,0,-;C,3.8,0,-;D,7,0,-" condotte="A-B,1.2,D_1;C-D,0.6,D_2" linee="3,0.6 3.8,0.3;3,-0.6 3.8,-0.3" frecce="1.7,0,2.9,0,v_1;4.9,0,6.1,0,v_2" tratteggi="0.6,-0.65 0.6,0.65;6.6,-0.35 6.6,0.35" etichette="0.6,0.92,1;6.6,0.62,2" riferimento=0 titolo="À une contraction, le débit est le même aux sections $1$ et $2$, donc $A_1 v_1 = A_2 v_2$"}
:::

::::teorema{#continuita-piu-rami titolo="Continuité à une jonction"}
Considérer une jonction à laquelle se rencontrent plusieurs tubes de ruisseaux. Le liquide est incompressible, l’écoulement est permanent et aucun fluide ne s’accumule à la jonction. La somme des entrées correspond donc à la somme des sorties :
$$
\sum_i Q_{i,\,\mathrm{in}} = \sum_j Q_{j,\,\mathrm{sortie}} .
$$
La prise en compte des entrées comme positives et des sorties comme négatives donne $\sum_k Q_k = 0$. Cette équation de jonction et les équations pour les pertes de charge autour des boucles sont les deux ensembles d’équations utilisées pour résoudre les réseaux de tuyaux, comme discuté dans le chapitre sur les systèmes de tuyaux. Si une jonction reçoit $120\,\mathrm{L/s}$ et envoie $70\,\mathrm{L/s}$ dans une branche, l’autre branche porte $50\,\mathrm{L/s}$.

::schema{nomi=0 nodi="N,0,0;A,-3.2,0;B,3,1.7;C,3,-1.7" condotte="A-N,0.7,D_1;N-B,0.5,D_2;N-C,0.45,D_3" frecce="-2.8,0,-1.6,0,Q_1;2.0,1.13,2.9,1.64,Q_2;2.0,-1.13,2.9,-1.64,Q_3" riferimento=0 titolo="Junction avec une entrée et deux sorties, donnant $Q_1 = Q_2 + Q_3$"}

:::dimostrazione
Choisir un volume de commande $V$ qui entoure la jonction et coupe chaque branche à une section transversale. Pendant $dt$, le volume entrant dans $V$ par les entrées est $\sum_i A_i v_i\,dt$ et le volume sortant par les sorties est $\sum_j A_j v_j\,dt$. Aucun fluide ne traverse les murs. Pour un écoulement incompressible constant, le volume de liquide dans $V$ est indépendant du temps. Ainsi, les volumes entrants et sortants sont égaux. La division par $dt$ et l’utilisation de $Q = A\,v$ donnent l’égalité des sommes des débits.
:::
::::

:::osservazione{#continuita-comprimibile titolo="Écoulement compressible"}
Si la masse volumique varie d’une section à l’autre, utiliser un bilan massique au lieu d’un bilan volumétrique. Dans un tube de courant stable, c’est le débit massique qui est conservé :
$$
Q_m = \rho_1 A_1 v_1 = \rho_2 A_2 v_2 .
$$
Le débit volumétrique $Q = A\,v$ varie d’une section à l’autre, car le même kilogramme de fluide occupe des volumes différents à des masses volumiques différentes. Dans un conduit d’air dont le diamètre passe de $300\,\mathrm{mm}$ à $250\,\mathrm{mm}$, avec $\rho_1 = 1.20\,\mathrm{kg/m^3}$, $v_1 = 12.0\,\mathrm{m/s}$ et $\rho_2 = 1.60\,\mathrm{kg/m^3}$, le débit massique est de $1.02\,\mathrm{kg/s}$ et la vitesse dans la deuxième section est de $13.0\,\mathrm{m/s}$. La masse volumique de l’eau est traitée comme constante dans les calculs hydrauliques, de sorte que la forme volumétrique est utilisée. Utiliser la forme massique pour les gaz et les liquides soumis à de fortes variations de température.
:::

## Distribution des vitesses et coefficients de correction

La vitesse moyenne caractérise une section par un nombre. Les expressions pour l’énergie et la quantité de mouvement dépendent du cube et du carré de la vitesse locale. Leurs moyennes transversales dépassent le cube et le carré de la vitesse moyenne pour un profil non uniforme.

:::osservazione{#distribuzione-della-velocita titolo="Distribution des vitesses dans une section"}
À cause de la viscosité, le fluide adhère aux murs. La vitesse est nulle à la paroi et maximale sur l’axe d’une conduite ou près de la surface libre d’un canal. Pour l’écoulement laminaire dans un tuyau circulaire, le profil de vitesse est parabolique, avec son maximum sur l’axe. Dans le mélange transversal en écoulement turbulent produit un profil beaucoup plus plat. La vitesse se modifie fortement dans une couche mince près de la paroi et est presque uniforme dans le noyau. Un profil couramment utilisé est $u = u_{\max}\left(1 - \dfrac{r}{r_0}\right)^{\frac{1}{n}}$, où $r_0$ est le rayon du tuyau et $n$ se situe entre $6$ et $10$. Les deux profils peuvent être mesurés en laboratoire avec des tubes Pitot ou des anémomètres. Seul le profil laminaire est obtenu théoriquement dans le chapitre sur la perte de charge.

::grafico{f="1-x^2;(1-abs(x))^(1/7)" xmin=-1 xmax=1 ymin=0 ymax=1.2 nomi="r/r₀,u/uₘₐₓ" titolo="Distribution de la vitesse dans un tuyau circulaire. Le profil laminaire est parabolique (trait plein) et le profil turbulent est plus plat (droite déchiquetée)"}
:::

:::definizione{#coefficienti-di-ragguaglio titolo="Coefficients de correction"}
Soit $u$ soit la vitesse locale en un point dans une section transversale de l’aire $A$, et que $v = \dfrac{Q}{A}$ soit la vitesse moyenne. Les deux **coefficients de correction** sont les nombres
$$
\alpha = \frac{1}{A\,v^3}\int_A u^3\,dA ,
\qquad
\beta = \frac{1}{A\,v^2}\int_A u^2\,dA .
$$
La première entre dans la charge cinétique $\alpha\,\dfrac{v^2}{2g}$ et corrige l’énergie cinétique calculée à partir de la vitesse moyenne. La seconde entre le flux de la quantité de mouvement dans la section, qui est $\beta\,\rho\,Q\,v$. Les deux valeurs $1$ égales pour une distribution uniforme de vitesse et les deux dépassent $1$ autrement, par l’inégalité entre la moyenne d’une puissance et la puissance de la moyenne. L’application de la même inégalité aux moyens des ordres $2$ et $3$ donne $\alpha > \beta > 1$ pour chaque profil de vitesse non uniforme. Les facteurs permettent d’écrire l’équation de Bernoulli et l’équation intégrale de la quantité de mouvement pour un écoulement réel dont la vitesse varie d’un tronçon à l’autre.
:::

:::esempio{titolo="Profil parabolique des vitesses en régime laminaire"}
Dans un écoulement laminaire dans un tuyau circulaire de rayon $r_0$, la vitesse à la distance $r$ de l’axe est $u = u_{\max}\left(1 - \dfrac{r^2}{r_0^2}\right)$. En utilisant l’élément $dA = 2\pi r\,dr$ de l’aire annulaire, le débit est
$$
Q = \int_0^{r_0} u_{\max}\left(1 - \frac{r^2}{r_0^2}\right) 2\pi r\,dr = 2\pi u_{\max}\left[\frac{r^2}{2} - \frac{r^4}{4 r_0^2}\right]_0^{r_0} = \frac{\pi r_0^2 u_{\max}}{2} ,
$$
donc la vitesse moyenne est $v = \dfrac{Q}{\pi r_0^2} = \dfrac{u_{\max}}{2}$. Les mêmes intégrales donnent
$$
\alpha = 2 , \qquad \beta = \frac{4}{3} ,
$$
Ces valeurs s’appliquent à tous les débits laminaires dans les tuyaux circulaires, car ils ne dépendent ni de $r_0$ ni de $u_{\max}$.
:::

:::osservazione{#valori-dei-coefficienti titolo="Coefficients de correction pour les écoulements réels"}
Les mesures dans les tuyaux turbulents placent $\alpha$ entre $1.03$ et $1.10$, et $\beta$ entre $1.02$ et $1.05$. Le profil de vitesse plat est proche de l’uniformité. Dans les canaux avec un profil irrégulier $\alpha$ peut atteindre $1.3$. En conséquence, les calculs de tuyaux sous pression prennent $\alpha = \beta = 1$. Cette convention est utilisée tout au long du cours, sauf si un problème en dispose autrement. L’écoulement laminaire, avec $\alpha = 2$, est le seul cas où l’approximation produit une grande erreur. Il se produit dans les huiles et les tuyaux de petit diamètre.
:::

## Régimes laminaire et turbulent

:::osservazione{#esperienza-di-reynolds titolo="Expérience de Reynolds"}
Dans Reynolds, une cuve à charge constante fournit un tube horizontal en verre. Une aiguille injecte un filament fin de colorant à l’entrée. Une soupape de sortie régule le débit. À faible débit, le filament de teinture reste étroit et droit dans tout le tube. Les particules suivent des chemins parallèles à l’axe et les couches fluides se glissent sans se mélanger. Le flux est **laminaire**. Lorsque le débit dépasse une certaine valeur, le filament commence à osciller et se disperse rapidement dans toute la section. Les fluctuations irrégulières dans les trois directions sont superposées à la vitesse moyenne. C’est le flux **turbulent**. Le changement de régime se produit à la même valeur d’une combinaison sans dimension de vitesse, de diamètre et de viscosité, quel que soit le fluide et le tube utilisés.

::schema{acqua="0,0.6 3,0.6 3,3.4 0,3.4" solidi="-0.25,0.35 0,0.35 0,3.6 -0.25,3.6;-0.25,0.35 3.25,0.35 3.25,0.6 -0.25,0.6;3,1.75 3.25,1.75 3.25,3.6 3,3.6;3,0.6 3.25,0.6 3.25,1.25 3,1.25" pelo="0,3,3.4" nodi="A,3,1.5,-;B,9,1.5,-" condotte="A-B,0.5" linee="1.2,4.1 1.2,1.56 9,1.56" frecce="6.3,1.36,7.6,1.36,v" etichette="1.2,4.45,colorant;6.2,2.3,filet de colorant" riferimento=0 titolo="Appareils Reynolds. Dans l’écoulement laminaire, le filament de teinture reste droit dans tout le tube."}
:::

:::definizione{#numero-di-reynolds titolo="Nombre de Reynolds"}
Considérer un tuyau circulaire de diamètre $D$ transportant du fluide de viscosité cinématique $\nu$ à la vitesse moyenne $v$. Le **Nombre de Reynolds** est le rapport sans dimension
$$
Re = \frac{v\,D}{\nu} .
$$
Elle mesure l’importance relative des forces inertielles et visqueuses. La viscosité gouverne à de petites valeurs, tandis que l’inertie prédomine à de grandes valeurs. Comme $v = \dfrac{4Q}{\pi D^2}$, le nombre de Reynolds peut également être calculé directement à partir du débit :
$$
Re = \frac{4\,Q}{\pi\,D\,\nu} .
$$
Pour l’eau à $20\,^\circ\mathrm{C}$ avec $\nu = 10^{-6}\,\mathrm{m^2/s}$, un tuyau de diamètre $200\,\mathrm{mm}$ transportant $45\,\mathrm{L/s}$ a une vitesse moyenne $1.43\,\mathrm{m/s}$ et $Re = 2.86 \cdot 10^5$.
:::

:::osservazione{#valori-critici titolo="Valeurs critiques du nombre de Reynolds"}
Les mesures dans les tuyaux circulaires donnent les gammes suivantes :

- $Re < 2000$ : écoulement laminaire stable.
- $2000 < Re < 4000$ : débit transitoire, dans lequel le régime peut changer et est sensible aux perturbations et aux vibrations d’entrée.
- $Re > 4000$ : écoulement turbulent.

$2000$ est la limite inférieure au-dessus de laquelle les perturbations peuvent croître. Dans des tubes très lisses avec des entrées soigneusement conçues, les conditions laminaires ont été maintenues jusqu’à $Re$ de l’ordre $10^4$. La valeur critique dépend donc des conditions expérimentales, et les trois gammes servent de guides pratiques. Les conduites d’eau ont $Re$ entre $10^5$ et $10^6$ et fonctionnent par conséquent dans un écoulement turbulent. L’écoulement laminaire est rencontré dans les huiles, les filtres et les milieux poreux. Le régime détermine l’expression à utiliser pour la perte de charge, comme il est indiqué dans le chapitre sur la perte de charge.
:::

:::osservazione{#diametro-equivalente titolo="Sections non circulaires"}
Pour une section transversale non circulaire de l’aire $A$ et du périmètre mouillé $C$, le rayon hydraulique est $R = \dfrac{A}{C}$. Dans un tuyau circulaire complet, il est égal à $\dfrac{D}{4}$. Pour les sections non circulaires, la longueur caractéristique est donc le **diamètre hydraulique**, $D_e = 4R$, et le nombre de Reynolds devient
$$
Re = \frac{v\,D_e}{\nu} = \frac{4\,v\,R}{\nu} .
$$
Une gaine rectangulaire avec les côtés $0.600\,\mathrm{m}$ et $0.400\,\mathrm{m}$ a $A = 0.240\,\mathrm{m^2}$, $C = 2.00\,\mathrm{m}$, $R = 0.120\,\mathrm{m}$ et $D_e = 0.480\,\mathrm{m}$. Portant $200\,\mathrm{L/s}$ d’eau, il a la vitesse moyenne $0.833\,\mathrm{m/s}$ et $Re = 4.00 \cdot 10^5$. L’utilisation de $4R$ à la place du diamètre est une approximation pratique soutenue par des mesures pour des sections compactes. L’approximation est moins précise pour les sections très allongées.
:::

## Forme locale de l’équation de continuité

L’équation $A_1 v_1 = A_2 v_2$ fait référence à deux sections d’un débit. La même conservation du volume peut être indiquée comme condition sur le champ de vitesse à chaque point.

:::richiamo{titolo="Théorème de la divergence"}
Soit $V$ soit un domaine régulier en $\mathbb{R}^3$ avec la limite $\partial V$ orientée par la normale extérieure $\hat{n}$. Soit $\vec{v}$ un champ vectoriel de classe $C^1$ sur $V$. Alors
$$
\int_{\partial V} \vec{v} \cdot \hat{n}\,dA = \int_V \operatorname{div}\vec{v}\;dV ,
\qquad
\operatorname{div}\vec{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z} .
$$
Voir le chapitre 2 de l’analyse mathématique sur les surfaces, le flux et les théorèmes Gauss et Stokes.
:::

::::teorema{#continuita-locale titolo="Forme différentielle de l’équation de continuité"}
Soit $\vec{v}$ soit le champ de vitesse d’un fluide incompressible, de classe $C^1$ dans une région $\Omega$. À chaque point de $\Omega$,
$$
\operatorname{div}\vec{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z} = 0 .
$$
Cette condition tient également dans un écoulement non permanent parce que le volume d’une particule de fluide incompressible reste constant à chaque instant. Il détermine si un champ de vitesse donné peut représenter un écoulement incompressible et peut être utilisé pour trouver un composant de vitesse lorsque les autres sont connus.

:::dimostrazione
Écrire un solde de volume pour un volume de contrôle arbitraire, puis dériver une condition qui tient à chaque point.

Soit $V \subseteq \Omega$ n’importe quel domaine normal fixé dans l’espace. Comme le liquide est incompressible, le volume entrant dans $V$ par sa limite pendant tout intervalle équivaut au volume qui le quitte. Le flux net de vitesse vers l’extérieur à travers la frontière est donc nul :
$$
\int_{\partial V} \vec{v} \cdot \hat{n}\,dA = 0 .
$$
Par le théorème de divergence, la surface intégrale est égale à $\displaystyle\int_V \operatorname{div}\vec{v}\;dV$, qui doit disparaître pour chaque domaine $V$ régulier contenu dans $\Omega$. Prendre n’importe quel point $P$ dans $\Omega$ et supposer $\operatorname{div}\vec{v}(P) > 0$. La fonction $\operatorname{div}\vec{v}$ est continue parce que $\vec{v}$ est de classe $C^1$. Il y a donc une balle $B$ centrée sur $P$ sur laquelle $\operatorname{div}\vec{v} > 0$. L’intégrale de cette balle serait positive, contrairement au résultat qui vient d’être établi. Le même raisonnement exclut $\operatorname{div}\vec{v}(P) < 0$. Donc $\operatorname{div}\vec{v}(P) = 0$ à chaque point.
:::
::::

:::esempio{titolo="Vérification d’un champ de vitesses donné"}
Considérer $\vec{v} = (2k\,x\,y,\;-k\,y^2)$ avec $k = 0.100\,\mathrm{m^{-1}s^{-1}}$. Cela donne
$$
\operatorname{div}\vec{v} = \frac{\partial}{\partial x}(2k\,x\,y) + \frac{\partial}{\partial y}(-k\,y^2) = 2k\,y - 2k\,y = 0 ,
$$
donc le champ est compatible avec l’écoulement incompressible. Les lignes de courant découlent de
$$
\frac{dy}{dx} = \frac{-k\,y^2}{2k\,x\,y} = -\frac{y}{2x} ,
$$
une équation séparable avec la solution $y = \dfrac{c}{\sqrt{x}}$, donnant la famille des courbes $x\,y^2 = \mathrm{constante}$. Comme le champ est indépendant de $t$, l’écoulement est permanent et ses lignes de cheminement coïncident avec ses lignes de courant.
:::
