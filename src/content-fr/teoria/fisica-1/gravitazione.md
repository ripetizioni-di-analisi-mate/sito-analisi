---
titolo: "Gravitation"
sommario: "Loi de la gravitation universelle, champ gravitationnel, énergie potentielle et variation de g avec l’altitude. Orbites circulaires des satellites, vitesse de libération et déduction des lois de Kepler à partir des principes de la dynamique."
---

## Loi de la gravitation universelle

:::teorema{#legge-di-gravitazione-universale titolo="Loi de la gravitation universelle"}
Deux masses ponctuelles $m_1$ et $m_2$ séparées par une distance $r$ s’attirent. Les forces d’attraction sont portées par la droite joignant les deux masses et ont pour norme
$$
F = G\,\frac{m_1 m_2}{r^2} ,
$$
où $G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}$ est la **constante universelle de gravitation**. Sous forme vectorielle, en notant $\hat{u}_r$ le vecteur unitaire dirigé de $m_1$ vers $m_2$, la force exercée par $m_1$ sur $m_2$ s’écrit
$$
\vec{F}_{12} = -\,G\,\frac{m_1 m_2}{r^2}\,\hat{u}_r ,
$$
et la force exercée par $m_2$ sur $m_1$ vaut $\vec{F}_{21} = -\vec{F}_{12}$, conformément à la troisième loi de Newton.

Cette loi expérimentale, énoncée par Newton, a été vérifiée en laboratoire par Cavendish à l’aide d’une balance de torsion, qui a permis de mesurer pour la première fois la valeur de $G$. Elle permet de calculer la force entre deux corps de dimensions faibles devant leur distance et, par superposition, entre des corps étendus. Deux personnes de masses $70\,\mathrm{kg}$ et $60\,\mathrm{kg}$ séparées par une distance de $1{,}0\,\mathrm{m}$ s’attirent avec une force de $6{,}67 \cdot 10^{-11} \cdot \dfrac{70 \cdot 60}{1{,}0^2}\,\mathrm{N} = 2{,}8 \cdot 10^{-7}\,\mathrm{N}$, inférieure à un milliardième du poids de chacune. L’attraction gravitationnelle devient surtout sensible lorsqu’au moins une des masses est d’ordre astronomique.
:::

