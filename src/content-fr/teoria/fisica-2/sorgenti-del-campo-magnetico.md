---
titolo: "Sources du champ magnétique"
sommario: "Champ magnétique créé par des courants, loi de Biot et Savart, champ d’un fil, d’une spire et d’un arc de cercle. Force entre fils parallèles, définition de l’ampère et applications du théorème d’Ampère au fil, au câble coaxial, au solénoïde et au tore. Flux du champ magnétique et introduction aux matériaux magnétiques."
---

## Loi de Biot et Savart

Dans ce chapitre, les courants sont stationnaires et les conducteurs sont dans le vide, sauf dans l’étude des matériaux magnétiques. Les fils sont minces, c’est-à-dire que les dimensions de leur section sont négligeables devant les distances considérées.

:::richiamo{titolo="Produit vectoriel"}
Le produit vectoriel $\vec{a} \times \vec{b}$ est le vecteur de norme $a\,b\sin\varphi$, où $\varphi \in [0, \pi]$ est l’angle entre les deux vecteurs. Il est perpendiculaire à $\vec{a}$ et à $\vec{b}$ et son sens est donné par la règle de la main droite. En particulier, $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$ et $\hat{k} \times \hat{\imath} = \hat{\jmath}$. Voir le chapitre d’algèbre linéaire sur les vecteurs.
:::

:::teorema{#legge-di-biot-savart titolo="Loi de Biot et Savart"}
Considérons un circuit constitué d’un fil mince parcouru par un courant stationnaire $I$. Un élément infinitésimal de fil, représenté par le vecteur $d\vec{l}$ tangent au fil et orienté dans le sens du courant, crée au point $P$ le champ magnétique
$$
d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l} \times \hat{r}}{r^2} ,
$$
où $\vec{r}$ est le vecteur qui va du segment au point $P$, $r$ est sa norme et $\hat{r}$ son vecteur unitaire. Le champ de l’ensemble du circuit est la somme de toutes les contributions :
$$
\vec{B}(P) = \frac{\mu_0 I}{4\pi} \oint \frac{d\vec{l} \times \hat{r}}{r^2} .
$$
La constante $\mu_0 = 4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ est la **perméabilité magnétique du vide**. La loi Biot-Savart est une loi expérimentale, obtenue en 1820 à partir de mesures du champ produit par des fils de différentes formes, et elle donne le champ magnétique des courants comme la loi de Coulomb donne le champ électrique de charges.

La norme de la contribution est $dB = \dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl\,\sin\varphi}{r^2}$, avec $\varphi$ l’angle entre $d\vec{l}$ et $\vec{r}$, et elle est nulle aux points alignés avec le segment. Par exemple, un segment $1{,}0\,\mathrm{mm}$ long d’un fil portant $10\,\mathrm{A}$ produit, à un point $5{,}0\,\mathrm{cm}$ dans la direction perpendiculaire au fil, la contribution $dB = 10^{-7} \cdot \dfrac{10 \cdot 1{,}0 \cdot 10^{-3}}{(5{,}0 \cdot 10^{-2})^2}\,\mathrm{T} = 4{,}0 \cdot 10^{-7}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="4.200,3.000 4.192,3.038 4.170,3.070 4.138,3.092 4.100,3.100 4.062,3.092 4.030,3.070 4.008,3.038 4.000,3.000 4.008,2.962 4.030,2.930 4.062,2.908 4.100,2.900 4.138,2.908 4.170,2.930 4.192,2.962 4.200,3.000;4.030,2.930 4.170,3.070;4.030,3.070 4.170,2.930;0,-0.6 0,4.6" vettori="0,1.4,0,2.3;0,1.85,3.4,3.6,r" punti="3.4,3.6,pieno,P" etichette="-0.85,1.75,I dl;0.25,2.55,φ;4.35,2.85,dB" xmin=-1 xmax=5.2 ymin=-0.8 ymax=4.6 titolo="Le segment $d\vec{l}$ du fil produit à $P$ la contribution $d\vec{B}$, perpendiculaire à la fois à $d\vec{l}$ et à $\vec{r}$ : ici il pointe dans la page"}

:::

:::osservazione{#regola-mano-destra titolo="Direction et sens du champ"}
La contribution $d\vec{B}$ est perpendiculaire au plan contenant $d\vec{l}$ et $\vec{r}$, et sa direction est trouvée avec la **règle de la main droite** : avec le pouce dans la direction du courant, les doigts enroulés indiquent la direction dans laquelle le champ circule autour du fil. Dans les figures, le symbole $\odot$ indique un vecteur hors de la page et le symbole $\otimes$ un vecteur dans la page.

Un courant constant circule dans un circuit fermé, de sorte que seule l’intégrale étendue à l’ensemble du circuit a une signification mesurable ; la contribution d’une partie, par exemple d’un segment droit, doit être ajoutée à celle du reste du circuit, ou négligée si le reste est loin.
:::

## Champ d’un fil rectiligne

::::teorema{#campo-segmento-rettilineo titolo="Champ créé par un segment rectiligne"}
Considérer un segment droit d’un circuit, qui transporte le courant $I$, et un point $P$ à la distance $d$ de la droite du segment. Soit $H$ soit le pied de la perpendiculaire tirée de $P$ à la droite, et que $s$ soit la coordonnée le long de la droite avec l’origine à $H$, orienté dans la direction du courant ; le segment va de $s_1$ à $s_2$, avec $s_1 < s_2$. La contribution du segment au champ à $P$ est perpendiculaire au plan contenant le fil et $P$, et a une norme
$$
B = \frac{\mu_0 I}{4\pi d} \left( \frac{s_2}{\sqrt{s_2^2 + d^2}} - \frac{s_1}{\sqrt{s_1^2 + d^2}} \right) = \frac{\mu_0 I}{4\pi d}\,(\sin\theta_2 - \sin\theta_1) ,
$$
où $\theta_1$ et $\theta_2$ sont les angles entre $PH$ et les droites reliant $P$ aux paramètres, pris positif sur le côté vers lequel le courant s’écoule et négatif sur le côté opposé.

La formule est utilisée pour les circuits en segments droits, comme une boucle carrée ou rectangulaire : le champ en un point est la somme vectorielle des contributions des côtés. Pour un segment $30\,\mathrm{cm}$ long portant $5{,}0\,\mathrm{A}$, à un point à $d = 10\,\mathrm{cm}$ de son point médian, nous avons $s_2 = -s_1 = 0{,}15\,\mathrm{m}$, donc $B = \dfrac{10^{-7} \cdot 5{,}0}{0{,}10} \cdot 2 \cdot \dfrac{0{,}15}{\sqrt{0{,}15^2 + 0{,}10^2}}\,\mathrm{T} \approx 8{,}3 \cdot 10^{-6}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="0.853,2.200 0.845,2.239 0.823,2.273 0.789,2.295 0.750,2.303 0.711,2.295 0.677,2.273 0.655,2.239 0.647,2.200 0.655,2.161 0.677,2.127 0.711,2.105 0.750,2.097 0.789,2.105 0.823,2.127 0.845,2.161 0.853,2.200;-1.5,0 3.5,0" vettori="1.1,0,2.3,0,I" segmenti="0,2.2,-1.5,0;0,2.2,3.5,0;0,2.2,0,0" punti="0.750,2.200,pieno;0,2.2,pieno,P;0,0,pieno,H;-1.5,0,pieno;3.5,0,pieno" etichette="-0.62,1.3,θ₁;0.32,1.45,θ₂;-0.38,0.75,d;-1.75,-0.5,s₁;3.35,-0.5,s₂;0.95,2.05,B" xmin=-2.2 xmax=4.2 ymin=-0.9 ymax=2.8 titolo="Segment droit de $s_1$ à $s_2$ et point $P$ à la distance $d$ ; le courant à droite le champ à $P$ indique hors de la page"}

:::dimostrazione
Nous choisissons l’axe $x$ le long du fil, avec l’origine à $H$ et orienté comme le courant, et l’axe $y$ vers $P$, de sorte que $P = (0, d)$. Le segment infinitésimal à la position $s$ est $d\vec{l} = ds\,\hat{\imath}$, et le vecteur allant du segment à $P$ est $\vec{r} = -s\,\hat{\imath} + d\,\hat{\jmath}$, de norme $\sqrt{s^2 + d^2}$. Comme $\hat{\imath} \times \hat{\imath} = \vec{0}$ et $\hat{\imath} \times \hat{\jmath} = \hat{k}$,
$$
d\vec{l} \times \vec{r} = d\,ds\,\hat{k} ,
\qquad
d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l} \times \vec{r}}{r^3} = \frac{\mu_0 I}{4\pi}\,\frac{d\,ds}{(s^2 + d^2)^{\frac{3}{2}}}\,\hat{k} .
$$
Toutes les contributions sont donc de même direction et de même sens que $\hat{k}$. Leurs normes s’additionnent. Avec la substitution $s = d\tan u$ nous avons $ds = \dfrac{d}{\cos^2 u}\,du$ et $(s^2 + d^2)^{\frac{3}{2}} = \dfrac{d^3}{\cos^3 u}$, donc
$$
\int \frac{d\,ds}{(s^2 + d^2)^{\frac{3}{2}}} = \frac{1}{d} \int \cos u\,du = \frac{\sin u}{d} = \frac{s}{d\sqrt{s^2 + d^2}} + c .
$$
L’évaluation de la primitive entre $s_1$ et $s_2$ nous obtient la revendication ; enfin $\dfrac{s_i}{\sqrt{s_i^2 + d^2}} = \sin\theta_i$, parce que $s_i$ est la jambe opposée $\theta_i$ dans le triangle droit avec la jambe $PH = d$.
:::
::::

