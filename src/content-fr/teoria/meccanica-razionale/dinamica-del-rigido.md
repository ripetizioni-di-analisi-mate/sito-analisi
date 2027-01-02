---
titolo: "Dynamique du solide et équations d’Euler"
sommario: "Établir et intégrer les équations du mouvement d’un solide autour d’un axe fixe, dans le plan ou autour d’un point fixe. Étudier le pendule pesant, les équations d’Euler, les rotations permanentes et les précessions régulières d’un gyroscope."
---

## Équations fondamentales de la dynamique d’un solide

:::richiamo{titolo="Équations fondamentales de la dynamique"}
Considérons un système matériel soumis à des forces extérieures de résultante $\vec{R}^{(e)}$ et de moment résultant $\vec{M}_O^{(e)}$ par rapport à un point fixe $O$. Alors
$$
\frac{d\vec{Q}}{dt} = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{K}_O}{dt} = \vec{M}_O^{(e)} ,
$$
où $\vec{Q} = M\,\vec{v}_G$ est la quantité de mouvement et $\vec{K}_O$ le moment cinétique. La seconde équation se maintient dans la même forme avec le pôle au centre de masse $G$, même lorsque $G$ se déplace. Voir le sujet sur la dynamique des systèmes.
:::

:::teorema{#momento-angolare-rigido titolo="Le moment cinétique et l’énergie cinétique d’un solide indéformable"}
Laisser un solide indéformable avoir la masse $M$ et la vitesse angulaire $\vec{\omega}$. Si le point $O$ du solide est fixé, alors
$$
\vec{K}_O = \mathbb{I}_O\,\vec{\omega} ,
\qquad
T = \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_O\,\vec{\omega} ;
$$
en général, le pôle étant au centre de masse,
$$
\vec{K}_G = \mathbb{I}_G\,\vec{\omega} ,
\qquad
T = \frac{1}{2}\,M\,v_G^2 + \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} .
$$
Les deux expressions découlent de la formule fondamentale de la cinématique rigide et du théorème de König, ainsi voir les sujets sur la cinématique du solide indéformable et sur la dynamique des systèmes. La tenseur d’inertie porte les moments d’inertie sur la diagonale et les produits d’inertie, avec le signe changé, hors de la diagonale,
$$
\mathbb{I}_O =
\begin{pmatrix}
I_{xx} & -I_{xy} & -I_{xz} \\
-I_{xy} & I_{yy} & -I_{yz} \\
-I_{xz} & -I_{yz} & I_{zz}
\end{pmatrix} ,
\qquad
I_{xy} = \int xy\,dm .
$$
Lorsque le référentiel de corps $\xi$, $\eta$, $\zeta$ est le principal d’inertie à $O$, le tenseur est diagonal, avec les principaux moments $A$, $B$, $C$. En dénotant par $p$, $q$, $r$ les composants de $\vec{\omega}$ dans ce référentiel, les deux formules deviennent $\vec{K}_O = A\,p\,\hat{e}_\xi + B\,q\,\hat{e}_\eta + C\,r\,\hat{e}_\zeta$ et $T = \dfrac{1}{2}\big( A\,p^2 + B\,q^2 + C\,r^2 \big)$, et c’est sous cette forme qu’elles sont utilisées dans tout le sujet.
:::

