---
titolo: "Charge électrique et loi de Coulomb"
sommario: "Propriétés de la charge électrique et électrisation des conducteurs et des isolants. La loi de Coulomb et le principe de superposition permettent de calculer les forces entre charges ponctuelles sur une droite ou dans le plan et de déterminer les conditions d’équilibre."
---

## Charge électrique

Sauf indication contraire, les charges étudiées dans ce chapitre se trouvent dans le vide, au repos dans un référentiel galiléen.

:::definizione{#carica-elettrica titolo="Charge électrique"}
La **Charge électrique** est la grandeur scalaire qui mesure la capacité d’un corps à exercer et à subir des forces électriques. Il existe deux types de charges, appelées par convention positives et négatives. Deux corps portant des charges de même signe se repoussent. Deux corps portant des charges de signes opposés s’attirent. La charge d’un corps est la somme algébrique des charges de ses constituants. Un corps de charge totale nulle est dit **neutre**.

La matière ordinaire est constituée d’atomes dont le noyau, formé de protons et de neutrons, est entouré d’électrons. Le proton porte la charge $+e$, l’électron la charge $-e$ et le neutron est neutre, avec
$$
e = 1{,}60 \cdot 10^{-19}\,\mathrm{C} .
$$
Un corps est chargé négativement s’il possède plus d’électrons que de protons, et positivement s’il en possède moins. Dans le Système international, l’unité de charge est le **coulomb**. La relation $1\,\mathrm{C} = 1\,\mathrm{A \cdot s}$ le relie à l’ampère, unité d’intensité du courant. Voir le chapitre sur le courant électrique et les circuits en courant continu. Les charges des corps manipulés en laboratoire sont très inférieures au coulomb. On utilise donc les sous-multiples $1\,\mu\mathrm{C} = 10^{-6}\,\mathrm{C}$ et $1\,\mathrm{nC} = 10^{-9}\,\mathrm{C}$.
:::

:::teorema{#quantizzazione-della-carica titolo="Quantification de la charge"}
L’expérience de la goutte d’huile a permis à Robert Millikan de mesurer pour la première fois avec précision la charge élémentaire. L’expérience montre que la charge de tout corps isolé est un multiple entier de cette charge élémentaire.
$$
q = n\,e , \qquad n \in \mathbb{Z} .
$$
Les quarks, constituants des protons et des neutrons, portent des charges $\pm\dfrac{1}{3}\,e$ et $\pm\dfrac{2}{3}\,e$. Comme on ne les observe pas à l’état isolé, les charges mesurables sont des multiples de $e$.

Cette loi permet de compter les charges élémentaires transférées lors de l’électrisation d’un corps. Un corps de charge $q = -3{,}2\,\mathrm{nC}$ possède
$$
n = \frac{|q|}{e} = \frac{3{,}2 \cdot 10^{-9}}{1{,}60 \cdot 10^{-19}} = 2{,}0 \cdot 10^{10}
$$
électrons en excès. Comme $e$ est très petit, le nombre $n$ est immense à l’échelle macroscopique. On peut donc traiter la charge comme une grandeur qui varie de façon continue.
:::

:::teorema{#conservazione-della-carica titolo="Conservation de la charge"}
Ce principe expérimental se vérifie dans tous les processus connus, y compris les réactions entre particules élémentaires. Dans un système isolé, la somme algébrique des charges reste constante au cours du temps,
$$
\sum_i q_i = \text{constante} .
$$
La charge passe d’un corps à l’autre sans que la somme algébrique des charges varie. De nouvelles charges n’apparaissent que par paires de signes opposés, comme lors de la création d’un électron et d’un positron à partir d’un photon de haute énergie.

Ce principe détermine la charge totale dans les problèmes d’électrisation par contact ou par frottement. Si deux corps portant les charges $+5{,}0\,\mathrm{nC}$ et $-1{,}0\,\mathrm{nC}$ se touchent puis sont séparés, la somme de leurs charges finales vaut $+4{,}0\,\mathrm{nC}$, quelle que soit la répartition des charges.
:::

## Conducteurs et isolants

:::definizione{#conduttori-e-isolanti titolo="Conducteurs et isolants"}
Un **conducteur** est un matériau dans lequel certaines charges, appelées charges de conduction, peuvent se déplacer librement. Dans les métaux, ce sont les électrons les plus externes des atomes, qui ne sont pas liés à un noyau particulier. Un **isolant**, ou diélectrique, est un matériau dans lequel chaque électron reste lié à son atome ou à sa molécule. Les métaux, le graphite, les solutions salines et le corps humain sont conducteurs. Le verre, le plastique, le caoutchouc, la céramique et l’air sec sont isolants. Les semi-conducteurs, comme le silicium, ont un comportement intermédiaire, qui dépend de la température et des impuretés.

La distinction détermine où se trouve la charge d’un corps chargé. Sur un isolant, la charge reste dans la région où elle a été déposée. Dans un conducteur, les charges en excès se repoussent et se déplacent jusqu’à atteindre un état d’équilibre où elles se répartissent à la surface extérieure. Les propriétés des conducteurs à l’équilibre sont étudiées dans le chapitre sur les conducteurs, les condensateurs et les diélectriques.
:::

:::osservazione{#messa-a-terra titolo="Mise à la terre"}
La Terre est un immense conducteur qui peut céder ou absorber des électrons sans que son état électrique varie de façon appréciable. Relier un conducteur à la terre par un fil métallique permet aux charges de conduction de circuler entre le conducteur et la Terre. Loin de tout autre corps chargé, un conducteur mis à la terre se décharge donc. La mise à la terre intervient dans l’électrisation par influence. Dans les installations électriques, elle empêche les boîtiers métalliques des appareils de rester chargés.
:::

## Électrisation

:::definizione{#elettrizzazione-per-strofinio titolo="Électrisation par frottement"}
Lorsque deux corps neutres de matériaux différents sont frottés ensemble, certains électrons passent d’un corps à l’autre. Le corps qui gagne des électrons se charge négativement et celui qui en cède se charge positivement. Les charges sont égales en valeur absolue d’après **conservation de la charge**. Une baguette de verre frottée avec un tissu de soie se charge positivement. Une baguette de plastique frottée avec un tissu de laine se charge négativement. C’est le couple de matériaux qui détermine lequel des deux cède des électrons.

L’électrisation par frottement est le moyen le plus simple de charger un isolant. Elle explique la décharge que l’on ressent en touchant une poignée métallique après avoir marché sur une moquette synthétique.
:::

:::definizione{#elettrizzazione-per-contatto titolo="Électrisation par contact"}
Lorsqu’un conducteur chargé touche un conducteur neutre, une partie des charges de conduction passe de l’un à l’autre. Après séparation, les deux conducteurs portent des charges de même signe. La répartition des charges dépend de la forme et des dimensions des deux conducteurs. La somme des charges reste égale à sa valeur initiale. Lorsqu’on touche un conducteur avec un isolant chargé, seule la charge de la zone de contact est transférée.
:::

:::osservazione{#contatto-sfere-uguali titolo="Contact entre deux sphères conductrices identiques"}
Si deux sphères conductrices identiques de charges $q_A$ et $q_B$ se touchent, puis sont séparées et éloignées l’une de l’autre, chacune porte la charge
$$
q_A' = q_B' = \frac{q_A + q_B}{2} .
$$
En effet, la somme des charges se conserve et les deux sphères sont identiques. Par symétrie, la charge se répartit donc en deux parts égales. Cette formule reste valable si les charges initiales sont de signes opposés. Avec $q_A = +5{,}0\,\mathrm{nC}$ et $q_B = -1{,}0\,\mathrm{nC}$, la charge finale de chaque sphère vaut $+2{,}0\,\mathrm{nC}$. La sphère $B$ a donc cédé à la sphère $A$ des électrons dont la charge totale vaut $3{,}0\,\mathrm{nC}$, soit $\dfrac{3{,}0 \cdot 10^{-9}}{1{,}60 \cdot 10^{-19}} \approx 1{,}9 \cdot 10^{10}$ électrons.
:::

:::definizione{#induzione-elettrostatica titolo="Influence électrostatique"}
Si un corps chargé est amené près d’un conducteur neutre isolé, sans le toucher, les charges de conduction du conducteur se déplacent. Si le corps est chargé positivement, les électrons s’accumulent sur la face la plus proche. Une charge positive de même valeur absolue subsiste sur la face opposée. On appelle cette séparation des charges **influence électrostatique**. La charge totale du conducteur reste nulle et, si l’on éloigne le corps chargé, les charges retrouvent leur répartition initiale.

::grafico{assi=0 uguale=1 poligoni="0,-0.22 2,-0.22 2,0.22 0,0.22" curve="4+1.3*cos(t),1.3*sin(t),0,6.29" etichette="0.25,-0.09,+;0.75,-0.09,+;1.25,-0.09,+;1.7,-0.09,+;3.0,0.5,−;2.85,-0.1,−;3.0,-0.7,−;4.85,0.5,+;5.05,-0.1,+;4.85,-0.7,+;0,0.45,tige;3.3,1.5,conducteur" xmin=-0.4 xmax=6 ymin=-1.7 ymax=1.85 legenda=0 titolo="Influence électrostatique. La baguette chargée positivement attire les électrons de conduction vers la face de la sphère conductrice la plus proche. Une charge positive de même valeur absolue subsiste sur la face opposée"}

Pour réaliser une **électrisation par influence**, on met le conducteur à la terre tout en maintenant le corps chargé positivement à proximité. Les électrons attirés par le corps chargé proviennent de la Terre et neutralisent la charge positive de la face opposée. On coupe ensuite la liaison avec la terre avant d’éloigner le corps chargé. Le conducteur reste chargé négativement. Sa charge est donc de signe opposé à celle du corps inducteur, qui conserve sa propre charge.
:::

:::osservazione{#polarizzazione-isolanti titolo="Polarisation des isolants"}
Dans un isolant, les électrons restent liés aux molécules. Un corps chargé à proximité déplace légèrement le nuage électronique de chaque molécule par rapport aux noyaux, ou oriente les molécules qui ont déjà une séparation de charge, comme celles de l’eau. Une charge de signe opposé apparaît sur la face de l’isolant tournée vers le corps chargé, et une charge de même signe sur la face opposée. Comme la force électrique diminue avec la distance, l’attraction exercée sur la charge la plus proche l’emporte sur la répulsion exercée sur la charge la plus éloignée. La force résultante est donc attractive. C’est pourquoi un peigne chargé attire de petits morceaux de papier électriquement neutres.

Il s’ensuit qu’un corps chargé attire également des corps neutres. Une attraction entre deux corps ne suffit donc *pas* à établir qu’ils sont tous les deux chargés. Une répulsion, en revanche, le prouve. Les diélectriques sont étudiés dans le chapitre sur les conducteurs, les condensateurs et les diélectriques.
:::

## Loi de Coulomb

:::definizione{#carica-puntiforme titolo="Charge ponctuelle"}
Une **charge ponctuelle** est un corps chargé dont les dimensions sont négligeables devant les distances qui le séparent des autres corps chargés considérés. On le décrit donc uniquement par sa position et la valeur de sa charge. C’est l’équivalent électrique du point matériel en mécanique. On peut assimiler deux petites sphères chargées de rayon $1\,\mathrm{mm}$ et distantes de $30\,\mathrm{cm}$ à des charges ponctuelles.
:::

:::teorema{#legge-di-coulomb titolo="Loi de Coulomb"}
Charles-Augustin de Coulomb a établi cette loi expérimentale en 1785 à l’aide d’une balance de torsion. Considérons deux charges ponctuelles $q_1$ et $q_2$ au repos dans le vide, aux positions $\vec{r}_1$ et $\vec{r}_2$, à une distance $r = |\vec{r}_2 - \vec{r}_1|$ l’une de l’autre. La force que $q_1$ exerce sur $q_2$ est
$$
\vec{F}_{12} = k\,\frac{q_1 q_2}{r^2}\,\hat{r}_{12} , \qquad \hat{r}_{12} = \frac{\vec{r}_2 - \vec{r}_1}{r} ,
$$
où $\hat{r}_{12}$ est le vecteur unitaire dirigé de $q_1$ vers $q_2$ et
$$
k = \frac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2} , \qquad \varepsilon_0 = 8{,}85 \cdot 10^{-12}\,\mathrm{C^2/(N\cdot m^2)} .
$$
La constante $\varepsilon_0$ est appelée **permittivité du vide**. La force a pour direction la droite qui joint les deux charges et pour norme
$$
F = k\,\frac{|q_1|\,|q_2|}{r^2} .
$$
Si $q_1 q_2 > 0$, la force exercée sur $q_2$ est de même sens que $\hat{r}_{12}$ et les charges se repoussent. Si $q_1 q_2 < 0$, elle est de sens opposé et les charges s’attirent. Lorsque les positions sont données par leurs coordonnées, la forme équivalente
$$
\vec{F}_{12} = k\,\frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^3}\,(\vec{r}_2 - \vec{r}_1)
$$
donne directement les composantes avec leur signe. Par exemple, deux charges de $+2{,}0\,\mu\mathrm{C}$ et $-3{,}0\,\mu\mathrm{C}$ distantes de $0{,}20\,\mathrm{m}$ s’attirent avec une force de norme $F = 8{,}99 \cdot 10^{9} \cdot \dfrac{2{,}0 \cdot 10^{-6} \cdot 3{,}0 \cdot 10^{-6}}{0{,}20^2}\,\mathrm{N} \approx 1{,}3\,\mathrm{N}$.

::grafico{assi=0 uguale=1 punti="0,1.6,pieno;4,1.6,pieno;0,0,pieno;4,0,pieno" vettori="0,1.6,-1.4,1.6,F₂₁;4,1.6,5.4,1.6,F₁₂;0,0,1.4,0,F₂₁;4,0,2.6,0,F₁₂" segmenti="0,-0.9,4,-0.9" etichette="-0.25,1.15,+q₁;3.75,1.15,+q₂;-0.25,-0.45,+q₁;3.75,-0.45,−q₂;1.95,-1.25,r" xmin=-1.9 xmax=5.9 ymin=-1.5 ymax=2.2 titolo="Les charges de même signe se repoussent (en haut) et les charges de signes opposés s’attirent (en bas). Dans les deux cas, $\vec{F}_{21} = -\vec{F}_{12}$ et l’intensité de la force vaut $k\,\dfrac{|q_1|\,|q_2|}{r^2}$"}

:::

:::osservazione{#azione-e-reazione titolo="Action et réaction entre deux charges"}
L’échange des indices donne $\hat{r}_{21} = -\hat{r}_{12}$, donc
$$
\vec{F}_{21} = -\vec{F}_{12} .
$$
Les forces que deux charges au repos exercent l’une sur l’autre ont même intensité, même droite d’action et des sens opposés, conformément à la troisième loi de Newton. Cela vaut même pour des charges très différentes, par exemple $1\,\mathrm{nC}$ et $1\,\mu\mathrm{C}$ ; si les masses sont différentes, les accélérations sont différentes. Les forces entre charges en mouvement sont étudiées dans le chapitre sur le champ magnétique et la force de Lorentz.
:::

:::osservazione{#inverso-del-quadrato titolo="Influence de la distance"}
L’intensité de la force est inversement proportionnelle au carré de la distance, comme dans la loi de la gravitation universelle. Si la distance double, la force est divisée par quatre. Si elle triple, la force est divisée par neuf. Si l’une des charges double à distance constante, la force double. On peut donc comparer deux situations en calculant un rapport sans avoir à calculer $k$.
$$
\frac{F'}{F} = \frac{|q_1'|\,|q_2'|}{|q_1|\,|q_2|} \cdot \frac{r^2}{r'^2} .
$$

::grafico{f="1/x^2" punti="1,1,pieno;2,0.25,pieno;3,0.1111,pieno" segmenti="1,0,1,1;0,1,1,1;2,0,2,0.25;3,0,3,0.1111" xmin=0 xmax=4.2 ymin=0 ymax=4.4 nomi="r,F" legenda="F = \dfrac{k\,|q_1|\,|q_2|}{r^2}" titolo="Norme de la force de Coulomb en fonction de la distance, dans des unités telles que $F = 1$ pour $r = 1$. Si la distance double, la force vaut $\dfrac{1}{4}$. Si elle triple, la force vaut $\dfrac{1}{9}$"}

Cette loi s’applique aux charges ponctuelles. Pour une sphère dont la charge est uniformément répartie, la loi reste valable à l’extérieur de la sphère, $r$ désignant la distance au centre. Ce cas est étudié dans le chapitre sur le flux électrique et la loi de Gauss.
:::

:::osservazione{#confronto-con-la-gravita titolo="Comparaison avec la force gravitationnelle"}
Dans l’atome d’hydrogène, l’électron et le proton sont en moyenne séparés de $r = 5{,}3 \cdot 10^{-11}\,\mathrm{m}$. L’intensité de la force électrique est
$$
F_e = k\,\frac{e^2}{r^2} = 8{,}99 \cdot 10^{9} \cdot \frac{\left(1{,}60 \cdot 10^{-19}\right)^2}{\left(5{,}3 \cdot 10^{-11}\right)^2}\,\mathrm{N} \approx 8{,}2 \cdot 10^{-8}\,\mathrm{N} ,
$$
alors que la force gravitationnelle, avec $G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}$, $m_e = 9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ et la masse de protons $m_p = 1{,}67 \cdot 10^{-27}\,\mathrm{kg}$, est de $F_g = G\,\dfrac{m_e m_p}{r^2} \approx 3{,}6 \cdot 10^{-47}\,\mathrm{N}$. Les deux forces dépendent de $\dfrac{1}{r^2}$, de sorte que leur rapport $\dfrac{F_e}{F_g} \approx 2{,}3 \cdot 10^{39}$ ne dépend pas de la distance. Dans les phénomènes atomiques et moléculaires, la gravité est donc négligeable. Sur l’échelle astronomique la gravité prévaut, parce que les corps célestes sont presque neutres et que les forces électriques des charges positives et négatives s’annulent mutuellement ; pour la gravitation nous nous référons au sujet de la gravitation en physique 1.
:::

:::osservazione{#coulomb-nella-materia titolo="Charges dans un milieu isolant"}
Si les charges sont dans un isolant homogène qui remplit l’espace, la force entre elles est réduite par un facteur $\varepsilon_r \geq 1$, le **permittivité relative** du milieu :
$$
F = \frac{1}{4\pi\varepsilon_0\,\varepsilon_r}\,\frac{|q_1|\,|q_2|}{r^2} .
$$
Pour l’air $\varepsilon_r \approx 1{,}0006$, donc dans l’air la loi du vide est utilisée ; pour l’eau à température ambiante $\varepsilon_r \approx 80$, et cela explique pourquoi les sels se dissolvent dans l’eau, où l’attraction entre les ions est beaucoup plus faible. La réduction est due à la polarisation du milieu, et nous nous référons au sujet des conducteurs, des condensateurs et des diélectriques.
:::

## Principe de superposition

:::teorema{#principio-di-sovrapposizione titolo="Principe de superposition"}
C’est un principe expérimental. Si le point charge $q_1, \dots, q_n$ agir sur le point charge $q_0$, la force totale sur $q_0$ est la somme vectorielle des forces que chaque charge exercerait sur $q_0$ si elle était seule :
$$
\vec{F} = \sum_{i=1}^{n} \vec{F}_{i0} = \sum_{i=1}^{n} k\,\frac{q_i q_0}{r_{i0}^2}\,\hat{r}_{i0} ,
$$
où $r_{i0}$ est la distance entre $q_i$ et $q_0$ et $\hat{r}_{i0}$ est le vecteur unitaire dirigé de $q_i$ vers $q_0$. En particulier, la présence d’autres charges ne modifie *pas* la force que deux charges exercent l’une sur l’autre.

Le principe réduit chaque problème avec plusieurs charges ponctuelles à une somme de forces entre paires, chacune donnée par **Loi de Coulomb**. Avec la loi de Coulomb, il est possible de calculer la force exercée par tout ensemble de charges au repos dans le vide, même en continu, pour lesquelles la somme devient une intégrale ; nous nous référons au sujet sur le champ électrique.
:::

:::richiamo{titolo="Addition de vecteurs à l’aide de leurs composantes"}
Si $\vec{F}_i = F_{ix}\,\hat{\imath} + F_{iy}\,\hat{\jmath}$, la somme $\vec{F} = \sum_i \vec{F}_i$ a des composantes $F_x = \sum_i F_{ix}$ et $F_y = \sum_i F_{iy}$, norme $F = \sqrt{F_x^2 + F_y^2}$ et forme avec l’axe $x$ l’angle $\varphi$ tel que $\tan\varphi = \dfrac{F_y}{F_x}$, choisi dans le quadrant indiqué par les signes des composantes. Nous nous référons au sujet des quantités physiques et des vecteurs en physique 1.
:::

:::osservazione{#metodo-delle-componenti titolo="Calcul de la force résultante"}
La force totale sur une charge $q_0$ est calculée en quatre étapes.

1. Choisir un système d’axes et écrire les positions des charges.
2. Pour chaque charge $q_i$ calculez la norme $F_{i0} = k\,\dfrac{|q_i|\,|q_0|}{r_{i0}^2}$ et déterminez la direction : le long de la droite de raccordement, loin de $q_i$ si les charges ont le même signe, vers $q_i$ s’ils ont des signes opposés.
3. Résoudre chaque force le long des axes, en utilisant l’angle que forme la droite d’assemblage avec l’axe $x$.
4. Ajouter les composants et obtenir la norme et la direction du résultat.

Sinon, appliquez la forme vectorielle de la loi de Coulomb avec les coordonnées, ce qui donne aux composantes le signe correct. Si la configuration est symétrique par rapport à une droite passant par $q_0$, les composants perpendiculaires à cette droite s’annulent par paires et il suffit d’ajouter les composants parallèles.
:::

## Forces sur des charges alignées

:::osservazione{#cariche-allineate titolo="Charges sur une droite"}
Si toutes les charges sont placées sur l’axe $x$, chaque force est dirigée le long de l’axe, et la force totale sur $q_0$, placée à $x_0$, n’a que le composant
$$
F_x = \sum_{i} k\,\frac{q_i q_0}{(x_0 - x_i)^2}\,\operatorname{sgn}(x_0 - x_i) ,
$$
où $\operatorname{sgn}(x_0 - x_i)$ est égal à $+1$ si $q_0$ est à droite de $q_i$ et $-1$ s’il est à gauche. La formule exprime la règle du signe, selon laquelle la contribution de $q_i$ est positive si elle pousse $q_0$ vers la droite. Le problème se réduit ainsi à une somme de nombres signés, et le signe de $F_x$ donne la direction de la force totale.
:::

:::esempio{titolo="Charge située à l’extérieur du segment reliant deux charges de signes opposés"}
Sur l’axe $x$, il y a $q_1 = +1{,}0\,\mu\mathrm{C}$ à $x = 0$ et $q_2 = -2{,}0\,\mu\mathrm{C}$ à $x = 0{,}20\,\mathrm{m}$, et la charge $q_0 = +1{,}0\,\mu\mathrm{C}$ à $x = 0{,}30\,\mathrm{m}$. La charge $q_1$ repousse $q_0$ à droite et $q_2$ l’attire à gauche, d’où
$$
\begin{aligned}
F_x &= k\,\frac{q_1 q_0}{0{,}30^2} - k\,\frac{|q_2|\,q_0}{0{,}10^2} \\[6pt]
&= 8{,}99 \cdot 10^{9} \cdot \left( \frac{1{,}0 \cdot 1{,}0}{0{,}090} - \frac{2{,}0 \cdot 1{,}0}{0{,}010} \right) \cdot 10^{-12}\,\mathrm{N} \\[6pt]
&\approx (0{,}10 - 1{,}80)\,\mathrm{N} \approx -1{,}7\,\mathrm{N} .
\end{aligned}
$$
La force totale est dirigée vers la gauche. La charge $q_2$ est plus proche de $q_0$ et a deux fois la valeur absolue, donc sa contribution est $18$ fois celle de $q_1$.
:::

:::osservazione{#somma-forze-interne titolo="Somme des forces intérieures"}
Dans un système de charges les forces que les charges exercent les unes sur les autres viennent en paires $\vec{F}_{ij} = -\vec{F}_{ji}$, par action et réaction entre deux charges. Par conséquent, la somme des forces électriques sur *toutes* les charges du système est zéro. Le résultat sert de vérification des calculs : si les forces sur chacune des trois charges sont calculées, leur somme doit être nulle. Il sert aussi à raccourcir les calculs, car si deux des trois charges sont en équilibre sous leur seule force mutuelle, la force sur la troisième est zéro.
:::

## Forces exercées sur des charges dans le plan

:::esempio{titolo="Deux charges disposées à angle droit"}
La charge $q_0 = +1{,}0\,\mu\mathrm{C}$ est à l’origine, $q_1 = +4{,}0\,\mu\mathrm{C}$ aux points $(-0{,}20\,\mathrm{m};\,0)$ et $q_2 = -3{,}0\,\mu\mathrm{C}$ au point $(0;\,0{,}30\,\mathrm{m})$. La charge $q_1$ repousse $q_0$ dans la direction positive de l’axe $x$, et $q_2$ l’attire dans la direction positive de l’axe $y$, avec des normes
$$
F_1 = 8{,}99 \cdot 10^{9} \cdot \frac{4{,}0 \cdot 10^{-12}}{0{,}20^2}\,\mathrm{N} \approx 0{,}899\,\mathrm{N} ,
\qquad
F_2 = 8{,}99 \cdot 10^{9} \cdot \frac{3{,}0 \cdot 10^{-12}}{0{,}30^2}\,\mathrm{N} \approx 0{,}300\,\mathrm{N} .
$$
Les deux forces sont perpendiculaires, de sorte que le résultat a norme $F = \sqrt{F_1^2 + F_2^2} \approx 0{,}95\,\mathrm{N}$ et forme avec l’axe $x$ l’angle $\varphi$ avec $\tan\varphi = \dfrac{F_2}{F_1} \approx 0{,}33$, soit $\varphi \approx 18^\circ$.

::grafico{assi=0 uguale=1 punti="0,0,pieno;-2,0,pieno,q₁;0,3,pieno,q₂" vettori="0,0,2.7,0,F₁;0,0,0,0.9,F₂;0,0,2.7,0.9,F" segmenti="2.7,0,2.7,0.9;0,0.9,2.7,0.9" etichette="-0.45,-0.45,q₀" xmin=-2.6 xmax=3.4 ymin=-0.7 ymax=3.4 titolo="Forces sur $q_0$ : $\vec{F}_1$ dues à $q_1 = +4{,}0\,\mu\mathrm{C}$, $\vec{F}_2$ dues à $q_2 = -3{,}0\,\mu\mathrm{C}$ et la diagonale résultante $\vec{F}$, du rectangle construit sur les deux forces"}

:::

::::teorema{#forza-asse-due-cariche titolo="Force sur la médiatrice du segment reliant deux charges égales"}
Deux charges à points égaux $Q$ sont fixées aux points $(-a, 0)$ et $(a, 0)$, avec $a > 0$, et la charge $q_0$ est au point $(0, y)$ du bisecteur perpendiculaire du segment les reliant. La force totale sur $q_0$ est
$$
\vec{F} = \frac{2kQq_0\,y}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\jmath} .
$$
La force est dirigée le long de l’axe, et la formule tient pour chaque signe de $Q$, de $q_0$ et de $y$. Au point médian $y = 0$, la force est nulle. Pour $y \gg a$, nous avons $\left(a^2 + y^2\right)^{\frac{3}{2}} \approx y^3$, donc $F_y \approx k\,\dfrac{2Q\,q_0}{y^2}$, et de loin les deux charges agissent comme une charge unique $2Q$ placée à l’origine. Le résultat est utilisé dans toutes les configurations symétriques, par exemple dans les carrés et les triangles isocèles de charges.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,Q;3,0,pieno,Q;0,2.5,pieno" vettori="0,2.5,1.152,3.46,F₁;0,2.5,-1.152,3.46,F₂;0,2.5,0,4.42,F" segmenti="-3,0,0,2.5;3,0,0,2.5;-3,0,3,0;0,0,0,2.5" etichette="1.4,-0.5,a;0.15,1.2,y;0.25,2.05,q₀" xmin=-4 xmax=4 ymin=-0.8 ymax=4.8 titolo="Deux charges égales $Q$ à la distance $2a$ : sur le bisecteur perpendiculaire du segment, les composantes horizontales des forces sur $q_0$ s’annulent et le résultat est dirigé le long de l’axe"}

:::dimostrazione
La charge $q_0$ est à la même distance $r = \sqrt{a^2 + y^2}$ des deux charges. Le vecteur de la charge à $(-a, 0)$ à $q_0$ est $a\,\hat{\imath} + y\,\hat{\jmath}$, et le vecteur de la charge à $(a, 0)$ à $q_0$ est $-a\,\hat{\imath} + y\,\hat{\jmath}$. Par la forme vectorielle de **Loi de Coulomb** les deux forces sont
$$
\vec{F}_1 = \frac{kQq_0}{r^3}\,\left( a\,\hat{\imath} + y\,\hat{\jmath} \right) ,
\qquad
\vec{F}_2 = \frac{kQq_0}{r^3}\,\left( -a\,\hat{\imath} + y\,\hat{\jmath} \right) .
$$
Par le **principe de superposition** la force totale est la somme ; les composantes le long de $\hat{\imath}$ sont opposés et annulés, tandis que ceux le long de $\hat{\jmath}$ sont égaux, donc
$$
\vec{F} = \vec{F}_1 + \vec{F}_2 = \frac{2kQq_0\,y}{r^3}\,\hat{\jmath} = \frac{2kQq_0\,y}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\jmath} .
$$
Les signes de $Q$, $q_0$ et $y$ sont contenus dans les formules, donc le résultat est maintenu dans tous les cas.
:::
::::

:::osservazione{#forza-massima-sull-asse titolo="Force maximale sur l’axe"}
Pour $Q q_0 > 0$ et $y > 0$, la fonction $F_y(y)$ est zéro à $y = 0$, tend vers zéro comme $y \to +\infty$ et a donc un maximum. La dérivée égal à zéro, on constate que le maximum est à
$$
y = \frac{a}{\sqrt{2}} ,
$$
où $F_y = \dfrac{4kQq_0}{3\sqrt{3}\,a^2}$. Pour l’étude de la fonction nous nous référons au sujet des dérivées dans l’analyse mathématique 1.

::grafico{f="2*x/(1+x^2)^1.5;2/x^2" punti="0.7071,0.7698,pieno" segmenti="0.7071,0,0.7071,0.7698" xmin=-0.3 xmax=4.2 ymin=-0.15 ymax=1.1 nomi="y,F" legenda="F_y;\dfrac{2}{y^2}" titolo="Composant $F_y$ sur l’axe, avec $y$ en unités de $a$ et $F_y$ en unités de $\dfrac{kQq_0}{a^2}$ : il est zéro au point médian, maximum pour $y = \dfrac{a}{\sqrt{2}}$, et pour $y \gg a$, il approche la courbe en tirets d’une charge $2Q$ placée à l’origine"}

:::

:::osservazione{#coppia-di-cariche-opposte titolo="Deux charges opposées"}
Si les charges sont $+Q$ à $(-a, 0)$ et $-Q$ à $(a, 0)$, le même calcul que pour la force sur le bisecteur perpendiculaire de deux charges égales donne, pour la charge $q_0$ à $(0, y)$,
$$
\vec{F} = \frac{2kQq_0\,a}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\imath} .
$$
Maintenant, les composantes le long de l’axe $y$ s’annulent et ceux le long de $\hat{\imath}$ restent, donc la force est parallèle au segment qui rejoint les charges. Pour $y \gg a$, la norme est d’environ $\dfrac{2kQ|q_0|\,a}{|y|^3}$ et diminue comme $\dfrac{1}{|y|^3}$, plus rapidement que la force d’une charge unique, parce que les contributions des deux charges presque annuler. Cette paire de charges est le dipôle électrique, pour lequel nous nous référons au sujet sur le champ électrique.
:::

## Équilibre des charges

:::definizione{#equilibrio-di-una-carica titolo="Équilibre d’une charge"}
Une charge ponctuelle au repos est en **équilibre** si le résultat de toutes les forces agissant sur elle, électrique et autre, est zéro. Dans le plan, la condition $\vec{F} = \vec{0}$ est équivalente au système.
$$
\begin{cases}
F_x = 0 \\[4pt]
F_y = 0
\end{cases}
$$
Par exemple, une petite sphère de masse $m$ et de charge $q$ reste suspendue à la hauteur $h$ au-dessus d’une charge fixe $Q$ du même signal si la répulsion électrique équilibre le poids, c’est-à-dire si $k\,\dfrac{Qq}{h^2} = mg$, à partir duquel $h = \sqrt{\dfrac{kQq}{mg}}$. Comme en mécanique, l’équilibre est **stable** si, lorsque la charge est légèrement déplacée, la force tend à la ramener à la position d’équilibre, et *instable* si elle tend à la déplacer ; nous nous référons au sujet du travail et de l’énergie en physique 1.
:::

::::teorema{#equilibrio-tra-due-cariche titolo="Position d’équilibre entre deux charges fixes"}
Deux charges point $q_1$ et $q_2$ du même signe sont fixées à $x = 0$ et à $x = d$. Une troisième charge $q_0$, soumise uniquement aux forces électriques de $q_1$ et $q_2$, n’est en équilibre qu’au point de l’axe
$$
x_0 = \frac{\sqrt{|q_1|}}{\sqrt{|q_1|} + \sqrt{|q_2|}}\,d .
$$
Le point se situe entre les deux charges, plus près de la charge de valeur absolue plus petite, et ne dépend ni de la valeur ni du signe de $q_0$. Avec $q_1 = 1{,}0\,\mu\mathrm{C}$, $q_2 = 4{,}0\,\mu\mathrm{C}$ et $d = 0{,}30\,\mathrm{m}$, nous obtenons $x_0 = \dfrac{1}{1 + 2} \cdot 0{,}30\,\mathrm{m} = 0{,}10\,\mathrm{m}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno;3,0,pieno,q₂;1,0,pieno" vettori="1,0,1.72,0,F₁;1,0,0.28,0,F₂" segmenti="0,-0.8,1,-0.8;1,-0.8,3,-0.8" etichette="-0.2,0.3,q₁;0.85,-0.45,q₀;0.4,-1.15,x₀;1.75,-1.15,d − x₀" xmin=-0.6 xmax=3.6 ymin=-1.4 ymax=0.8 titolo="La charge $q_0$ est en équilibre lorsque les forces exercées par les charges similaires $q_1$ et $q_2$ ont une norme égale ; avec $q_2 = 4\,q_1$, le point est à moitié aussi éloigné de $q_1$ que de $q_2$"}

:::dimostrazione
Hors de l’axe, les forces de $q_1$ et $q_2$ sur $q_0$ ont les directions des droites reliant $q_0$ avec $q_1$ et avec $q_2$, qui sont différentes ; deux vecteurs non nul avec des directions différentes ont une somme non nul, donc hors de l’axe il n’y a pas d’équilibre. Sur l’axe, pour $x_0 < 0$, les vecteurs unitaires dirigés de $q_1$ et de $q_2$ vers $q_0$ coïncident, et puisque $q_1 q_0$ et $q_2 q_0$ ont le même signe, les deux forces ont la même direction et ne s’annulent pas ; pour $x_0 > d$, l’argument est identique. Pour $0 < x_0 < d$, les deux forces ont des directions opposées, et la force totale est nulle si et seulement si les normes sont égales :
$$
k\,\frac{|q_1|\,|q_0|}{x_0^2} = k\,\frac{|q_2|\,|q_0|}{(d - x_0)^2}
\quad\Longleftrightarrow\quad
\frac{d - x_0}{x_0} = \sqrt{\frac{|q_2|}{|q_1|}} ,
$$
où la racine positive a été prise parce que $x_0$ et $d - x_0$ sont positifs. Le fait de se résoudre à $x_0$ donne $x_0 = \dfrac{\sqrt{|q_1|}}{\sqrt{|q_1|} + \sqrt{|q_2|}}\,d$. Le facteur $k\,|q_0|$ s’annule, donc le résultat ne dépend pas de $q_0$.
:::
::::

:::osservazione{#equilibrio-cariche-opposte titolo="Équilibre près de deux charges de signe opposé"}
Si $q_1$ et $q_2$ ont des signes opposés, entre les deux charges, les forces sur $q_0$ ont la même direction, car une charge repousse $q_0$ et l’autre l’attire vers elle-même, il n’y a donc pas d’équilibre là-bas. L’équilibre se produit sur l’axe, en dehors du segment, du côté de la charge de plus petite valeur absolue : dans cette région les forces ont des directions opposées, et la charge plus petite est plus proche et peut équilibrer la plus grande. Si $|q_2| < |q_1|$, le point d’équilibre se situe au-delà de $q_2$, à une distance $s$ de $q_2$ donnée par
$$
\frac{|q_1|}{(d + s)^2} = \frac{|q_2|}{s^2}
\quad\Longrightarrow\quad
s = \frac{\sqrt{|q_2|}}{\sqrt{|q_1|} - \sqrt{|q_2|}}\,d .
$$
Si $|q_1| = |q_2|$ le dénominateur disparaît et il n’y a *pas* de position d’équilibre.
:::

::::teorema{#equilibrio-tre-cariche titolo="Équilibre de trois charges alignées"}
Deux charges ponctuelless positifs $q_1$ et $q_2$ sont à $x = 0$ et à $x = d$, et sont libres de bouger. Les trois charges $q_1$, $q_2$ et $q_3$ sont toutes en équilibre sous leurs seules forces mutuelles si et seulement si $q_3$ est à la position d’équilibre entre deux charges $x_0 = \dfrac{\sqrt{q_1}}{\sqrt{q_1} + \sqrt{q_2}}\,d$ et
$$
q_3 = -\frac{q_1 q_2}{\left( \sqrt{q_1} + \sqrt{q_2} \right)^2} .
$$
La charge $q_3$ est négative et sa valeur absolue est inférieure à celle de $q_1$ et $q_2$. Si $q_1$ et $q_2$ sont négatifs, tous les signes sont modifiés, car les forces dépendent des produits des charges prises deux à la fois. Avec $q_1 = 1{,}0\,\mu\mathrm{C}$, $q_2 = 4{,}0\,\mu\mathrm{C}$ et $d = 0{,}30\,\mathrm{m}$, nous obtenons $q_3 = -\dfrac{4{,}0}{9{,}0}\,\mu\mathrm{C} \approx -0{,}44\,\mu\mathrm{C}$ à $x_0 = 0{,}10\,\mathrm{m}$.

:::dimostrazione
Par le résultat pour la position d’équilibre entre deux charges, la charge $q_3$ est en équilibre seulement à $x_0$, quelle que soit sa valeur. La charge $q_1$ est repoussée par $q_2$ à gauche ; pour être en équilibre, elle doit être attirée à droite par $q_3$, donc $q_3 < 0$ et les grandeurs des deux forces doivent être égales :
$$
k\,\frac{q_1 q_2}{d^2} = k\,\frac{q_1\,|q_3|}{x_0^2}
\quad\Longrightarrow\quad
|q_3| = q_2\,\frac{x_0^2}{d^2} = \frac{q_1 q_2}{\left( \sqrt{q_1} + \sqrt{q_2} \right)^2} .
$$
Enfin, par le résultat de la somme des forces internes, la somme des forces sur les trois charges est zéro ; puisque les forces sur $q_1$ et sur $q_3$ sont zéro, la force sur $q_2$ est également zéro.
:::
::::

:::richiamo{titolo="Somme des forces intérieures"}
Dans un système de point, la somme des forces électriques que les charges exercent les unes sur les autres est nulle, car $\vec{F}_{ij} = -\vec{F}_{ji}$ pour chaque paire.
:::

:::osservazione{#stabilita-equilibrio-cariche titolo="Stabilité de l’équilibre électrostatique"}
Considérer la position d’équilibre entre deux charges positives fixes. Si $q_0$ est également positif, un déplacement le long de l’axe rapproche $q_0$ de l’une des charges, qui la repousse plus que l’autre et la repousse, de sorte que l’équilibre est stable le long de l’axe. Un déplacement perpendiculaire à l’axe donne plutôt aux deux forces un élément qui déplace $q_0$ loin de l’axe, de sorte que dans cette direction l’équilibre est instable. Avec $q_0$ négatif, les deux comportements sont échangés.

Dans tous les cas, il y a au moins une direction d’instabilité. **Le théorème d’Earnshaw** affirme qu’une charge soumise uniquement aux forces électrostatiques de charges fixes n’a pas de position d’équilibre stable dans toutes les directions ; la preuve utilise la loi de Gauss, pour laquelle nous nous référons au sujet du flux électrique et la loi de Gauss. L’équilibre de trois charges collinéaires est également instable. Les configurations stables sont obtenues en ajoutant des forces de nature différente, telles que le poids et la tension d’une corde.
:::

::::teorema{#pendolini-carichi titolo="Équilibre de deux pendules chargés"}
Deux petites sphères identiques de masse $m$, avec la même charge $q$, s’accrochent au même point sur deux cordes isolantes inextensibles de longueur $\ell$ et une masse négligeable. A l’équilibre, chaque corde se forme avec la verticale l’angle $\theta$ de telle sorte que
$$
\tan\theta = \frac{F}{mg} , \qquad F = k\,\frac{q^2}{r^2} , \qquad r = 2\ell\sin\theta .
$$
Si l’angle est petit, $\tan\theta \approx \sin\theta = \dfrac{r}{2\ell}$, et la distance entre les sphères est
$$
r \approx \left( \frac{2kq^2\ell}{mg} \right)^{\frac{1}{3}} .
$$
Les formules donnent la charge de l’angle mesuré. Les électroscopes à feuilles travaillent sur ce principe, et leurs feuilles se sont écartées à mesure que la charge augmente.

::grafico{assi=0 uguale=1 linee="-1.3,3 1.3,3;0,3 -0.776,0.102;0,3 0.776,0.102" punti="-0.776,0.102,pieno;0.776,0.102,pieno" vettori="0.776,0.102,0.776,-1.098,P;0.776,0.102,1.098,0.102,F;0.776,0.102,0.455,1.302,T;-0.776,0.102,-0.776,-1.098;-0.776,0.102,-1.098,0.102;-0.776,0.102,-0.455,1.302" segmenti="0,3,0,0.102;-0.776,0.102,0.776,0.102" etichette="0.05,2.35,θ;0.5,1.9,ℓ;-0.08,-0.22,r" xmin=-3.4 xmax=3.4 ymin=-1.4 ymax=3.3 titolo="Deux pendules avec la même charge : le poids $\vec{P}$, la tension $\vec{T}$ de la corde et la force électrique $\vec{F}$ agissent sur chaque sphère, et à l’équilibre $\tan\theta = \dfrac{F}{mg}$"}

:::dimostrazione
La sphère droite connaît le poids $mg$ vers le bas, la tension $T$ le long de la corde et la force électrique $F$ exercée par l’autre sphère, horizontale et dirigée vers l’extérieur parce que les charges se repoussent. La sphère est en équilibre, de sorte que la somme des composantes horizontales et celle des composantes verticales sont nulles :
$$
\begin{cases}
F - T\sin\theta = 0 \\[4pt]
T\cos\theta - mg = 0
\end{cases}
\quad\Longrightarrow\quad
\tan\theta = \frac{T\sin\theta}{T\cos\theta} = \frac{F}{mg} .
$$
Les sphères sont séparées par $r = 2\ell\sin\theta$, car chacune est à distance $\ell\sin\theta$ de la verticale à travers le point de suspension, et par **Loi de Coulomb** $F = k\,\dfrac{q^2}{r^2}$. Pour les petits angles $\tan\theta \approx \sin\theta = \dfrac{r}{2\ell}$, donc
$$
k\,\frac{q^2}{r^2} = mg\,\frac{r}{2\ell}
\quad\Longrightarrow\quad
r^3 = \frac{2kq^2\ell}{mg} ,
$$
qui est la revendication.
:::
::::