::::teorema{#campo-filo-rettilineo titolo="Champ d’un fil rectiligne infini"}
Un fil droit infini transportant le courant $I$ produit, à la distance $d$ du fil, un champ de norme
$$
B = \frac{\mu_0 I}{2\pi d} .
$$
Les lignes de champ sont des cercles centrés sur le fil, dans des plans perpendiculaires au fil, traversés dans la direction donnée par la règle de droite. Un fil **semi-infini** se terminant au pied $H$ de la perpendiculaire tirée de $P$ produit à $P$ un champ de norme $\dfrac{\mu_0 I}{4\pi d}$, la moitié de celui précédent.

Le fil infini est le modèle d’un long fil droit, aux points dont la distance du fil est petite par rapport à la distance des extrémités et du reste du circuit. Un fil portant $10\,\mathrm{A}$ produit à $2{,}0\,\mathrm{cm}$ le champ $B = \dfrac{4\pi \cdot 10^{-7} \cdot 10}{2\pi \cdot 0{,}020}\,\mathrm{T} = 1{,}0 \cdot 10^{-4}\,\mathrm{T}$, du même ordre de grandeur que le champ magnétique de la Terre, qui est quelques fois $10^{-5}\,\mathrm{T}$.

::grafico{punti="0.000,0.000,pieno" assi=0 uguale=1 unicolore=1 linee="0.116,0.000 0.107,0.044 0.082,0.082 0.044,0.107 0.000,0.116 -0.044,0.107 -0.082,0.082 -0.107,0.044 -0.116,0.000 -0.107,-0.044 -0.082,-0.082 -0.044,-0.107 -0.000,-0.116 0.044,-0.107 0.082,-0.082 0.107,-0.044 0.116,-0.000;1.00,0.00 0.98,0.17 0.94,0.34 0.87,0.50 0.77,0.64 0.64,0.77 0.50,0.87 0.34,0.94 0.17,0.98 0.00,1.00 -0.17,0.98 -0.34,0.94 -0.50,0.87 -0.64,0.77 -0.77,0.64 -0.87,0.50 -0.94,0.34 -0.98,0.17 -1.00,0.00 -0.98,-0.17 -0.94,-0.34 -0.87,-0.50 -0.77,-0.64 -0.64,-0.77 -0.50,-0.87 -0.34,-0.94 -0.17,-0.98 -0.00,-1.00 0.17,-0.98 0.34,-0.94 0.50,-0.87 0.64,-0.77 0.77,-0.64 0.87,-0.50 0.94,-0.34 0.98,-0.17 1.00,-0.00;2.00,0.00 1.97,0.35 1.88,0.68 1.73,1.00 1.53,1.29 1.29,1.53 1.00,1.73 0.68,1.88 0.35,1.97 0.00,2.00 -0.35,1.97 -0.68,1.88 -1.00,1.73 -1.29,1.53 -1.53,1.29 -1.73,1.00 -1.88,0.68 -1.97,0.35 -2.00,0.00 -1.97,-0.35 -1.88,-0.68 -1.73,-1.00 -1.53,-1.29 -1.29,-1.53 -1.00,-1.73 -0.68,-1.88 -0.35,-1.97 -0.00,-2.00 0.35,-1.97 0.68,-1.88 1.00,-1.73 1.29,-1.53 1.53,-1.29 1.73,-1.00 1.88,-0.68 1.97,-0.35 2.00,-0.00;3.00,0.00 2.95,0.52 2.82,1.03 2.60,1.50 2.30,1.93 1.93,2.30 1.50,2.60 1.03,2.82 0.52,2.95 0.00,3.00 -0.52,2.95 -1.03,2.82 -1.50,2.60 -1.93,2.30 -2.30,1.93 -2.60,1.50 -2.82,1.03 -2.95,0.52 -3.00,0.00 -2.95,-0.52 -2.82,-1.03 -2.60,-1.50 -2.30,-1.93 -1.93,-2.30 -1.50,-2.60 -1.03,-2.82 -0.52,-2.95 -0.00,-3.00 0.52,-2.95 1.03,-2.82 1.50,-2.60 1.93,-2.30 2.30,-1.93 2.60,-1.50 2.82,-1.03 2.95,-0.52 3.00,-0.00" vettori="2,0,2,1.15,B;0,3,-1.15,3;-1,0,-1,-0.75;0,-2,1.15,-2" segmenti="0,0,2,0" etichette="0.22,0.3,I;0.95,-0.42,d" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Lignes de champ d’un fil infini transportant le courant $I$ hors de la page : cercles concentriques traversés dans le sens antihoraire, avec $B = \dfrac{\mu_0 I}{2\pi d}$"}

:::dimostrazione
Nous appliquons le théorème sur le champ d’un segment droit. Pour le fil infini $s_1 \to -\infty$ et $s_2 \to +\infty$, donc $\sin\theta_1 \to -1$ et $\sin\theta_2 \to 1$, et
$$
B = \frac{\mu_0 I}{4\pi d}\,\bigl(1 - (-1)\bigr) = \frac{\mu_0 I}{2\pi d} .
$$
Pour le fil semi-infini se terminant à $H$ nous avons $s_1 = 0$ et $s_2 \to +\infty$, ou $s_1 \to -\infty$ et $s_2 = 0$ ; dans les deux cas, la différence des sinus est égale à $1$ et $B = \dfrac{\mu_0 I}{4\pi d}$.
:::
::::

## Champ d’une spire et d’un arc de cercle

::::teorema{#campo-spira-asse titolo="Champ d’une spire circulaire sur son axe"}
Considérer une boucle circulaire de rayon $R$ portant le courant $I$, et un point $P$ sur son axe à la distance $z$ du centre. Le champ à $P$ est dirigé le long de l’axe et a une norme
$$
B = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{\frac{3}{2}}} ,
$$
avec la direction donnée par la règle de droite : les doigts étant enroulés dans la direction du courant, le pouce indique la direction du champ. Au centre de la boucle, c’est-à-dire pour $z = 0$, le champ est égal
$$
B = \frac{\mu_0 I}{2R} .
$$
Une bobine plate de tours superposés $N$ produit un champ $N$ fois plus grand. Pour une boucle de rayon $10\,\mathrm{cm}$ portant $5{,}0\,\mathrm{A}$, le champ au centre est $\dfrac{4\pi \cdot 10^{-7} \cdot 5{,}0}{2 \cdot 0{,}10}\,\mathrm{T} \approx 3{,}1 \cdot 10^{-5}\,\mathrm{T}$ ; au point de l’axe avec $z = R$, le dénominateur augmente par le facteur $2^{\frac{3}{2}} \approx 2{,}83$, et le champ tombe à environ $1{,}1 \cdot 10^{-5}\,\mathrm{T}$.

::grafico{linee="0.129,2.300 0.119,2.349 0.091,2.391 0.049,2.419 0.000,2.429 -0.049,2.419 -0.091,2.391 -0.119,2.349 -0.129,2.300 -0.119,2.251 -0.091,2.209 -0.049,2.181 -0.000,2.171 0.049,2.181 0.091,2.209 0.119,2.251 0.129,2.300;0.129,-2.300 0.119,-2.251 0.091,-2.209 0.049,-2.181 0.000,-2.171 -0.049,-2.181 -0.091,-2.209 -0.119,-2.251 -0.129,-2.300 -0.119,-2.349 -0.091,-2.391 -0.049,-2.419 -0.000,-2.429 0.049,-2.419 0.091,-2.391 0.119,-2.349 0.129,-2.300;-0.091,-2.391 0.091,-2.209;-0.091,-2.209 0.091,-2.391" assi=0 uguale=1 curve="0.45*cos(t),2*sin(t),0,6.29" segmenti="-1.2,0,5.9,0;0,0,0,2" vettori="0,2,4,0,r;4,0,4.6,1.2,dB;4,0,5.2,0,B;4,0,4.6,-1.2,dB" punti="0.000,2.300,pieno;4,0,pieno,P;0,0,pieno" etichette="-0.45,1.0,R;1.9,-0.45,z;5.95,-0.4,axe" xmin=-1.4 xmax=6.6 ymin=-2.7 ymax=2.7 titolo="Loop vu bord-on : les contributions $d\vec{B}$ de deux segments opposés ont des composantes opposés perpendiculaires à l’axe, et la composante le long de l’axe reste"}

:::dimostrazione
Nous prenons l’axe $z$ le long de l’axe de la boucle. Chaque segment $d\vec{l}$ de la boucle est tangent au cercle, donc perpendiculaire au vecteur $\vec{r}$ allant du segment à $P$, qui a une norme $r = \sqrt{R^2 + z^2}$. La contribution a donc pour norme
$$
dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{R^2 + z^2}
$$
et est perpendiculaire à $\vec{r}$, dans le plan contenant l’axe et le segment. Le segment diamétralement opposé donne une contribution de la même norme, avec la composante opposé perpendiculaire à l’axe ; d’où les composantes perpendiculaires à l’axe annulent par paires, et la composante le long de l’axe reste. Puisque $d\vec{B}$ est perpendiculaire à $\vec{r}$, l’angle entre $d\vec{B}$ et l’axe est égal à l’angle entre $\vec{r}$ et le rayon de la boucle, dont le cosinus est $\dfrac{R}{r}$. En gros sur tout le cercle, de longueur $2\pi R$,
$$
B = \oint \frac{\mu_0 I\,dl}{4\pi\,r^2}\,\frac{R}{r} = \frac{\mu_0 I R}{4\pi\,(R^2 + z^2)^{\frac{3}{2}}}\,2\pi R = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#campo-arco titolo="Champ au centre d’un arc de cercle"}
Un arc circulaire de rayon $R$ et d’angle $\varphi$, mesuré en radians, portant le courant $I$, produit au centre $C$ du cercle un champ perpendiculaire au plan de l’arc, de norme
$$
B = \frac{\mu_0 I \varphi}{4\pi R} .
$$
Pour $\varphi = 2\pi$, nous récupérons le champ au centre de la boucle. Les segments radiaux droit, c’est-à-dire ceux alignés avec le centre, ne contribuent pas au champ à $C$, car pour eux $d\vec{l}$ est parallèle à $\vec{r}$ et le produit vectoriel est zéro. Le théorème donne donc le champ au centre des circuits en arcs et en rayons : un circuit en forme de quart de cercle, de rayon $4{,}0\,\mathrm{cm}$ et portant $6{,}0\,\mathrm{A}$, produit au centre le champ de l’arc, $B = \dfrac{\mu_0 I}{8R} = \dfrac{4\pi \cdot 10^{-7} \cdot 6{,}0}{8 \cdot 0{,}040}\,\mathrm{T} \approx 2{,}4 \cdot 10^{-5}\,\mathrm{T}$.

:::dimostrazione
Pour chaque segment de l’arc, le vecteur $\vec{r}$ allant du segment à $C$ est dirigé le long du rayon et a une norme $R$, tandis que $d\vec{l}$ est tangent ; donc $|d\vec{l} \times \hat{r}| = dl$, et toutes les contributions sont perpendiculaires au plan de l’arc avec la même direction. Summit les normes le long de l’arc, de la longueur $R\varphi$,
$$
B = \frac{\mu_0 I}{4\pi R^2} \int_{\text{arc}} dl = \frac{\mu_0 I}{4\pi R^2}\,R\varphi = \frac{\mu_0 I \varphi}{4\pi R} .
$$
:::
::::

:::osservazione{#spira-dipolo-magnetico titolo="La spire comme dipôle magnétique"}
A une grande distance de la boucle, c’est-à-dire pour $z \gg R$, nous avons $(R^2 + z^2)^{\frac{3}{2}} \approx z^3$, et le champ sur l’axe devient
$$
B \approx \frac{\mu_0 I R^2}{2 z^3} = \frac{\mu_0\,\mu}{2\pi z^3} ,
$$
où $\mu = I\pi R^2$ est la grandeur du **moment magnétique** $\vec{\mu} = I A\,\hat{n}$ de la boucle, introduite dans le sujet sur le champ magnétique et la force de Lorentz. L’expression a la même forme que le champ électrique sur l’axe d’un dipôle, $E = \dfrac{p}{2\pi\varepsilon_0 z^3}$ ; pour cette raison une petite boucle est appelée un **dipôle magnétique**, et ses lignes de champ lointain ont la même forme que celles d’un dipôle électrique et d’un petit aimant.
:::

## Force entre fils parallèles et définition de l’ampère

:::richiamo{titolo="Force magnétique exercée sur un fil rectiligne"}
Un segment droit de fils de longueur $\ell$, portant le courant $I$ et placé dans un champ magnétique uniforme $\vec{B}$, subit la force $\vec{F} = I\,\vec{\ell} \times \vec{B}$, où $\vec{\ell}$ a une norme $\ell$ et la direction du courant. Voir le sujet sur le champ magnétique et la force de Lorentz.
:::

::::teorema{#forza-tra-fili-paralleli titolo="Force entre deux fils parallèles"}
Considérer deux fils linéaires parallèles infinis, à distance $d$ sous vide, transportant les courants $I_1$ et $I_2$. Sur chaque segment de longueur $\ell$ de chaque fil, il y a une force perpendiculaire aux fils, dans le plan qui les contient, de norme
$$
F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
La force est **attractive** si les courants sont dans la même direction et **répulsif** s’ils sont dans des directions opposées. Les forces sur les deux fils sont opposées, en accord avec la troisième loi de Newton. La force par unité de longueur $\dfrac{F}{\ell}$ ne dépend pas de la longueur du segment : deux fils $1\,\mathrm{m}$ séparés, tous deux porteurs de $1\,\mathrm{A}$, s’attirent l’un l’autre avec $2 \cdot 10^{-7}\,\mathrm{N}$ pour chaque mètre de longueur.

::grafico{assi=0 uguale=1 linee="3.537,3.000 3.530,3.033 3.511,3.061 3.483,3.080 3.450,3.087 3.417,3.080 3.389,3.061 3.370,3.033 3.363,3.000 3.370,2.967 3.389,2.939 3.417,2.920 3.450,2.913 3.483,2.920 3.511,2.939 3.530,2.967 3.537,3.000;3.389,2.939 3.511,3.061;3.389,3.061 3.511,2.939;0,0 0,4;3,0 3,4" vettori="0,0.4,0,1.4,I₁;3,0.4,3,1.4,I₂;0,2.4,0.95,2.4,F;3,2.4,2.05,2.4,F" segmenti="0,3.6,3,3.6" punti="0,2.4,pieno;3,2.4,pieno" etichette="1.42,3.75,d;3.65,2.85,B₁" xmin=-1 xmax=4.4 ymin=-0.3 ymax=4.2 titolo="Deux fils parallèles parcourus par des courants de même sens. À l’emplacement du deuxième fil, le champ $\vec{B}_1$ du premier fil est dirigé vers l’intérieur de la page. Les forces sont attractives"}

:::dimostrazione
Nous plaçons le fil $1$ le long de l’axe $z$, avec le courant $I_1$ vers $+\hat{k}$, et le fil $2$ dans le plan $xz$ à la distance $d$, au point avec abscisse $x = d$. Par le théorème sur le champ d’un fil droit infini, aux points de fil $2$, le champ de fil $1$ a norme $B_1 = \dfrac{\mu_0 I_1}{2\pi d}$ ; sa direction, par la règle de droite, est celle de $+\hat{\jmath}$, et il est la même sur tout le fil $2$. Le champ est donc uniforme le long du fil $2$, et par la formule de la force magnétique sur un fil droit, si $I_2$ est dans la même direction que $I_1$,
$$
\vec{F}_2 = I_2\,\ell\,\hat{k} \times B_1\,\hat{\jmath} = -\frac{\mu_0 I_1 I_2\,\ell}{2\pi d}\,\hat{\imath} .
$$
La force est dirigée vers le fil $1$. Elle est donc attractive. Si $I_2$ est dans la direction opposée, $\vec{\ell}$ inverse la direction, et la force inverse avec elle et devient répulsive.
:::
::::

:::definizione{#definizione-ampere titolo="Définition de l’ampère"}
Jusqu’en 2019, le **Ampère** était défini par la force entre les fils parallèles : c’est le courant constant qui, maintenu en deux conducteurs parallèles droits de longueur infinie et de section transversale négligeable, placé $1\,\mathrm{m}$ à l’écart dans le vide, produit entre eux une force de $2 \cdot 10^{-7}\,\mathrm{N}$ par mètre de longueur.

Comme 2019, le Système International fixe la valeur exacte de la charge élémentaire, $e = 1{,}602176634 \cdot 10^{-19}\,\mathrm{C}$, et l’ampère correspond au passage de la charge élémentaire $\dfrac{1}{1{,}602176634 \cdot 10^{-19}}$ par seconde. Comme lors, $\mu_0$ est une quantité mesurée, qui diffère de $4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ par moins d’une partie sur un milliard, et cette valeur est utilisée dans les calculs.
:::

## Théorème d’Ampère

:::richiamo{titolo="Circulation d’un champ de vecteurs"}
La **circulation** d’un champ vecteur $\vec{F}$ le long d’une courbe fermée orientée $\gamma$ est la ligne intégrale $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l}$, où $d\vec{l}$ est le déplacement infinisimal le long de la courbe dans la direction choisie. Si $\vec{F}$ est tangent à la courbe et a une norme constante $F$ le long de celle-ci, la circulation est égale à $F$ fois la longueur de la courbe. Voir le chapitre d’Analyse II sur les courbes et les intégrales curvilignes.
:::

:::teorema{#legge-di-ampere titolo="Théorème d’Ampère"}
Considérer un système de courants stables dans le vide et une courbe fermée orientée $\gamma$. La circulation du champ magnétique le long de $\gamma$ est
$$
\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, I_{\text{de}} ,
$$
où $I_{\text{de}}$ est le **courant fermé** lié à $\gamma$, c’est-à-dire la somme algébrique des courants traversant une surface qui a $\gamma$ comme limite. La loi est dérivée de la loi Biot-Savart pour les courants stables ; la preuve générale exige un calcul vectoriel et est omise, tandis que dans le cas d’un fil droit infini, la loi est vérifiée par calcul direct de la circulation.

La circulation de $\vec{B}$ le long d’une courbe qui encercle un courant est non nulle, donc le champ magnétique est **pas conservateur** et n’admet pas un potentiel comme le champ électrostatique. Dans les distributions à forte symétrie, la loi donne le champ : si $\vec{B}$ est tangente et de norme constante le long d’une courbe, la circulation est $B$ fois la longueur de la courbe.
:::

:::osservazione{#corrente-concatenata titolo="Signe des courants enlacés"}
La direction de la traversée de $\gamma$ fixe l’orientation de la surface qui a $\gamma$ comme limite par la règle de droite : les doigts étant enroulés dans la direction de la traversée, le pouce indique la direction de la normale. Les courants traversant la surface dans la direction de la normale sont considérés comme positifs, ceux qui se trouvent dans la direction opposée comme négatifs ; les courants qui ne traversent pas la surface ne contribuent pas, même si leur champ agit le long de $\gamma$.

::grafico{punti="-1.200,0.400,pieno;4.400,1.600,pieno" linee="-1.055,0.400 -1.066,0.455 -1.098,0.502 -1.145,0.534 -1.200,0.545 -1.255,0.534 -1.302,0.502 -1.334,0.455 -1.345,0.400 -1.334,0.345 -1.302,0.298 -1.255,0.266 -1.200,0.255 -1.145,0.266 -1.098,0.298 -1.066,0.345 -1.055,0.400;1.145,-0.500 1.134,-0.445 1.102,-0.398 1.055,-0.366 1.000,-0.355 0.945,-0.366 0.898,-0.398 0.866,-0.445 0.855,-0.500 0.866,-0.555 0.898,-0.602 0.945,-0.634 1.000,-0.645 1.055,-0.634 1.102,-0.602 1.134,-0.555 1.145,-0.500;0.898,-0.602 1.102,-0.398;0.898,-0.398 1.102,-0.602;4.545,1.600 4.534,1.655 4.502,1.702 4.455,1.734 4.400,1.745 4.345,1.734 4.298,1.702 4.266,1.655 4.255,1.600 4.266,1.545 4.298,1.498 4.345,1.466 4.400,1.455 4.455,1.466 4.502,1.498 4.534,1.545 4.545,1.600" assi=0 uguale=1 curve="3*cos(t)+0.4*cos(2*t),2*sin(t)+0.3*sin(3*t),0,6.29" vettori="-0.1,1.7,-0.95,1.7" etichette="-0.95,0.55,I₁;1.25,-0.35,I₂;4.65,1.75,I₃;2.55,1.95,γ" xmin=-3.6 xmax=5.4 ymin=-2.5 ymax=2.5 titolo="La courbe $\gamma$, parcourue dans le sens antihoraire, a son pointage normal hors de la page : le courant joint est $I_1 - I_2$, et $I_3$ ne contribue pas"}

:::

:::esempio{titolo="Circulation autour d’un fil rectiligne"}
Considérer un fil droit infini portant le courant $I$ et une courbe fermée arbitraire $\gamma$ dans un plan perpendiculaire au fil, décrit en coordonnées polaires $(r, \phi)$ avec l’origine sur le fil. Le champ est tangent aux cercles centrés sur le fil et a norme $\dfrac{\mu_0 I}{2\pi r}$ ; le déplacement $d\vec{l}$ a composant $r\,d\phi$ dans cette direction, donc
$$
\vec{B} \cdot d\vec{l} = \frac{\mu_0 I}{2\pi r}\,r\,d\phi = \frac{\mu_0 I}{2\pi}\,d\phi .
$$
Si $\gamma$ tourne une fois autour du fil, l’angle $\phi$ augmente de $2\pi$ et la circulation est égale à $\mu_0 I$, quelle que soit la forme de la courbe. Si $\gamma$ ne fait pas le tour du fil, l’angle $\phi$ revient à sa valeur initiale sans avoir terminé le tour, et la circulation est nulle. Dans les deux cas, la loi d’Ampère est satisfaite.
:::

:::osservazione{#ampere-forma-locale titolo="Forme locale et limites de validité"}
Appliquer le théorème de Stokes à la circulation, et écrire le courant joint comme le flux de la densité du courant $\vec{J}$, la loi d’Ampère prend la forme locale
$$
\nabla \times \vec{B} = \mu_0 \vec{J} .
$$
Pour le théorème de Stokes, voir le sujet sur les surfaces, les flux et les théorèmes de Gauss et Stokes dans l’analyse mathématique 2. La loi tient pour des courants stables ; lorsque les courants et les champs varient dans le temps, il doit être complété avec le courant de déplacement, et nous nous référons au sujet sur les équations de Maxwell et les ondes électromagnétiques.
:::

## Applications du théorème d’Ampère

::::teorema{#campo-filo-spesso titolo="Champ d’un fil cylindrique"}
Un fil droit infini avec section circulaire de rayon $R$, portant le courant $I$ uniformément réparti sur la section transversale, produit à la distance $r$ de l’axe un champ tangent aux cercles coaxiaux, de norme
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi R^2} & 0 \leq r \leq R \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & r \geq R
\end{cases}
$$
À l’extérieur, le fil produit le même champ qu’un fil mince le long de l’axe ; à l’intérieur, le champ se développe linéairement avec $r$, il est zéro sur l’axe et maximum à la surface. Un fil de rayon $1{,}0\,\mathrm{mm}$ portant $20\,\mathrm{A}$ a à sa surface le champ $B = \dfrac{2 \cdot 10^{-7} \cdot 20}{1{,}0 \cdot 10^{-3}}\,\mathrm{T} = 4{,}0 \cdot 10^{-3}\,\mathrm{T}$.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" legenda="B(r)" nomi="r,B" xmin=0 xmax=4.3 ymin=0 ymax=1.3 titolo="Champ d’un fil cylindrique en fonction de la distance par rapport à l’axe, avec $r$ en unités de $R$ et $B$ en unités de $\dfrac{\mu_0 I}{2\pi R}$ : une droite droite à l’intérieur, une hyperbole à l’extérieur"}

:::dimostrazione
Par la loi Biot-Savart, chaque contribution $d\vec{B}$ est perpendiculaire à $d\vec{l}$, parallèle à l’axe, de sorte que le champ n’a pas de composant le long de l’axe. La composante radiale est zéro par la loi de Gauss pour le champ magnétique, appliquée à un cylindre coaxial : les bases ne contribuent pas au flux, car le champ n’a pas de composant axial, tandis que par symétrie la composante radiale aurait la même valeur et le même signe sur toute la surface latérale, et le flux extérieur serait non nul. Le champ est donc tangent aux cercles coaxiaux, et par symétrie rotationnelle sa norme dépend seulement de $r$.

Nous appliquons la loi d’Ampère au cercle coaxial du rayon $r$, traversé dans la direction conforme au courant selon la règle de droite ; la circulation est égale à $B(r)\,2\pi r$. Si $r \geq R$, le cercle contient l’ensemble du courant $I$, donc $B\,2\pi r = \mu_0 I$. Si $r < R$, le courant est uniforme sur la section transversale, de sorte que le courant fermé est la fraction $\dfrac{\pi r^2}{\pi R^2}$ du courant total, et
$$
B\,2\pi r = \mu_0 I\,\frac{r^2}{R^2}
\quad\Longrightarrow\quad
B = \frac{\mu_0 I\, r}{2\pi R^2} .
$$
:::
::::

::::teorema{#campo-cavo-coassiale titolo="Champ d’un câble coaxial"}
Un câble coaxial infini est constitué d’un conducteur cylindrique intérieur de rayon $a$ et d’un conducteur extérieur en forme de coque cylindrique coaxiale, avec des rayons $b$ et $c$, où $a < b < c$. Les deux conducteurs portent le même courant $I$ dans des directions opposées, répartis uniformément sur les sections transversales respectives. Le champ est tangent aux cercles coaxiaux et sa norme est
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi a^2} & 0 \leq r \leq a \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & a \leq r \leq b \\[10pt]
\dfrac{\mu_0 I}{2\pi r}\,\dfrac{c^2 - r^2}{c^2 - b^2} & b \leq r \leq c \\[10pt]
0 & r \geq c
\end{cases}
$$
En dehors du câble, le champ est nul, car les deux courants se compensent ; c’est pourquoi le câble coaxial transporte du courant sans produire de champ magnétique à l’extérieur.

:::dimostrazione
La distribution a la même symétrie que le fil cylindrique, de sorte que le champ est tangent aux cercles coaxiaux et dépend seulement de $r$ ; par la loi d’Ampère appliquée au cercle de rayon $r$, nous avons $B\,2\pi r = \mu_0 I_{\text{de}}(r)$, et il reste à calculer le courant fermé, en comptant le courant du conducteur intérieur comme positif.

- Pour $r \leq a$, le cercle contient la fraction $\dfrac{r^2}{a^2}$ du courant intérieur, comme dans le fil cylindrique.
- Pour $a \leq r \leq b$, il contient tout le courant intérieur, $I_{\text{de}} = I$.
- Pour $b \leq r \leq c$, elle contient le courant intérieur et la partie du courant extérieur qui croise l’annulaire entre $b$ et $r$ ; puisque le courant extérieur est uniforme, cette partie est égale à $I\,\dfrac{r^2 - b^2}{c^2 - b^2}$ et $I_{\text{de}} = I - I\,\dfrac{r^2 - b^2}{c^2 - b^2} = I\,\dfrac{c^2 - r^2}{c^2 - b^2}$.
- Pour $r \geq c$, nous avons $I_{\text{de}} = I - I = 0$.

En divisant par $2\pi r$, on obtient les quatre expressions.
:::
::::

## Solénoïde et tore

::::teorema{#campo-solenoide titolo="Champ d’un solénoïde idéal"}
Un **solénoïde** est une blessure par fil dans une hélice sur un cylindre, avec des virages très espacés. Considérer un solénoïde idéal, infiniment long et avec des tours si espacés qu’ils sont équivalents à un courant réparti sur la surface latérale, avec des tours $n$ par unité de longueur portant le courant $I$. À l’intérieur, le champ est **uniforme**, parallèle à l’axe, de norme
$$
B = \mu_0\, n I ,
$$
et à l’extérieur, il est zéro. La direction se trouve avec la règle de droite, les doigts étant enroulés dans la direction du courant dans les virages. Le modèle décrit bien un véritable solénoïde dont la longueur est bien plus grande que son rayon, loin des extrémités. Un solénoïde avec $1000$ tours par mètre transportant $2{,}0\,\mathrm{A}$ a à l’intérieur $B = 4\pi \cdot 10^{-7} \cdot 1000 \cdot 2{,}0\,\mathrm{T} \approx 2{,}5 \cdot 10^{-3}\,\mathrm{T}$. Pour un solénoïde de longueur $\ell$ avec des tours $N$ nous avons $n = \dfrac{N}{\ell}$.

::grafico{punti="0.250,1.000,pieno;0.750,1.000,pieno;1.250,1.000,pieno;1.750,1.000,pieno;2.250,1.000,pieno;2.750,1.000,pieno;3.250,1.000,pieno;3.750,1.000,pieno;4.250,1.000,pieno;4.750,1.000,pieno;5.250,1.000,pieno;5.750,1.000,pieno;6.250,1.000,pieno;6.750,1.000,pieno;7.250,1.000,pieno;7.750,1.000,pieno" linee="0.388,1.000 0.378,1.053 0.348,1.098 0.303,1.128 0.250,1.138 0.197,1.128 0.152,1.098 0.122,1.053 0.112,1.000 0.122,0.947 0.152,0.902 0.197,0.872 0.250,0.862 0.303,0.872 0.348,0.902 0.378,0.947 0.388,1.000;0.888,1.000 0.878,1.053 0.848,1.098 0.803,1.128 0.750,1.138 0.697,1.128 0.652,1.098 0.622,1.053 0.612,1.000 0.622,0.947 0.652,0.902 0.697,0.872 0.750,0.862 0.803,0.872 0.848,0.902 0.878,0.947 0.888,1.000;1.388,1.000 1.378,1.053 1.348,1.098 1.303,1.128 1.250,1.138 1.197,1.128 1.152,1.098 1.122,1.053 1.112,1.000 1.122,0.947 1.152,0.902 1.197,0.872 1.250,0.862 1.303,0.872 1.348,0.902 1.378,0.947 1.388,1.000;1.888,1.000 1.878,1.053 1.848,1.098 1.803,1.128 1.750,1.138 1.697,1.128 1.652,1.098 1.622,1.053 1.612,1.000 1.622,0.947 1.652,0.902 1.697,0.872 1.750,0.862 1.803,0.872 1.848,0.902 1.878,0.947 1.888,1.000;2.388,1.000 2.378,1.053 2.348,1.098 2.303,1.128 2.250,1.138 2.197,1.128 2.152,1.098 2.122,1.053 2.112,1.000 2.122,0.947 2.152,0.902 2.197,0.872 2.250,0.862 2.303,0.872 2.348,0.902 2.378,0.947 2.388,1.000;2.888,1.000 2.878,1.053 2.848,1.098 2.803,1.128 2.750,1.138 2.697,1.128 2.652,1.098 2.622,1.053 2.612,1.000 2.622,0.947 2.652,0.902 2.697,0.872 2.750,0.862 2.803,0.872 2.848,0.902 2.878,0.947 2.888,1.000;3.388,1.000 3.378,1.053 3.348,1.098 3.303,1.128 3.250,1.138 3.197,1.128 3.152,1.098 3.122,1.053 3.112,1.000 3.122,0.947 3.152,0.902 3.197,0.872 3.250,0.862 3.303,0.872 3.348,0.902 3.378,0.947 3.388,1.000;3.888,1.000 3.878,1.053 3.848,1.098 3.803,1.128 3.750,1.138 3.697,1.128 3.652,1.098 3.622,1.053 3.612,1.000 3.622,0.947 3.652,0.902 3.697,0.872 3.750,0.862 3.803,0.872 3.848,0.902 3.878,0.947 3.888,1.000;4.388,1.000 4.378,1.053 4.348,1.098 4.303,1.128 4.250,1.138 4.197,1.128 4.152,1.098 4.122,1.053 4.112,1.000 4.122,0.947 4.152,0.902 4.197,0.872 4.250,0.862 4.303,0.872 4.348,0.902 4.378,0.947 4.388,1.000;4.888,1.000 4.878,1.053 4.848,1.098 4.803,1.128 4.750,1.138 4.697,1.128 4.652,1.098 4.622,1.053 4.612,1.000 4.622,0.947 4.652,0.902 4.697,0.872 4.750,0.862 4.803,0.872 4.848,0.902 4.878,0.947 4.888,1.000;5.388,1.000 5.378,1.053 5.348,1.098 5.303,1.128 5.250,1.138 5.197,1.128 5.152,1.098 5.122,1.053 5.112,1.000 5.122,0.947 5.152,0.902 5.197,0.872 5.250,0.862 5.303,0.872 5.348,0.902 5.378,0.947 5.388,1.000;5.888,1.000 5.878,1.053 5.848,1.098 5.803,1.128 5.750,1.138 5.697,1.128 5.652,1.098 5.622,1.053 5.612,1.000 5.622,0.947 5.652,0.902 5.697,0.872 5.750,0.862 5.803,0.872 5.848,0.902 5.878,0.947 5.888,1.000;6.388,1.000 6.378,1.053 6.348,1.098 6.303,1.128 6.250,1.138 6.197,1.128 6.152,1.098 6.122,1.053 6.112,1.000 6.122,0.947 6.152,0.902 6.197,0.872 6.250,0.862 6.303,0.872 6.348,0.902 6.378,0.947 6.388,1.000;6.888,1.000 6.878,1.053 6.848,1.098 6.803,1.128 6.750,1.138 6.697,1.128 6.652,1.098 6.622,1.053 6.612,1.000 6.622,0.947 6.652,0.902 6.697,0.872 6.750,0.862 6.803,0.872 6.848,0.902 6.878,0.947 6.888,1.000;7.388,1.000 7.378,1.053 7.348,1.098 7.303,1.128 7.250,1.138 7.197,1.128 7.152,1.098 7.122,1.053 7.112,1.000 7.122,0.947 7.152,0.902 7.197,0.872 7.250,0.862 7.303,0.872 7.348,0.902 7.378,0.947 7.388,1.000;7.888,1.000 7.878,1.053 7.848,1.098 7.803,1.128 7.750,1.138 7.697,1.128 7.652,1.098 7.622,1.053 7.612,1.000 7.622,0.947 7.652,0.902 7.697,0.872 7.750,0.862 7.803,0.872 7.848,0.902 7.878,0.947 7.888,1.000;0.388,-1.000 0.378,-0.947 0.348,-0.902 0.303,-0.872 0.250,-0.862 0.197,-0.872 0.152,-0.902 0.122,-0.947 0.112,-1.000 0.122,-1.053 0.152,-1.098 0.197,-1.128 0.250,-1.138 0.303,-1.128 0.348,-1.098 0.378,-1.053 0.388,-1.000;0.152,-1.098 0.348,-0.902;0.152,-0.902 0.348,-1.098;0.888,-1.000 0.878,-0.947 0.848,-0.902 0.803,-0.872 0.750,-0.862 0.697,-0.872 0.652,-0.902 0.622,-0.947 0.612,-1.000 0.622,-1.053 0.652,-1.098 0.697,-1.128 0.750,-1.138 0.803,-1.128 0.848,-1.098 0.878,-1.053 0.888,-1.000;0.652,-1.098 0.848,-0.902;0.652,-0.902 0.848,-1.098;1.388,-1.000 1.378,-0.947 1.348,-0.902 1.303,-0.872 1.250,-0.862 1.197,-0.872 1.152,-0.902 1.122,-0.947 1.112,-1.000 1.122,-1.053 1.152,-1.098 1.197,-1.128 1.250,-1.138 1.303,-1.128 1.348,-1.098 1.378,-1.053 1.388,-1.000;1.152,-1.098 1.348,-0.902;1.152,-0.902 1.348,-1.098;1.888,-1.000 1.878,-0.947 1.848,-0.902 1.803,-0.872 1.750,-0.862 1.697,-0.872 1.652,-0.902 1.622,-0.947 1.612,-1.000 1.622,-1.053 1.652,-1.098 1.697,-1.128 1.750,-1.138 1.803,-1.128 1.848,-1.098 1.878,-1.053 1.888,-1.000;1.652,-1.098 1.848,-0.902;1.652,-0.902 1.848,-1.098;2.388,-1.000 2.378,-0.947 2.348,-0.902 2.303,-0.872 2.250,-0.862 2.197,-0.872 2.152,-0.902 2.122,-0.947 2.112,-1.000 2.122,-1.053 2.152,-1.098 2.197,-1.128 2.250,-1.138 2.303,-1.128 2.348,-1.098 2.378,-1.053 2.388,-1.000;2.152,-1.098 2.348,-0.902;2.152,-0.902 2.348,-1.098;2.888,-1.000 2.878,-0.947 2.848,-0.902 2.803,-0.872 2.750,-0.862 2.697,-0.872 2.652,-0.902 2.622,-0.947 2.612,-1.000 2.622,-1.053 2.652,-1.098 2.697,-1.128 2.750,-1.138 2.803,-1.128 2.848,-1.098 2.878,-1.053 2.888,-1.000;2.652,-1.098 2.848,-0.902;2.652,-0.902 2.848,-1.098;3.388,-1.000 3.378,-0.947 3.348,-0.902 3.303,-0.872 3.250,-0.862 3.197,-0.872 3.152,-0.902 3.122,-0.947 3.112,-1.000 3.122,-1.053 3.152,-1.098 3.197,-1.128 3.250,-1.138 3.303,-1.128 3.348,-1.098 3.378,-1.053 3.388,-1.000;3.152,-1.098 3.348,-0.902;3.152,-0.902 3.348,-1.098;3.888,-1.000 3.878,-0.947 3.848,-0.902 3.803,-0.872 3.750,-0.862 3.697,-0.872 3.652,-0.902 3.622,-0.947 3.612,-1.000 3.622,-1.053 3.652,-1.098 3.697,-1.128 3.750,-1.138 3.803,-1.128 3.848,-1.098 3.878,-1.053 3.888,-1.000;3.652,-1.098 3.848,-0.902;3.652,-0.902 3.848,-1.098;4.388,-1.000 4.378,-0.947 4.348,-0.902 4.303,-0.872 4.250,-0.862 4.197,-0.872 4.152,-0.902 4.122,-0.947 4.112,-1.000 4.122,-1.053 4.152,-1.098 4.197,-1.128 4.250,-1.138 4.303,-1.128 4.348,-1.098 4.378,-1.053 4.388,-1.000;4.152,-1.098 4.348,-0.902;4.152,-0.902 4.348,-1.098;4.888,-1.000 4.878,-0.947 4.848,-0.902 4.803,-0.872 4.750,-0.862 4.697,-0.872 4.652,-0.902 4.622,-0.947 4.612,-1.000 4.622,-1.053 4.652,-1.098 4.697,-1.128 4.750,-1.138 4.803,-1.128 4.848,-1.098 4.878,-1.053 4.888,-1.000;4.652,-1.098 4.848,-0.902;4.652,-0.902 4.848,-1.098;5.388,-1.000 5.378,-0.947 5.348,-0.902 5.303,-0.872 5.250,-0.862 5.197,-0.872 5.152,-0.902 5.122,-0.947 5.112,-1.000 5.122,-1.053 5.152,-1.098 5.197,-1.128 5.250,-1.138 5.303,-1.128 5.348,-1.098 5.378,-1.053 5.388,-1.000;5.152,-1.098 5.348,-0.902;5.152,-0.902 5.348,-1.098;5.888,-1.000 5.878,-0.947 5.848,-0.902 5.803,-0.872 5.750,-0.862 5.697,-0.872 5.652,-0.902 5.622,-0.947 5.612,-1.000 5.622,-1.053 5.652,-1.098 5.697,-1.128 5.750,-1.138 5.803,-1.128 5.848,-1.098 5.878,-1.053 5.888,-1.000;5.652,-1.098 5.848,-0.902;5.652,-0.902 5.848,-1.098;6.388,-1.000 6.378,-0.947 6.348,-0.902 6.303,-0.872 6.250,-0.862 6.197,-0.872 6.152,-0.902 6.122,-0.947 6.112,-1.000 6.122,-1.053 6.152,-1.098 6.197,-1.128 6.250,-1.138 6.303,-1.128 6.348,-1.098 6.378,-1.053 6.388,-1.000;6.152,-1.098 6.348,-0.902;6.152,-0.902 6.348,-1.098;6.888,-1.000 6.878,-0.947 6.848,-0.902 6.803,-0.872 6.750,-0.862 6.697,-0.872 6.652,-0.902 6.622,-0.947 6.612,-1.000 6.622,-1.053 6.652,-1.098 6.697,-1.128 6.750,-1.138 6.803,-1.128 6.848,-1.098 6.878,-1.053 6.888,-1.000;6.652,-1.098 6.848,-0.902;6.652,-0.902 6.848,-1.098;7.388,-1.000 7.378,-0.947 7.348,-0.902 7.303,-0.872 7.250,-0.862 7.197,-0.872 7.152,-0.902 7.122,-0.947 7.112,-1.000 7.122,-1.053 7.152,-1.098 7.197,-1.128 7.250,-1.138 7.303,-1.128 7.348,-1.098 7.378,-1.053 7.388,-1.000;7.152,-1.098 7.348,-0.902;7.152,-0.902 7.348,-1.098;7.888,-1.000 7.878,-0.947 7.848,-0.902 7.803,-0.872 7.750,-0.862 7.697,-0.872 7.652,-0.902 7.622,-0.947 7.612,-1.000 7.622,-1.053 7.652,-1.098 7.697,-1.128 7.750,-1.138 7.803,-1.128 7.848,-1.098 7.878,-1.053 7.888,-1.000;7.652,-1.098 7.848,-0.902;7.652,-0.902 7.848,-1.098" assi=0 uguale=1 etichette="2.75,0.12,a;5.08,0.12,b;5.08,2.3,c;2.75,2.3,d;3.9,0.5,h" segmenti="3,0.35,5,0.35;5,0.35,5,2.2;5,2.2,3,2.2;3,2.2,3,0.35" vettori="2.6,-0.45,5.4,-0.45,B" xmin=-0.3 xmax=8.3 ymin=-1.5 ymax=2.7 titolo="Section transversale d’un solénoïde avec la voie rectangulaire $abcd$ : seul le côté $ab$, à l’intérieur, contribue à la circulation, qui égale $B h = \mu_0 n h I$"}

:::dimostrazione
Par la symétrie du solénoïde infini, le champ intérieur est parallèle à l’axe et ne dépend pas de la position le long de l’axe. Considérer un chemin rectangulaire avec deux côtés parallèles à l’axe, à l’intérieur et à différentes distances de l’axe : les côtés perpendiculaires à l’axe ne contribuent pas à la circulation, car il y a $\vec{B}$ perpendiculairement à $d\vec{l}$, et le chemin ne contient aucun courant ; par la loi d’Ampère, la circulation est **nulle**, d’où la valeur du champ sur les deux côtés parallèles. Le champ intérieur est donc uniforme. Le même argument, avec deux côtés extérieurs, montre que le champ extérieur est uniforme, et comme le champ tend vers zéro à une grande distance du solénoïde, le champ extérieur est zéro.

Enfin, nous appliquons la loi d’Ampère au rectangle $abcd$ dans la figure, avec le côté $ab$ de longueur $h$ à l’intérieur et le côté $cd$ à l’extérieur. Les côtés $bc$ et $da$ sont perpendiculaires à $\vec{B}$ dans leur partie interne et se trouvent là où $\vec{B} = \vec{0}$ dans leur partie extérieure, et sur $cd$, le champ est nul ; d’où la circulation égale $B h$. Le rectangle est traversé par des tours $n h$, chacun portant $I$, donc
$$
B h = \mu_0\, n h I
\quad\Longrightarrow\quad
B = \mu_0\, n I .
$$
:::
::::

::::teorema{#campo-toroide titolo="Champ d’un tore"}
Un **toroïde** est un solénoïde fermé dans un anneau : les tours $N$, porteurs du courant $I$, sont enroulés sur un anneau de rayon intérieur $a$ et de rayon extérieur $b$. Le champ est zéro à l’extérieur de l’anneau, tandis que l’intérieur de l’anneau les lignes de champ sont des cercles coaxiaux avec le toroïde et l’amplitude du champ à la distance $r$ de l’axe est
$$
B = \frac{\mu_0 N I}{2\pi r} , \qquad a < r < b .
$$
Le champ n’est pas uniforme : il est maximal au bord intérieur et minimum au bord extérieur. Un toroïde avec des tours $N = 600$, $I = 2{,}0\,\mathrm{A}$, $a = 8{,}0\,\mathrm{cm}$ et $b = 12\,\mathrm{cm}$ a $B = 3{,}0 \cdot 10^{-3}\,\mathrm{T}$ au bord intérieur et $2{,}0 \cdot 10^{-3}\,\mathrm{T}$ au bord extérieur.

::grafico{punti="1.850,0.770,pieno;0.770,1.850,pieno;-0.770,1.850,pieno;-1.850,0.770,pieno;-1.850,-0.770,pieno;-0.770,-1.850,pieno;0.770,-1.850,pieno;1.850,-0.770,pieno" assi=0 uguale=1 linee="1.966,0.770 1.957,0.814 1.932,0.852 1.894,0.877 1.850,0.886 1.806,0.877 1.768,0.852 1.743,0.814 1.734,0.770 1.743,0.726 1.768,0.688 1.806,0.663 1.850,0.654 1.894,0.663 1.932,0.688 1.957,0.726 1.966,0.770;0.886,1.850 0.877,1.894 0.852,1.932 0.814,1.957 0.770,1.966 0.726,1.957 0.688,1.932 0.663,1.894 0.654,1.850 0.663,1.806 0.688,1.768 0.726,1.743 0.770,1.734 0.814,1.743 0.852,1.768 0.877,1.806 0.886,1.850;-0.654,1.850 -0.663,1.894 -0.688,1.932 -0.726,1.957 -0.770,1.966 -0.814,1.957 -0.852,1.932 -0.877,1.894 -0.886,1.850 -0.877,1.806 -0.852,1.768 -0.814,1.743 -0.770,1.734 -0.726,1.743 -0.688,1.768 -0.663,1.806 -0.654,1.850;-1.734,0.770 -1.743,0.814 -1.768,0.852 -1.806,0.877 -1.850,0.886 -1.894,0.877 -1.932,0.852 -1.957,0.814 -1.966,0.770 -1.957,0.726 -1.932,0.688 -1.894,0.663 -1.850,0.654 -1.806,0.663 -1.768,0.688 -1.743,0.726 -1.734,0.770;-1.734,-0.770 -1.743,-0.726 -1.768,-0.688 -1.806,-0.663 -1.850,-0.654 -1.894,-0.663 -1.932,-0.688 -1.957,-0.726 -1.966,-0.770 -1.957,-0.814 -1.932,-0.852 -1.894,-0.877 -1.850,-0.886 -1.806,-0.877 -1.768,-0.852 -1.743,-0.814 -1.734,-0.770;-0.654,-1.850 -0.663,-1.806 -0.688,-1.768 -0.726,-1.743 -0.770,-1.734 -0.814,-1.743 -0.852,-1.768 -0.877,-1.806 -0.886,-1.850 -0.877,-1.894 -0.852,-1.932 -0.814,-1.957 -0.770,-1.966 -0.726,-1.957 -0.688,-1.932 -0.663,-1.894 -0.654,-1.850;0.886,-1.850 0.877,-1.806 0.852,-1.768 0.814,-1.743 0.770,-1.734 0.726,-1.743 0.688,-1.768 0.663,-1.806 0.654,-1.850 0.663,-1.894 0.688,-1.932 0.726,-1.957 0.770,-1.966 0.814,-1.957 0.852,-1.932 0.877,-1.894 0.886,-1.850;1.966,-0.770 1.957,-0.726 1.932,-0.688 1.894,-0.663 1.850,-0.654 1.806,-0.663 1.768,-0.688 1.743,-0.726 1.734,-0.770 1.743,-0.814 1.768,-0.852 1.806,-0.877 1.850,-0.886 1.894,-0.877 1.932,-0.852 1.957,-0.814 1.966,-0.770;3.016,0.780 3.007,0.824 2.982,0.862 2.944,0.887 2.900,0.896 2.856,0.887 2.818,0.862 2.793,0.824 2.784,0.780 2.793,0.736 2.818,0.698 2.856,0.673 2.900,0.664 2.944,0.673 2.982,0.698 3.007,0.736 3.016,0.780;2.818,0.698 2.982,0.862;2.818,0.862 2.982,0.698;2.236,2.120 2.227,2.164 2.202,2.202 2.164,2.227 2.120,2.236 2.076,2.227 2.038,2.202 2.013,2.164 2.004,2.120 2.013,2.076 2.038,2.038 2.076,2.013 2.120,2.004 2.164,2.013 2.202,2.038 2.227,2.076 2.236,2.120;2.038,2.038 2.202,2.202;2.038,2.202 2.202,2.038;0.896,2.900 0.887,2.944 0.862,2.982 0.824,3.007 0.780,3.016 0.736,3.007 0.698,2.982 0.673,2.944 0.664,2.900 0.673,2.856 0.698,2.818 0.736,2.793 0.780,2.784 0.824,2.793 0.862,2.818 0.887,2.856 0.896,2.900;0.698,2.818 0.862,2.982;0.698,2.982 0.862,2.818;-0.664,2.900 -0.673,2.944 -0.698,2.982 -0.736,3.007 -0.780,3.016 -0.824,3.007 -0.862,2.982 -0.887,2.944 -0.896,2.900 -0.887,2.856 -0.862,2.818 -0.824,2.793 -0.780,2.784 -0.736,2.793 -0.698,2.818 -0.673,2.856 -0.664,2.900;-0.862,2.818 -0.698,2.982;-0.862,2.982 -0.698,2.818;-2.004,2.120 -2.013,2.164 -2.038,2.202 -2.076,2.227 -2.120,2.236 -2.164,2.227 -2.202,2.202 -2.227,2.164 -2.236,2.120 -2.227,2.076 -2.202,2.038 -2.164,2.013 -2.120,2.004 -2.076,2.013 -2.038,2.038 -2.013,2.076 -2.004,2.120;-2.202,2.038 -2.038,2.202;-2.202,2.202 -2.038,2.038;-2.784,0.780 -2.793,0.824 -2.818,0.862 -2.856,0.887 -2.900,0.896 -2.944,0.887 -2.982,0.862 -3.007,0.824 -3.016,0.780 -3.007,0.736 -2.982,0.698 -2.944,0.673 -2.900,0.664 -2.856,0.673 -2.818,0.698 -2.793,0.736 -2.784,0.780;-2.982,0.698 -2.818,0.862;-2.982,0.862 -2.818,0.698;-2.784,-0.780 -2.793,-0.736 -2.818,-0.698 -2.856,-0.673 -2.900,-0.664 -2.944,-0.673 -2.982,-0.698 -3.007,-0.736 -3.016,-0.780 -3.007,-0.824 -2.982,-0.862 -2.944,-0.887 -2.900,-0.896 -2.856,-0.887 -2.818,-0.862 -2.793,-0.824 -2.784,-0.780;-2.982,-0.862 -2.818,-0.698;-2.982,-0.698 -2.818,-0.862;-2.004,-2.120 -2.013,-2.076 -2.038,-2.038 -2.076,-2.013 -2.120,-2.004 -2.164,-2.013 -2.202,-2.038 -2.227,-2.076 -2.236,-2.120 -2.227,-2.164 -2.202,-2.202 -2.164,-2.227 -2.120,-2.236 -2.076,-2.227 -2.038,-2.202 -2.013,-2.164 -2.004,-2.120;-2.202,-2.202 -2.038,-2.038;-2.202,-2.038 -2.038,-2.202;-0.664,-2.900 -0.673,-2.856 -0.698,-2.818 -0.736,-2.793 -0.780,-2.784 -0.824,-2.793 -0.862,-2.818 -0.887,-2.856 -0.896,-2.900 -0.887,-2.944 -0.862,-2.982 -0.824,-3.007 -0.780,-3.016 -0.736,-3.007 -0.698,-2.982 -0.673,-2.944 -0.664,-2.900;-0.862,-2.982 -0.698,-2.818;-0.862,-2.818 -0.698,-2.982;0.896,-2.900 0.887,-2.856 0.862,-2.818 0.824,-2.793 0.780,-2.784 0.736,-2.793 0.698,-2.818 0.673,-2.856 0.664,-2.900 0.673,-2.944 0.698,-2.982 0.736,-3.007 0.780,-3.016 0.824,-3.007 0.862,-2.982 0.887,-2.944 0.896,-2.900;0.698,-2.982 0.862,-2.818;0.698,-2.818 0.862,-2.982;2.236,-2.120 2.227,-2.076 2.202,-2.038 2.164,-2.013 2.120,-2.004 2.076,-2.013 2.038,-2.038 2.013,-2.076 2.004,-2.120 2.013,-2.164 2.038,-2.202 2.076,-2.227 2.120,-2.236 2.164,-2.227 2.202,-2.202 2.227,-2.164 2.236,-2.120;2.038,-2.202 2.202,-2.038;2.038,-2.038 2.202,-2.202;3.016,-0.780 3.007,-0.736 2.982,-0.698 2.944,-0.673 2.900,-0.664 2.856,-0.673 2.818,-0.698 2.793,-0.736 2.784,-0.780 2.793,-0.824 2.818,-0.862 2.856,-0.887 2.900,-0.896 2.944,-0.887 2.982,-0.862 3.007,-0.824 3.016,-0.780;2.818,-0.862 2.982,-0.698;2.818,-0.698 2.982,-0.862;2.00,0.00 1.97,0.35 1.88,0.68 1.73,1.00 1.53,1.29 1.29,1.53 1.00,1.73 0.68,1.88 0.35,1.97 0.00,2.00 -0.35,1.97 -0.68,1.88 -1.00,1.73 -1.29,1.53 -1.53,1.29 -1.73,1.00 -1.88,0.68 -1.97,0.35 -2.00,0.00 -1.97,-0.35 -1.88,-0.68 -1.73,-1.00 -1.53,-1.29 -1.29,-1.53 -1.00,-1.73 -0.68,-1.88 -0.35,-1.97 -0.00,-2.00 0.35,-1.97 0.68,-1.88 1.00,-1.73 1.29,-1.53 1.53,-1.29 1.73,-1.00 1.88,-0.68 1.97,-0.35 2.00,-0.00;3.00,0.00 2.95,0.52 2.82,1.03 2.60,1.50 2.30,1.93 1.93,2.30 1.50,2.60 1.03,2.82 0.52,2.95 0.00,3.00 -0.52,2.95 -1.03,2.82 -1.50,2.60 -1.93,2.30 -2.30,1.93 -2.60,1.50 -2.82,1.03 -2.95,0.52 -3.00,0.00 -2.95,-0.52 -2.82,-1.03 -2.60,-1.50 -2.30,-1.93 -1.93,-2.30 -1.50,-2.60 -1.03,-2.82 -0.52,-2.95 -0.00,-3.00 0.52,-2.95 1.03,-2.82 1.50,-2.60 1.93,-2.30 2.30,-1.93 2.60,-1.50 2.82,-1.03 2.95,-0.52 3.00,-0.00" curve="2.5*cos(t),2.5*sin(t),0,6.29" vettori="-2.5,0,-2.5,-1.1,B" segmenti="0,0,1.77,1.77" etichette="0.75,1.15,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Bobine torique vue de dessus. Les spires sortent du plan de la page sur le bord intérieur et y entrent sur le bord extérieur. Le cercle de rayon $r$ enlace $N$ fois le courant $I$"}

:::dimostrazione
Par la symétrie rotationnelle autour de l’axe du toroïde, les lignes de champ sont des cercles coaxiaux et l’amplitude du champ dépend uniquement de la distance $r$ de l’axe. Nous appliquons la loi d’Ampère au cercle coaxial du rayon $r$, dans le plan équatorial de l’anneau, et la circulation est égale à $B\,2\pi r$.

- Si $a < r < b$, le cercle est croisé une fois par chacun des tours de $N$, où ils passent le long du bord intérieur, donc $I_{\text{de}} = N I$ et $B = \dfrac{\mu_0 N I}{2\pi r}$.
- Si $r < a$, le cercle n’est pas traversé par un tour, donc $I_{\text{de}} = 0$.
- Si $r > b$, chaque tour traverse la surface deux fois, vers le haut au bord intérieur et vers le bas au bord extérieur, donc $I_{\text{de}} = N I - N I = 0$.
:::
::::

## Flux du champ magnétique et théorème de Gauss

:::richiamo{titolo="Flux d’un champ de vecteurs"}
Le **flux** d’un champ vecteur $\vec{F}$ à travers une surface orientée $S$, avec un vecteur normal $\hat{n}$ est la surface intégrale $\displaystyle\iint_S \vec{F} \cdot \hat{n}\,dA$. Si $S$ est plan, de la zone $A$, et $\vec{F}$ est uniforme, le flux est égal à $F A\cos\theta$, avec $\theta$ l’angle entre $\vec{F}$ et $\hat{n}$. Le théorème de divergence transforme le flux extérieur par une surface fermée en l’intégrale de la divergence sur le volume fermé. Voir le sujet sur les surfaces, les flux et les théorèmes de Gauss et Stokes dans l’analyse mathématique 2.
:::

:::definizione{#flusso-campo-magnetico titolo="Flux du champ magnétique"}
Le **flux du champ magnétique** à travers une surface orientée $S$ est
$$
\Phi_B = \iint_S \vec{B} \cdot \hat{n}\,dA .
$$
Il est mesuré en **webers**, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$. Pour une surface plane de la surface $A$ dans un champ uniforme, nous avons $\Phi_B = B A\cos\theta$, avec $\theta$ l’angle entre $\vec{B}$ et la normale : le flux est maximal lorsque le champ est perpendiculaire à la surface et zéro lorsqu’il est parallèle. Une boucle de rayon $5{,}0\,\mathrm{cm}$ perpendiculaire à un champ uniforme de $0{,}25\,\mathrm{T}$ est traversée par le flux $\Phi_B = 0{,}25 \cdot \pi \cdot 0{,}050^2\,\mathrm{Wb} \approx 2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Les changements dans le flux produisent des courants induits, pour lesquels voir le sujet sur l’induction électromagnétique.
:::

:::teorema{#legge-gauss-magnetismo titolo="Théorème de Gauss pour le champ magnétique"}
Le flux extérieur du champ magnétique à travers *chaque* surface fermée $S$ est nul :
$$
\oint_S \vec{B} \cdot \hat{n}\,dA = 0 .
$$
C’est une loi expérimentale, l’un des postulats de l’électromagnétisme : elle exprime le fait que des charges magnétiques isolées, les soi-disant monopoles magnétiques, n’ont jamais été observées.

Il s’ensuit que les lignes de champ magnétique n’ont ni début ni fin, comme dans les champs du fil, de la boucle et du solénoïde. De plus, par le théorème de divergence, la loi est équivalente à la forme locale $\nabla \cdot \vec{B} = 0$, tandis que pour le champ électrique la divergence est proportionnelle à la densité de charge.
:::

:::osservazione{#flusso-concatenato titolo="Flux magnétique à travers un contour fermé"}
Soient $S_1$ et $S_2$ soient deux surfaces ayant la même limite $\gamma$, orientées de façon cohérente avec la direction de la traversée de $\gamma$. Les deux surfaces forment ensemble une surface fermée, sur laquelle la normale extérieure coïncide avec celle de $S_1$ et avec l’opposé de celle de $S_2$, ou vice versa. Par la loi de Gauss pour le champ magnétique le flux extérieur total est zéro, donc
$$
\Phi_B(S_1) - \Phi_B(S_2) = 0 .
$$
Le flux dépend donc uniquement de la courbe fermée $\gamma$, et nous parlons du **flux lié** avec $\gamma$ : pour le calculer, on choisit la surface la plus pratique, généralement la surface plane. Pour une bobine de $N$ tournants identiques croisés par le même champ, le flux lié est $N$ fois le flux à travers un tour ; par exemple, dans un long solénoïde de section transversale $A$ avec $N$ tournant le flux lié est $N \mu_0 n I A$.
:::

:::esempio{titolo="Flux du champ d’un fil à travers une spire rectangulaire"}
Un fil droit infini, portant le courant $I$, se trouve dans le plan d’une boucle rectangulaire avec deux côtés de longueur $\ell$ parallèles au fil, à des distances $a$ et $b$ du fil, avec $a < b$. Le champ du fil est perpendiculaire au plan de la boucle mais il n’est pas uniforme, donc la boucle est divisée en bandes parallèles au fil, de largeur $dr$ et de surface $\ell\,dr$, sur chacune desquelles le champ est constant :
$$
\Phi_B = \int_a^b \frac{\mu_0 I}{2\pi r}\,\ell\,dr = \frac{\mu_0 I \ell}{2\pi}\,\ln\frac{b}{a} .
$$
Avec $I = 10\,\mathrm{A}$, $\ell = 20\,\mathrm{cm}$, $a = 2{,}0\,\mathrm{cm}$ et $b = 8{,}0\,\mathrm{cm}$, nous obtenons $\Phi_B = 2 \cdot 10^{-7} \cdot 10 \cdot 0{,}20 \cdot \ln 4\,\mathrm{Wb} \approx 5{,}5 \cdot 10^{-7}\,\mathrm{Wb}$.

::grafico{assi=0 uguale=1 linee="1.590,1.500 1.583,1.534 1.564,1.564 1.534,1.583 1.500,1.590 1.466,1.583 1.436,1.564 1.417,1.534 1.410,1.500 1.417,1.466 1.436,1.436 1.466,1.417 1.500,1.410 1.534,1.417 1.564,1.436 1.583,1.466 1.590,1.500;1.436,1.436 1.564,1.564;1.436,1.564 1.564,1.436;3.390,1.500 3.383,1.534 3.364,1.564 3.334,1.583 3.300,1.590 3.266,1.583 3.236,1.564 3.217,1.534 3.210,1.500 3.217,1.466 3.236,1.436 3.266,1.417 3.300,1.410 3.334,1.417 3.364,1.436 3.383,1.466 3.390,1.500;3.236,1.436 3.364,1.564;3.236,1.564 3.364,1.436;1.590,2.700 1.583,2.734 1.564,2.764 1.534,2.783 1.500,2.790 1.466,2.783 1.436,2.764 1.417,2.734 1.410,2.700 1.417,2.666 1.436,2.636 1.466,2.617 1.500,2.610 1.534,2.617 1.564,2.636 1.583,2.666 1.590,2.700;1.436,2.636 1.564,2.764;1.436,2.764 1.564,2.636;3.390,2.700 3.383,2.734 3.364,2.764 3.334,2.783 3.300,2.790 3.266,2.783 3.236,2.764 3.217,2.734 3.210,2.700 3.217,2.666 3.236,2.636 3.266,2.617 3.300,2.610 3.334,2.617 3.364,2.636 3.383,2.666 3.390,2.700;3.236,2.636 3.364,2.764;3.236,2.764 3.364,2.636;0,-0.2 0,4.3;1,0.8 4,0.8 4,3.4 1,3.4 1,0.8" poligoni="2.2,0.8 2.5,0.8 2.5,3.4 2.2,3.4" vettori="0,1.6,0,2.6,I" segmenti="0,0.45,1,0.45;0,0.05,4,0.05" etichette="0.4,0.58,a;1.9,0.18,b;4.15,2.0,ℓ;2.1,3.62,dr" xmin=-0.6 xmax=5 ymin=-0.3 ymax=4.4 titolo="Boucle rectangulaire dans le plan d’un fil : le champ pointe dans la page et diminue avec la distance, et la bande de largeur $dr$ est traversée par le flux $\dfrac{\mu_0 I}{2\pi r}\,\ell\,dr$"}

:::

## Matériaux magnétiques

:::definizione{#permeabilita-relativa titolo="Aimantation et perméabilité relative"}
Les atomes d’un matériau possèdent des moments magnétiques, dus au mouvement orbital et au spin des électrons. En présence d’un champ externe, ces moments s’alignent au moins partiellement, et le matériau acquiert un **magnétisation** $\vec{M}$, c’est-à-dire un moment magnétique par unité de volume, mesuré en $\mathrm{A/m}$. Un cylindre uniformément magnétisé le long de son axe produit le même champ qu’un courant de surface de $M$ ampères par mètre de longueur, c’est-à-dire d’un solénoïde avec $n I = M$.

Considérer un long solénoïde rempli d’un matériau homogène. Le champ intérieur est la somme du champ des tours et celui du matériau, $B = \mu_0\,(n I + M)$. Dans les matériaux **linéaire**, l’aimantisation est proportionnelle à $nI$, $M = \chi_m\, n I$, où la constante sans dimension $\chi_m$ est la **sensibilité magnétique** ;
$$
B = \mu_r\, \mu_0\, n I , \qquad \mu_r = 1 + \chi_m .
$$
La constante $\mu_r$ est la **perméabilité magnétique relative** du matériau, analogue à la permittivité relative $\varepsilon_r$. Par exemple, dans un solénoïde vide avec $500$ tours par mètre et $I = 0{,}40\,\mathrm{A}$, le champ est égal à $2{,}5 \cdot 10^{-4}\,\mathrm{T}$ ; une âme en fer qui, dans ces conditions, a $\mu_r \approx 2000$ l’élève à environ $0{,}50\,\mathrm{T}$.
:::

:::osservazione{#classi-materiali-magnetici titolo="Matériaux diamagnétiques, paramagnétiques et ferromagnétiques"}
- Dans **les diaaimants**, comme le cuivre, l’eau et le bismuth, la sensibilité est négative et très faible en valeur absolue, de sorte que l’aimantisation est opposé au champ appliqué et que le matériau est faiblement repoussé des régions de champ fort.
- Dans **paraaimants**, comme l’aluminium et l’oxygène, la sensibilité est positive et faible, car les moments magnétiques atomiques ne s’alignent que partiellement dans la direction du champ, opposée par agitation thermique.
- Dans **ferroaimants**, comme le fer, le nickel et le cobalt, les moments atomiques sont alignés dans des régions étendues, les domaines magnétiques, et la perméabilité relative atteint des valeurs de centaines à des dizaines de milliers. La relation entre $M$ et $nI$ n’est *pas* linéaire et dépend de l’histoire du matériau (hystérésis), et une magnétisation peut rester même à un courant zéro, comme dans les aimants permanents.

Au-dessus d’une température caractéristique, la **Température de la curie**, un ferroaimant devient un paraaimant ; pour le fer, il est d’environ $770\,^\circ\mathrm{C}$. Dans les diaaimants et les paraaimants $\mu_r$ est très proche de $1$, et dans les calculs $\mu_0$ est généralement utilisé comme dans le vide.
:::
