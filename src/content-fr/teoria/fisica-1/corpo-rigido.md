---
titolo: "Dynamique du solide"
sommario: "Étude de la rotation d’un solide à l’aide du moment des forces, du moment d’inertie et du moment cinétique. Conditions de roulement sans glissement et d’équilibre."
---

## Solide indéformable et grandeurs angulaires

:::definizione{#corpo-rigido titolo="Solide indéformable"}
Un **solide indéformable** est un système de points matériels dont les distances mutuelles restent constantes au cours du mouvement. Ce modèle convient lorsque les déformations du corps réel sont négligeables. La masse peut être concentrée en certains points ou répartie avec une masse volumique $\rho$. Dans ce dernier cas, un élément de volume $dV$ a pour masse $dm = \rho\,dV$ et les sommes sur les points deviennent des intégrales.

Le mouvement est une **translation** si tout segment reliant deux points du solide reste parallèle à lui-même. Tous les points ont alors la même vitesse. C’est une **rotation autour d’un axe fixe** si les points d’une droite restent immobiles et si tout autre point décrit un cercle dont le centre appartient à cet axe. Le mouvement le plus général se décompose en une translation du centre de masse et une rotation autour d’un axe passant par celui-ci.
:::

:::definizione{#grandezze-angolari titolo="Position, vitesse et accélération angulaires"}
Considérons un solide indéformable en rotation autour d’un axe fixe, choisi comme axe $z$. La configuration du solide est déterminée par sa **position angulaire** $\theta$. C’est l’angle, exprimé en radians, que forme une demi-droite liée au solide et perpendiculaire à l’axe avec une demi-droite fixe. La vitesse angulaire et l’accélération angulaire sont données par
$$
\omega = \frac{d\theta}{dt} ,
\qquad
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} ,
$$
et s’expriment respectivement en $\mathrm{rad/s}$ et en $\mathrm{rad/s^2}$. Elles sont les mêmes pour *tous* les points du solide. Une seule fonction décrivant la position angulaire $\theta(t)$ suffit donc à caractériser la rotation. On adopte $\omega > 0$ pour une rotation dans le sens trigonométrique vue depuis le côté positif de l’axe $z$. Le **vecteur vitesse angulaire** vaut alors $\vec{\omega} = \omega\,\hat{k}$.

Lorsque $\alpha$ est constant, les lois du mouvement rectiligne accéléré uniforme tiennent, pour lequel nous nous référons au sujet de la cinématique dans une dimension, avec $\theta$ en lieu et place de $x$ :
$$
\omega = \omega_0 + \alpha t ,
\qquad
\theta = \theta_0 + \omega_0 t + \frac{1}{2}\alpha t^2 ,
\qquad
\omega^2 = \omega_0^2 + 2\alpha\,(\theta - \theta_0) .
$$
Une meule qui commence à partir du repos avec $\alpha = 4{,}0\,\mathrm{rad/s^2}$ tourne après $5{,}0\,\mathrm{s}$ à $\omega = 20\,\mathrm{rad/s}$ et a tourné à travers l’angle $\theta - \theta_0 = 50\,\mathrm{rad}$, c’est-à-dire les tours $\dfrac{50}{2\pi} \approx 8{,}0$.
:::

:::teorema{#velocita-dei-punti titolo="Vitesse et accélération des points du solide"}
Soit $P$ soit un point du corps à la distance $r$ de l’axe de rotation. $P$ décrit ensuite un cercle de rayon $r$ et
$$
v = \omega r ,
\qquad
a_t = \alpha r ,
\qquad
a_c = \omega^2 r = \frac{v^2}{r} ,
$$
où $a_t$ est l’accélération tangentielle et $a_c$ l’accélération centripète, dirigée vers l’axe. Les formules suivent celles du mouvement circulaire, traitées dans le sujet en mouvement dans l’avion, parce que l’arc parcouru par $P$ est $s = r\theta$. Sous forme vectorielle, avec l’origine sur l’axe, $\vec{v} = \vec{\omega} \times \vec{r}$. Un disque de rayon $0{,}20\,\mathrm{m}$ tournant à $30\,\mathrm{rad/s}$ a sur sa jante $v = 6{,}0\,\mathrm{m/s}$ et $a_c = 180\,\mathrm{m/s^2}$.
:::

## Moment d’une force et moment cinétique

:::richiamo{titolo="Produit vectoriel"}
Pour deux vecteurs $\vec{a}$ et $\vec{b}$ formant l’angle $\varphi$, le produit vectoriel $\vec{a} \times \vec{b}$ est orthogonal à deux, a norme $ab\sin\varphi$ et direction donnée par la règle de droite ; en outre $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$, et le produit de deux vecteurs parallèles est zéro. Nous nous référons au sujet des vecteurs dans le plan et dans l’espace en Algèbre linéaire.
:::

:::definizione{#momento-di-una-forza titolo="Moment d’une force"}
Soit $\vec{F}$ soit une force appliquée au point $P$ et que $O$ soit un point fixe, appelé le *point de référence*. Le **moment de la force** autour de $O$ est
$$
\vec{\tau}_O = \vec{r} \times \vec{F} ,
\qquad
\vec{r} = \overrightarrow{OP} .
$$
Sa norme est $\tau_O = rF\sin\varphi = F b$, où $\varphi$ est l’angle entre $\vec{r}$ et $\vec{F}$ et $b = r\sin\varphi$ est le **bras de levier**, c’est-à-dire la distance de $O$ par rapport à la ligne d’action de la force. Le couple est mesuré en $\mathrm{N\cdot m}$. Pour une force donnée, le couple augmente avec le bras du levier, et il est nul lorsque la ligne d’action passe par $O$. Une clé $0{,}25\,\mathrm{m}$ longue poussée à son extrémité avec $40\,\mathrm{N}$ perpendiculaire à la poignée produit un couple de $10\,\mathrm{N\cdot m}$ ; avec la force à $30^\circ$ à la poignée, le couple est $5{,}0\,\mathrm{N\cdot m}$.

Pour un corps tournant autour d’un axe $z$ ce qui compte est le **couple axial** $\tau_z = \hat{k} \cdot \vec{\tau}_O$, avec $O$ sur l’axe ; il ne dépend pas de la position de $O$ sur l’axe, parce que déplacer le point de référence le long de l’axe change $\vec{r}$ par un vecteur parallèle à $\hat{k}$. Pour une force dans un plan perpendiculaire à l’axe $\tau_z = \pm F b$, avec le signe positif lorsque la force tend à tourner le corps dans le sens antihoraire.

::grafico{assi=0 uguale=1 linee="0.92,1.839 1.08,1.759 1.161,1.92" vettori="0,0,3,1,r;3,1,4.6,0.2,F" segmenti="0,0,1,2;1,2,3,1;3,1,4.5,1.5" punti="0,0,pieno,O;3,1,pieno,P" etichette="0.25,1.15,b;3.62,0.95,φ" xmin=-0.6 xmax=5.2 ymin=-0.6 ymax=2.6 titolo="Le bras de levier $b$ est la distance du point de référence $O$ par rapport à la ligne d’action de $\vec{F}$, donc $b = r\sin\varphi$ et $\tau_O = F b$"}

:::

:::definizione{#momento-angolare titolo="Moment cinétique"}
Le **moment cinétique** autour du point de référence $O$ d’une particule de masse $m$, position $\vec{r}$ et vitesse $\vec{v}$ est
$$
\vec{L}_O = \vec{r} \times m\vec{v} = \vec{r} \times \vec{p} ,
$$
et il est mesuré en $\mathrm{kg\cdot m^2/s}$ ; le moment cinétique d’un système de particules est la somme du moment cinétique des particules individuelles. Pour une particule en mouvement circulaire uniforme du rayon $r$, autour du centre, $\vec{r}$ est perpendiculaire à $\vec{v}$, de sorte que $L_O = m v r = m r^2 \omega$ et $\vec{L}_O$ sont dirigés le long de l’axe du cercle.
:::

::::teorema{#momento-angolare-asse-fisso titolo="Moment cinétique d’un solide en rotation"}
Laisser tourner un corps rigide, constitué de particules de masse $m_i$, avec une vitesse angulaire $\omega$ autour de l’axe fixe $z$, et soit $R_i$ la distance de la particule $i$-ème de l’axe. Ensuite, la composante le long de l’axe du moment cinétique, calculé à environ un point de référence sur l’axe, est
$$
L_z = \Big( \sum_i m_i R_i^2 \Big)\,\omega .
$$
Le coefficient de $\omega$ dépend uniquement de la façon dont la masse est répartie autour de l’axe et est le moment d’inertie du corps autour de l’axe. Deux masses de $0{,}50\,\mathrm{kg}$ aux extrémités d’une tige de lumière de longueur $0{,}60\,\mathrm{m}$, tournant à $4{,}0\,\mathrm{rad/s}$ autour de l’axe perpendiculaire à travers le point médian, ont $L_z = 2 \cdot 0{,}50 \cdot 0{,}30^2 \cdot 4{,}0 = 0{,}36\,\mathrm{kg\cdot m^2/s}$.

:::dimostrazione
Nous choisissons le point de référence $O$ sur l’axe et écrivons la position de la particule $i$-th comme $\vec{r}_i = \vec{R}_i + z_i\,\hat{k}$, avec $\vec{R}_i$ perpendiculaire à l’axe et de norme $R_i$. La particule décrit un cercle de rayon $R_i$, de sorte que sa vitesse $\vec{v}_i$ est perpendiculaire à la fois à $\hat{k}$ et à $\vec{R}_i$ et a une norme $|\omega| R_i$. Alors
$$
\hat{k} \cdot (\vec{r}_i \times m_i\vec{v}_i) = \hat{k} \cdot (\vec{R}_i \times m_i\vec{v}_i) + z_i\,\hat{k} \cdot (\hat{k} \times m_i\vec{v}_i) .
$$
Le deuxième terme est zéro, car $\hat{k} \times m_i\vec{v}_i$ est orthogonal à $\hat{k}$. Le vecteur $\vec{R}_i \times m_i\vec{v}_i$ est parallèle à $\hat{k}$, puisque $\vec{R}_i$ et $\vec{v}_i$ sont perpendiculaires à l’axe, et a une norme $m_i R_i \cdot |\omega| R_i$, puisque $\vec{R}_i$ et $\vec{v}_i$ sont orthogonaux ; sa direction est celle de $\hat{k}$ pour $\omega > 0$ et celle de $\omega < 0$. Par conséquent, la contribution de la particule $i$-th à $L_z$ est $m_i R_i^2\,\omega$, et nous obtenons la revendication en additionnant toutes les particules.
:::
::::

::::teorema{#momento-della-forza-peso titolo="Moment du poids"}
Dans un champ gravitationnel uniforme, le couple résultant, environ un point de référence $O$, des masses des particules individuelles d’un corps de masse $M$ est égal au couple du poids total $M\vec{g}$ appliqué au centre de masse $C$ :
$$
\sum_i \vec{r}_i \times m_i\vec{g} = \vec{r}_C \times M\vec{g} .
$$
Pour cette raison, le centre de masse est aussi appelé le **centre de gravité**, et dans le calcul des couples, le poids est traité comme une seule force appliquée à $C$ ; dans une tige uniforme $C$ est le point médian.

:::dimostrazione
Le vecteur $\vec{g}$ est le même pour toutes les particules, il est donc calculé à droite : $\sum_i \vec{r}_i \times m_i\vec{g} = \big( \sum_i m_i\vec{r}_i \big) \times \vec{g}$. Par définition, le centre de masse $\sum_i m_i\vec{r}_i = M\vec{r}_C$ et donc le couple est $\vec{r}_C \times M\vec{g}$.
:::
::::

## Moment d’inertie

:::definizione{#momento-di-inerzia titolo="Moment d’inertie"}
Le **moment d’inertie** d’un système de particules autour d’un axe est
$$
I = \sum_i m_i R_i^2 ,
$$
où $R_i$ est la distance par rapport à l’axe de la particule de masse $m_i$ ; pour un corps à masse répartie en continu, la somme devient la $I = \displaystyle\int R^2\,dm$ intégrale sur l’ensemble du corps. Il est mesuré en $\mathrm{kg\cdot m^2}$. Dans les rotations, il joue le rôle que la masse joue dans les translations, parce qu’il apparaît dans le moment cinétique $L_z = I\omega$, dans l’équation du mouvement $\tau_z = I\alpha$ et dans l’énergie cinétique $\dfrac{1}{2} I\omega^2$. Elle dépend de l’axe et pousse plus la masse est loin de l’axe. C’est **additif** : le moment d’inertie d’un corps composite est la somme de ceux de ses parties autour du même axe.
:::

:::richiamo{titolo="Intégrale définie"}
Pour une fonction continue $f$ sur $[a, b]$, l’intégrale $\displaystyle\int_a^b f(x)\,dx$ est la limite des sommes $\sum_k f(x_k)\,\Delta x_k$ puisque la largeur des intervalles $\Delta x_k$ tend vers zéro, et si $F$ est une primitive de $f$, alors $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. Nous nous référons au sujet des intégrales dans l’analyse mathématique 1.
:::

::::teorema{#momenti-di-inerzia-notevoli titolo="Moments d’inertie de solides homogènes"}
Les moments suivants d’inertie des corps uniformes de masse $M$ tiennent.

- Barre mince de longueur $L$, axe perpendiculaire à travers le centre : $I = \dfrac{1}{12} M L^2$ ; axe perpendiculaire à travers une extrémité : $I = \dfrac{1}{3} M L^2$.
- Cylindre mince ou cylindre creux à paroi mince du rayon $R$, axe de symétrie : $I = M R^2$.
- Disque ou cylindre solide de rayon $R$, axe de symétrie : $I = \dfrac{1}{2} M R^2$.
- Sphère solide de rayon $R$, axe à travers le centre : $I = \dfrac{2}{5} M R^2$.

Un disque de $2{,}0\,\mathrm{kg}$ et de rayon $0{,}10\,\mathrm{m}$ a $I = \dfrac{1}{2} \cdot 2{,}0 \cdot 0{,}10^2 = 0{,}010\,\mathrm{kg\cdot m^2}$, tandis qu’un anneau de même masse et de même rayon a deux fois le moment d’inertie, car toute sa masse est à la distance maximale de l’axe.

:::dimostrazione
Pour la tige, nous prenons l’axe $x$ le long de la tige, avec l’origine au centre. Le segment de longueur $dx$ a une masse $dm = \dfrac{M}{L}\,dx$ et est à la distance $|x|$ de l’axe, par conséquent
$$
I = \int_{-\frac{L}{2}}^{\frac{L}{2}} x^2\,\frac{M}{L}\,dx = \frac{M}{L}\left[ \frac{x^3}{3} \right]_{-\frac{L}{2}}^{\frac{L}{2}} = \frac{M}{L} \cdot \frac{L^3}{12} = \frac{1}{12} M L^2 .
$$
Avec l’origine à une extrémité, l’intégrale s’étend de $0$ à $L$ et égale $\dfrac{M}{L} \cdot \dfrac{L^3}{3} = \dfrac{1}{3} M L^2$. Dans l’anneau, tous les points sont à la distance $R$ de l’axe, donc $I = \displaystyle\int R^2\,dm = R^2 \int dm = M R^2$. Le disque est décomposé en anneaux concentriques de rayon $r$ et d’épaisseur $dr$, de surface $2\pi r\,dr$ et de masse $dm = \dfrac{M}{\pi R^2}\,2\pi r\,dr$ ; par le résultat pour l’anneau chacun contribue $r^2\,dm$, donc
$$
I = \int_0^R r^2 \cdot \frac{2M}{R^2}\,r\,dr = \frac{2M}{R^2} \cdot \frac{R^4}{4} = \frac{1}{2} M R^2 .
$$
Le cylindre solide est une pile de disques coaxiaux et a donc le même moment d’inertie. La sphère est décomposée en disques perpendiculaires à l’axe : le disque à hauteur $z$ a un rayon $\sqrt{R^2 - z^2}$ et une masse $dm = \rho\,\pi(R^2 - z^2)\,dz$, avec $\rho = \dfrac{3M}{4\pi R^3}$, et par le résultat pour le disque il contribue $\dfrac{1}{2}(R^2 - z^2)\,dm$. Par conséquent
$$
I = \frac{\rho\pi}{2} \int_{-R}^{R} (R^2 - z^2)^2\,dz = \frac{\rho\pi}{2} \cdot \frac{16}{15} R^5 = \frac{2}{5} M R^2 .
$$
:::
::::

::::teorema{#teorema-di-steiner titolo="Théorème de Huygens-Steiner"}
Soit $I_C$ soit le moment d’inertie d’un corps de masse $M$ autour d’un axe à travers le centre de masse $C$, et que $I$ soit le moment d’inertie autour d’un axe parallèle au premier, à la distance $d$ de lui. Alors
$$
I = I_C + M d^2 .
$$
Le théorème réduit le calcul autour de n’importe quel axe à celui autour de l’axe parallèle à travers le centre de masse, et montre que ce dernier a le moment minimum d’inertie entre les axes avec la même direction. Pour une tige, avec $d = \dfrac{L}{2}$, nous récupérons $I = \dfrac{1}{12} M L^2 + \dfrac{1}{4} M L^2 = \dfrac{1}{3} M L^2$ ; pour un disque, environ l’axe perpendiculaire à travers un point de la jante, $I = \dfrac{1}{2} M R^2 + M R^2 = \dfrac{3}{2} M R^2$.

::grafico{assi=0 uguale=1 poligoni="0,-0.15 6,-0.15 6,0.15 0,0.15" segmenti="0,-1,0,2.2;3,-1,3,2.2;0,1.5,3,1.5" punti="0,0,pieno,O;3,0,pieno,C" etichette="1.4,1.7,d;-0.6,-0.85,axe passant par O;3.1,-0.85,axe passant par C" xmin=-1.2 xmax=7 ymin=-1.2 ymax=2.5 titolo="Pour une tige de longueur $L$, l’axe passant par la fin $O$ est à la distance $d = \dfrac{L}{2}$ de l’axe parallèle passant par le centre de masse $C$"}

:::dimostrazione
Nous choisissons l’origine à $C$, l’axe $z$ le long de l’axe à travers $C$ et l’axe $x$ de sorte que le deuxième axe passe par le point $(d, 0, 0)$. La particule de la masse $m_i$ et les coordonnées $(x_i, y_i, z_i)$ sont à la distance $\sqrt{x_i^2 + y_i^2}$ du premier axe et $\sqrt{(x_i - d)^2 + y_i^2}$ du second. Par conséquent
$$
\begin{aligned}
I &= \sum_i m_i \big[ (x_i - d)^2 + y_i^2 \big] \\[6pt]
&= \sum_i m_i (x_i^2 + y_i^2) - 2d \sum_i m_i x_i + d^2 \sum_i m_i .
\end{aligned}
$$
Le premier terme est $I_C$ et le dernier est $M d^2$. Le terme moyen est zéro, parce que $\sum_i m_i x_i = M x_C$ et le centre de masse est à l’origine, c’est-à-dire $x_C = 0$. Par conséquent, $I = I_C + M d^2$.
:::
::::

## Théorème du moment cinétique et mouvement de rotation

:::richiamo{titolo="Théorème de la quantité de mouvement"}
Le centre de masse d’un système de particules de masse totale $M$ se déplace comme une particule de masse $M$ soumise au résultat des forces extérieures seulement : $M\vec{a}_C = \vec{R}^{(e)}$. Nous nous référons au sujet des systèmes de particules, de la quantité de mouvement et des collisions.
:::

::::teorema{#seconda-equazione-cardinale titolo="Théorème du moment cinétique"}
Considérer un système de particules dans un référentiel inertiel, avec des forces internes que les particules échangent en paires le long de la droite qui les relie, et soit $O$ être un point de référence fixe. Alors
$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)} ,
$$
où $\vec{L}_O$ est le moment cinétique du système et $\vec{\tau}_O^{(e)}$ est le couple résultant des forces externes seulement. La même équation est maintenue avec le point de référence au centre de masse, même lorsque celle-ci se déplace ; la vérification est omise. Pour un solide indéformable, les théorèmes de la quantité de mouvement et du moment cinétique permettent ensemble de déterminer le mouvement.

:::dimostrazione
Soit $\vec{r}_i$ soit la position de la particule $i$-th par rapport à $O$ ; puisque $O$ est fixe, $\dfrac{d\vec{r}_i}{dt} = \vec{v}_i$. La différenciation de $\vec{L}_O = \sum_i \vec{r}_i \times m_i\vec{v}_i$ avec la règle de produit que nous obtenons
$$
\frac{d\vec{L}_O}{dt} = \sum_i \vec{v}_i \times m_i\vec{v}_i + \sum_i \vec{r}_i \times m_i\vec{a}_i .
$$
Le premier terme est zéro, car chaque terme est le produit vectoriel de deux vecteurs parallèles. Par la deuxième loi de Newton $m_i\vec{a}_i = \vec{F}_i^{(e)} + \sum_{j \neq i} \vec{F}_{ij}$, où $\vec{F}_{ij}$ est la force exercée par la particule $j$ sur la particule $i$. Les forces internes apparaissent en paires et par la troisième loi de Newton $\vec{F}_{ji} = -\vec{F}_{ij}$, donc
$$
\vec{r}_i \times \vec{F}_{ij} + \vec{r}_j \times \vec{F}_{ji} = (\vec{r}_i - \vec{r}_j) \times \vec{F}_{ij} = \vec{0} ,
$$
puisque $\vec{F}_{ij}$ est parallèle à $\vec{r}_i - \vec{r}_j$. Donc ce qui reste est $\dfrac{d\vec{L}_O}{dt} = \sum_i \vec{r}_i \times \vec{F}_i^{(e)} = \vec{\tau}_O^{(e)}$.
:::
::::

::::teorema{#equazione-rotazione-asse-fisso titolo="Équation du mouvement de rotation autour d’un axe fixe"}
Que le corps rigide soit contraint de tourner autour d’un axe fixe sans frottement $z$ et que $I$ soit son moment d’inertie autour de l’axe. Alors
$$
\tau_z = I\alpha ,
$$
où $\tau_z$ est le couple axial des forces extérieures autres que les forces de réaction exercées par l’axe. C’est l’analogue rotationnel de la deuxième loi de Newton $F = ma$. Pour une meule avec $I = 0{,}20\,\mathrm{kg\cdot m^2}$ un couple de $1{,}0\,\mathrm{N\cdot m}$ produit $\alpha = 5{,}0\,\mathrm{rad/s^2}$.

:::dimostrazione
Nous prenons un point de référence $O$ sur l’axe et projetons le **bilan du moment cinétique** sur le vecteur $\hat{k}$, qui est constant ; nous obtenons $\dfrac{dL_z}{dt} = \tau_z^{(e)}$. De l’expression du moment cinétique d’un corps rigide rotatif, nous avons $L_z = I\omega$, et $I$ est constant parce que les distances des points de l’axe ne changent pas, donc $\dfrac{dL_z}{dt} = I\,\dfrac{d\omega}{dt} = I\alpha$. Un axe sans frottement exerce des forces appliquées aux points de l’axe ; pour ces $\vec{r} = z\,\hat{k}$, et $\hat{k} \cdot (z\,\hat{k} \times \vec{F}) = 0$, parce que $\hat{k} \times \vec{F}$ est orthogonale à $\hat{k}$. Par conséquent, les forces de réaction exercées par l’axe ont un couple axial nul, et $\tau_z^{(e)}$ réduit au couple des autres forces.
:::
::::

:::esempio{titolo="Bloc suspendu à un disque"}
Un disque uniforme de masse $M = 3{,}0\,\mathrm{kg}$ et de rayon $R = 0{,}10\,\mathrm{m}$ tourne sans frottement autour de son propre axe horizontal. Une corde inextensible de masse négligeable, enroulée autour du bord, supporte un bloc de masse $m = 0{,}50\,\mathrm{kg}$. La corde ne glisse pas sur le disque, de sorte que l’accélération du bloc est égale à l’accélération tangentielle de la jante, $a = \alpha R$. La deuxième loi de Newton pour le bloc, l’équation du mouvement rotationnel pour le disque et la condition sur la corde de caractères forment le système
$$
\begin{cases}
m g - T = m a \\[4pt]
T R = \dfrac{1}{2} M R^2\,\alpha \\[4pt]
a = \alpha R
\end{cases}
$$
De la dernière des deux équations $T = \dfrac{1}{2} M a$, et en remplaçant la première
$$
a = \frac{m g}{m + \dfrac{1}{2} M} = \frac{0{,}50 \cdot 9{,}81}{0{,}50 + 1{,}5}\,\mathrm{m/s^2} = 2{,}45\,\mathrm{m/s^2} ,
\qquad
T = \frac{1}{2} M a = 3{,}68\,\mathrm{N} .
$$
La tension est plus faible que le poids $m g = 4{,}91\,\mathrm{N}$, donc $a < g$.

::grafico{assi=0 uguale=1 poligoni="1,0 0.985,0.174 0.94,0.342 0.866,0.5 0.766,0.643 0.643,0.766 0.5,0.866 0.342,0.94 0.174,0.985 0,1 -0.174,0.985 -0.342,0.94 -0.5,0.866 -0.643,0.766 -0.766,0.643 -0.866,0.5 -0.94,0.342 -0.985,0.174 -1,0 -0.985,-0.174 -0.94,-0.342 -0.866,-0.5 -0.766,-0.643 -0.643,-0.766 -0.5,-0.866 -0.342,-0.94 -0.174,-0.985 0,-1 0.174,-0.985 0.342,-0.94 0.5,-0.866 0.643,-0.766 0.766,-0.643 0.866,-0.5 0.94,-0.342 0.985,-0.174;0.65,-3.1 1.35,-3.1 1.35,-2.3 0.65,-2.3" linee="1,0 1,-2.3;-1.4,1.4 1.4,1.4;0,0 0,1.4" vettori="1,0,1,-0.9,T;1,-2.3,1,-1.4,T;1,-2.7,1,-3.9,mg" punti="0,0,pieno" etichette="-0.35,-0.45,M;1.5,-2.85,m" xmin=-2.8 xmax=3.2 ymin=-4.1 ymax=1.6 titolo="La corde exerce la tension $\vec{T}$ vers le bas sur le bord du disque et vers le haut sur le bloc"}

:::

:::osservazione{#pendolo-fisico titolo="Pendule pesant"}
Un **pendule physique** est un corps rigide qui oscille dans un plan vertical autour d’un axe horizontal fixe sans frottement qui ne traverse pas le centre de masse. Soit $d$ soit la distance du centre de masse $C$ par rapport à l’axe, $I_O$ le moment d’inertie autour de l’axe et $\theta$ l’angle entre $OC$ et la verticale. Le poids, appliqué à $C$, a bras de levier $d\sin\theta$ et tend à ramener le corps vers $\theta = 0$, donc l’équation du mouvement rotationnel donne
$$
I_O\,\frac{d^2\theta}{dt^2} = -M g d\sin\theta .
$$
Pour les petites oscillations $\sin\theta \approx \theta$, et l’équation devient celle du mouvement harmonique avec la pulsation $\omega_0 = \sqrt{\dfrac{M g d}{I_O}}$, pour laquelle nous nous référons au sujet des oscillations et du mouvement harmonique. Pour une tige de longueur $L = 1{,}0\,\mathrm{m}$ suspendue d’une extrémité, $d = \dfrac{L}{2}$ et $I_O = \dfrac{1}{3} M L^2$, la période des petites oscillations est donc $T_0 = 2\pi\sqrt{\dfrac{2L}{3g}} = 1{,}64\,\mathrm{s}$.

::grafico{assi=0 uguale=1 poligoni="0.104,0.06 2.104,-3.404 1.896,-3.524 -0.104,-0.06" linee="-0.6,0 0.6,0" segmenti="0,0,0,-3.8;0,-1.732,1,-1.732" vettori="1,-1.732,1,-3.332,Mg" punti="0,0,pieno,O;1,-1.732,pieno,C" etichette="0.12,-1.05,θ;0.85,-0.6,d" xmin=-1.6 xmax=3.2 ymin=-4 ymax=0.6 titolo="Le poids appliqué à $C$ a le bras de levier $d\sin\theta$ sur le pivot $O$ et le couple $-M g d\sin\theta$"}

:::

## Énergie d’un solide en rotation

::::teorema{#energia-cinetica-di-rotazione titolo="Énergie cinétique de rotation"}
L’énergie cinétique d’un corps rigide tournant avec la vitesse angulaire $\omega$ autour d’un axe fixe, à propos duquel il a un moment d’inertie $I$, est
$$
K = \frac{1}{2} I\omega^2 .
$$
Un volant avec $I = 4{,}0\,\mathrm{kg\cdot m^2}$ tournant à $100\,\mathrm{rad/s}$ a une énergie cinétique $K = 2{,}0 \cdot 10^4\,\mathrm{J}$.

:::dimostrazione
La particule de la masse $m_i$ à la distance $R_i$ de l’axe a une vitesse $v_i = |\omega| R_i$, donc
$$
K = \sum_i \frac{1}{2} m_i v_i^2 = \frac{1}{2} \Big( \sum_i m_i R_i^2 \Big)\,\omega^2 = \frac{1}{2} I\omega^2 .
$$
:::
::::

::::teorema{#lavoro-e-potenza-rotazione titolo="Travail et puissance en rotation"}
Laisser tourner un corps rigide autour d’un axe fixe et soit $\tau_z$ le couple axial d’une force appliquée à la caisse. Lorsque le corps tourne par l’angle $d\theta$, la force fait travailler $dW = \tau_z\,d\theta$, indiqué par $W$ pour le distinguer du moment cinétique $L$, et sa puissance est
$$
P = \tau_z\,\omega .
$$
Dans une rotation de $\theta_1$ à $\theta_2$, le travail est $W = \displaystyle\int_{\theta_1}^{\theta_2} \tau_z\,d\theta$, ce qui, pour un couple constant, équivaut à $\tau_z\,(\theta_2 - \theta_1)$. Si l’axe est sans frottement, le travail de toutes les forces appliquées est égal au changement d’énergie cinétique rotationnelle,
$$
W = \frac{1}{2} I\omega_2^2 - \frac{1}{2} I\omega_1^2 ,
$$
c’est le théorème du travail – énergie, traité dans le sujet du travail et de l’énergie. Un moteur qui applique $12\,\mathrm{N\cdot m}$ à un arbre tournant à $100\,\mathrm{rad/s}$ fournit une puissance de $1{,}2\,\mathrm{kW}$.

:::dimostrazione
Le point d’application de la force, à la distance $R$ de l’axe, déplace l’arc $ds = R\,d\theta$ le long de la tangente jusqu’à son cercle. Les composantes radiaux et axiaux de la force sont perpendiculaires au déplacement et ne fonctionnent pas, de sorte que $dW = F_t\,R\,d\theta$, où $F_t$ est la composante tangentielle, est pris positif dans la direction dans laquelle $\theta$ augmente. Les deux mêmes composantes ont un couple axial zéro, donc $\tau_z = F_t R$ et $dW = \tau_z\,d\theta$ ; en divisant par $dt$, nous obtenons $P = \tau_z\,\dfrac{d\theta}{dt} = \tau_z\,\omega$. Pour la dernière égalité, nous additionnons toutes les forces et utilisons l’équation du mouvement rotationnel $\tau_z = I\,\dfrac{d\omega}{dt}$ :
$$
\tau_z\,d\theta = I\,\frac{d\omega}{dt}\,\omega\,dt = I\omega\,d\omega ,
$$
et l’intégration de $\omega_1$ à $\omega_2$ nous obtenons $W = \dfrac{1}{2} I\omega_2^2 - \dfrac{1}{2} I\omega_1^2$.
:::
::::

:::richiamo{titolo="Théorème de König"}
L’énergie cinétique d’un système de particules de masse totale $M$ est la somme de l’énergie cinétique du centre de masse et de l’énergie cinétique $K'$ du mouvement par rapport au centre de masse : $K = \dfrac{1}{2} M v_C^2 + K'$. Nous nous référons au sujet des systèmes de particules, de la quantité de mouvement et des collisions.
:::

::::teorema{#energia-cinetica-corpo-rigido titolo="Énergie cinétique d’un solide"}
Laisser tourner un corps rigide de masse $M$, dont le centre de masse $C$ a la vitesse $v_C$, avec la vitesse angulaire $\omega$ autour d’un axe passant par $C$ de direction fixe, sur lequel il a un moment d’inertie $I_C$. Alors
$$
K = \frac{1}{2} M v_C^2 + \frac{1}{2} I_C\,\omega^2 .
$$
La formule s’applique également lorsqu’aucun point du corps ne reste au repos, comme dans le roulement.

:::dimostrazione
Dans le référentiel qui se translaté par le centre de masse, l’axe par $C$ est fixé et le corps tourne autour avec la vitesse angulaire $\omega$. En utilisant l’expression pour l’énergie cinétique rotationnelle, nous trouvons donc que l’énergie cinétique du mouvement par rapport au centre de masse est $K' = \dfrac{1}{2} I_C\,\omega^2$, et **Théorème de König** donne la revendication.
:::
::::

::::teorema{#energia-potenziale-corpo-rigido titolo="Énergie potentielle de pesanteur d’un solide"}
Dans un champ gravitationnel uniforme, avec l’axe $z$ vertical et pointant vers le haut, l’énergie potentielle d’un corps de masse $M$ est
$$
U = M g z_C ,
$$
où $z_C$ est la hauteur du centre de masse. Une tige de $2{,}0\,\mathrm{kg}$ qui élève son centre de masse de $0{,}50\,\mathrm{m}$ augmente son énergie potentielle de $2{,}0 \cdot 9{,}81 \cdot 0{,}50\,\mathrm{J} = 9{,}81\,\mathrm{J}$.

:::dimostrazione
Summing les énergies potentielles des particules individuelles nous obtenons $U = \sum_i m_i g z_i = g\sum_i m_i z_i = M g z_C$, parce que par définition du centre de masse $\sum_i m_i z_i = M z_C$.
:::
::::

:::osservazione{#conservazione-energia-corpo-rigido titolo="Conservation de l’énergie mécanique"}
Si les forces qui font du travail sont conservatrices et que les contraintes sont idéales, l’énergie mécanique $K + U$ d’un corps rigide est conservée. Un axe fixe sans frottement et le contact en roulant sans glissement sont des contraintes idéales, car leurs forces de réaction sont appliquées aux points de repos et ne fonctionnent donc pas. La conservation de l’énergie donne alors la vitesse angulaire en fonction de la position, sans calculer les accélérations.
:::

:::esempio{titolo="Chute d’une tige pivotant autour d’une extrémité"}
Une tige uniforme de longueur $L = 1{,}2\,\mathrm{m}$, articulée sans frottement à une extrémité, est libérée du repos en position horizontale. Quand il passe par la verticale, le centre de masse est descendu par $\dfrac{L}{2}$, donc la conservation de l’énergie donne
$$
M g\,\frac{L}{2} = \frac{1}{2} \cdot \frac{1}{3} M L^2\,\omega^2
\quad\Longrightarrow\quad
\omega = \sqrt{\frac{3g}{L}} = 4{,}95\,\mathrm{rad/s} .
$$
L’extrémité libre a la vitesse $v = \omega L = \sqrt{3gL} = 5{,}94\,\mathrm{m/s}$, supérieure à la vitesse $\sqrt{2gL} = 4{,}85\,\mathrm{m/s}$ d’une pierre tombant librement de la même hauteur.
:::

## Conservation du moment cinétique

::::teorema{#conservazione-momento-angolare titolo="Conservation du moment cinétique"}
Si le couple résultant des forces extérieures autour d’un point de référence fixe $O$ est nul, le moment cinétique $\vec{L}_O$ du système est constante. Si seul la composante du couple le long d’un axe fixe $z$ est zéro, $L_z$ est conservé ; pour un système qui tourne autour de l’axe et change son propre moment d’inertie, en déplaçant les masses, nous avons
$$
I_1\,\omega_1 = I_2\,\omega_2 .
$$
Les forces à couple axial zéro sont, par exemple, le poids lorsqu’il est parallèle à l’axe et les forces de réaction exercées par un axe sans frottement. De $I_1\,\omega_1 = I_2\,\omega_2$ il s’ensuit qu’un système qui réduit son propre moment d’inertie tourne plus vite.

:::dimostrazione
Par le **bilan du moment cinétique** $\dfrac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)}$. Si $\vec{\tau}_O^{(e)} = \vec{0}$ à chaque instant, la dérivée de $\vec{L}_O$ est zéro, et donc $\vec{L}_O$ est constante. Si seulement $\tau_z^{(e)}$ est zéro, projetant sur le vecteur à unité constante $\hat{k}$ nous obtenons $\dfrac{dL_z}{dt} = 0$, donc $L_z$ est constant. Pour un système qui tourne à chaque instant de façon rigide autour de l’axe, $L_z = I\omega$, comme pour le moment cinétique d’un corps rigide rotatif, et à partir de la constante $L_z$, il suit cette $I_1\omega_1 = I_2\omega_2$.
:::
::::

:::esempio{titolo="Une patineuse ramène les bras contre elle"}
Un patineur tourne avec $\omega_1 = 2{,}0\,\mathrm{rad/s}$ et un moment d’inertie $I_1 = 3{,}0\,\mathrm{kg\cdot m^2}$ autour de l’axe vertical ; en tirant dans ses bras, elle porte le moment d’inertie à $I_2 = 1{,}2\,\mathrm{kg\cdot m^2}$. La friction des patins est négligeable, et le poids et la force de réaction exercée par la glace sont parallèles à l’axe, de sorte que leur couple axial est nul et que $L_z$ est conservé :
$$
\omega_2 = \frac{I_1}{I_2}\,\omega_1 = \frac{3{,}0}{1{,}2} \cdot 2{,}0\,\mathrm{rad/s} = 5{,}0\,\mathrm{rad/s} .
$$
L’énergie cinétique va de $\dfrac{1}{2} I_1\omega_1^2 = 6{,}0\,\mathrm{J}$ à $\dfrac{1}{2} I_2\omega_2^2 = 15\,\mathrm{J}$. L’augmentation de $9{,}0\,\mathrm{J}$ est le travail des muscles du bras, qui exercent des forces internes ; leur couple total est nul, donc ils laissent $L_z$ inchangé, tandis que leur travail modifie l’énergie cinétique.
:::

:::osservazione{#urti-con-asse-fisso titolo="Chocs avec un solide en liaison pivot"}
Lorsqu’un projectile frappe un corps rigide articulé, l’axe exerce une force de réaction impulsive, c’est-à-dire une force très intense pendant très peu de temps, ce qui modifie la quantité de mouvement du système ; la quantité de mouvement n’est donc *pas* conservé. La force de réaction est cependant appliquée sur l’axe et le couple axial est nul, tandis que le poids a un couple fini et que dans le court laps de temps de la collision produit un changement négligeable. Par conséquent, le moment cinétique autour de l’axe est conservé. Pour un projectile de masse $m$ et de vitesse $v_0$ perpendiculaire à l’axe, avec ligne d’action à la distance $d$ de l’axe, qui s’intègre dans un corps au repos avec moment d’inertie $I_O$,
$$
m v_0 d = \left( I_O + m d^2 \right) \omega .
$$
La collision est inélastique, donc l’énergie cinétique n’est pas conservée pendant la collision ; le mouvement subséquent est étudié avec la conservation de l’énergie mécanique.
:::

## Roulement sans glissement

:::definizione{#rotolamento-puro titolo="Roulement sans glissement"}
Une caisse dont la section circulaire de rayon $R$ (roue, cylindre, sphère) se déplace sur une surface fixe est en **laminage pur**, ou des rouleaux sans glisser, si le point de la caisse en contact avec la surface a une vitesse nulle à chaque instant. La vitesse d’un point est la somme de la vitesse $\vec{v}_C$ du centre et de la vitesse $\vec{\omega} \times \vec{r}\,'$ de la rotation autour du centre ; au point de contact, les deux vitesses ont des directions opposées, de sorte que la condition est équivalente à
$$
v_C = \omega R ,
\qquad
a_C = \alpha R ,
$$
où la deuxième égalité est obtenue en différenciant la première. Le point le plus élevé a la vitesse $2 v_C$, et à chaque instant le corps tourne autour du point de contact $P$, avec la vitesse de chaque point proportionnelle à sa distance de $P$. Dans une révolution, le centre avance de $2\pi R$.

::grafico{assi=0 uguale=1 poligoni="4,1 3.985,1.174 3.94,1.342 3.866,1.5 3.766,1.643 3.643,1.766 3.5,1.866 3.342,1.94 3.174,1.985 3,2 2.826,1.985 2.658,1.94 2.5,1.866 2.357,1.766 2.234,1.643 2.134,1.5 2.06,1.342 2.015,1.174 2,1 2.015,0.826 2.06,0.658 2.134,0.5 2.234,0.357 2.357,0.234 2.5,0.134 2.658,0.06 2.826,0.015 3,0 3.174,0.015 3.342,0.06 3.5,0.134 3.643,0.234 3.766,0.357 3.866,0.5 3.94,0.658 3.985,0.826" linee="-0.3,0 6,0" vettori="3,1,4.2,1,v;3,2,5.4,2,2v;2,1,3.2,2.2" segmenti="3,0,3,2;3,0,5.4,2;3,0,2,1" punti="3,0,pieno,P;3,1,pieno,C" xmin=-0.5 xmax=6 ymin=-0.6 ymax=2.8 titolo="En roulant sans glisser le point de contact $P$ est au repos, le centre a la vitesse $v_C = \omega R$ et le point le plus élevé $2 v_C$"}

:::

::::teorema{#energia-cinetica-rotolamento titolo="Énergie cinétique en roulement sans glissement"}
Laisser un corps de masse $M$ et rayon $R$, avec un moment d’inertie $I_C$ autour de l’axe à travers le centre, rouler sans glisser avec la vitesse du centre $v_C$. Alors
$$
K = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2 .
$$
Pour un cylindre solide $K = \dfrac{3}{4} M v_C^2$, pour une sphère solide $K = \dfrac{7}{10} M v_C^2$, pour un anneau $K = M v_C^2$, donc pour une masse égale et vitesse, le corps avec la masse plus loin de l’axe a plus d’énergie.

:::dimostrazione
De l’expression pour l’**énergie cinétique d’un solide**, nous avons $K = \dfrac{1}{2} M v_C^2 + \dfrac{1}{2} I_C\,\omega^2$, et en roulis sans glisser $\omega = \dfrac{v_C}{R}$ ; nous obtenons la réclamation par substitution. Le même résultat est que le mouvement est considéré comme une rotation autour du point de contact $P$, avec le moment d’inertie $I_P = I_C + M R^2$ par le **théorème de Huygens-Steiner** :
$$
K = \frac{1}{2} I_P\,\omega^2 = \frac{1}{2}\left( I_C + M R^2 \right) \frac{v_C^2}{R^2} .
$$
:::
::::

::::teorema{#rotolamento-piano-inclinato titolo="Roulement sur un plan incliné"}
Un corps de masse $M$ et rayon $R$, avec un moment d’inertie $I_C = k M R^2$ autour de l’axe à travers le centre, roule sans glisser vers le bas un plan incliné à un angle $\beta$, désigné par $\beta$ parce que dans ce sujet $\alpha$ est l’accélération angulaire. Ensuite, l’accélération du centre et la force de frottement statique sont
$$
a_C = \frac{g\sin\beta}{1 + k} ,
\qquad
f = \frac{k}{1 + k}\,M g\sin\beta ,
$$
et le roulement sans glissement n’est possible que si le coefficient de frottement statique satisfait $\mu_s \geq \dfrac{k}{1 + k}\tan\beta$. Le coefficient $k$ est égal à $\dfrac{2}{5}$ pour la sphère solide, $\dfrac{1}{2}$ pour le cylindre solide et $1$ pour le cycle, de sorte que les accélérations sont $\dfrac{5}{7} g\sin\beta$, $\dfrac{2}{3} g\sin\beta$ et $\dfrac{1}{2} g\sin\beta$. Ils sont plus petits que l’accélération $g\sin\beta$ d’un bloc coulissant sans frottement et ne dépendent ni de la masse ni du rayon, donc le long du même plan la sphère arrive avant le cylindre et le cylindre avant l’anneau.

::grafico{assi=0 uguale=1 poligoni="0,0 5.196,0 0,3;3.5,2.711 3.485,2.885 3.44,3.053 3.366,3.211 3.266,3.354 3.143,3.477 3,3.577 2.842,3.651 2.674,3.696 2.5,3.711 2.326,3.696 2.158,3.651 2,3.577 1.857,3.477 1.734,3.354 1.634,3.211 1.56,3.053 1.515,2.885 1.5,2.711 1.515,2.537 1.56,2.369 1.634,2.211 1.734,2.068 1.857,1.945 2,1.845 2.158,1.771 2.326,1.726 2.5,1.711 2.674,1.726 2.842,1.771 3,1.845 3.143,1.945 3.266,2.068 3.366,2.211 3.44,2.369 3.485,2.537" vettori="2.5,2.711,2.5,0.711,Mg;2,1.845,2.425,2.581,N;2,1.845,1.567,2.095,f" punti="2.5,2.711,pieno,C" riferimento="4.2,3.2,-30,1.0,x,y" etichette="4.25,0.12,β" xmin=-0.5 xmax=5.8 ymin=-0.5 ymax=4.3 titolo="La caisse de roulement est actionnée par le poids à $C$, la force normale $\vec{N}$ et la frottement statique $\vec{f}$ au point de contact"}

:::dimostrazione
Nous orienteons l’axe $x$ le long du plan vers le bas. Le corps est actionné par le poids $M\vec{g}$, appliqué à $C$, et au point de contact par la force normale $\vec{N}$ et la frottement statique $\vec{f}$, qui est supposé pointer vers le haut du plan. On applique le théorème de la quantité de mouvement le long du plan et celui du moment cinétique au centre de masse, en choisissant comme sens positif de rotation celui de la descente. Avec la condition de roulement sans glissement, on obtient le système
$$
\begin{cases}
M g\sin\beta - f = M a_C \\[4pt]
f R = k M R^2\,\alpha \\[4pt]
a_C = \alpha R
\end{cases}
$$
Le poids et la force normale n’apparaissent pas dans la deuxième équation, car le poids est appliqué à $C$ et la ligne d’action de la force normale passe par $C$. À partir des deuxième et troisième équations $f = k M a_C$, et en remplaçant dans la première $M g\sin\beta = (1 + k) M a_C$, à partir de laquelle $a_C$ et $f$ suivent ; depuis $f > 0$, la direction supposée est la bonne. Perpendiculaire au plan, l’accélération est nulle, donc $N = M g\cos\beta$. Le frottement statique satisfait $f \leq \mu_s N$, c’est-à-dire $\dfrac{k}{1 + k}\,M g\sin\beta \leq \mu_s M g\cos\beta$, ce qui est équivalent à la condition sur $\mu_s$.
:::
::::

:::osservazione{#attrito-nel-rotolamento titolo="Frottement et énergie lors du roulement"}
En roulant sans glisser la force de frottement est statique et agit sur le point de contact, qui a une vitesse nulle ; sa puissance $\vec{f} \cdot \vec{v}_P$ est donc nulle, et la friction ne fonctionne *pas*. Par conséquent, l’énergie mécanique est conservée, et pour un corps qui commence du repos et descend à travers une différence de hauteur $h$
$$
M g h = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2
\quad\Longrightarrow\quad
v_C = \sqrt{\frac{2 g h}{1 + k}} .
$$
La friction est néanmoins nécessaire, car son couple autour du centre fait augmenter la vitesse angulaire ; sur un plan lisse, un corps partant du repos glisse sans tourner, avec $v_C = \sqrt{2 g h}$.
:::

## Équilibre statique du solide

::::teorema{#condizioni-di-equilibrio titolo="Conditions d’équilibre du solide"}
Un corps rigide au repos est maintenu au repos si et seulement si les forces extérieures résultantes et leur couple résultant autour d’un point de référence $O$ sont nulles :
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{\tau}_O^{(e)} = \vec{0}
\end{cases}
$$
Avec toutes les forces dans un plan $xy$, le système réduit à trois équations scalaires, $R_x = 0$, $R_y = 0$ et $\tau_z = 0$, qui déterminent au plus trois inconnues, par exemple les forces de contrainte. La seconde condition empêche le corps de commencer à tourner ; par exemple, deux forces opposées sur des droites d’action distinctes ont un résultat nul, mais elles forment un **couple** avec un couple non nul.

:::dimostrazione
Si le corps reste au repos, l’élan et le moment cinétique sont nuls à chaque instant, et leurs dérivées aussi ; par l’élan linéaire et angulaire équilibrent $\vec{R}^{(e)} = M\vec{a}_C = \vec{0}$ et $\vec{\tau}_O^{(e)} = \dfrac{d\vec{L}_O}{dt} = \vec{0}$. Inversement, que les deux conditions soient remplies. Par l’équilibre linéaire de la quantité de mouvement, le centre de masse, initialement au repos, reste au repos. Le couple autour du centre de masse est $\vec{\tau}_C^{(e)} = \vec{\tau}_O^{(e)} + \overrightarrow{CO} \times \vec{R}^{(e)} = \vec{0}$, donc par le balance angulaire de l’élan autour du centre de masse le moment cinétique, initialement zéro, reste zéro. Pour un corps rigide, le moment cinétique autour du centre de masse est zéro seulement si le corps ne tourne pas, donc le corps reste au repos.
:::
::::

:::osservazione{#scelta-del-polo titolo="Choix du point de référence"}
Si le résultat des forces est zéro, le couple résultant est le même pour chaque point de référence. En effet, passant du point de référence $O$ au point de référence $O'$,
$$
\vec{\tau}_{O'} = \sum_i \big( \overrightarrow{O'O} + \overrightarrow{OP_i} \big) \times \vec{F}_i = \overrightarrow{O'O} \times \vec{R} + \vec{\tau}_O ,
$$
et le premier terme est zéro lorsque $\vec{R} = \vec{0}$. Dans les exercices statiques, le point de référence est donc choisi lorsqu’une force inconnue est appliquée, car le couple de cette force est nul et l’équation de couple contient un nombre inconnu de moins.
:::

:::definizione{#leva titolo="Levier"}
Un **levier** est un corps rigide, généralement une tige, libre de tourner autour d’un point fixe appelé le point d’appui, sur lequel une force de charge $\vec{F}_1$ et une force d’effort $\vec{F}_2$ agissent avec les bras de levier $b_1$ et $b_2$ autour du point d’appui. Ne pas tenir compte du poids du levier, la balance des couples autour du point d’appui donne la **loi du levier**
$$
F_2\,b_2 = F_1\,b_1 ,
$$
alors que la force de réaction exercée par le point d’appui équilibre le résultat. Pour soulever un bloc qui presse avec $600\,\mathrm{N}$ sur une barre de crow, avec un bras de charge de $0{,}30\,\mathrm{m}$ et un bras d’effort de $0{,}90\,\mathrm{m}$, une force de $200\,\mathrm{N}$ suffit.

::grafico{assi=0 uguale=1 poligoni="-1.2,1.5 3.2,1.5 3.2,1.7 -1.2,1.7;-0.45,0 0.45,0 0,1.5" linee="-1,0 1,0" vettori="-1,3.4,-1,1.72,F₁;3,2.28,3,1.72,F₂" segmenti="-1,1.5,-1,1.1;3,1.5,3,1.1;-1,1.1,0,1.1;0,1.1,3,1.1" etichette="-0.65,0.75,b₁;1.4,0.75,b₂" xmin=-1.8 xmax=3.8 ymin=-0.4 ymax=3.6 titolo="Levier avec le pivot entre les deux forces : avec $b_2 = 3 b_1$, la force d’effort est un tiers de la force de charge"}

:::

:::esempio{titolo="Échelle appuyée contre un mur"}
Une échelle uniforme de masse $m$ et de longueur $\ell$ s’appuie contre une paroi verticale lisse et forme l’angle $\theta$ avec le plancher, qui a un coefficient de frottement statique $\mu_s$. L’échelle est actionnée par le poids, appliqué au point médian, la force normale $N$ et la friction $f$ du plancher au pied $A$, et la force de réaction $N_p$ exercée par la paroi, horizontalement parce que la paroi est lisse. Avec l’axe $x$, l’axe $y$ vertical et les couples calculés autour de $A$, les conditions d’équilibre sont :
$$
\begin{cases}
N_p - f = 0 \\[4pt]
N - m g = 0 \\[4pt]
m g\,\dfrac{\ell}{2}\cos\theta - N_p\,\ell\sin\theta = 0
\end{cases}
$$
donc $N = m g$ et $f = N_p = \dfrac{m g}{2\tan\theta}$. L’échelle reste au repos si $f \leq \mu_s N$, c’est-à-dire si $\tan\theta \geq \dfrac{1}{2\mu_s}$, donc plus l’angle $\theta$ est petit, plus il faut de frottement. Pour $\theta = 60^\circ$ nous avons besoin de $\mu_s \geq 0{,}29$.

::grafico{assi=0 uguale=1 poligoni="2.5,0 2.673,0.1 0.173,4.43 0,4.33" linee="0,5 0,0 5,0" vettori="1.25,2.165,1.25,0.165,mg;2.5,0,2.5,2,N;2.5,0,1.923,0,f;0,4.33,0.577,4.33,Nₚ" punti="2.5,0,pieno,A;1.25,2.165,pieno" etichette="1.85,0.32,θ" xmin=-0.6 xmax=5.2 ymin=-0.6 ymax=5 titolo="Force sur l’échelle en s’appuyant sur un mur lisse : le poids au point médian, $\vec{N}$ et $\vec{f}$ au pied $A$, $\vec{N}_p$ horizontalement au sommet"}

:::
