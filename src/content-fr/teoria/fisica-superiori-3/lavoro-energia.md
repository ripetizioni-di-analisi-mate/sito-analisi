---
titolo: "Travail, énergie et puissance"
sommario: "Déterminer le signe du travail d’une force et dresser un bilan d’énergie mécanique en tenant compte des frottements. Calculer la puissance et le rendement."
---

## Travail d’une force constante

:::definizione{#lavoro titolo="Composante le long du déplacement"}
Le **travail** d’une force est l’énergie qu’elle transfère lorsque son **point d’application**, c’est-à-dire le point du corps où elle s’exerce, se déplace. Considérons une force constante $\vec F$. Sa norme, sa direction et son sens ne changent pas au cours du mouvement. La **norme** d’un vecteur mesure sa longueur. Dans le cas d’une force, elle s’exprime en newtons. Le déplacement du point d’application est le vecteur $\Delta\vec r$ qui va de la position initiale à la position finale. La lettre grecque $\Delta$, « delta », indique une variation. Notons $s=|\Delta\vec r|$ la norme du déplacement et $\theta$ (« thêta ») l’angle entre les deux vecteurs. Le travail vaut alors
$$
W=\vec F\cdot\Delta\vec r=(F\cos\theta)s .
$$
Le symbole $\vec F\cdot\Delta\vec r$ désigne le **produit scalaire** des deux vecteurs, c’est-à-dire le produit de leurs normes multiplié par le cosinus de l’angle qu’ils forment. Le facteur $F_s=F\cos\theta$ est la **composante** de la force suivant le déplacement, c’est-à-dire la projection algébrique de $\vec F$ sur l’axe du déplacement. Le signe est celui du cosinus :
- pour un angle aigu ($\theta<90^\circ$), le cosinus est positif, de sorte que le travail est positif ;
- pour un angle obtus ($90^\circ<\theta\le180^\circ$), le cosinus est négatif, de sorte que le travail est négatif ;
- pour $\theta=90^\circ$, le cosinus est zéro, donc le travail est zéro.

Si le point d’application reste immobile, $s=0$ et le travail est nul même pour une grande force. Le travail est un **scalaire**, c’est-à-dire un nombre signé sans direction, et il est mesuré en joules ($\mathrm J$), avec $1\,\mathrm J=1\,\mathrm{N\cdot m}$ ; un joule est le travail effectué par une force d’un nouveauton sur un déplacement d’un mètre dans la même direction et le même sens.

Si la force et le déplacement sont donnés par leurs composantes sur deux axes perpendiculaires, $\vec F=(F_x,F_y)$ et $\Delta\vec r=(\Delta x,\Delta y)$, le produit scalaire est la somme des produits des composantes correspondants, $W=F_x\Delta x+F_y\Delta y$. Par exemple, avec $\vec F=(6,2)\,\mathrm N$ et $\Delta\vec r=(3,-1)\,\mathrm m$, le travail est $W=(6\cdot3-2\cdot1)\,\mathrm J=16\,\mathrm J$.

Lorsque plusieurs forces agissent, le travail total se trouve de deux façons :
- calculer le travail de chaque force et ajouter les résultats avec leurs signes ;
- d’abord, trouvez la **résultante des forces**, c’est-à-dire la somme vectorielle des forces, et prenez sa composante le long du déplacement.

Les deux procédures donnent la même valeur parce que le produit scalaire est distributif : $(\vec F_1+\vec F_2)\cdot\Delta\vec r=\vec F_1\cdot\Delta\vec r+\vec F_2\cdot\Delta\vec r$. Sur une surface horizontale stationnaire, par exemple, le poids et la **force normale** (la force que la surface exerce perpendiculairement à elle-même) sont verticaux, donc perpendiculaires au déplacement horizontal, et leur travail est nul. Les deux forces entrent toujours dans l’équilibre vertical de la force, ce qui donne la valeur de la force normale et donc de la friction.
:::

:::esempio{titolo="Traction oblique et résistance horizontale"}
Une corde tire une caisse avec $20\,\mathrm N$ à $60^\circ$ au-dessus de l’horizontale. La caisse déplace $4\,\mathrm m$ vers la droite et le frottement, en opposition au mouvement, a norme $6\,\mathrm N$. La composante de la tension le long du déplacement est $20\cos 60^\circ\,\mathrm N=20\cdot0.5\,\mathrm N=10\,\mathrm N$, de sorte que la tension fait $10\cdot4\,\mathrm J=40\,\mathrm J$ du travail. La friction fait un angle de $180^\circ$ avec le déplacement et fait $-6\cdot4\,\mathrm J=-24\,\mathrm J$. Le travail total (subscrit « net ») est
$$
W_{\mathrm{net}}=10\cdot4\,\mathrm J-6\cdot4\,\mathrm J=16\,\mathrm J.
$$
Le travail total est positif, de sorte que l’énergie cinétique de la caisse augmente, comme l’indique le théorème de l’énergie cinétique du travail. Le $40\,\mathrm J$ fourni par la traction dépasse le $24\,\mathrm J$ enlevé par frottement avec la surface.

::grafico{assi=0 uguale=1 vettori="0,0,4,0,s;0,0,1.7,2.944,F;0,0,-1,0,f" xmin=-2 xmax=5 ymin=-1 ymax=4 titolo="La traction fait un angle $60^\circ$ avec le déplacement"}
:::

:::esempio{#trazione-inversa titolo="Calculer la tension à partir du bilan des travaux"}
Un traîneau voyage $6\,\mathrm m$ horizontalement, tiré par une corde inclinée à $60^\circ$ vers l’horizontale, tandis qu’une résistance constante de $4\,\mathrm N$ s’oppose au mouvement. Le travail total est $36\,\mathrm J$ et la tension de corde $F$ est nécessaire. La résistance fait $-4\cdot6\,\mathrm J=-24\,\mathrm J$ du travail. Le travail total est la somme des deux travaux, donc le tirage fait $36\,\mathrm J-(-24\,\mathrm J)=60\,\mathrm J$. La division par le déplacement puis par $\cos60^\circ=0.5$ donne :
$$
F\cos60^\circ=\dfrac{60\,\mathrm J}{6\,\mathrm m}=10\,\mathrm N,\qquad F=20\,\mathrm N.
$$
L’équilibre donne la composante horizontale, et la norme nécessite également l’angle. Une corde perpendiculaire au déplacement ne fonctionnerait pas quelle que soit sa grandeur, de sorte que le travail total ne pourrait pas être $36\,\mathrm J$.

Pour une force constante, la somme des travaux effectués sur plusieurs segments équivaut au travail calculé avec le **déplacement net**, c’est-à-dire le vecteur du point de départ au point de fin. La raison en est la propriété distributive : $\vec F\cdot\Delta\vec r_1+\vec F\cdot\Delta\vec r_2+\vec F\cdot\Delta\vec r_3=\vec F\cdot(\Delta\vec r_1+\Delta\vec r_2+\Delta\vec r_3)$. Dans le diagramme, le chemin va $4\,\mathrm m$ à droite, $3\,\mathrm m$ vers le haut et $3\,\mathrm m$ à gauche. Les premiers et derniers segments annulent plus de trois mètres, de sorte que le déplacement net de A à B a des composants $(1,3)\,\mathrm m$. La distance parcourue, $10\,\mathrm m$, détermine plutôt le travail d’une résistance qui s’oppose toujours au mouvement, parce que cette force change de direction avec le mouvement et n’est donc pas constante.

::grafico{assi=0 uguale=1 vettori="0,0,4,0;4,0,4,3;4,3,1,3" segmenti="0,0,1,3" punti="0,0,pieno,A;1,3,pieno,B" xmin=-.52 xmax=4.51 ymin=-.50 ymax=3.56 titolo="La droite en tirets rejoint les paramètres A et B. L’ajout des déplacements de segment donne ce vecteur."}
:::

## Lire le travail sur un graphique de la force en fonction de la position

:::osservazione{#lavoro-variabile titolo="Aire sous la courbe de la force en fonction de la position"}
Considérer le mouvement rectiligne le long de l’axe $x$ avec une composante de force $F_x$ qui change de point en point. Sur un segment court $\Delta x$, la force est presque constante, de sorte que le travail sur ce segment est approximativement $F_x\,\Delta x$, c’est-à-dire la zone d’un mince rectangle avec la base $\Delta x$ et la hauteur $F_x$. En ajoutant les rectangles et en les rendant toujours plus étroits, la somme devient la **zone signée** entre le graphique de $F_x$ et l’axe de position. « Signé » signifie que chaque région a un signe. Pour un mouvement vers l’augmentation de $x$ :
- régions au-dessus de l’axe, où $F_x>0$, comptent positivement ;
- régions situées sous l’axe, où $F_x<0$, comptent négativement.

Si le même intervalle est traversé en sens inverse, les déplacements $\Delta x$ sont négatifs, de sorte que le travail de la même loi de force $F_x(x)$ change signe.

Sur un graphique de position de force, la coordonnée horizontale est la position. La zone sous un graphique force-temps représente plutôt **impulsion**, c’est-à-dire la somme des produits de force et de durée, parce que ses unités sont $\mathrm{N\cdot s}$ plutôt que $\mathrm{N\cdot m}$. Lorsque le graphique $F_x$–$x$ est fait de segments droits, la zone est trouvée avec des triangles, des rectangles et des trapèzes. Les intervalles avec force constante correspondent aux rectangles. Pour un intervalle dans lequel la force augmente linéairement de $2$ à $4\,\mathrm N$ sur $3\,\mathrm m$, la zone est un trapèze, et le travail est la base multipliée par la moyenne des deux hauteurs, $\dfrac{(2+4)\cdot3}{2}\,\mathrm J=9\,\mathrm J$.
:::

:::esempio{titolo="Régions de signes opposés"}
De $0$ à $2\,\mathrm m$ la force augmente linéairement de zéro à $6\,\mathrm N$. De $2$ à $4\,\mathrm m$, il est $-1\,\mathrm N$. Le premier intervalle forme un triangle au-dessus de l’axe avec la zone $\dfrac{2\cdot6}{2}\,\mathrm J=6\,\mathrm J$. Le rectangle au-dessous de l’axe contribue $-1\cdot2\,\mathrm J=-2\,\mathrm J$. La somme algébrique est donc $6\,\mathrm J-2\,\mathrm J=4\,\mathrm J$. Le changement soudain de la force à $x=2\,\mathrm m$ n’ajoute aucun travail, car il se produit en une position unique et la région correspondante a une largeur zéro.

::grafico{linee="0,0 2,6;2,-1 4,-1" area="3*x;0;0;2|-1;0;2;4" punti="2,6,pieno;4,-1,pieno" xmin=0 xmax=5 ymin=-3 ymax=7 nomi="x (m),F_x (N)" titolo="Le triangle contribue $+6\,\mathrm J$ et le rectangle $-2\,\mathrm J$"}
:::

:::esempio{#lavoro-accumulato titolo="Lorsque le travail accumulé revient à zéro"}
Un curseur voyage de $x=0$ à $x=6\,\mathrm m$. La force le long de son axe suit $F_x=(6-2x)\,\mathrm N$, où $x$ est donné numériquement en mètres. Le **travail accumulé** jusqu’à un poste est le travail effectué depuis le début jusqu’à ce poste. La force est zéro où $6-2x=0$, c’est-à-dire à $x=3\,\mathrm m$. Jusqu’à ce point, le graphique forme un triangle au-dessus de l’axe avec une base de $3\,\mathrm m$ et une hauteur de $6\,\mathrm N$, de sorte que le travail accumulé augmente de $\dfrac{3\cdot6}{2}\,\mathrm J=9\,\mathrm J$. De $3$ à $6\,\mathrm m$ la force est négative et forme un triangle égal au-dessous de l’axe, qui contribue à $-9\,\mathrm J$. Au bout du compte, le travail net est $9\,\mathrm J-9\,\mathrm J=0$. Le travail accumulé augmente alors que la force est positive et diminue alors que la force est négative, donc c’est plus grand là où la force est zéro, et il revient à zéro là où les deux zones annulent.

::grafico{linee="0,6 6,-6" area="6-2*x;0;0;3|0;6-2*x;3;6" punti="0,6,pieno;3,0,pieno;6,-6,pieno" xmin=0 xmax=7 ymin=-7 ymax=8 nomi="x (m),F_x (N)" titolo="Le travail accumulé augmente jusqu’à 3 m et revient à zéro à 6 m"}

La règle de la zone fonctionne pour d’autres paires de quantités. L’unité de la zone est le produit des unités de **coordonnées** (axe vertical) et d’**Abscisse** (axe horizontal), et elle identifie ce qui est ajouté ; un watt fois une seconde est une joule.

| Courbe | Unité de surface | Quantité |
| --- | --- | --- |
| $F_x$ versus $x$ | $\mathrm{N\,m}$ | Travail |
| $F_x$ versus $t$ | $\mathrm{N\,s}$ | Impulsion |
| $P$ versus $t$ | $\mathrm{W\,s}$ | Énergie transférée |
:::

## Énergie cinétique

:::teorema{#energia-cinetica titolo="Théorème de l’énergie cinétique"}
L’**énergie cinétique** est l’énergie qu’un corps a parce qu’il bouge. Pour un **point matériel** (un corps dont la taille est négligée) de masse constante $m$, $K=\dfrac12mv^2$, où $v$ est la vitesse en mètres par seconde. Une vitesse de $\mathrm{km/h}$ est convertie en $\mathrm{m/s}$ en divisant par $3.6$, parce que $1\,\mathrm{km/h}=\dfrac{1000\,\mathrm m}{3600\,\mathrm s}$ ; par exemple, $18\,\mathrm{km/h}=5\,\mathrm{m/s}$. Si la vitesse est donnée par ses composants sur deux axes perpendiculaires, le théorème de Pythagore donne $v^2=v_x^2+v_y^2$. La **quantité de mouvement** d’un corps est le vecteur $\vec p=m\vec v$, de norme $p=mv$. Substituer $v=\dfrac pm$ à l’énergie cinétique donne $K=\dfrac{p^2}{2m}$ ; par exemple, avec $p=6\,\mathrm{kg\cdot m/s}$ et $m=2\,\mathrm{kg}$, $K=\dfrac{6^2}{2\cdot2}\,\mathrm J=9\,\mathrm J$.

Le **théorème travail–énergie cinématique** indique que, dans un référentiel d’inertie (référentiel dans lequel la loi d’inertie est maintenue), le travail effectué par la force nette entre deux positions équivaut au changement d’énergie cinétique :
$$
W_{\mathrm{tot}}=K_f-K_i.
$$
Les sous-titres $i$ et $f$ indiquent les états initiaux et finaux. Le théorème est prouvé pour une force constante le long d’un axe, avec la même direction positive pour la force, le déplacement et la vitesse. Par la deuxième loi de Newton la force nette est $ma$, donc son travail est $W_{\mathrm{tot}}=ma\Delta x$. En mouvement accéléré uniforme, la loi $v_f^2-v_i^2=2a\Delta x$ tient ; le fait de multiplier les deux côtés par $\dfrac12m$ donne $ma\Delta x=\dfrac12m(v_f^2-v_i^2)=K_f-K_i$. Pour une force variable, le même raisonnement est appliqué à de courts intervalles, sur lesquels la force est presque constante. Lorsque les intervalles sont ajoutés, chaque énergie cinétique intermédiaire apparaît une fois comme une énergie finale et une fois comme une énergie initiale, donc elle annule et $K_f-K_i$ reste.

Un corps en mouvement a une énergie cinétique positive, dont la valeur dépend de la vitesse mesurée dans le référentiel choisi. Dans un référentiel se déplaçant à vitesse constante $\vec u$ la vitesse de la caisse est $\vec v-\vec u$ ; par exemple, un chariot se déplaçant à $9\,\mathrm{m/s}$ vu d’un train se déplaçant à $4\,\mathrm{m/s}$ dans la même direction a la vitesse $5\,\mathrm{m/s}$. Deux vitesses de norme égale et direction opposée donnent la même $K$, car $v$ est carré. Si le travail net est nul, alors $K_f=K_i$, de sorte que les vitesses initiales et finales sont égales. La direction peut toutefois changer, comme dans un virage pris à la constante **vitesse** (la norme de la vitesse). Dans ce cas, la force nette est perpendiculaire à la vitesse à chaque instant, de sorte qu’elle ne fonctionne pas et ne change que la direction du mouvement.
:::

:::esempio{titolo="Arrêt avec une force constante"}
Un chariot $4\,\mathrm{kg}$ se déplace à $5\,\mathrm{m/s}$ et une force de résistance $10\,\mathrm N$ l’amène au repos. Son énergie initiale est $\dfrac12\cdot4\cdot5^2\,\mathrm J=50\,\mathrm J$ et son énergie finale est zéro. La force s’oppose au déplacement $d$, de sorte que le travail de résistance est $-10d$ joules lorsque $d$ est mesuré en mètres. Par le théorème de l’énergie kinetique du travail, ce travail est égal à $K_f-K_i=-50\,\mathrm J$, donc $-10d=-50$ donne $d=5\,\mathrm m$. Avec la masse et la force fixes, la distance d’arrêt est proportionnelle à l’énergie initiale, c’est-à-dire à $v^2$, ce qui fait que la vitesse quadruple la distance d’arrêt. La prédiction ne s’applique plus si la force de résistance change pendant le freinage. Le graphique montre la parabole $K=2v^2$ pour ce chariot (SI désigne le Système international d’unités).

::grafico{f="2*x^2" punti="5,50,pieno,A;0,0,pieno,B" xmin=0 xmax=6 ymin=0 ymax=74 nomi="v (m/s),K (J)" titolo="Pour ce chariot, $K=2v^2$ en unités SI"}
:::

:::esempio{#frenata-parziale titolo="Arrêt à mi-distance du freinage initial"}
Une force de résistance constante de norme $F$ amènerait un corps à se reposer en $12\,\mathrm m$ ; par le théorème travail-énergie cinétique son travail sur les $12\,\mathrm m$, c’est-à-dire $-F\cdot12\,\mathrm m$, égale $-K_i$. Après $6\,\mathrm m$, le travail de résistance est de $-F\cdot6\,\mathrm m$, la moitié de cette valeur, donc la moitié de l’énergie cinétique initiale reste. L’énergie cinétique est proportionnelle à $v^2$, de sorte que le rapport des vitesses est la racine carrée du rapport des énergies :
$$
\dfrac{K}{K_i}=\dfrac{1}{2},\qquad \dfrac{v}{v_i}=\dfrac{1}{\sqrt 2}.
$$
La moitié de la distance d’arrêt reste, mais la vitesse est $\dfrac{1}{\sqrt2}\simeq0.71$ fois sa valeur initiale, environ 70 %. Le résultat ne nécessite ni la force ni la masse, tant que la résistance reste constante le long du chemin.

::grafico{curve="t,1-t/12,0,12;t,sqrt(1-t/12),0,12" punti="6,.5,pieno;6,.707107,pieno" segmenti="6,0,6,.707107" xmin=0 xmax=13 ymin=0 ymax=1.15 nomi="s (m),fraction" legenda="K/K_i;v/v_i" titolo="A mi-chemin du freinage, la moitié de l’énergie cinétique reste. La vitesse est d’environ 71 % de sa valeur initiale."}
:::

## Forces conservatives et énergie potentielle<span id="forces-conservatrices-et-énergie-potentielle"></span>

:::definizione{#potenziale titolo="Énergie associée à la configuration"}
Une force est **conservateur** si le travail qu’elle effectue entre deux **configurations** (les positions des corps dans le système) dépend uniquement des configurations initiale et finale, et non du chemin suivi. Le poids et la force d’un ressort sont conservateurs ; la friction ne l’est pas, parce que son travail grandit avec la longueur du chemin. Chaque configuration est assignée à une **énergie potentielle** $U$, choisi de sorte que le travail de la force conservatrice est le contraire du changement $\Delta U=U_f-U_i$ :
$$
W_c=-\Delta U .
$$
Lorsque la force fait un travail positif, l’énergie potentielle diminue de la même quantité. Sur un chemin fermé, la configuration finale coïncide avec la configuration initiale, de sorte que $\Delta U=0$ et le travail total de la force conservatrice est nul. Le niveau zéro de $U$ est choisi librement. Changer le niveau zéro déplace chaque valeur de $U$ de la même quantité et laisse les différences $\Delta U$ et le travail inchangé.

Près de la surface de la Terre, la gravité est d’environ **uniforme**, c’est-à-dire qu’elle a la même valeur $g=9.81\,\mathrm{m/s^2}$ à chaque point (dans les exercices aussi $10\,\mathrm{m/s^2}$). Pour le système corps-Terre, utilisez $U_g=mgh$, où $h$ est la hauteur par rapport au niveau choisi comme zéro ; en dessous de ce niveau, la hauteur $h$ est négative et $U_g$ est négative également. À mesure que le corps augmente, $U_g$ augmente et le poids fait un travail négatif. En descendant, $U_g$ diminue et le poids fait un travail positif. Seule la différence de hauteur verticale entre dans la formule ; sur une rampe de longueur $s$ inclinée à un angle $\alpha$ (« alpha »), elle est $h=s\sin\alpha$. Cette formule est valable sur des chemins beaucoup plus courts que le rayon de la Terre, environ $6400\,\mathrm{km}$. Sur de plus grandes distances, $g$ change sensiblement en fonction de la hauteur, et le potentiel gravitationnel du chapitre gravitationnel est utilisé.

Un ressort idéal exerce la force $F_x=-kx$ (la loi de Hooke), où $k$ est la **constante du ressort**, en $\mathrm{N/m}$, et $x$ est la déformation par rapport à la **longueur naturelle**, c’est-à-dire la longueur du ressort au repos. La déformation est positive pour une extension et négative pour une compression ; le signe moins montre que la force s’oppose à la déformation. Le graphique de $F_x$ est une droite à travers l’origine, de sorte que de $x=0$ à $x=d$ la zone entre la droite et l’axe est un triangle avec la base $d$ et la hauteur $-kd$. Le travail effectué par le ressort de $x=0$ à $x=d$ est donc $-\dfrac12 kd^2$. Comme $W_c=-\Delta U$, il s’ensuit que $U_e=\dfrac12 kx^2$, avec zéro à la longueur naturelle. Une extension et une compression de norme égale stockent la même énergie, car la déformation est carrée. Leurs forces élastiques ont des signes opposés.
:::

:::esempio{titolo="De la compression à l’extension"}
Pour $k=200\,\mathrm{N/m}$, les configurations $x=-0.10\,\mathrm m$ et $x=+0.10\,\mathrm m$ ont toutes deux une énergie élastique $\dfrac12\cdot200\cdot0.10^2\,\mathrm J=1\,\mathrm J$. Pendant le mouvement, le ressort revient d’abord à sa longueur naturelle et fait $+1\,\mathrm J$ de travail, puis s’étire et fait $-1\,\mathrm J$. Le travail global effectué avant le ressort est nul, car l’énergie potentielle a la même valeur aux deux paramètres, même si elle change sur chaque segment. Sur le graphique, les points A et B, aux points $-10$ et $+10\,\mathrm{cm}$, sont à la même hauteur sur la parabole.

::grafico{f=".01*x^2" punti="-10,1,pieno,A;10,1,pieno,B" xmin=-18 xmax=18 ymin=0 ymax=3.5 nomi="x (cm),Uₑ (J)" titolo="Les deux déformations stockent la même énergie élastique"}
:::

:::osservazione{#molla-verticale titolo="Position d’équilibre d’un ressort vertical"}
Considérer une masse $m$ suspendue à un ressort vertical. Prendre l’extension $x$ comme positive vers le bas et mettre l’énergie potentielle de gravitation à zéro à la longueur naturelle du ressort. Lorsque le ressort est prolongé de $x$, la masse est à la hauteur $-x$, donc $U_g=-mgx$. L’**énergie potentielle totale**, c’est-à-dire la somme de l’énergie élastique et gravitationnelle, est
$$
U=\dfrac{1}{2}kx^2-mgx
  =\dfrac{1}{2}k\left(x-\dfrac{mg}{k}\right)^2-\dfrac{(mg)^2}{2k}.
$$
La deuxième forme est cochée en élargissant le carré, qui donne $\dfrac12kx^2-mgx+\dfrac{(mg)^2}{2k}$, et en soustrayant le dernier terme. Le premier terme de la deuxième forme n’est jamais négatif et est zéro pour $x=\dfrac{mg}{k}$, donc le minimum se produit à $x=\dfrac{mg}{k}$. À ce point, $kx=mg$, c’est-à-dire que la force élastique équilibre le poids. Les configurations aussi loin de ce point ont la même énergie potentielle totale. Dans les calculs, le minimum peut servir de zéro de l’énergie potentielle totale, en ajoutant la constante $\dfrac{(mg)^2}{2k}$ à chaque valeur. La différence d’énergie entre les configurations est inchangée, car la constante apparaît à l’état initial et à l’état final.

Avec $k=200\,\mathrm{N/m}$, la masse $3\,\mathrm{kg}$ et $g=10\,\mathrm{m/s^2}$, l’équilibre se produit à $\dfrac{3\cdot10}{200}\,\mathrm m=0.15\,\mathrm m=15\,\mathrm{cm}$. Aux $5\,\mathrm{cm}$ et $25\,\mathrm{cm}$, le potentiel est le même, avec zéro à la longueur naturelle :
$$
\begin{aligned}
U(0.05\,\mathrm m)&=\left(100\cdot0.05^2-30\cdot0.05\right)\mathrm J=(0.25-1.5)\,\mathrm J=-1.25\,\mathrm J,\\[6pt]
U(0.25\,\mathrm m)&=\left(100\cdot0.25^2-30\cdot0.25\right)\mathrm J=(6.25-7.5)\,\mathrm J=-1.25\,\mathrm J.
\end{aligned}
$$
Au minimum E, le potentiel est $-\dfrac{30^2}{2\cdot200}\,\mathrm J=-2.25\,\mathrm J$.

::grafico{f=".01*x^2-.3*x" punti="5,-1.25,pieno;15,-2.25,pieno,E;25,-1.25,pieno" segmenti="5,-1.25,25,-1.25;15,0,15,-2.25" xmin=0 xmax=34 ymin=-2.75 ymax=2 nomi="x (cm),U (J)" titolo="Le potentiel total a son minimum à E, en dessous de la longueur naturelle. Les points également éloignés de E ont la même énergie."}
:::

## Conservation et dissipation

:::teorema{#bilancio-energia titolo="Bilan d’énergie mécanique"}
L’**énergie mécanique** d’un système est la somme de son énergie cinétique et des énergies potentielles choisies pour le décrire, $E=K+U$. Le travail total se divise en deux parties, le travail $W_c$ des forces conservatrices et le travail $W_{\mathrm{nc}}$ des autres forces, appelé non conservateur (friction, poussées, tensions). Le théorème travail-énergie cinétique donne la première équation ; le remplacement de $W_c=-\Delta U$ et le déplacement de $\Delta U$ à gauche donne la seconde :
$$
\Delta K=W_c+W_{\mathrm{nc}},
\qquad
\Delta(K+U)=W_{\mathrm{nc}}.
$$
D’abord le système et les configurations initiale et finale sont choisis, puis il est décidé quelles interactions appartiennent à $U$. Chaque force est comptée une fois. Si la gravité est déjà dans $U_g$, ajouter le travail fait en poids à la droite compterait le même transfert deux fois. Si tous les travaux non conservateurs sont nuls, $E_i=E_f$, c’est-à-dire que l’énergie mécanique est **conservé**. La force normale d’une voie fixe est perpendiculaire au déplacement à chaque instant, donc elle ne fonctionne pas et n’entre pas dans l’équilibre. Pour un objet qui descend à travers une hauteur $h$ sans frottement et commence par le repos, $K_i=0$ et $U$ diminue par $mgh$, de sorte que l’équilibre donne $\dfrac12mv^2=mgh$. La masse apparaît des deux côtés et s’annule, donc $v=\sqrt{2gh}$. Si le corps commence avec la vitesse $v_i$, la même balance donne $v_f^2=v_i^2+2gh$.

Le **frottement cinétique** est la force qu’une surface exerce sur un corps qui glisse dessus. Il s’oppose au mouvement et a une norme $\mu_dN$, où $\mu_d$ (« mu d ») est le coefficient de frottement cinétique, un nombre sans dimension, et $N$ est la norme de la force normale. La frottement cinétique sur une surface stationnaire dissipe l’énergie mécanique, c’est-à-dire qu’elle la transforme en énergie interne des corps en contact, qui se réchauffent. Sur une surface horizontale, avec le poids et la force normale comme seules forces verticales, la balance verticale donne $N=mg$ et le travail de friction sur un chemin de longueur $s$ est $W_{\mathrm{attr}}=-\mu_dmg\,s$. Sur un chemin de retour, par exemple, la friction inverse la direction avec le mouvement et son travail est négatif sur les deux jambes. Sur un chemin à plusieurs segments, ce travail est calculé sur chaque segment avec sa propre longueur et sa force normale, et les résultats sont ajoutés. Lorsque le plan est incliné à un angle $\alpha$ et qu’aucune autre force n’a d’élément perpendiculaire au plan, $N=mg\cos\alpha$. Si au contraire une force tire le corps avec une composante vertical vers le haut $F_y$, la force normale sur une surface horizontale tombe à $N=mg-F_y$. Le travail non conservateur peut aussi être positif, comme pour une personne qui pousse une caisse. Ce qui compte dans l’équilibre, c’est la somme de tous les travaux non conservateurs.
:::

:::esempio{titolo="Trajet comportant un tronçon dissipatif"}
Un chariot $2\,\mathrm{kg}$ commence à se reposer et tombe à travers $3\,\mathrm m$ sans frottement. Sur un segment horizontal ultérieur, la friction fait $-12\,\mathrm J$ du travail. Prise de $g=9.81\,\mathrm{m/s^2}$, pendant la descente, l’énergie potentielle diminue de $mgh=2\cdot9.81\cdot3\,\mathrm J=58.86\,\mathrm J$. Le chariot part du repos et il n’y a pas de friction, donc au bas de la descente son énergie cinétique est $58.86\,\mathrm J$. Après le segment horizontal, $(58.86-12)\,\mathrm J=46.86\,\mathrm J$ de l’énergie cinétique reste. Avec $m=2\,\mathrm{kg}$, $K=\dfrac12\cdot2\cdot v^2=v^2$ en unités SI, donc $v=\sqrt{46.86}\,\mathrm{m/s}\simeq6.85\,\mathrm{m/s}$. Si le travail de résistance indiqué dépassait $58.86\,\mathrm J$, le chariot s’arrêterait avant le point final. Dans ce cas, l’équilibre donnerait une énergie cinétique négative, et un radicande négatif montre que le point est inaccessible dans les conditions du problème.

::grafico{linee="0,3 3,0 6,0" punti="0,3,pieno,A;3,0,pieno,B;6,0,pieno,C" xmin=-.6 xmax=6.7 ymin=-.8 ymax=3.9 nomi="s,h (m)" titolo="La descente de A à B précède le segment dissipatif de B à C. La position horizontale est schématique"}
:::

:::esempio{#contorno-sistema titolo="Frottement, frontières du système et énergie thermique"}
Un patin commence par $50\,\mathrm J$ d’énergie cinétique et finit par un étirement horizontal avec $32\,\mathrm J$, de sorte que son énergie cinétique change par $(32-50)\,\mathrm J=-18\,\mathrm J$. L’équilibre dépend des organismes qui sont inclus dans le système.
- Si le système est le patin seul, traité comme une particule, le théorème travail-énergie kinetic assigne $-18\,\mathrm J$ du travail à la force nette. Si la friction de la voie est la seule force qui effectue le travail, le travail effectué par friction a cette valeur.
- Si le système inclut le patin et la piste, et les échanges avec les environs sont négligeables, la perte mécanique de $18\,\mathrm J$ correspond à une augmentation de l’**énergie interne** de l’ensemble, c’est-à-dire l’énergie d’agitation des particules des deux corps, observée comme une augmentation de température.

Si une force externe fonctionne également sur le système, l’augmentation de l’énergie interne est la perte mécanique plus ce travail. Le bilan énergétique détermine l’augmentation totale. La quantité de chaleur de chaque corps dépend des informations sur le contact et les matériaux.
:::

:::esempio{#vincolo-guida titolo="Énergie et contact sur une piste circulaire"}
Une particule commence au repos à la hauteur $H$ par rapport au fond d’une voie circulaire de rayon $R$, c’est-à-dire un rail en forme de cercle vertical, qui tourne à l’intérieur. La voie est fixe et sans frottement, de sorte que la force normale ne fonctionne pas et l’énergie mécanique est conservée. Au sommet, qui est à la hauteur $2R$, à la fois la force normale et le point de poids vers le centre. En mouvement circulaire, la force nette vers le centre est égale à la masse multipliée par l’accélération centripète $\dfrac{v^2}{R}$, donc au sommet $N+mg=\dfrac{mv^2}{R}$. À la limite de contact, la force normale est zéro, donc $\dfrac{v^2}{R}=g$, c’est-à-dire $v^2=gR$. Le bilan énergétique de la libération vers le haut, divisé par la masse, donne $gH=2gR+\dfrac{v^2}{2}$. Substituer $v^2=gR$ donne $gH=2gR+\dfrac{gR}{2}=\dfrac{5gR}{2}$, et donc $H_{\rm min}=\dfrac{5R}{2}$. Pendant la boucle, la vitesse est la plus basse au sommet, de sorte que la force requise vers le centre est plus faible, tandis que la composante intérieure du poids est plus grande. La force normale est donc plus faible au sommet, et le haut établit les exigences de contact. Le bilan énergétique donne la vitesse, tandis que l’équation radiale détermine si la voie peut exercer la force requise.

::grafico{assi=0 uguale=1 linee="-3,2.5 -2.65,2.5;-1.08,0 0,0" curve="-2.65+1.57*t,2.5*(1-3*t^2+2*t^3),0,1;cos(t),1+sin(t),0,6.283185" segmenti="-3,0,-.15,0;-2.95,0,-2.95,2.5;0,1,1,1" vettori="0,2,0,1.39,mg" punti="-2.65,2.5,pieno,A;0,2,pieno;0,0,pieno" etichette="-2.85,1.52,H;.44,1.08,R" xmin=-3.45 xmax=1.45 ymin=-.28 ymax=2.88 titolo="À la limite de contact, seul le poids agit radialement au sommet. Les hauteurs sont mesurées à partir du bas de la piste."}
:::

## Puissance et rendement

:::definizione{#potenza titolo="Taux de transfert d’énergie"}
La **puissance** est l’énergie transférée, ou le travail effectué, par unité de temps. La **Puissance moyenne** d’un transfert sur un intervalle de durée $\Delta t$ est $P_m=\dfrac{W}{\Delta t}$. La puissance instantanée d’une force est le produit scalaire $P=\vec F\cdot\vec v=Fv\cos\theta$, avec $\theta$ l’angle entre la force et la vitesse. Sur un court intervalle, le déplacement est $\Delta\vec r\simeq\vec v\,\Delta t$, donc le travail est $\vec F\cdot\Delta\vec r\simeq\vec F\cdot\vec v\,\Delta t$ et le divisant par $\Delta t$ donne $\vec F\cdot\vec v$. Son signe dépend de la composante de force le long de la vitesse. Une force de résistance agissant sur un corps en mouvement fournit une puissance mécanique négative. Le **watt** ($\mathrm W$) est une joule par seconde. Le **kilowatt-heure** ($\mathrm{kWh}$) est une unité d’énergie car il multiplie une puissance par un temps, et égale $1000\,\mathrm W\cdot3600\,\mathrm s=3.6\cdot10^6\,\mathrm J$.

L’**efficacité** $\eta$ (« eta ») d’une machine est le rapport de l’énergie utile que la machine fournit à l’énergie qu’elle reçoit sur le même intervalle, $\eta=\dfrac{E_{\mathrm{utile}}}{E_{\mathrm{entrée}}}$. L’écriture du rapport indique quels transferts sont classés comme utiles dans le numérateur. L’efficacité est un nombre sans dimension, pas plus que $1$, et est également écrit en pourcentage. Pour une machine en **fonctionnement stable**, c’est-à-dire toujours dans les mêmes conditions, le rapport des puissances moyennes peut être utilisé, car les deux moyennes se réfèrent à la même époque. Une efficacité de $80\%$ signifie que la sortie utile est $0.80$ fois l’énergie reçue. Lorsque la sortie utile est connue, l’énergie d’entrée est trouvée en divisant par $0.80$. Si l’énergie passe par deux machines l’une après l’autre, la sortie de la première est l’entrée de la seconde, de sorte que l’efficacité globale est le produit des deux efficacités ; par exemple, $0.90$ et $0.50$ donnent $0.90\cdot0.50=0.45$.
:::

:::esempio{titolo="Puissance nécessaire pendant l’ascension"}
Un palan soulève une masse $50\,\mathrm{kg}$ à vitesse constante à travers $8\,\mathrm m$ en $10\,\mathrm s$. À vitesse constante, l’énergie cinétique ne change pas, de sorte que le travail utile est l’augmentation de l’énergie potentielle. En prenant $g=9.81\,\mathrm{m/s^2}$, le travail utile est $mgh=50\cdot9.81\cdot8\,\mathrm J=3924\,\mathrm J$ et la puissance moyenne utile est $\dfrac{3924\,\mathrm J}{10\,\mathrm s}=392.4\,\mathrm W$. Avec une efficacité globale de $0.75$, la puissance d’entrée doit être $\dfrac{392.4\,\mathrm W}{0.75}=523.2\,\mathrm W$. La différence de $(523.2-392.4)\,\mathrm W=130.8\,\mathrm W$ est la puissance qui ne contribue pas à élever la masse. S’il y avait une phase d’accélération, le changement d’énergie cinétique serait un terme supplémentaire dans le travail utile.
:::

:::esempio{#potenza-ciclo titolo="Puissance moyenne sur les phases d’un cycle"}
Une machine livre $300\,\mathrm W$ pour $4\,\mathrm s$ puis s’arrête pour $6\,\mathrm s$, sans transfert utile pendant la pause. Le travail utile sur le cycle est $300\cdot4\,\mathrm J=1200\,\mathrm J$. La puissance moyenne doit être calculée sur toute la durée de dix secondes, pause incluse.
$$
P_m=\dfrac{300\cdot4\,\mathrm J}{10\,\mathrm s}=120\,\mathrm W.
$$
Une machine qui livre un $120\,\mathrm W$ constant fournirait la même énergie, $1200\,\mathrm J$, après un cycle. Pendant les quatre premières secondes, cependant, son énergie utile serait de $120\cdot4\,\mathrm J=480\,\mathrm J$, inférieure à la $1200\,\mathrm J$ de la première machine. L’égalité des puissances moyens implique donc des transferts d’énergie égaux seulement entre les paramètres de l’intervalle de moyenne. Sur le graphique, l’énergie est la zone sous la courbe de puissance, et les deux rectangles ont la même zone.

::grafico{linee="0,300 4,300;4,0 10,0" area="300;0;0;4" segmenti="0,120,10,120;4,0,4,300" xmin=0 xmax=11 ymin=0 ymax=330 nomi="t (s),P (W)" titolo="La surface du rectangle jusqu’à 4 s correspond à la surface de 120 W sur les 10 s."}
:::