:::osservazione{#incognite-del-moto titolo="Équations et inconnues dans le mouvement d’un solide indéformable"}
Un solide indéformable libre a six degrés de liberté, et les deux équations fondamentales donnent six équations scalaires, donc le mouvement est déterminé par les forces appliquées et par les données initiales. Lorsque le corps est contraint, les degrés de liberté tombent à $n$ et les réactions de liaison, qui sont inconnues, apparaissent parmi les forces extérieures. Dans le cas de l’axe fixe ($n = 1$), du mouvement plan ($n \le 3$) et du point fixe ($n = 3$) on sélectionne les composantes des équations fondamentales qui contiennent les coordonnées de Lagrange seules, on intègre le mouvement et on obtient ensuite les réactions des équations restantes.
:::

## Le solide en rotation autour d’un axe fixe

:::definizione{#asse-fisso titolo="Solide à axe fixe"}
Un solide indéformable a un **Axe fixe** quand deux points distincts $O$ et $A$ de celui-ci restent au repos ; puis toute la droite $a$ à travers $O$ et $A$ reste au repos, les points du corps décrivent des cercles dont les centres sont sur l’axe et le système a un degré de liberté. On prend l’axe $z$ coïncidant avec $a$ et indique par $\vartheta$ l’angle de rotation, mesuré dans le sens antihoraire autour de $\hat{k}$, de sorte que $\vec{\omega} = \dot{\vartheta}\,\hat{k}$. Le moment d’inertie par rapport à l’axe est indiqué par $I_a = I_{zz}$ et est constant dans le temps, puisque l’axe est fixé dans le solide aussi. Une roue volante, une poulie à axe horizontal et une porte sur ses articulations sont des solides indéformables à axe fixe.
:::

::::teorema{#equazione-asse-fisso titolo="Équation du mouvement autour d’un axe fixe"}
Que le solide rigide ait un axe fixe $a$, soit maintenue par des liaisons idéales, et que $M_a^{(e)}$ soit le moment axial par rapport à $a$ des forces appliquées seule. Alors
$$
I_a\,\ddot{\vartheta} = M_a^{(e)} .
$$
L’équation contient le $\vartheta$ unique inconnu, et détermine donc le mouvement sans connaître les réactions de l’axe ; la même équation décrit une particule de masse $I_a$ se déplaçant sur une droite sous la force $M_a^{(e)}$. Pour un volant freiné par un couple constant $-\mathcal{M}$ on obtient $\ddot{\vartheta} = -\dfrac{\mathcal{M}}{I_a}$, donc la vitesse angulaire diminue linéairement dans le temps et le volant s’arrête après $\dfrac{I_a\,\omega_0}{\mathcal{M}}$ secondes.

::struttura{poligoni="0,0 1.9,-1.1 1.5,-3 -0.7,-2.7 -1.1,-1" nodi="O,0,0" vincoli="O,cerniera,90" punti="0.45,-1.85,G,centre de masse" tratteggi="0,0 0,-3.3" forze="0.45 -1.85,0,-1,Mg" quote="O,0.45 -1.85,d,-0.4" etichette="0.33,-1.15,ϑ" coppie="-0.75 -0.35,1,ω" titolo="Solide indéformable avec axe fixe perpendiculaire à la page : un degré de liberté, l’angle $\vartheta$ et le centre de masse à la distance $d$ de l’axe"}

:::dimostrazione
On projette la deuxième équation fondamentale avec le pôle à $O$ sur l’axe $z$. La vitesse angulaire est de $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, donc le troisième composant de $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ est de $K_{Oz} = I_{zz}\,\dot{\vartheta} = I_a\,\dot{\vartheta}$. Le moment d’inertie $I_a$ est constant, donc
$$
\frac{dK_{Oz}}{dt} = I_a\,\ddot{\vartheta} .
$$
Le moment axial des forces extérieures est la somme du moment des forces appliquées et du moment des réactions de l’axe. Les liaisons sont idéales, d’où les réactions sont orthogonales aux déplacements virtuels ; le seul déplacement virtuel est la rotation autour de $a$, donc le travail virtuel des réactions disparaît pour chaque $\delta\vartheta$ et leur moment axial par rapport à $a$ est zéro. Il reste $I_a\,\ddot{\vartheta} = M_a^{(e)}$.
:::
::::

:::osservazione{#energia-asse-fisso titolo="Intégrale première de l’énergie"}
L’énergie cinétique d’un solide indéformable avec un axe fixe est $T = \dfrac{1}{2}\,I_a\,\dot{\vartheta}^2$. Si les forces appliquées sont conservatrices, avec $U(\vartheta)$ potentiel et énergie potentielle $V = -U$, alors l’équation du mouvement donne la intégrale première
$$
\frac{1}{2}\,I_a\,\dot{\vartheta}^2 + V(\vartheta) = E ,
$$
parce que le travail des réactions d’une liaison idéale et fixe est nul. Avec le poids seul, on a $V = M g\,y_G$, et la intégrale première donne la vitesse angulaire en fonction de la hauteur du centre de masse sans intégrer l’équation différentielle. Une tige homogène de masse $m$ et de longueur $\ell$ articulée à une extrémité, libérée du repos en position horizontale, a $I_a = \dfrac{m\,\ell^2}{3}$ et abaisse son centre de masse par $\dfrac{\ell}{2}$, donc $\dfrac{1}{2}\cdot\dfrac{m\,\ell^2}{3}\,\omega^2 = \dfrac{m\,g\,\ell}{2}$ et la vitesse angulaire en position verticale est $\omega = \sqrt{\dfrac{3g}{\ell}}$.
:::

## Réactions de l’axe et équilibrage

Les réactions de l’axe sont obtenues à partir des équations fondamentales restantes, une fois le mouvement connu, et en général elles dépendent de la vitesse angulaire.

::::teorema{#reazioni-asse titolo="Réactions d’un axe fixe"}
Laisser un solide indéformable avoir l’axe fixe $z$ et être maintenu aux points $O$ et $A = O + h\,\hat{k}$ par deux liaisons idéales des réactions $\vec{\Phi}_O$ et $\vec{\Phi}_A$, et soit $\vec{R}^{(a)}$ et $\vec{M}_O^{(a)}$ le résultat et le moment des forces appliquées. Prendre le référentiel $\xi$, $\eta$, $\zeta = z$ fixé au corps avec l’origine à $O$. Ensuite, les composants transversaux de la réaction à $A$ sont obtenus à partir de
$$
\begin{cases}
-h\,\Phi_{A\eta} + M^{(a)}_{O\xi} = -I_{\xi\zeta}\,\ddot{\vartheta} + I_{\eta\zeta}\,\dot{\vartheta}^2 \\[6pt]
\phantom{-}h\,\Phi_{A\xi} + M^{(a)}_{O\eta} = -I_{\eta\zeta}\,\ddot{\vartheta} - I_{\xi\zeta}\,\dot{\vartheta}^2
\end{cases}
$$
et la réaction à $O$ de la première équation fondamentale $\vec{\Phi}_O + \vec{\Phi}_A + \vec{R}^{(a)} = M\,\vec{a}_G$, avec
$$
\vec{a}_G = \ddot{\vartheta}\,\hat{k} \wedge (G - O) - \dot{\vartheta}^2\,(G - O)_\perp ,
$$
où $(G - O)_\perp$ est la composante de $G - O$ orthogonale à l’axe. Les réactions sont donc la somme d’une partie qui dépend uniquement des forces appliquées et d’une partie proportionnelle à $\ddot{\vartheta}$ et à $\dot{\vartheta}^2$, qui disparaît pour chaque mouvement si et seulement si $(G-O)_\perp = \vec{0}$ et $I_{\xi\zeta} = I_{\eta\zeta} = 0$.

::struttura{nodi="O,0,0;A,0,4;D,1.7,3.15,-;E,-1.7,0.85,-" aste="O-A;D-E" vincoli="O,cerniera;A,cerniera,90" punti="0,2,G,centre de masse" tratteggi="0,2 0,3.7" reazioni="O,1.1,0,Φ_O;A,-1.1,0,Φ_A" etichette="0.38,2.9,α" quote="O,A,h,-0.95" titolo="Corps soudé à un arbre entre les deux roulements $O$ et $A$ : les réactions transversales dépendent de $\ddot{\vartheta}$ et de $\dot{\vartheta}^2$ à travers les produits d’inertie"}

:::dimostrazione
On projette les équations fondamentales sur le référentiel fixé au corps. De la formule fondamentale de la cinématique rigide, avec $O$ fixe, on a $\vec{v}_G = \vec{\omega} \wedge (G-O)$ et donc
$$
\vec{a}_G = \dot{\vec{\omega}} \wedge (G - O) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (G-O) \big) = \ddot{\vartheta}\,\hat{k} \wedge (G-O) - \dot{\vartheta}^2\,(G-O)_\perp ,
$$
qui donne la première équation fondamentale sous la forme de la proposition. Pour le second commence à partir de $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ avec $\vec{\omega} = \dot{\vartheta}\,\hat{e}_\zeta$, c’est-à-dire
$$
\vec{K}_O = -I_{\xi\zeta}\,\dot{\vartheta}\,\hat{e}_\xi - I_{\eta\zeta}\,\dot{\vartheta}\,\hat{e}_\eta + I_a\,\dot{\vartheta}\,\hat{e}_\zeta ,
$$
où les trois produits et les moments d’inertie sont constants, puisque le référentiel est fixé dans le corps. La dérivée d’un vecteur dans le référentiel fixe est obtenue à partir de celui du référentiel fixé par corps en ajoutant $\vec{\omega} \wedge \vec{K}_O$, donc
$$
\frac{d\vec{K}_O}{dt} = \big( -I_{\xi\zeta}\,\ddot{\vartheta} + I_{\eta\zeta}\,\dot{\vartheta}^2 \big)\,\hat{e}_\xi + \big( -I_{\eta\zeta}\,\ddot{\vartheta} - I_{\xi\zeta}\,\dot{\vartheta}^2 \big)\,\hat{e}_\eta + I_a\,\ddot{\vartheta}\,\hat{e}_\zeta .
$$
Le moment des forces externes par rapport à $O$ est $\vec{M}_O^{(a)} + (A - O) \wedge \vec{\Phi}_A$, car la réaction à $O$ a un moment zéro par rapport à $O$ ; depuis $A - O = h\,\hat{e}_\zeta$, le produit vectoriel est $h\,(-\Phi_{A\eta}\,\hat{e}_\xi + \Phi_{A\xi}\,\hat{e}_\eta)$. L’équation des composants le long de $\hat{e}_\xi$ et de $\hat{e}_\eta$ permet d’obtenir le système de l’instruction, tandis que le composant le long de $\hat{e}_\zeta$ reproduit l’équation du mouvement.
:::
::::

:::definizione{#bilanciamento titolo="Équilibrage statique et dynamique"}
Un solide indéformable avec un axe fixe est **équilibre statique** lorsque son centre de masse se trouve sur l’axe de rotation, de sorte que $\vec{a}_G = \vec{0}$ dans chaque mouvement. C’est **dynamiquement équilibré** lorsque l’axe de rotation est un axe principal d’inertie à l’un de ses points, c’est-à-dire lorsque $I_{\xi\zeta} = I_{\eta\zeta} = 0$. Lorsque les deux conditions se maintiennent, les réactions des roulements coïncident avec celles qui seraient calculées en statique, quelle que soit la vitesse angulaire, et c’est la raison pour laquelle les arbres, les roues et les rotors sont équilibrés avant d’être réglés en rotation. Une roue dont la masse est déséquilibrée $m$ à la distance $e$ de l’axe est équilibrée statiquement en ajoutant une masse $m'$ diamétralement opposée à $m'e' = m\,e$, et à la vitesse angulaire $\omega$, la masse déséquilibrée produit des réactions proportionnelles à $m\,e\,\omega^2$, qui croissent avec le carré de la vitesse de rotation.
:::

:::attenzione
L’équilibrage statique n’implique pas un équilibre dynamique. Une tige homogène de masse $m$ et de longueur $\ell$ soudée par son point médian $G$ à un arbre vertical, avec $G$ sur l’axe et la tige inclinée par $\alpha$ sur l’axe, est statiquement équilibrée, car $\vec{a}_G = \vec{0}$. Le produit de l’inertie par rapport au référentiel fixé à la carrosserie est cependant
$$
I_{\xi\zeta} = \int \xi\,\zeta\,dm = \frac{m}{\ell}\int_{-\ell/2}^{\ell/2} s^2 \sin\alpha \cos\alpha \,ds = \frac{m\,\ell^2}{24}\,\sin 2\alpha ,
$$
qui est différent de zéro pour $0 < \alpha < \dfrac{\pi}{2}$. Avec la constante $\dot{\vartheta} = \omega$ les deux paliers, à la distance $h$, exercent alors deux forces opposées de norme
$$
\frac{m\,\ell^2\,\omega^2\,\sin 2\alpha}{24\,h} ,
$$
qui tournent avec l’arbre et sont plus grands pour $\alpha = \dfrac{\pi}{4}$.
:::

## Le pendule pesant

::::teorema{#pendolo-composto titolo="Pendule pesant"}
Que la masse $M$ soit soumise à un solide indéformable et que les liaisons idéales soient maintenues à un axe horizontal fixe $a$ qui ne passe pas par le centre de masse, et que $d$ soit la distance de $G$ de l’axe et $I_a$ le moment d’inertie par rapport à $a$. En dénotant par $\vartheta$ l’angle que le plan contenant $a$ et $G$ forme avec le plan vertical, l’équation de mouvement est
$$
I_a\,\ddot{\vartheta} = -M\,g\,d\,\sin\vartheta ,
$$
qui est l’équation d’un simple pendule de longueur
$$
\ell_r = \frac{I_a}{M\,d} .
$$
Les petites oscillations autour de $\vartheta = 0$ ont une fréquence et une période angulaires
$$
\omega = \sqrt{\frac{M\,g\,d}{I_a}} ,
\qquad
\mathcal{T} = 2\pi\sqrt{\frac{I_a}{M\,g\,d}} .
$$
Le théorème sert à mesurer $g$ et à comparer des corps différents, puisque deux corps avec le même $\ell_r$ oscillent avec la même période, quelle que soit leur forme. Pour une tige homogène de longueur $\ell$ suspendue à une extrémité, elle a $I_a = \dfrac{m\,\ell^2}{3}$ et $d = \dfrac{\ell}{2}$, donc $\ell_r = \dfrac{2\ell}{3}$ et la période est celle d’un pendule simple deux tiers aussi longtemps que la tige.

:::dimostrazione
Le moment axial du poids par rapport à $a$ est calculé comme le moment du résultat $-M g\,\hat{\jmath}$ appliqué à $G$. La distance de $G$ par rapport à l’axe est $d$ et le bras du levier par rapport à l’axe est la projection horizontale de cette distance, c’est-à-dire $d\,\sin\vartheta$ ; le moment tend à ramener le corps vers $\vartheta = 0$, donc il a le signe opposé à $\vartheta$ et égale $-M g\,d\,\sin\vartheta$. La liaison est idéale, d’où l’équation de mouvement autour d’un axe fixe on obtient $I_a\,\ddot{\vartheta} = -M g\,d \sin\vartheta$. La division par $I_a$ et l’introduction de $\ell_r = \dfrac{I_a}{M d}$ a $\ddot{\vartheta} = -\dfrac{g}{\ell_r}\,\sin\vartheta$, qui est l’équation du pendule simple de la longueur $\ell_r$. Pour le petit $|\vartheta|$ on remplace $\sin\vartheta$ par $\vartheta$ et obtient l’équation de l’oscillateur harmonique $\ddot{\vartheta} + \dfrac{g}{\ell_r}\,\vartheta = 0$, de la pulsation $\sqrt{\dfrac{g}{\ell_r}} = \sqrt{\dfrac{M g d}{I_a}}$.
:::
::::

:::definizione{#lunghezza-ridotta titolo="Longueur réduite et centre d’oscillation"}
La **longueur réduite** d’un pendule pesant est $\ell_r = \dfrac{I_a}{M\,d}$, c’est-à-dire la longueur du pendule simple qui oscille avec la même période. Le point $O^*$ du rayon qui commence par l’axe, passe par $G$ et se trouve à la distance $\ell_r$ de l’axe est appelé le **centre d’oscillation**. Par le théorème Huygens-Steiner on a $I_a = I_G + M d^2$, donc, en dénotant par $\rho$ le rayon de giration autour du centre de masse dans la direction de l’axe,
$$
\ell_r = d + \frac{\rho^2}{d} > d ,
$$
donc le centre de l’oscillation se trouve toujours au-delà du centre de masse.

::struttura{poligoni="-0.95,-1.9 0.95,-1.9 0.95,-3.5 -0.95,-3.5" nodi="A,0,0;B,0,-1.9,-" aste="A-B" vincoli="A,cerniera,90" punti="0,-2.7,G,centre de masse;0,-3.8,O*,centre" tratteggi="0,0 0,-4.2" quote="A,0 -2.7,d,0.75;A,0 -3.8,ℓ_r,-1.5" titolo="Pendule pesant : le centre de masse se trouve à la distance $d$ de l’axe et le centre de l’oscillation $O^*$ à la distance $\ell_r = d + \dfrac{\rho^2}{d}$"}

:::

:::osservazione{#reversibilita titolo="Réversibilité et période minimale"}
Deux propriétés suivent de l’expression $\ell_r = d + \dfrac{\rho^2}{d}$. Suspendre le corps au centre de l’oscillation, qui prend $d' = \ell_r - d = \dfrac{\rho^2}{d}$, la nouvelle longueur réduite est
$$
\ell_r' = d' + \frac{\rho^2}{d'} = \frac{\rho^2}{d} + d = \ell_r ,
$$
d’où la période ne change pas et les deux points échangent leurs rôles ; le pendule réversible de Kater est construit sur cette propriété. En outre, $\ell_r$ est plus petit pour $d = \rho$, avec $\ell_r = 2\rho$, donc parmi tous les axes parallèles à une direction fixe, la période est plus petite lorsque la distance de $G$ par rapport à l’axe égale le rayon de giration autour du centre de masse. Pour une tige homogène $\rho^2 = \dfrac{\ell^2}{12}$, la période est donc la plus petite pour $d = \dfrac{\ell}{2\sqrt{3}}$ et égale $2\pi\sqrt{\dfrac{\ell}{g\sqrt{3}}}$.

::grafico{f="x+1/x" xmin=0 xmax=4 ymin=0 ymax=5 punti="1,2,pieno" nomi="d,ℓr" titolo="La longueur réduite $\ell_r = d + \dfrac{\rho^2}{d}$, tirée pour $\rho = 1$ : le minimum est égal à $2\rho$ et se produit pour $d = \rho$, tandis que deux distances $d$ et $d'$ avec $d\,d' = \rho^2$ donnent la même période"}

:::

## Mouvement plan d’un solide

:::teorema{#moto-rigido-piano titolo="Équations du mouvement plan d’un solide"}
Laisser un solide rigide se déplacer dans le plan $Oxy$, c’est-à-dire avec $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ et avec le centre de masse dans le plan, et soit $I_G$ le moment d’inertie par rapport à l’axe par $G$ perpendiculaire au plan. Le système a au plus trois degrés de liberté, décrits par $x_G$, $y_G$ et $\vartheta$, et les équations fondamentales réduisent aux trois équations scalaires
$$
\begin{cases}
M\,\ddot{x}_G = R_x^{(e)} \\[4pt]
M\,\ddot{y}_G = R_y^{(e)} \\[4pt]
I_G\,\ddot{\vartheta} = M_{Gz}^{(e)}
\end{cases}
$$
Le système des trois équations suffit pour déterminer le mouvement et les réactions. On élimine les réactions entre les trois équations et les équations de liaison jusqu’à ce que autant d’équations restent comme il y a des degrés de liberté, intègre le mouvement et retourne ensuite à l’informatique des réactions. Pour une tige reposant à une extrémité sur un plan horizontal lisse et libérée du repos, les forces horizontales disparaissent, d’où $\ddot{x}_G = 0$ et le centre de masse descendent le long d’une droite verticale.
:::

:::osservazione{#polo-nel-contatto titolo="Deuxième équation fondamentale avec le pôle au point de contact"}
Pour un disque qui roule sans glissement sur un guide droit, le point de contact $C$ est le centre instantané de rotation, mais ce n’est pas un point fixe, donc la seconde équation fondamentale avec le pôle $C$ doit être justifiée. Pour un pôle mobile $P$ on a $\dfrac{d\vec{K}_P}{dt} = \vec{M}_P^{(e)} - M\,\vec{v}_P \wedge \vec{v}_G$. En prenant comme $P$ le point de contact géométrique, sa vitesse est parallèle au guide et $\vec{v}_G$ est parallèle au guide, d’où la disparition du produit vectoriel ; en outre $\vec{K}_C = I_C\,\dot{\vartheta}\,\hat{k}$ avec la constante $I_C = I_G + M R^2$, parce que la distance de $G$ du contact reste égale au rayon. Pour un disque sur un guide droit on obtient donc $I_C\,\ddot{\vartheta} = M_{Cz}^{(e)}$, et le choix de ce pôle est pratique parce que la réaction du contact a un moment zéro.
:::

::::teorema{#rotolamento-su-piano-inclinato titolo="Roulement sans glissement sur un plan incliné"}
Laisser un corps de masse $m$ et rayon $R$, avec le centre de masse sur l’axe de la figure et le moment d’inertie autour du centre de masse $I_G = \beta\,m\,R^2$, rouler sans glissement sur un plan incliné par $\alpha$ à l’horizontale. Ensuite, l’accélération du centre de masse et la force de frottement sont
$$
a_G = \frac{g\,\sin\alpha}{1 + \beta} ,
\qquad
F_a = \frac{\beta}{1 + \beta}\,m\,g\,\sin\alpha ,
$$
et le roulement sans glissement est possible, avec le coefficient de frottement statique $f_s$, aussi longtemps que
$$
\tan\alpha \le \frac{1 + \beta}{\beta}\,f_s .
$$
Les corps avec plus petit $\beta$ descendent plus vite, indépendamment de la masse et du rayon. Pour le disque solide $\beta = \dfrac{1}{2}$ et $a_G = \dfrac{2}{3}\,g\sin\alpha$, pour la sphère solide $\beta = \dfrac{2}{5}$ et $a_G = \dfrac{5}{7}\,g\sin\alpha$, pour le mince anneau $\beta = 1$ et $a_G = \dfrac{1}{2}\,g\sin\alpha$.

::struttura{linee="0,0 6,3.46 6,0 0,0" cerchi="2.57,2.48,0.86" punti="2.57,2.48,G,centre de masse;3,1.73,C,centre" forze="2.57 2.48,0,-1,mg" reazioni="3 1.73,-0.6,1.04,N;3 1.73,0.95,0.55,F_a" etichette="1.05,0.26,α" coppie="2.57 2.48,1,ω" titolo="Roulement du disque sans glissement : poids à $G$, réaction normale $N$ et force de frottement $F_a$ au point de contact $C$"}

:::dimostrazione
On prend l’axe des abscisses le long du plan, orienté vers le bas, indique par $x$ l’abscisse de $G$ et par $\vartheta$ l’angle de rotation mesuré dans le sens antihoraire. La condition du roulement sans glissement relie la rotation à la translation, $\dot{x} = R\,\dot{\vartheta}$, donc $a_G = \ddot{x} = R\,\ddot{\vartheta}$ et le système a un degré de liberté. Les forces extérieures sont le poids, la réaction normale $N$ et la force de frottement $F_a$, appliquées au point de contact. La projection de la première équation fondamentale le long du plan et la seconde équation fondamentale avec le pôle à $G$ donnent
$$
\begin{cases}
m\,a_G = m\,g\,\sin\alpha - F_a \\[4pt]
\beta\,m\,R^2\,\dfrac{a_G}{R} = F_a\,R
\end{cases}
$$
La seconde équation permet d’obtenir $F_a = \beta\,m\,a_G$ ; la première de ces deux expressions est $m\,a_G\,(1+\beta) = m g \sin\alpha$. Le contact est un contact de roulement sans glissement tant que la force de frottement statique requise ne dépasse pas la valeur maximale $f_s\,N = f_s\,m\,g\cos\alpha$, c’est-à-dire $\dfrac{\beta}{1+\beta}\,m g \sin\alpha \le f_s\,m g \cos\alpha$, c’est-à-dire la condition sur l’angle.
:::
::::

:::osservazione{#attrito-volvente titolo="Frottement de roulement"}
Dans le roulement d’un corps déformable, le contact se fait sur une petite aire et la réaction du plan se révèle déplacée vers l’avant par rapport au point de contact géométrique. Cette situation est modélisée en ajoutant un couple résistant à la réaction normale, dont le moment a une norme au plus $f_v\,N$, avec $f_v$ un **coefficient de frottement du roulement** qui a les dimensions d’une longueur et est mesuré en mètres. Le couple s’oppose à la rotation, d’où pour un corps qui roule sur un plan horizontal l’équation du mouvement autour de $G$ devient $I_G\,\ddot{\vartheta} = F_a\,R - f_v\,N$ et le corps ralentit même en l’absence de glissement. Les valeurs de $f_v$ sont faibles, de l’ordre de $10^{-4}\,\mathrm{m}$ pour l’acier sur l’acier, et dans les problèmes de ce sujet, elles sont négligées sauf indication contraire.
:::

## Solide indéformable à point fixe et équations d’Euler<span id="le-solide-indéformable-avec-un-point-fixe--équations-deuler"></span>

:::richiamo{titolo="Dérivée d’un vecteur dans deux référentiels"}
Soit $\vec{w}(t)$ un vecteur et soit $(\Omega; \xi, \eta, \zeta)$ un référentiel mobile de vitesse angulaire $\vec{\omega}$ par rapport au référentiel fixe. Alors
$$
\left( \frac{d\vec{w}}{dt} \right)_{\!\text{fixe}} = \left( \frac{d\vec{w}}{dt} \right)_{\!\text{mobile}} + \vec{\omega} \wedge \vec{w} ,
$$
où la dérivée dans le référentiel mobile est calculé en différenciant les composants le long de $\hat{e}_\xi$, $\hat{e}_\eta$, $\hat{e}_\zeta$ seul. Voir le sujet sur la cinématique du point et sur les mouvements relatifs.
:::

::::teorema{#equazioni-di-eulero titolo="Équations d’Euler"}
Laisser un solide indéformable avoir le point $O$ fixé, laisser $\xi$, $\eta$, $\zeta$ un corps de référentiel fixé principal d’inertie à $O$, avec les moments principaux $A$, $B$, $C$, et laisser $p$, $q$, $r$ être les composants de $\vec{\omega}$ dans ce référentiel. Dénotant par $M_\xi$, $M_\eta$, $M_\zeta$ les composantes du moment des forces extérieures par rapport à $O$, la cale **Équations d’Euler**
$$
\begin{cases}
A\,\dot{p} + (C - B)\,q\,r = M_\xi \\[4pt]
B\,\dot{q} + (A - C)\,r\,p = M_\eta \\[4pt]
C\,\dot{r} + (B - A)\,p\,q = M_\zeta
\end{cases}
$$
Le système contient les trois inconnues $p$, $q$, $r$ et ne contient pas la réaction de la liaison à $O$, qui a un moment zéro par rapport à $O$, donc les trois équations déterminent la vitesse angulaire, et de lui on retourne aux angles d’Euler et à la réaction à $O$. Les termes quadratiques $(C-B)qr$ et les deux autres sont dus au fait que le référentiel tourne. Sur un axe fixe, où $p = q = 0$, ils disparaissent et seulement $C\,\dot{r} = M_\zeta$ reste.

::struttura{nodi="O,0,0" poligoni="0.6,0.5 3.3,1.1 3.9,2.9 1.4,3.3" frecce="0,0,3.1,2.1,ζ;0,0,2.6,-0.75,ξ;0,0,0.3,2.9,η" punti="2.4,1.95,G,centre de masse" reazioni="0 0,1.1,-1.05,Φ_O" vincoli="O,cerniera" riferimento=0 titolo="Solide indéformable avec le point fixe $O$ et le référentiel fixé au solide principal d’inertie $\xi$, $\eta$, $\zeta$ : trois degrés de liberté et de réaction $\vec{\Phi}_O$ de moment zéro par rapport à $O$"}

:::dimostrazione
On part de la deuxième équation fondamentale avec le pôle au point fixe $O$, c’est-à-dire $\dfrac{d\vec{K}_O}{dt} = \vec{M}_O^{(e)}$. Le référentiel est fixé dans le solide et le principal de l’inertie à $O$, donc
$$
\vec{K}_O = A\,p\,\hat{e}_\xi + B\,q\,\hat{e}_\eta + C\,r\,\hat{e}_\zeta ,
$$
où $A$, $B$, $C$ sont constants. La dérivée dans le référentiel fixé au corps est obtenu en différenciant les composantes seuls, donc il est égal à $A\,\dot{p}\,\hat{e}_\xi + B\,\dot{q}\,\hat{e}_\eta + C\,\dot{r}\,\hat{e}_\zeta$, et par la dérivée d’un vecteur dans deux référentiels on ajoute $\vec{\omega} \wedge \vec{K}_O$. Les composantes du produit vectoriel sont
$$
\vec{\omega} \wedge \vec{K}_O = (C - B)\,q\,r\,\hat{e}_\xi + (A - C)\,r\,p\,\hat{e}_\eta + (B - A)\,p\,q\,\hat{e}_\zeta ,
$$
comme on obtient en calculant le déterminant formel avec les lignes $(\hat{e}_\xi, \hat{e}_\eta, \hat{e}_\zeta)$, $(p, q, r)$ et $(Ap, Bq, Cr)$. L’équation composant par composant à la dérivée de $\vec{K}_O$ obtient les trois équations. La réaction de la liaison est appliquée à $O$, d’où son moment par rapport à $O$ est zéro et seules les forces appliquées apparaissent dans $\vec{M}_O^{(e)}$.
:::
::::

## Mouvements sans couple extérieur et rotations permanentes

:::teorema{#integrali-primi-poinsot titolo="Mouvements de Poinsot et intégrales premières"}
Un mouvement **mouvement de Poinsot**, ou sans couple, est le mouvement d’un solide rigide dont le point fixe est le moment où les forces appliquées par rapport à $O$ sont nulles. Dans un tel mouvement, le vecteur $\vec{K}_O$ est constant et l’énergie cinétique est constante, donc
$$
A\,p^2 + B\,q^2 + C\,r^2 = 2T ,
\qquad
A^2 p^2 + B^2 q^2 + C^2 r^2 = |\vec{K}_O|^2 .
$$
La première égalité découle du théorème de l’énergie cinétique, parce que la liaison à $O$ est idéale et fixe et que les forces appliquées ont un moment zéro ; la seconde suit de la seconde équation fondamentale. Les deux relations limitent $|\vec{\omega}|$ à un intervalle. Une fois que $T$ et $|\vec{K}_O|$ sont fixés, le vecteur $\vec{\omega}$ se déplace dans le référentiel fixé au corps à l’intersection d’un ellipsoïde et d’une sphère, donc $|\vec{\omega}|$ oscille entre une valeur minimale et une valeur maximale computable à partir des deux intégrales premières. Un satellite en vol libre et une pièce jetée dans l’air se déplacent comme dans le mouvement Poinsot, parce que le poids a un moment zéro par rapport au centre de masse.
:::

::::teorema{#rotazioni-permanenti titolo="Rotations permanentes et stabilité"}
Soit un mouvement Poinsot d’un corps avec des moments principaux distincts $A$, $B$, $C$ être donné. Le mouvement est une **rotation permanente**, qui est $\vec{\omega}$ est constant en valeur absolue, direction et sens, si et seulement si $\vec{\omega}$ est dirigé le long d’un axe principal d’inertie à $O$. De plus, les rotations permanentes autour de l’axe du plus grand moment d’inertie et autour de l’axe du plus petit moment sont stables, dans le sens qu’une petite perturbation initiale de $\vec{\omega}$ reste petite ; la rotation autour de l’axe du moment intermédiaire est instable. Le résultat explique pourquoi les satellites sont stabilisés en les faisant tourner autour de l’axe du plus grand moment d’inertie, et pourquoi un corps lancé presque autour de l’axe intermédiaire change son orientation après quelques virages.

::struttura{poligoni="-2,-1 2,-1 2,1 -2,1" nodi="G,0,0,-" frecce="0,0,2.9,0,ξ;0,0,0,1.9,η" punti="0,0,G,centre de masse" etichette="0.42,-0.3,ζ sortant du plan de la page" quote="-2 -1,2 -1,2ℓ,0.75;2 -1,2 1,ℓ,0.75" titolo="Plaque rectangulaire homogène des côtés $2\ell$ et $\ell$ : les principaux moments de $G$ sont $A = \dfrac{m\,\ell^2}{12}$, $B = \dfrac{m\,\ell^2}{3}$ et $C = \dfrac{5\,m\,\ell^2}{12}$, donc $\eta$ est l’axe intermédiaire"}

:::dimostrazione
On fixe le moment égal à zéro dans les équations d’Euler. Si $\vec{\omega} = p_0\,\hat{e}_\xi$ avec la constante $p_0$, alors $q = r = 0$ et les trois équations sont satisfaites, la rotation autour d’un axe principal est donc un mouvement possible. Inversement, si $\vec{\omega}$ est constante, alors $\dot{p} = \dot{q} = \dot{r} = 0$ et les équations deviennent $(C-B)qr = 0$, $(A-C)rp = 0$, $(B-A)pq = 0$ ; puisque $A$, $B$, $C$ sont distincts, les trois produits $qr$, $rp$, $pq$ disparaissent, d’où au plus un des trois composantes est différent de zéro et $\vec{\omega}$ est dirigé sur un axe principal.

Pour la stabilité, on étudie la rotation autour de $\xi$, en fixant $p = p_0 + \varepsilon$ avec $q$ et $r$ petits. Ne pas avoir pris en compte les produits de deux petites quantités, la première équation donne $\dot{\varepsilon} = 0$ et les deux autres deviennent
$$
\begin{cases}
B\,\dot{q} = (C - A)\,r\,p_0 \\[4pt]
C\,\dot{r} = (A - B)\,p_0\,q
\end{cases}
$$
La différenciation du premier et le remplacement du second obtient
$$
\ddot{q} = \frac{(C-A)(A-B)}{B\,C}\,p_0^2\,q .
$$
Si $A$ est le plus grand ou le plus petit des trois moments, les deux facteurs $(C-A)$ et $(A-B)$ ont des signes opposés, d’où le coefficient est négatif et $q$ oscille harmoniquement avec l’amplitude de l’ordre du datum initial ; il en va de même pour $r$, donc la rotation est stable. Si $A$ est le moment intermédiaire, les deux facteurs ont le même signe, le coefficient est positif et la solution générale contient le $e^{\lambda t}$ exponentiel croissant avec $\lambda = p_0\sqrt{\dfrac{(C-A)(A-B)}{BC}}$, donc la rotation est instable.
:::
::::

:::attenzione
L’instabilité de la rotation autour de l’axe intermédiaire concerne le mouvement sans couple, et non la géométrie des masses seulement. Pour la plaque rectangulaire des côtés $2\ell$ et $\ell$, on a $A = \dfrac{m\,\ell^2}{12}$, $B = \dfrac{m\,\ell^2}{3}$, $C = \dfrac{5\,m\,\ell^2}{12}$, et les équations d’Euler du mouvement sans couple sont $\dot{p} = -q\,r$, $\dot{q} = r\,p$, $\dot{r} = -\dfrac{3}{5}\,p\,q$. La plaque est lancée avec $\vec{\omega}$ presque parallèle à l’axe intermédiaire $\eta$, la perturbation augmente avec $\lambda = q_0\sqrt{\dfrac{3}{5}}$ et après quelques tours la plaque tourne autour d’une direction complètement différente ; avec $\vec{\omega}$ presque parallèle à $\xi$ ou à $\zeta$, la perturbation reste petite.
:::

## Précessions régulières et effet gyroscopique

:::definizione{#precessione-regolare titolo="Précession régulière"}
Un solide indéformable avec un point fixe $O$ est appelé un **gyroscope** lorsqu’il a une structure gyroscopique par rapport à $O$, c’est-à-dire lorsque deux moments principaux à $O$ sont égaux, $A = B$ ; l’axe du troisième moment principal $C$ est appelé l’axe de la figure. Le mouvement du gyroscope est un **Précession régulière** lorsque l’axe de la figure $\zeta$ forme un angle constant $\vartheta$ avec une droite fixe passant par $O$, appelé axe de précession, et les angles d’Euler $\psi$ et $\varphi$ varient uniformément :
$$
\dot{\psi} = \Omega \ \text{constante} ,
\qquad
\dot{\varphi} \ \text{constante} ,
\qquad
\vartheta \ \text{constante} .
$$
La vitesse angulaire se décompose alors sous la forme de $\vec{\omega} = \Omega\,\hat{k} + \dot{\varphi}\,\hat{e}_\zeta$, la somme de la vitesse de précession autour de l’axe fixe et de la vitesse de rotation autour de l’axe de la figure. Un sommet qui tourne incliné sans osciller et l’axe de la Terre, qui décrit un cône en environ vingt-six mille ans, se déplace en précession régulière.
:::

::::teorema{#condizione-precessione-regolare titolo="Condition pour la précession régulière du gyroscope lourd"}
Que le gyroscope de masse $M$ ait un point fixe $O$, les principaux moments $A = B$ et $C$ à $O$ et le centre de masse sur l’axe de la figure à la distance $d$ de $O$. Une précession régulière avec la nutation $\vartheta \in (0, \pi)$, la vitesse de précession $\Omega$ et le composant axial $r = \dot{\varphi} + \Omega\cos\vartheta$ est possible si et seulement si
$$
C\,\Omega\,r - A\,\Omega^2 \cos\vartheta = M\,g\,d .
$$
Avec l’axe de la figure horizontale, c’est-à-dire $\vartheta = \dfrac{\pi}{2}$, l’état se réduit à $C\,\Omega\,\dot{\varphi} = M g d$, donc
$$
\Omega = \frac{M\,g\,d}{C\,\dot{\varphi}} .
$$
La vitesse de précession est inversement proportionnelle à la vitesse de rotation, donc un sommet rapide précéde lentement. Pour un disque homogène de masse $m$ et de rayon $R$, on a $C = \dfrac{m\,R^2}{2}$ et la relation devient $\Omega = \dfrac{2\,g\,d}{R^2\,\dot{\varphi}}$.

::struttura{nodi="O,0,0" frecce="0,0,0,3.4,axe de précession;0,0,1.95,2.4,ζ" tratteggi="0,0 2.6,3.2" cerchi="1.5,1.85,0.62" punti="1.5,1.85,G,centre de masse" forze="1.5 1.85,0,-1,Mg" coppie="0 2.75,1,Ω;1.95 2.4,1,φ̇" etichette="0.42,2.05,ϑ" riferimento=0 titolo="Précession régulière : l’axe de la figure $\zeta$ forme l’angle constant $\vartheta$ avec l’axe de précession et tourne autour avec la vitesse angulaire $\Omega$"}

:::dimostrazione
On écrit les composants de $\vec{\omega}$ dans le référentiel fixé par la carrosserie au moyen des angles d’Euler, soit $p = \dot{\psi}\sin\vartheta\sin\varphi + \dot{\vartheta}\cos\varphi$, $q = \dot{\psi}\sin\vartheta\cos\varphi - \dot{\vartheta}\sin\varphi$ et $r = \dot{\varphi} + \dot{\psi}\cos\vartheta$. Dans la précession régulière, on a $\dot{\vartheta} = 0$, $\dot{\psi} = \Omega$ et $\dot{\varphi}$, donc
$$
p = \Omega\sin\vartheta\sin\varphi ,
\qquad
q = \Omega\sin\vartheta\cos\varphi ,
\qquad
\dot{p} = \dot{\varphi}\,q ,
\qquad
\dot{q} = -\dot{\varphi}\,p .
$$
Le moment du poids par rapport à $O$ est $\vec{M}_O = d\,\hat{e}_\zeta \wedge (-M g\,\hat{k})$. Expression de $\hat{k} = \sin\vartheta\sin\varphi\,\hat{e}_\xi + \sin\vartheta\cos\varphi\,\hat{e}_\eta + \cos\vartheta\,\hat{e}_\zeta$ on obtient
$$
\vec{M}_O = M g d \sin\vartheta\cos\varphi\,\hat{e}_\xi - M g d \sin\vartheta\sin\varphi\,\hat{e}_\eta = \frac{M g d}{\Omega}\,\big( q\,\hat{e}_\xi - p\,\hat{e}_\eta \big) .
$$
On remplace la première équation d’Euler par $B = A$ :
$$
A\,\dot{\varphi}\,q + (C - A)\,q\,r = \frac{M g d}{\Omega}\,q .
$$
Puisque $\vartheta \in (0,\pi)$ et $\Omega \neq 0$, les composants $p$ et $q$ ne sont pas tous deux identiques à zéro, on peut donc diviser par $q$ au moment où $q \neq 0$ et on obtient $A\,\dot{\varphi} + (C-A)\,r = \dfrac{M g d}{\Omega}$. Multiplier par $\Omega$ et remplacer $\dot{\varphi} = r - \Omega\cos\vartheta$ on obtient
$$
A\,\Omega\,r - A\,\Omega^2\cos\vartheta + C\,\Omega\,r - A\,\Omega\,r = M g d ,
$$
c’est le rapport de la proposition. La deuxième équation d’Euler donne la même relation, tandis que la troisième se réduit à $C\,\dot{r} = 0$, satisfait parce que $r$ est constant. Inversement, si la relation se maintient, les trois équations d’Euler sont satisfaites par les fonctions écrites ci-dessus, donc la précession régulière est un mouvement possible.
:::
::::

:::osservazione{#effetto-giroscopico titolo="Effet gyroscopique"}
Un gyroscope qui tourne rapidement autour de l’axe de la figure a $\vec{K}_O \simeq C\,r\,\hat{e}_\zeta$, c’est-à-dire un mouvement angulaire presque parallèle à l’axe. Par la seconde équation fondamentale, un moment externe $\vec{M}_O$ perpendiculaire à l’axe fait tourner l’axe autour de la direction de $\hat{e}_\zeta \wedge \vec{M}_O$ avec la vitesse $\Omega = \dfrac{|\vec{M}_O|}{C\,r}$, plus le tour est plus rapide. La direction dans laquelle l’axe se déplace est celle du moment appliqué, comme le montre la relation $\dfrac{d\hat{e}_\zeta}{dt} = \dfrac{\vec{M}_O}{C\,r}$. Symétriquement, si une liaison impose la précession $\Omega$ sur un axe de figure perpendiculaire à l’axe de précession, les appuis doivent exercer un couple de moment
$$
|\vec{M}_O| = C\,r\,\Omega ,
$$
appelé couple gyroscopique, dirigé perpendiculairement aux deux axes. Un rotor de moment axial $C = 0.9\,\mathrm{kg\,m^2}$ qui tourne à $100\,\mathrm{rad/s}$, monté sur deux paliers à la distance $0.5\,\mathrm{m}$ et forcé à précéder à $2\,\mathrm{rad/s}$, charge les roulements avec un couple de $180\,\mathrm{N\,m}$, c’est-à-dire deux forces opposées de $360\,\mathrm{N}$.

::struttura{nodi="A,-1.9,0;B,1.9,0" aste="A-B" vincoli="A,cerniera;B,cerniera" cerchi="0,0,0.8" frecce="-2.9,0,3.1,0,ζ;0,-1.9,0,2.3,axe de précession" reazioni="A,0,1.1,Φ_A;B,0,-1.1,Φ_B" coppie="2.45 0,1,r;0 1.85,1,Ω" quote="A,B,b,-1.6" riferimento=0 titolo="Couple gyroscopique sur deux paliers à la distance $b$ : les réactions sont égales à $\dfrac{C\,r\,\Omega}{b}$ et sont opposées"}

:::