:::osservazione{#accelerazione-della-luna titolo="Accélération de la Lune"}
La dépendance $\dfrac{1}{r^2}$ peut être vérifiée avec le mouvement de la Lune. La Lune voyage autour de la Terre sur une orbite presque circulaire de rayon $d = 3{,}84 \cdot 10^8\,\mathrm{m}$ en $T = 27{,}3$ jours, de sorte que son accélération centripète est
$$
a_L = \frac{4\pi^2 d}{T^2} = 2{,}72 \cdot 10^{-3}\,\mathrm{m/s^2} .
$$
La distance Terre-Moon est environ $60$ fois le rayon de la Terre $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ ; si l’attraction de la Terre diminue comme $\dfrac{1}{r^2}$, à la distance de la Lune, l’accélération gravitationnelle est $g_0 \left( \dfrac{R_T}{d} \right)^2 = 2{,}70 \cdot 10^{-3}\,\mathrm{m/s^2}$, où $g_0 = 9{,}81\,\mathrm{m/s^2}$ est la valeur à la surface de la Terre. Les deux valeurs diffèrent par environ $1\%$, donc la même force qui fait tomber les corps sur la Terre maintient la Lune en orbite.
:::

:::teorema{#principio-di-sovrapposizione titolo="Principe de superposition"}
Si un point de masse $m$ interagit avec les points de masse $m_1, \dots, m_n$, la force gravitationnelle totale sur $m$ est la somme vectorielle des forces que chaque masse exercerait seule :
$$
\vec{F} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n .
$$
C’est un fait expérimental : la présence des autres masses ne change pas la force exercée par chacune. Ce principe permet de calculer la force due à plusieurs corps et, en divisant un corps étendu en petites parties, la force due à un corps étendu. Les forces s’ajoutent comme vecteurs, donc dans un problème planaire les composantes $F_x$ et $F_y$ sont ajoutés séparément.

::grafico{vettori="0,0,1.94,0.485,F₁;0,0,0.6,1.8,F₂;0,0,2.54,2.29,F" segmenti="1.94,0.485,2.54,2.29;0.6,1.8,2.54,2.29" punti="0,0,pieno,m;4,1,pieno,m₁;1,3,pieno,m₂" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=3.4 uguale=1 titolo="La force totale sur $m$ est la somme vectorielle des forces $\vec{F}_1$ et $\vec{F}_2$, dirigée vers $m_1$ et vers $m_2$"}

:::

:::esempio{titolo="Forces qui se compensent"}
Un corps de masse $m = 1{,}0\,\mathrm{kg}$ est à l’origine d’un axe $x$ ; une masse de $3{,}0\,\mathrm{kg}$ est à $x = 0{,}30\,\mathrm{m}$ et une masse de $12\,\mathrm{kg}$ à $x = -0{,}60\,\mathrm{m}$. Les deux forces ont pour intensités
$$
F_1 = G\,\frac{3{,}0 \cdot 1{,}0}{0{,}30^2}\,\mathrm{N} = 2{,}2 \cdot 10^{-9}\,\mathrm{N},
\qquad
F_2 = G\,\frac{12 \cdot 1{,}0}{0{,}60^2}\,\mathrm{N} = 2{,}2 \cdot 10^{-9}\,\mathrm{N},
$$
depuis $\dfrac{3{,}0}{0{,}09} = \dfrac{12}{0{,}36}$, et les directions opposées, de sorte que la force totale sur le corps est **zéro**. La masse plus grande, étant à deux fois la distance, exerce la même force que la masse plus petite.
:::

## Champ gravitationnel

:::definizione{#campo-gravitazionale titolo="Champ gravitationnel"}
Soit $\vec{F}$ soit la force gravitationnelle qu’exerce un système de masses sur une masse de points $m$ placée à $P$. Le **champ gravitationnel** du système au point $P$ est
$$
\vec{g}(P) = \frac{\vec{F}}{m} .
$$
Le champ ne dépend pas de $m$, car la force est proportionnelle à $m$ ; il dépend uniquement des masses qui le génèrent et de la position de $P$. Il est mesuré en $\mathrm{N/kg}$, une unité qui coïncide avec $\mathrm{m/s^2}$. Une fois le champ connu, la force sur toute masse placée à $P$ est $\vec{F} = m\,\vec{g}(P)$, et si c’est la seule force agissant, l’accélération de la masse est exactement $\vec{g}(P)$.
:::

:::osservazione{#campo-di-una-massa-puntiforme titolo="Champ créé par une masse ponctuelle"}
À partir de la loi de gravitation, le champ généré par une masse de points $M$ à distance $r$ est
$$
\vec{g} = -\,\frac{GM}{r^2}\,\hat{u}_r , \qquad g = \frac{GM}{r^2} ,
$$
où $\hat{u}_r$ est le vecteur unitaire pointant de $M$ vers le point considéré. Le champ est dirigé vers la masse qui la génère et sa norme est réduite à un quart lorsque la distance double. Par le **principe de superposition** le champ de plusieurs masses est la somme vectorielle des champs de chacun, $\vec{g} = \vec{g}_1 + \dots + \vec{g}_n$.

::grafico{curve="0.4*cos(t),0.4*sin(t),0,6.29" vettori="1.478,0.612,0.554,0.230;0.612,1.478,0.230,0.554;-0.612,1.478,-0.230,0.554;-1.478,0.612,-0.554,0.230;-1.478,-0.612,-0.554,-0.230;-0.612,-1.478,-0.230,-0.554;0.612,-1.478,0.230,-0.554;1.478,-0.612,0.554,-0.230;2.956,1.225,2.725,1.129;1.225,2.956,1.129,2.725;-1.225,2.956,-1.129,2.725;-2.956,1.225,-2.725,1.129;-2.956,-1.225,-2.725,-1.129;-1.225,-2.956,-1.129,-2.725;1.225,-2.956,1.129,-2.725;2.956,-1.225,2.725,-1.129" etichette="0.35,0.4,M" xmin=-3.6 xmax=3.6 ymin=-3.6 ymax=3.6 uguale=1 titolo="Le champ d’une masse $M$ pointe vers $M$ ; à deux fois la distance la norme est $\dfrac{1}{4}$, comme la longueur des flèches montre"}

:::

:::esempio{titolo="Point de champ nul entre la Terre et la Lune"}
Avec $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$, $M_L = 7{,}35 \cdot 10^{22}\,\mathrm{kg}$ et la distance $d = 3{,}84 \cdot 10^8\,\mathrm{m}$ entre les centres, nous cherchons le point du segment Terre-Moon, à la distance $x$ de la Terre, où les deux champs ont la même norme. Comme les deux champs ont des directions opposées, le champ total est zéro si
$$
\frac{G M_T}{x^2} = \frac{G M_L}{(d - x)^2}
\quad\Longleftrightarrow\quad
\frac{x}{d - x} = \sqrt{\frac{M_T}{M_L}} = 9{,}01 ,
$$
où la racine carrée de deux quantités positives a été prise. Nous obtenons $x = \dfrac{9{,}01}{10{,}01}\,d = 3{,}46 \cdot 10^8\,\mathrm{m}$, c’est-à-dire le point se trouve à environ $90\%$ de la distance, près de la Lune.
:::

## Énergie potentielle gravitationnelle

:::richiamo{titolo="Force conservative et énergie potentielle"}
Une force est conservatrice si son travail entre deux points $A$ et $B$ dépend uniquement de $A$ et $B$. Dans ce cas, il existe une fonction $U$, l’énergie potentielle, définie jusqu’à une constante, de sorte que le travail est $L_{A \to B} = U(A) - U(B)$ (voir le sujet sur le travail et l’énergie).
:::

:::richiamo{titolo="Intégrale d’une puissance"}
Pour $0 < a < b$, nous avons $\displaystyle\int_a^b \frac{dx}{x^2} = \frac{1}{a} - \frac{1}{b}$, car $-\dfrac{1}{x}$ est une primitive de $\dfrac{1}{x^2}$ (voir le sujet sur les intégrales dans l’analyse mathématique 1).
:::

::::teorema{#energia-potenziale-gravitazionale titolo="Énergie potentielle gravitationnelle"}
Soit $M$ soit une masse ponctuelle placée à l’origine et que $m$ soit une masse ponctuelle à la distance $r$ de celle-ci. La force gravitationnelle de $M$ sur $m$ est conservatrice et son énergie potentielle, choisie pour être nulle à distance infinie, est
$$
U(r) = -\,\frac{G M m}{r} .
$$
L’énergie potentielle est négative à chaque distance finie et augmente vers $0$ à mesure que $r$ augmente : pour déplacer $m$, l’énergie doit être fournie. La formule tient également lorsque $M$ est une sphère sphérique symétrique, pour des points en dehors de la sphère, avec $r$ la distance de son centre, comme suit du théorème de la coquille. Par exemple, pour amener un corps de $1\,\mathrm{kg}$ de la surface de la Terre à une distance infinie, le travail $\dfrac{G M_T m}{R_T} = 6{,}25 \cdot 10^7\,\mathrm{J}$ est nécessaire.

:::dimostrazione
Nous calculons le travail de la force le long d’un chemin arbitraire à partir d’un point $A$ à la distance $r_A$ jusqu’à un point $B$ à la distance $r_B$. Un déplacement infinisimal $d\vec{s}$ est décomposé en une partie le long de $\hat{u}_r$, de longueur $dr$, et une partie perpendiculaire à $\hat{u}_r$. La force $\vec{F} = -\dfrac{GMm}{r^2}\,\hat{u}_r$ est radiale, de sorte que la partie perpendiculaire ne donne aucune contribution et $\vec{F} \cdot d\vec{s} = -\dfrac{GMm}{r^2}\,dr$. Par conséquent
$$
L_{A \to B} = \int_{r_A}^{r_B} \left( -\frac{GMm}{r^2} \right) dr = G M m \left( \frac{1}{r_B} - \frac{1}{r_A} \right) .
$$
Le travail dépend uniquement de $r_A$ et $r_B$, donc la force est **conservateur**. Le résultat est écrit $L_{A \to B} = U(r_A) - U(r_B)$ avec $U(r) = -\dfrac{GMm}{r} + c$, et le choix $U(\infty) = 0$ force $c = 0$.
:::
::::

:::definizione{#potenziale-gravitazionale titolo="Potentiel gravitationnel"}
**potentiel gravitationnel** en un point $P$ est l’énergie potentielle par unité de masse, $V(P) = \dfrac{U}{m}$ ; pour une masse de point $M$ à la distance $r$, il est
$$
V(r) = -\,\frac{GM}{r} ,
$$
et s’exprime en $\mathrm{J/kg}$. Le potentiel est une quantité scalaire, de sorte que le potentiel de plusieurs masses est la somme des potentiels de chacun, sans composantes à calculer. Par exemple, au point médian entre deux masses égales $M$ placées à la distance $2a$, le champ est zéro, tandis que le potentiel est $-\dfrac{2GM}{a}$.
:::

:::osservazione{#energia-di-un-sistema-di-masse titolo="Énergie potentielle d’un système de masses"}
Pour un système de masses ponctuelles, l’énergie potentielle de gravitation est la somme des contributions de toutes les paires, comptées une fois :
$$
U = -\sum_{i < j} \frac{G m_i m_j}{r_{ij}} ,
$$
où $r_{ij}$ est la distance entre $m_i$ et $m_j$. Le nombre $-U$ est le travail nécessaire pour séparer toutes les masses, les amener à une distance infinie les unes des autres. Pour trois masses égales $m$ aux sommets d’un triangle équilatéral de côté $\ell$, il y a trois paires, donc $U = -\dfrac{3Gm^2}{\ell}$.
:::

:::osservazione{#forza-ed-energia-potenziale titolo="Force et énergie potentielle"}
La composante radiale de la force est obtenue en différenciant l’énergie potentielle :
$$
F_r = -\,\frac{dU}{dr} = -\,\frac{d}{dr}\left( -\frac{GMm}{r} \right) = -\,\frac{GMm}{r^2} .
$$
Le signe négatif indique que la force est dirigée vers la diminution de $r$, c’est-à-dire vers $M$. De la même manière, le champ est obtenu à partir du potentiel avec $g_r = -\dfrac{dV}{dr}$ ; pour la dérivée nous nous référons au sujet sur les dérivées dans l’analyse mathématique 1. La relation permet de passer du potentiel, qui est un scalaire, à la force.
:::

:::osservazione{#energia-potenziale-vicino-alla-superficie titolo="Énergie potentielle au voisinage de la surface"}
Pour un corps qui s’élève de la surface de la Terre, à la distance $R_T$ du centre, à l’altitude $h$, le changement d’énergie potentielle est
$$
\Delta U = G M_T m \left( \frac{1}{R_T} - \frac{1}{R_T + h} \right) = \frac{G M_T m\,h}{R_T (R_T + h)} .
$$
Si $h$ est petit par rapport à $R_T$, le dénominateur est d’environ $R_T^2$, et depuis $\dfrac{G M_T}{R_T^2} = g_0$, nous obtenons $\Delta U \approx m g_0 h$, l’énergie potentielle du poids utilisé près du sol. L’approximation surestime $\Delta U$ par le facteur $1 + \dfrac{h}{R_T}$ : l’erreur est $0{,}016\%$ pour $h = 1\,\mathrm{km}$ et $16\%$ pour $h = 1000\,\mathrm{km}$.

::grafico{f="x>=1 ? -1/x : NaN;x-2" punti="1,-1,pieno" xmin=0 xmax=6 ymin=-1.3 ymax=1.2 nomi="r,U" etichette="4.2,-0.5,U = −GMm/r;2.75,0.45,droite tangente" titolo="$U(r)$ pour $r \geq R$, avec $R = 1$ et $\dfrac{GMm}{R} = 1$ ; la droite tangente à $r = R$ a la pente $mg_0$ et correspond à $U \approx mg_0 h$"}

:::

## Corps à symétrie sphérique

::::teorema{#teorema-del-guscio-sferico titolo="Théorème de Newton pour une coquille sphérique"}
Considérer une mince coquille sphérique avec centre $O$, rayon $R$ et masse $M$ uniformément répartis, et soit $P$ être un point à la distance $r$ de $O$. Alors
$$
V(r) =
\begin{cases}
-\,\dfrac{GM}{r} & \text{si } r > R \\[10pt]
-\,\dfrac{GM}{R} & \text{si } r < R
\end{cases}
\qquad
g(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r > R \\[10pt]
0 & \text{si } r < R
\end{cases}
$$
À l’extérieur, la coquille attire comme si toute sa masse était concentrée au centre ; à l’intérieur, le champ est nul. Le théorème justifie l’utilisation de la distance du centre dans la loi de gravitation lorsque les corps sont des sphères, comme les planètes, même si leurs dimensions ne sont pas petites par rapport à la distance.

:::dimostrazione
Nous divisons la coquille en anneaux minces avec l’axe $OP$. L’anneau identifié par l’angle $\theta$ entre $OP$ et le rayon, de la largeur $d\theta$, a une surface $2\pi R^2 \sin\theta\,d\theta$ ; la surface de la coque est $4\pi R^2$, de sorte que la masse de l’anneau est $dM = \dfrac{M}{2} \sin\theta\,d\theta$. Tous les points de l’anneau ont la même distance $s$ de $P$, et par la loi des cosinus
$$
s^2 = R^2 + r^2 - 2Rr\cos\theta .
$$
Le potentiel est un scalaire, donc la contribution du cycle est $dV = -\dfrac{G\,dM}{s}$. La différenciation de la relation précédente donne $2s\,ds = 2Rr\sin\theta\,d\theta$, donc $\sin\theta\,d\theta = \dfrac{s\,ds}{Rr}$ et
$$
dV = -\,\frac{GM}{2s} \cdot \frac{s\,ds}{Rr} = -\,\frac{GM}{2Rr}\,ds .
$$
Comme $\theta$ va de $0$ à $\pi$, la distance $s$ va de $|r - R|$ à $r + R$. Si $r > R$, l’intervalle d’intégration a une longueur $(r + R) - (r - R) = 2R$, donc $V = -\dfrac{GM}{2Rr} \cdot 2R = -\dfrac{GM}{r}$. Si $r < R$, l’intervalle va de $R - r$ à $R + r$ et a une longueur $2r$, donc $V = -\dfrac{GM}{2Rr} \cdot 2r = -\dfrac{GM}{R}$, une constante. Le champ est $g_r = -\dfrac{dV}{dr}$ : à l’extérieur, il est égal à $-\dfrac{GM}{r^2}$, c’est-à-dire qu’il a une norme $\dfrac{GM}{r^2}$ et est dirigé vers $O$, alors que l’intérieur du potentiel est constant et le champ est zéro.
:::
::::

::::teorema{#campo-di-una-sfera-omogenea titolo="Champ d’une sphère homogène"}
Considérer une sphère solide de rayon $R$ et de masse $M$ avec une masse volumique uniforme, et soit $r$ être la distance du centre. La norme du champ gravitationnel est
$$
g(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r \geq R \\[10pt]
\dfrac{GM}{R^3}\,r & \text{si } r \leq R
\end{cases}
$$
À l’extérieur, la sphère se comporte comme une masse ponctuelle placée au centre ; à l’intérieur, le champ se développe linéairement avec $r$ et est zéro au centre. Le résultat externe tient pour chaque sphère dont la densité dépend uniquement de la distance du centre, donc il s’applique à une bonne approximation de la Terre et des planètes. Par exemple, dans le modèle uniforme, à mi-chemin entre la surface et le centre de la Terre, le champ est $\dfrac{g_0}{2} = 4{,}9\,\mathrm{m/s^2}$.

::grafico{f="min(x,1/x^2)" segmenti="1,0,1,1" punti="1,1,pieno" etichette="1.1,1.15,r = R" xmin=0 xmax=4 ymin=0 ymax=1.3 nomi="r,g" titolo="Norme du champ d’une sphère homogène pour $R = 1$ et $\dfrac{GM}{R^2} = 1$. Elle croît linéairement à l’intérieur et décroît comme $\dfrac{1}{r^2}$ à l’extérieur"}

:::dimostrazione
Nous divisons la sphère en minces coquilles concentriques et appliquons le **Théorème de la coquille** à chacune. Si $r \geq R$, le point est à l’extérieur de toutes les coquilles, et chacun attire comme une masse de point placé au centre ; en ajoutant, la sphère attire comme la masse $M$ placée au centre. Si $r < R$, les coquilles d’un rayon supérieur à $r$ donnent un champ zéro, tandis que celles d’un rayon inférieur à $r$ forment une sphère de rayon $r$. Comme la masse volumique est uniforme, la masse de cette sphère est proportionnelle au volume, c’est-à-dire $M(r) = M\,\dfrac{r^3}{R^3}$. Donc
$$
g(r) = \frac{G M(r)}{r^2} = \frac{G M r^3}{R^3 r^2} = \frac{GM}{R^3}\,r .
$$
:::
::::

## Accélération de la pesanteur et altitude

:::definizione{#accelerazione-di-gravita-alla-superficie titolo="Accélération de la pesanteur à la surface"}
Pour une planète sphérique de masse $M$ et de rayon $R$, l’**accélération gravitationnelle à la surface** est la norme du champ à la surface,
$$
g_0 = \frac{GM}{R^2} .
$$
Avec $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$ et $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$, nous obtenons $g_0 = 9{,}81\,\mathrm{m/s^2}$ ; la valeur mesurée varie légèrement avec la latitude, en raison de la rotation et de l’aplatissement de la Terre, effets qui sont négligés ici. La relation $GM = g_0 R^2$ permet de remplacer le produit $GM$ par des quantités mesurables à la surface. Lire l’inverse, il donne la masse de la Terre de $g_0$, $R_T$ et $G$ : $M_T = \dfrac{g_0 R_T^2}{G} = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$.
:::

:::richiamo{titolo="Approximation au premier ordre"}
Pour le petit $|x|$, nous avons $(1 + x)^{\alpha} \approx 1 + \alpha x$, qui est la formule Taylor de premier ordre de la fonction $(1 + x)^{\alpha}$ à $x = 0$ (voir le sujet sur les dérivées dans l’analyse mathématique 1).
:::

::::teorema{#variazione-di-g-con-la-quota titolo="Variation de g avec l’altitude"}
Soit $g_0$ soit l’accélération gravitationnelle à la surface d’une planète sphérique de rayon $R$. À l’altitude $h$ au-dessus de la surface, l’accélération gravitationnelle est
$$
g(h) = g_0\,\frac{R^2}{(R + h)^2} ,
$$
et pour $h$ petite par rapport à $R$ l’approximation suivante est retenue :
$$
g(h) \approx g_0 \left( 1 - \frac{2h}{R} \right) .
$$
La première formule donne la valeur exacte à n’importe quelle altitude ; la seconde montre que près de la surface $g$ diminue d’environ $0{,}03\%$ pour chaque kilomètre d’altitude, puisque $\dfrac{2}{6370} \approx 3 \cdot 10^{-4}$. Pour $h = 300\,\mathrm{km}$, la formule exacte donne $g = 8{,}95\,\mathrm{m/s^2}$ et l’approximativement $8{,}89\,\mathrm{m/s^2}$ ; à l’altitude $h = R$, le champ est un quart de la valeur de surface.

:::dimostrazione
A l’altitude $h$ la distance du centre est $R + h$, donc de l’expression pour le **champ d’une sphère homogène** en dehors de lui, nous avons $g(h) = \dfrac{GM}{(R + h)^2}$. La substitution de $GM = g_0 R^2$ donne la première formule. L’écriture de $\dfrac{R^2}{(R + h)^2} = \left( 1 + \dfrac{h}{R} \right)^{-2}$ et l’application de l’approximation du premier ordre avec $x = \dfrac{h}{R}$ et $\alpha = -2$ donnent le second.
:::
::::

:::osservazione{#variazione-di-g-con-la-profondita titolo="Variation de g avec la profondeur"}
Dans le modèle uniforme de la Terre, à la profondeur $d$ sous la surface, la distance du centre est $R_T - d$, donc de l’expression pour le **champ d’une sphère homogène** à l’intérieur nous avons
$$
g(d) = \frac{G M_T}{R_T^3}\,(R_T - d) = g_0 \left( 1 - \frac{d}{R_T} \right) .
$$
Près de la surface $g$ diminue avec la profondeur à un taux égal à la moitié de celui auquel elle diminue avec l’altitude. Dans la Terre réelle, la densité augmente vers le centre, donc cette formule décrit le comportement qualitativement et est utilisée dans des exercices qui indiquent l’hypothèse de densité uniforme.
:::

## Orbites circulaires et satellites

:::richiamo{titolo="Mouvement circulaire uniforme"}
Un point qui se déplace le long d’un cercle de rayon $r$ à vitesse constante $v$ a une accélération dirigée vers le centre de norme $a_c = \dfrac{v^2}{r}$, et la période est $T = \dfrac{2\pi r}{v}$ (voir le sujet en mouvement dans le plan).
:::

::::teorema{#orbita-circolare titolo="Vitesse et période sur une orbite circulaire"}
Un satellite de masse $m$ circule sur une orbite circulaire de rayon $r$ autour d’un corps sphérique de masse $M \gg m$, dont le centre est considéré comme étant au repos, et est soumis à la seule force gravitationnelle. Puis le mouvement est uniforme et
$$
v = \sqrt{\frac{GM}{r}} , \qquad T = 2\pi\,\sqrt{\frac{r^3}{GM}} .
$$
La vitesse et la période dépendent uniquement de la masse du corps central et du rayon de l’orbite, de sorte que les satellites de masse différente sur la même orbite se déplacent ensemble ; de plus, la vitesse diminue à mesure que $r$ augmente. Pour une orbite qui pâture la surface de la Terre, $r = R_T$, nous avons $v = \sqrt{g_0 R_T} = 7{,}91\,\mathrm{km/s}$ et $T = 5{,}06 \cdot 10^3\,\mathrm{s}$, environ $84$ minutes.

::grafico{curve="3*cos(t),3*sin(t),0,6.29;0.5*cos(t),0.5*sin(t),0,6.29" vettori="2.298,1.928,1.270,3.154,v;2.298,1.928,1.379,1.157,a" segmenti="0,0,2.298,1.928" punti="2.298,1.928,pieno,m" etichette="0.1,-0.85,M;1.25,0.5,r" xmin=-4 xmax=4 ymin=-3.8 ymax=3.8 uguale=1 titolo="Dans une orbite circulaire, la vitesse $\vec{v}$ est tangente à l’orbite et l’accélération $\vec{a}$, due à la gravité, est dirigée vers le centre."}

:::dimostrazione
La seule force sur le satellite est l’attraction gravitationnelle, dirigée vers le centre de l’orbite et de norme constante $\dfrac{GMm}{r^2}$. Par la seconde loi de Newton, l’accélération est dirigée vers le centre et n’a pas de composant tangentiel, de sorte que l’amplitude de la vitesse est constante et le mouvement est un mouvement circulaire uniforme. L’accélération est alors le centripète $\dfrac{v^2}{r}$, et la seconde loi donne
$$
\frac{GMm}{r^2} = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
v = \sqrt{\frac{GM}{r}} .
$$
La période est le temps de voyager la circonférence, $T = \dfrac{2\pi r}{v} = 2\pi r \sqrt{\dfrac{r}{GM}} = 2\pi \sqrt{\dfrac{r^3}{GM}}$.
:::
::::

:::osservazione{#satellite-geostazionario titolo="Satellite géostationnaire"}
Un satellite **géostationnaire** voyage sur une orbite circulaire dans le plan équatorial, dans la même direction que la rotation de la Terre, avec une période égale à la période de rotation de la Terre, le jour sidéral $T = 86\,164\,\mathrm{s}$ ; pour cette raison il reste toujours au-dessus du même point de l’équateur. De la formule pour la période
$$
r = \sqrt[3]{\frac{G M_T T^2}{4\pi^2}} = 4{,}21 \cdot 10^7\,\mathrm{m} ,
$$
C’est-à-dire, à peu près $36\,000\,\mathrm{km}$ d’altitude. Les antennes pointées sur ces satellites restent fixes, c’est pourquoi ces satellites sont utilisés pour les télécommunications.
:::

:::osservazione{#assenza-di-peso-in-orbita titolo="Impesanteur en orbite"}
A l’altitude de la Station Spatiale Internationale, environ $400\,\mathrm{km}$, la **variation de g avec altitude** donne $g = 8{,}69\,\mathrm{m/s^2}$, environ $89\%$ de la valeur au sol. Les astronautes flottent parce que la station et leurs corps ont la même accélération $\vec{g}$ : ils sont en chute libre ensemble, donc le plancher n’exerce aucune force normale. Ce qui est perçu comme du poids est la force de contrainte, donc en chute libre le poids apparent est zéro même si la force gravitationnelle est présente.
:::

::::teorema{#energia-di-un-satellite titolo="Énergie d’un satellite en orbite circulaire"}
Selon les hypothèses du théorème sur **vitesse et période dans une orbite circulaire**, le satellite a de l’énergie cinétique, de l’énergie potentielle et de l’énergie mécanique
$$
K = \frac{GMm}{2r}, \qquad U = -\,\frac{GMm}{r}, \qquad E = K + U = -\,\frac{GMm}{2r} .
$$
D’où $E = -K$ et $U = 2E$. L’énergie mécanique est négative et augmente, s’approchant de $0$, alors que $r$ augmente : pour amener un satellite sur une orbite supérieure, le travail $E_2 - E_1 > 0$ doit être fourni, même si dans la nouvelle orbite son énergie cinétique est *plus petite*. Un satellite de $1000\,\mathrm{kg}$ dans une orbite circulaire à la distance $2R_T$ du centre de la Terre a $E = -\dfrac{G M_T \cdot 1000}{4R_T} = -1{,}56 \cdot 10^{10}\,\mathrm{J}$.

:::dimostrazione
De la vitesse orbitale $v^2 = \dfrac{GM}{r}$ il s’ensuit que $K = \dfrac{1}{2} m v^2 = \dfrac{GMm}{2r}$. L’énergie potentielle est celle donnée par l’expression d’**énergie potentielle gravitationnelle**, $U = -\dfrac{GMm}{r}$. Ajout, nous obtenons $E = \dfrac{GMm}{2r} - \dfrac{GMm}{r} = -\dfrac{GMm}{2r}$, qui est le négatif de $K$.
:::
::::

## Vitesse de libération et mouvement non lié

:::richiamo{titolo="Conservation de l’énergie mécanique"}
Si seules les forces conservatrices travaillent sur le système, l’énergie mécanique $E = K + U$ reste constante pendant le mouvement (voir le sujet sur le travail et l’énergie).
:::

::::teorema{#velocita-di-fuga titolo="Vitesse de libération"}
Un corps est lancé vers l’extérieur de la surface d’une planète sphérique de masse $M$ et de rayon $R$, sans atmosphère, et la rotation de la planète et l’attraction d’autres corps sont négligés. Le corps s’éloigne indéfiniment, quelle que soit la direction de lancement, si et seulement si la vitesse initiale $v_0$ satisfait $v_0 \geq v_f$, où
$$
v_f = \sqrt{\frac{2GM}{R}} = \sqrt{2 g_0 R}
$$
est la **vitesse de libération**. Pour la Terre $v_f = 11{,}2\,\mathrm{km/s}$, pour la Lune $2{,}37\,\mathrm{km/s}$. La vitesse d’échappement ne dépend pas de la masse du corps lancé, et à la même distance du centre, elle est $\sqrt{2}$ fois la vitesse de l’orbite circulaire, puisque $\sqrt{\dfrac{2GM}{r}} = \sqrt{2}\,\sqrt{\dfrac{GM}{r}}$.

:::dimostrazione
La seule force est la gravité, qui est conservatrice, de sorte que l’énergie mécanique est conservée :
$$
E = \frac{1}{2} m v^2 - \frac{GMm}{r} = \frac{1}{2} m v_0^2 - \frac{GMm}{R} .
$$
Si $E < 0$, puisque $K \geq 0$, nous avons $\dfrac{GMm}{r} = K - E \geq |E|$, c’est-à-dire $r \leq \dfrac{GMm}{|E|}$, et le corps n’excède pas cette distance. Si $E \geq 0$, pour chaque $r$, nous avons $\dfrac{1}{2} m v^2 = E + \dfrac{GMm}{r} > 0$, donc la vitesse ne disparaît jamais et l’énergie ne place aucune limite sur la distance ; dans un lancement vertical, le corps s’élève toujours et $r$ grandit sans lien, tandis que pour les autres directions la conclusion suit de la forme des trajectoires décrites dans le mouvement lié et non lié. Par conséquent, le corps s’échappe si et seulement si $E \geq 0$, c’est-à-dire $\dfrac{1}{2} m v_0^2 \geq \dfrac{GMm}{R}$, ce qui est équivalent à $v_0 \geq \sqrt{\dfrac{2GM}{R}}$. Avec $GM = g_0 R^2$, nous obtenons la deuxième forme.
:::
::::

:::definizione{#moti-legati-e-non-legati titolo="Mouvement lié et mouvement non lié"}
Le mouvement d’un corps dans le champ d’une masse $M$ est **liés** si l’énergie mécanique $E = \dfrac{1}{2} m v^2 - \dfrac{GMm}{r}$ est négative, **non liés** si $E \geq 0$. En mouvement lié, la distance du centre ne dépasse pas
$$
r_{\max} = \frac{GMm}{|E|} ,
$$
la valeur à laquelle $U(r) = E$ et l’énergie cinétique disparaissent. En mouvement non lié, le corps atteint une distance infinie avec l’énergie cinétique $E$, donc avec la vitesse $v_{\infty} = \sqrt{\dfrac{2E}{m}}$. On peut aussi montrer que les trajectoires sont coniques avec un foyer au centre de $M$ : ellipses (ou cercles) pour $E < 0$, paraboles pour $E = 0$, branches d’hyperboles pour $E > 0$ ; la preuve est au-delà du champ du cours.

::grafico{f="x>=1 ? -1/x : NaN" segmenti="1,-0.5,2,-0.5;2,-0.5,2,0;1,0.3,6,0.3" punti="2,-0.5,pieno,r max" etichette="3.3,-0.5,E < 0 : mouvement lié;3.3,0.45,E > 0 : mouvement non lié;4.3,-0.13,U(r)" xmin=0 xmax=6 ymin=-1.2 ymax=0.8 nomi="r,U" titolo="Avec $E < 0$ le corps reste où $U(r) \leq E$, c’est-à-dire jusqu’à $r_{\max}$ ; avec $E > 0$, l’état $U(r) \leq E$ reste à toutes les distances"}

:::

:::esempio{titolo="Hauteur maximale lors d’un lancer vertical"}
Un corps est lancé verticalement de la surface de la Terre avec $v_0 = 4{,}0\,\mathrm{km/s}$, moins que la vitesse d’évacuation, négligeant l’atmosphère. Au point le plus élevé, la vitesse est zéro, donc la conservation de l’énergie donne
$$
\frac{1}{2} v_0^2 - \frac{G M_T}{R_T} = -\,\frac{G M_T}{r_{\max}}
\quad\Longrightarrow\quad
\frac{1}{r_{\max}} = \frac{1}{R_T} - \frac{v_0^2}{2 G M_T} ,
$$
dont $r_{\max} = 7{,}30 \cdot 10^6\,\mathrm{m}$ et une altitude maximale de $9{,}3 \cdot 10^5\,\mathrm{m}$. La formule pour un mouvement uniformément accéléré, $\dfrac{v_0^2}{2g_0} = 8{,}2 \cdot 10^5\,\mathrm{m}$, sous-estime l’altitude, car elle ne tient pas compte de la diminution de $g$ pendant l’ascension.
:::

## Lois de Kepler

:::teorema{#leggi-di-keplero titolo="Lois de Kepler"}
Le mouvement des planètes autour du Soleil satisfait trois lois.

- Première loi : chaque planète voyage sur une ellipse, et le Soleil occupe l’un des deux foyers.
- Deuxième loi : le segment qui rejoint le Soleil à la planète balaye des zones égales en des temps égaux.
- Troisième loi : le carré de la période de révolution est proportionnel au cube de l’demi-grand axe $a$ de l’orbite, $\dfrac{T^2}{a^3} = k$, avec la même constante $k$ pour toutes les planètes.

Ce sont des lois expérimentales, dérivées par Kepler des observations de Tycho Brahe et publiées entre $1609$ et $1619$. Newton les a déduits de la loi de gravitation et des lois de la dynamique ; la seconde découle de la conservation du moment cinétique, la troisième, dans le cas des orbites circulaires, de la formule pour la période en orbite circulaire. Les mêmes lois s’appliquent aux lunes autour d’une planète et aux satellites artificiels, la planète étant à la place du Soleil et une constante différente $k$.

::grafico{curve="4*cos(t),3*sin(t),0,6.29" area="0.926*(x-2.646);-0.926*(x-2.646);2.646;3.757|3*sqrt(1-(x/4)^2);-3*sqrt(1-(x/4)^2);3.757;4|0.03346*(2.646-x);-0.03346*(2.646-x);-3.989;2.646|3*sqrt(1-(x/4)^2);-3*sqrt(1-(x/4)^2);-4;-3.989" punti="2.646,0,pieno,S;-2.646,0,vuoto" etichette="3.6,1.6,périhélie;-5,1.0,aphélie" xmin=-5 xmax=5 ymin=-3.6 ymax=3.6 uguale=1 titolo="Les deux régions colorées ont la même zone et sont balayées en même temps : près de la périhélie, la planète est plus rapide que près de l’aphélion"}

:::

:::richiamo{titolo="Produit vectoriel"}
Pour deux vecteurs $\vec{u}$ et $\vec{v}$ formant l’angle $\theta$, nous avons $|\vec{u} \times \vec{v}| = |\vec{u}|\,|\vec{v}|\sin\theta$, qui est la zone du parallélogramme avec les côtés $\vec{u}$ et $\vec{v}$ ; si $\vec{u}$ et $\vec{v}$ sont parallèles, $\vec{u} \times \vec{v} = \vec{0}$. La dérivée d’un produit vectoriel est calculée avec la règle du produit, en gardant l’ordre des facteurs (voir le sujet sur les vecteurs dans l’algèbre linéaire).
:::

::::teorema{#seconda-legge-di-keplero titolo="Deuxième loi de Kepler"}
Soit $m$ soit une masse ponctuelle soumise à la force gravitationnelle d’une masse $M$ au repos à l’origine. Ensuite, le **moment cinétique** $\vec{L} = \vec{r} \times m\vec{v}$ sur l’origine est constant, le mouvement se fait dans le plan par l’origine perpendiculaire à $\vec{L}$, et la zone $A$ balayée par le vecteur de position satisfait
$$
\frac{dA}{dt} = \frac{|\vec{L}|}{2m} = \text{constante} .
$$
La quantité $\dfrac{dA}{dt}$ est la **vitesse aréolaire**. Aux points de l’orbite où la vitesse est perpendiculaire au vecteur de position, périhélion et aphélion, nous avons $|\vec{L}| = m r v$, donc
$$
r_p v_p = r_a v_a ,
$$
et la planète est plus rapide là où elle est plus proche du Soleil. La Terre a le périhélion $1{,}471 \cdot 10^{11}\,\mathrm{m}$ et l’aphélion $1{,}521 \cdot 10^{11}\,\mathrm{m}$, donc à la périhélion il est plus rapide qu’à l’aphélion par $3{,}4\%$.

:::dimostrazione
La différenciation du produit vectoriel avec la règle de produit que nous obtenons
$$
\frac{d\vec{L}}{dt} = \frac{d\vec{r}}{dt} \times m\vec{v} + \vec{r} \times m\frac{d\vec{v}}{dt} = \vec{v} \times m\vec{v} + \vec{r} \times \vec{F} .
$$
Le premier terme est zéro parce que $\vec{v}$ et $m\vec{v}$ sont parallèles ; le second est zéro parce que la force gravitationnelle est dirigée le long de $\vec{r}$. Par conséquent, $\vec{L}$ est constant. Puisque $\vec{L}$ est perpendiculaire à $\vec{r}$ et $\vec{v}$, la position reste dans le plan par l’origine perpendiculaire à $\vec{L}$. Dans le temps $dt$ le vecteur de position va de $\vec{r}$ à $\vec{r} + \vec{v}\,dt$ et balaye le triangle avec les côtés $\vec{r}$ et $\vec{v}\,dt$, dont la surface est la moitié de celle du parallélogramme correspondant :
$$
dA = \frac{1}{2}\,|\vec{r} \times \vec{v}\,dt| = \frac{|\vec{L}|}{2m}\,dt .
$$
Nous obtenons la réclamation en divisant par $dt$.
:::
::::

::::teorema{#terza-legge-di-keplero titolo="Troisième loi de Kepler pour les orbites circulaires"}
Pour les corps en orbite circulaire autour de la même masse centrale $M$, sous les hypothèses du théorème sur **vitesse et période dans une orbite circulaire**, nous avons
$$
\frac{T^2}{r^3} = \frac{4\pi^2}{GM} ,
$$
avec la même constante pour tous les corps. Pour deux orbites autour du même corps, nous avons donc $\dfrac{T_1^2}{T_2^2} = \dfrac{r_1^3}{r_2^3}$ et pour les orbites elliptiques, la relation se maintient avec l’demi-grand axe $a$ à la place de $r$. La loi permet de mesurer la masse du corps central à partir du mouvement de l’un de ses satellites : à partir de l’orbite de la Terre, avec $r = 1{,}50 \cdot 10^{11}\,\mathrm{m}$ et $T = 3{,}156 \cdot 10^7\,\mathrm{s}$, nous obtenons $M_S = \dfrac{4\pi^2 r^3}{G T^2} = 2{,}0 \cdot 10^{30}\,\mathrm{kg}$.

::grafico{f="x" punti="0.058,0.058,pieno;0.378,0.378,pieno,Vénus;1,1,pieno,Terre;3.54,3.538,pieno,Mars" etichette="0.25,0.0,Mercure" xmin=0 xmax=4 ymin=0 ymax=4 uguale=1 nomi="a³,T²" titolo="Avec $a$ en unités astronomiques et $T$ en années, les quatre planètes intérieures se trouvent sur la droite $T^2 = a^3$"}

:::dimostrazione
À partir de la formule pour la période en orbite circulaire, $T = 2\pi \sqrt{\dfrac{r^3}{GM}}$, le passage au carré nous obtient $T^2 = \dfrac{4\pi^2}{GM}\,r^3$. La division par $r^3$ nous permet de trouver la revendication ; la constante $\dfrac{4\pi^2}{GM}$ dépend uniquement de la masse centrale. Le rapport entre deux orbites est obtenu en divisant les côtés correspondants des relations $T_1^2 = \dfrac{4\pi^2}{GM}\,r_1^3$ et $T_2^2 = \dfrac{4\pi^2}{GM}\,r_2^3$.
:::
::::
