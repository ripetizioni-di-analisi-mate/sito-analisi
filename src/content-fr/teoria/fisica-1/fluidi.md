---
titolo: "Mécanique des fluides"
sommario: "Masse volumique et pression, loi de Stevin, principe de Pascal et poussée d’Archimède pour les fluides au repos et la flottabilité. Équation de continuité et théorème de Bernoulli pour les fluides en mouvement."
---

## Masse volumique et pression

:::definizione{#fluido titolo="Fluide"}
Un **fluide** est un milieu qui n’a pas de forme propre et qui, au repos, ne peut supporter de contrainte de cisaillement. Toute force tangentielle appliquée à sa surface, aussi faible soit-elle, le met en mouvement. Les liquides et les gaz sont des fluides. Un liquide possède un volume propre et une surface libre. Un gaz occupe tout le volume disponible. Un fluide est dit **incompressible** si sa masse volumique est la même en tout point et ne varie pas avec la pression. Il faut des pressions très élevées pour réduire, même légèrement, le volume d’un liquide. Les liquides se comportent donc le plus souvent comme des fluides incompressibles et seront considérés comme tels dans tout ce chapitre.
:::

:::definizione{#densita titolo="Masse volumique"}
La **masse volumique** d’un corps homogène de masse $m$ et de volume $V$ est
$$
\rho = \frac{m}{V} ,
$$
et s’exprime en $\mathrm{kg/m^3}$. Les valeurs usuelles sont de $1{,}00 \cdot 10^3\,\mathrm{kg/m^3}$ pour l’eau douce, d’environ $1{,}03 \cdot 10^3\,\mathrm{kg/m^3}$ pour l’eau de mer, de $13{,}6 \cdot 10^3\,\mathrm{kg/m^3}$ pour le mercure et d’environ $1{,}2\,\mathrm{kg/m^3}$ pour l’air à température ambiante. La masse volumique permet de passer du volume à la masse, puis au poids. Un bloc d’aluminium ($\rho = 2{,}70 \cdot 10^3\,\mathrm{kg/m^3}$) de volume $0{,}20\,\mathrm{dm^3} = 2{,}0 \cdot 10^{-4}\,\mathrm{m^3}$ a pour masse $0{,}54\,\mathrm{kg}$.
:::

:::definizione{#pressione titolo="Pression"}
Soit $\vec{F}$ la force qu’un fluide exerce sur une surface plane d’aire $A$. La **pression** est le rapport de la composante de $\vec{F}$ perpendiculaire à la surface à l’aire de cette surface.
$$
p = \frac{F_\perp}{A} .
$$
Si la force n’est pas uniforme, la pression en un point est la limite de $\dfrac{\Delta F_\perp}{\Delta A}$ sur des surfaces plus petites et plus petites autour du point. La pression est un scalaire et est mesurée en **Pascals**, $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$. Un fluide au repos n’exerce que des forces perpendiculaires sur chaque surface, car une composante tangentiel le met en mouvement lui-même ; en outre, à un point la pression a la même valeur quelle que soit l’orientation de la surface sur laquelle elle est mesurée. Par conséquent, la force de pression sur une petite surface de la zone $\Delta A$ a une norme $p\,\Delta A$ et est dirigée vers la surface, perpendiculairement à elle. La même force produit des pressions très différentes selon la zone : une personne de poids $600\,\mathrm{N}$ debout sur $0{,}040\,\mathrm{m^2}$ exerce $1{,}5 \cdot 10^4\,\mathrm{Pa}$ sur le sol, et repose sur un talon de $1{,}0\,\mathrm{cm^2}$ exerce $6{,}0 \cdot 10^6\,\mathrm{Pa}$.
:::

:::osservazione{#unita-di-pressione titolo="Autres unités de pression"}
Outre le pascal, les unités suivantes sont utilisées : le **barre**, $1\,\mathrm{bar} = 10^5\,\mathrm{Pa}$, le **atmosphère**, $1\,\mathrm{atm} = 1{,}013 \cdot 10^5\,\mathrm{Pa}$, qui est la pression moyenne de l’air au niveau de la mer, et le **millimètre de mercure**, $1\,\mathrm{mmHg} \approx 133\,\mathrm{Pa}$, de sorte que $1\,\mathrm{atm} = 760\,\mathrm{mmHg}$. Dans les exercices $p_0 = 1{,}013 \cdot 10^5\,\mathrm{Pa}$ indique la pression atmosphérique, et chaque valeur doit être convertie en pascals avant d’être utilisée dans les formules.
:::

## Loi fondamentale de l’hydrostatique

::::teorema{#legge-di-stevino titolo="Loi fondamentale de l’hydrostatique"}
Considérer un fluide incompressible de densité $\rho$ au repos dans le champ gravitationnel uniforme $g$, et soit $y$ mesurer la hauteur le long de la verticale, vers le haut. Pour deux points du liquide à la hauteur $y_1$ et $y_2$, nous avons
$$
p_2 = p_1 + \rho g\,(y_1 - y_2) .
$$
En particulier, tous les points à la même hauteur ont la même pression et, si la surface libre est en contact avec l’air à la pression $p_0$, à la profondeur $h$ sous la surface, la pression est
$$
p = p_0 + \rho g h .
$$
La loi stipule *que* la pression dans un liquide dépend uniquement de la profondeur, et croît linéairement avec elle, indépendamment de la forme du récipient. Dans l’eau $\rho g = 9{,}81 \cdot 10^3\,\mathrm{Pa/m}$, donc à une profondeur de $10\,\mathrm{m}$, la pression est de $1{,}013 \cdot 10^5 + 0{,}981 \cdot 10^5 \approx 1{,}99 \cdot 10^5\,\mathrm{Pa}$, environ deux fois la pression atmosphérique.

::grafico{f="1.013+0.0981*x" xmin=0 xmax=20 ymin=0 ymax=3.4 nomi="h,p" punti="0,1.013,pieno;10,1.994,pieno" segmenti="10,0,10,1.994;0,1.994,10,1.994" titolo="Pression absolue $p$ (en $10^5\,\mathrm{Pa}$) à la profondeur $h$ (en mètres) dans l’eau : la droite $p = p_0 + \rho g h$ augmente d’environ $0{,}98 \cdot 10^5\,\mathrm{Pa}$ tous les $10\,\mathrm{m}$"}

:::dimostrazione
À l’intérieur du fluide, considérez un cylindre imaginaire avec axe vertical, bases de la zone $A$ à hauteur $y_2 < y_1$ et hauteur $y_1 - y_2$. Le liquide contenu dans le cylindre est au repos, donc le résultat des forces agissant sur lui est zéro. Les forces de pression sur la surface latérale sont horizontales et, comme le fluide est en équilibre dans la direction horizontale aussi bien, leur résultat est zéro. Le long des trois forces verticales agissent : la force $p_1 A$ vers le bas sur la base supérieure, la force $p_2 A$ vers le haut sur la base inférieure et le poids $mg = \rho A\,(y_1 - y_2)\,g$, où nous avons utilisé le fait que la densité est uniforme. L’équilibre le long de la verticale donne
$$
p_2 A - p_1 A - \rho g A\,(y_1 - y_2) = 0 ,
$$
et en divisant par $A$ nous obtenons la réclamation. Avec un cylindre horizontal, le poids n’a pas de composant le long de l’axe, donc les pressions sur les deux bases sont égales, de sorte que les points à la même hauteur ont la même pression. Enfin, en prenant le point $1$ sur la surface libre, où $p_1 = p_0$ et en posant $h = y_1 - y_2$, nous obtenons $p = p_0 + \rho g h$.

::grafico{assi=0 uguale=1 linee="1,4.6 1,0 7,0 7,4.6" poligoni="1,0 7,0 7,4 1,4;3.5,1 4.5,1 4.5,2.5 3.5,2.5" segmenti="3.5,1,4.5,1;4.5,1,4.5,2.5;4.5,2.5,3.5,2.5;3.5,2.5,3.5,1;0.4,1,3.5,1;0.4,2.5,3.5,2.5" vettori="4,3.3,4,2.5,p₁A;4,0.2,4,1,p₂A;4,1.75,4,1.2,mg" etichette="0,1.12,y₂;0,2.62,y₁" xmin=-0.2 xmax=8 ymin=-0.2 ymax=4.8 titolo="Le cylindre de liquide entre les hauteurs $y_2$ et $y_1$ est en équilibre sous son poids et les forces de pression sur les deux bases"}

:::
::::

:::definizione{#pressione-assoluta-e-relativa titolo="Pression absolue et pression relative"}
La pression $p$ qui apparaît dans la loi sur la pression hydrostatique est la **pression absolue**. La différence $p - p_0$ entre la pression absolue et la pression atmosphérique est appelée **pression relative** (ou pression relative) : c’est la quantité mesurée par manomètres et par manomètres de pression des pneus, qui lisent zéro en plein air. Dans un liquide avec sa surface libre en contact avec l’atmosphère, la pression manométrique à la profondeur $h$ est $\rho g h$. La distinction entre les forces est importante dans le calcul : sur une paroi qui a le liquide d’un côté et l’air de l’autre, la pression atmosphérique agit sur les deux faces, de sorte que la force résultante est calculée avec la seule pression manométrique.
:::

:::osservazione{#vasi-comunicanti titolo="Vases communicants et tube en U"}
Dans les récipients qui communiquent au repos le même liquide, les surfaces libres, toutes à la pression $p_0$, sont à la même hauteur, quelle que soit la forme des récipients. Ceci est une conséquence directe de **la loi fondamentale de l’hydrostatique**, car les points du même liquide à la même pression ont la même hauteur. Si un tube en U contient deux liquides immiscibles, de densités $\rho_1$ et $\rho_2$, nous choisissons la hauteur de l’interface : les points $A$ et $B$ à cette hauteur dans les deux bras sont situés dans le même liquide connecté, donc ils ont la même pression. En dénotant par $h_1$ et $h_2$ les hauteurs des colonnes liquides au-dessus de ce niveau, nous avons $p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2$, c’est-à-dire,
$$
\rho_1 h_1 = \rho_2 h_2 .
$$
Les hauteurs sont inversement proportionnelles aux densités, et la comparaison des colonnes permet de mesurer la densité d’un liquide par rapport à celle de l’eau.

::grafico{assi=0 uguale=1 linee="1,5.2 1,0 5,0 5,5.2;2,5.2 2,1 4,1 4,5.2" poligoni="1,0 5,0 5,4 4,4 4,1 2,1 2,2 1,2;1,0 5,0 5,4 4,4 4,1 2,1 2,2 1,2;1,2 2,2 2,4.5 1,4.5" segmenti="0.4,2,5.6,2;0.6,2,0.6,4.5;5.4,2,5.4,4" punti="1.5,2,pieno,A;4.5,2,pieno,B" etichette="0.15,3.3,h₁;5.55,3.1,h₂;1.15,3.6,huile;4.1,3.3,eau" xmin=0 xmax=6.2 ymin=-0.2 ymax=5.3 titolo="Tube en U avec huile et eau : les points $A$ et $B$ sont à la même hauteur dans le même liquide, donc $\rho_1 g h_1 = \rho_2 g h_2$"}

:::

:::osservazione{#barometro titolo="Baromètre de Torricelli"}
Un tube d’environ un mètre de long, fermé à une extrémité et rempli de mercure, est renversé vers le bas dans un plat de mercure. Le mercure tombe à une hauteur $h$ au-dessus de la surface du plat et au-dessus il reste un volume dans lequel la pression est négligeable. Le point du tube au niveau de la surface du plat a la même pression $p_0$ que l’air, et par **la loi fondamentale de l’hydrostatique** $p_0 = 0 + \rho_{\mathrm{Hg}}\, g h$. Le baromètre mesure donc la pression atmosphérique à travers une hauteur : avec $h = 760\,\mathrm{mm}$, nous obtenons $p_0 = 13{,}6 \cdot 10^3 \cdot 9{,}81 \cdot 0{,}760 \approx 1{,}01 \cdot 10^5\,\mathrm{Pa}$. Avec l’eau, qui est $13{,}6$ fois moins dense, la colonne équivalente est $\dfrac{p_0}{\rho g} \approx 10{,}3\,\mathrm{m}$ haute.
:::

:::richiamo{titolo="Intégrale définie"}
Si une quantité est répartie le long d’un intervalle $[a, b]$ avec la contribution $f(y)\,dy$ sur chaque pièce de longueur $dy$, le total est $\displaystyle\int_a^b f(y)\,dy$. Pour le calcul, nous nous référons au sujet des intégrales définies dans l’analyse mathématique 1.
:::

::::teorema{#forza-su-una-parete titolo="Force exercée sur une paroi verticale"}
Un liquide de densité $\rho$ au repos, avec sa surface libre en contact avec l’air, humidifie une paroi verticale rectangulaire de largeur $w$ jusqu’à la hauteur $H$, et de l’autre côté de la paroi il y a de l’air à la pression $p_0$. Ensuite, la force résultante que le liquide exerce sur la paroi est perpendiculaire à la paroi et a une norme
$$
F = \frac{1}{2}\,\rho g w H^2 .
$$
La force se développe avec le carré de la profondeur, c’est pourquoi les barrages ont une base plus épaisse que leur sommet. Pour une porte de largeur $4{,}0\,\mathrm{m}$ avec de l’eau $3{,}0\,\mathrm{m}$ profonde, nous avons $F = \dfrac{1}{2} \cdot 1000 \cdot 9{,}81 \cdot 4{,}0 \cdot 9{,}0 \approx 1{,}77 \cdot 10^5\,\mathrm{N}$.

:::dimostrazione
La pression n’est pas uniforme sur la paroi, donc nous la divisons en bandes horizontales de hauteur $dz$, à la profondeur $z$, sur chacune desquelles la pression peut être considérée comme constante. Sur la bande, de la zone $w\,dz$, la pression manométrique est de $\rho g z$, car la pression atmosphérique agit sur les deux faces du mur et sa contribution s’annule. Les forces sur les bandes sont toutes perpendiculaires à la paroi, donc elles ajoutent comme nombres et la force totale est l’intégrale
$$
F = \int_0^H \rho g z\, w\, dz = \rho g w \left[ \frac{z^2}{2} \right]_0^H = \frac{1}{2}\,\rho g w H^2 .
$$
Le même résultat peut être écrit $F = \rho g\,\dfrac{H}{2}\,(wH)$ : c’est la surface mouillée multipliée par la pression manométrique à demi-hauteur, qui est la pression moyenne parce que la pression augmente linéairement avec la profondeur.
:::
::::

## Principe de Pascal et presse hydraulique

:::teorema{#principio-di-pascal titolo="Principe de Pascal"}
Un changement de pression produit au point d’un fluide incompressible au repos, contenu dans un récipient fermé, est transmis sans changement à chaque point du fluide et aux parois du récipient. C’est un principe expérimental formulé par Pascal ; pour les liquides, c’est aussi une conséquence de **la loi fondamentale de l’hydrostatique**, parce que la relation $p_2 = p_1 + \rho g\,(y_1 - y_2)$ indique que, si $p_1$ augmente de $\Delta p$, alors $p_2$ augmente aussi de $\Delta p$. Le principe est utilisé pour multiplier les forces dans les dispositifs hydrauliques : freins de voiture, ascenseurs, presses. Par exemple, si un piston de la zone $2{,}0\,\mathrm{cm^2}$ pousse avec une force de $10\,\mathrm{N}$ sur le liquide d’un circuit fermé, la pression à chaque point du circuit augmente de $\dfrac{10}{2{,}0 \cdot 10^{-4}} = 5{,}0 \cdot 10^4\,\mathrm{Pa}$.
:::

::::teorema{#torchio-idraulico titolo="Presse hydraulique"}
Deux cylindres verticaux de sections transversales $A_1 < A_2$, fermés par des pistons de masse négligeable à la même hauteur, sont reliés par un conduit rempli de liquide incompressible. Si la force $F_1$ agit sur le petit piston, le grand piston est en équilibre avec la force
$$
F_2 = \frac{A_2}{A_1}\, F_1 ,
$$
et si le petit piston descend par $s_1$, le gros piston monte par $s_2 = \dfrac{A_1}{A_2}\, s_1$. La presse multiplie la force par le rapport des zones et divise le déplacement par le même rapport, donc le travail $F_1 s_1 = F_2 s_2$ est le même sur les deux pistons. Avec $A_2 = 100\,A_1$ une force de $50\,\mathrm{N}$ supporte une charge de $5000\,\mathrm{N}$, mais pour la relever par $1\,\mathrm{cm}$, le petit piston doit descendre par $1\,\mathrm{m}$.

::grafico{assi=0 uguale=1 linee="1,4 1,0 6,0 6,4;1.6,4 1.6,0.8 3,0.8 3,4;1,2.5 1.6,2.5 1.6,2.7 1,2.7 1,2.5;3,2.5 6,2.5 6,2.7 3,2.7 3,2.5" poligoni="1,0 6,0 6,2.5 3,2.5 3,0.8 1.6,0.8 1.6,2.5 1,2.5" vettori="1.3,3.6,1.3,2.75,F₁;4.5,2.75,4.5,4,F₂" etichette="1.75,2.6,A₁;5.2,2.1,A₂" xmin=0.4 xmax=7 ymin=-0.2 ymax=4.2 titolo="Presse hydraulique : la pression $\dfrac{F_1}{A_1}$ est transmise au grand piston, qui reçoit la force $F_2 = \dfrac{A_2}{A_1}\,F_1$"}

:::dimostrazione
La force $F_1$ produit sous le petit piston la pression $\dfrac{F_1}{A_1}$ en plus de celle due au liquide seul. Les deux pistons sont à la même hauteur, de sorte que par **Principe de Pascal** le même changement de pression agit sur le grand piston, qui reçoit la force $F_2 = \dfrac{F_1}{A_1}\, A_2$. Le liquide est incompressible, donc le volume $A_1 s_1$ qui laisse le petit cylindre entre dans le grand cylindre, donc de $A_1 s_1 = A_2 s_2$ suit la relation entre les déplacements. Multiplier les côtés correspondants des deux relations, nous obtenons $F_2 s_2 = F_1 s_1$.
:::
::::

## Principe d’Archimède

::::teorema{#principio-di-archimede titolo="Principe d’Archimède"}
Un corps immergé, en tout ou en partie, dans un fluide au repos de la densité $\rho_f$ reçoit du fluide une force verticale vers le haut, appelée **poussée d’Archimède**, de norme égale au poids du fluide déplacé :
$$
S = \rho_f\, V_{\mathrm{imm}}\, g ,
$$
où $V_{\mathrm{imm}}$ est le volume de la partie immergée du corps. La poussée d’Archimède est appliquée au centre de masse du fluide déplacé, appelé centre de poussée d’Archimède. Le principe du terme est historique, car le résultat est dérivé de **la loi fondamentale de l’hydrostatique**. La poussée d’Archimède dépend de la densité du fluide et du volume immergé, et elle sert à calculer le poids apparent des corps immergés et les conditions de flottaison ; par exemple, un corps de volume $2{,}0\,\mathrm{dm^3}$ complètement immergé dans l’eau reçoit la poussée d’Archimède $1000 \cdot 2{,}0 \cdot 10^{-3} \cdot 9{,}81 \approx 19{,}6\,\mathrm{N}$, quel que soit le matériau dont il est fait.

::grafico{assi=0 uguale=1 linee="1,5.6 1,0 7,0 7,5.6;3,1.5 5,1.5 5,3 3,3 3,1.5" poligoni="1,0 4,0 4,1.5 3,1.5 3,3 5,3 5,1.5 4,1.5 4,0 7,0 7,5 1,5" vettori="4,3.85,4,3.05,F₁;4,0.15,4,1.45,F₂;2.2,2.25,2.95,2.25;5.8,2.25,5.05,2.25" xmin=0.4 xmax=7.6 ymin=-0.2 ymax=5.7 titolo="Les forces de pression latérale s’annulent ; sur la base inférieure, plus profonde, la force est plus grande et la différence $F_2 - F_1$ est la poussée d’Archimède"}

:::dimostrazione
Nous considérons d’abord un parallélépipède immergé, avec des bases horizontales de la zone $A$ à hauteur $y_2 < y_1$. Les forces de pression sur les faces latérales s’annulent par paires, car sur les faces opposées, des pressions égales agissent à la même profondeur avec des directions opposées. Sur la base supérieure, la force $F_1 = p_1 A$ agit vers le bas, sur la base inférieure, la force $F_2 = p_2 A$ agit vers le haut. Par **la loi fondamentale de l’hydrostatique** $p_2 - p_1 = \rho_f g\,(y_1 - y_2)$, donc le résultat est dirigé vers le haut et égal
$$
F_2 - F_1 = \rho_f g\,(y_1 - y_2)\,A = \rho_f\, V g .
$$
Pour un corps de forme arbitraire nous argumentons par substitution. Imaginez enlever le corps et remplir la région qu’il occupait avec le même fluide qui l’entoure. Ce fluide est en équilibre, donc le résultat des forces de pression sur sa surface est opposé à son poids : il est vertical, vers le haut, de norme $\rho_f V_{\mathrm{imm}}\, g$, et sa ligne d’action passe par le centre de masse du fluide substitué. Les forces de pression dépendent uniquement du fluide externe et de la forme de la surface, et non de ce que la surface renferme ; par conséquent, les mêmes actes qui en résultent sur le corps. Si le corps n’est que partiellement immergé, la pression atmosphérique $p_0$ agit sur la partie au-dessus de la surface, uniforme parce que le poids de l’air est négligé. Une pression uniforme sur toute la surface fermée de la caisse a un résultat nul, donc seule la pression manométrique sur la partie immergée reste, et l’argument de substitution s’applique à la région occupée par la partie immergée.
:::
::::

:::osservazione{#peso-apparente titolo="Poids apparent"}
Un corps de poids $P$ suspendu à un dynamomètre et complètement immergé dans un liquide de densité $\rho_f$ est en équilibre sous son poids, la poussée d’Archimède $S$ et la force du dynamomètre. Le dynamomètre lit donc le **poids apparent**
$$
P_{\mathrm{app}} = P - S = (\rho_c - \rho_f)\, V g ,
$$
où $\rho_c$ est la densité du corps et $V$ son volume. Le poids apparent permet de mesurer le volume et la densité d’un corps de forme irrégulière : la différence $P - P_{\mathrm{app}} = \rho_f V g$ donne le volume, et le rapport
$$
\frac{P}{P - P_{\mathrm{app}}} = \frac{\rho_c}{\rho_f}
$$
donne la densité relative à celle du liquide.
:::

## Flottabilité

::::teorema{#condizione-di-galleggiamento titolo="Condition de flottaison"}
Considérer un corps homogène de densité $\rho_c$ et volume $V$ dans un liquide de densité $\rho_f$, et négligez les forces dues à l’air. Alors :

- si $\rho_c < \rho_f$, le corps flotte, en équilibre avec la fraction de volume immergée
$$
\frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f} ;
$$
- si $\rho_c = \rho_f$, le corps complètement immergé est en équilibre à n’importe quelle profondeur ;
- Si $\rho_c > \rho_f$, le corps coule.

Le comportement du corps dépend donc seulement de la comparaison entre les densités, et la fraction immergée est calculée sans connaître les dimensions. Pour un corps non homogène ou pour un corps creux tel qu’un navire, la densité moyenne $\dfrac{m}{V}$ est utilisée, où $V$ inclut également les cavités fermées.

::grafico{assi=0 uguale=1 linee="1,4.4 1,0 7,0 7,4.4;3,1.8 5,1.8 5,3.8 3,3.8 3,1.8" poligoni="1,0 7,0 7,3 5,3 5,1.8 3,1.8 3,3 1,3" vettori="3.85,2.8,3.85,1.6,P;4.15,2.4,4.15,3.6,S" xmin=0.4 xmax=7.6 ymin=-0.2 ymax=4.5 titolo="Un bloc de densité égale à $0{,}6$ fois celle de l’eau flotte avec $0{,}6$ de son volume immergé : le poids $P$ et la poussée d’Archimède $S$ sont égaux et opposés"}

:::dimostrazione
Le corps complètement immergé reçoit la poussée d’Archimède $\rho_f V g$ et a un poids $\rho_c V g$, donc la verticale résultante, positive vers le haut, est $(\rho_f - \rho_c)\,V g$. Si $\rho_c > \rho_f$ le résultat est dirigé vers le bas et le corps coule ; si $\rho_c = \rho_f$ il est zéro dans chaque position. Si $\rho_c < \rho_f$ le résultat est dirigé vers le haut, de sorte que le corps s’élève et émerge partiellement ; comme il émerge le volume immergé diminue et avec lui la poussée d’Archimède, jusqu’à ce que la poussée d’Archimède égale le poids. À l’équilibre, nous avons donc $\rho_f V_{\mathrm{imm}}\, g = \rho_c V g$, dont la fraction immergée suit.
:::
::::

:::esempio{titolo="Iceberg"}
La glace a la densité $917\,\mathrm{kg/m^3}$ et l’eau de mer $1025\,\mathrm{kg/m^3}$, donc un bloc de glace flotte avec la fraction immergée $\dfrac{917}{1025} \approx 0{,}895$. Environ $10{,}5\,\%$ du volume émerge, et la partie visible d’un iceberg est une petite fraction du total.
:::

:::attenzione
La poussée d’Archimède est calculée avec la densité du *fluide* et avec le volume *immergé* ; la densité du corps entre seulement dans le poids. Un cube de fer et un cube de bois de côté $10\,\mathrm{cm}$, tous deux tenus complètement sous l’eau, reçoivent la même poussée d’Archimède $1000 \cdot 10^{-3} \cdot 9{,}81 \approx 9{,}8\,\mathrm{N}$ ; le cube de bois, une fois relâché, monte, parce que son poids est inférieur à $9{,}8\,\mathrm{N}$.
:::

## Fluides en mouvement, débit et équation de continuité

:::definizione{#fluido-ideale titolo="Fluide parfait et écoulement permanent"}
Le débit d’un fluide est de **stable** si, à chaque point d’espace fixe, la vitesse et la pression du fluide ne changent pas avec le temps, même si chaque particule change de vitesse au fur et à mesure qu’elle se déplace. En écoulement constant, les trajectoires des particules sont le **rationalise**, tangent à chaque point de la vitesse, et l’ensemble de rationalisations traversant la limite d’une petite surface forme un *tube de courant*, à travers les parois dont aucun fluide ne part. Un **fluide idéal** est un fluide incompressible sans frottement interne (viscosité zéro), en flux constant. C’est le modèle dans lequel l’équation de continuité et le théorème de Bernoulli tiennent, et il décrit avec précision l’eau qui coule dans les conduits qui ne sont pas trop longs et à des vitesses modérées.
:::

:::definizione{#portata titolo="Débit volumique"}
Soit $A$ soit la surface d’une section transversale d’un conduit perpendiculaire au débit, et que $v$ soit la vitesse du fluide à travers lui, supposé uniforme sur la section. Le **débit volumétrique** est le volume de fluide traversant la section par unité de temps :
$$
Q = \frac{dV}{dt} = A v ,
$$
et il est mesuré en $\mathrm{m^3/s}$ ; des litres par seconde sont souvent utilisés, avec $1\,\mathrm{L/s} = 10^{-3}\,\mathrm{m^3/s}$. La relation $Q = Av$ est obtenue en observant que dans un intervalle $dt$ le fluide contenu dans un cylindre de base $A$ et de hauteur $v\,dt$ traverse la section. Le **débit massique** est $\rho Q$, dans $\mathrm{kg/s}$. Un tuyau avec une section transversale de $2{,}0\,\mathrm{cm^2}$ dans laquelle l’eau circule à $1{,}5\,\mathrm{m/s}$ a un débit $3{,}0 \cdot 10^{-4}\,\mathrm{m^3/s}$, c’est-à-dire $0{,}30\,\mathrm{L/s}$.
:::

::::teorema{#equazione-di-continuita titolo="Équation de continuité"}
Dans un conduit ou dans un tube de courant, par lequel un fluide incompressible circule régulièrement, le débit est le même à chaque section : pour deux sections des zones $A_1$ et $A_2$, avec des vitesses $v_1$ et $v_2$,
$$
A_1 v_1 = A_2 v_2 .
$$
La vitesse est inversement proportionnelle à la surface de la section, de sorte que le conduit rétrécit le fluide accélère. Si un tuyau circulaire réduit de moitié son diamètre, la zone devient un quart et la vitesse quadruple.

::grafico{assi=0 uguale=1 linee="0,1.2 3,1.2 5,0.85 8,0.85;0,-1.2 3,-1.2 5,-0.85 8,-0.85" poligoni="0,1.2 3,1.2 5,0.85 8,0.85 8,-0.85 5,-0.85 3,-1.2 0,-1.2" segmenti="1.5,-1.2,1.5,1.2;6.5,-0.85,6.5,0.85" vettori="0.3,0.5,1.1,0.5,v₁;5.4,0.4,7,0.4,v₂" etichette="1.65,-0.95,A₁;6.65,-0.65,A₂" xmin=0 xmax=8 ymin=-1.6 ymax=1.6 titolo="Lorsque la section est coupée de moitié, la vitesse double, car le débit $Q = A_1 v_1 = A_2 v_2$ est le même à chaque section"}

:::dimostrazione
Considérer le liquide entre les sections $A_1$ et $A_2$. Dans un intervalle de temps $dt$, la masse $\rho A_1 v_1\, dt$ entre dans la première section et la masse $\rho A_2 v_2\, dt$ passe dans la seconde, alors qu’aucun fluide ne traverse les parois latérales. Comme le débit est stable, la masse contenue entre les deux sections ne change pas avec le temps, de sorte que la masse entrée égale la masse restante : $\rho A_1 v_1\, dt = \rho A_2 v_2\, dt$. Le liquide est incompressible, donc la densité est la même aux deux sections et s’annule avec $dt$, donnant $A_1 v_1 = A_2 v_2$.
:::
::::

## Théorème de Bernoulli

:::richiamo{titolo="Théorème de l’énergie cinétique"}
Le changement d’énergie cinétique d’un système équivaut au travail total des forces agissant sur lui : $\Delta K = L_{\mathrm{tot}}$. Voir le sujet sur le travail et l’énergie.
:::

::::teorema{#teorema-di-bernoulli titolo="Théorème de Bernoulli"}
Considérer un fluide idéal de densité $\rho$ qui coule dans un conduit. Pour toutes les deux sections du conduit, aux hauteurs $y_1$ et $y_2$, avec des pressions $p_1$ et $p_2$ et des vitesses $v_1$ et $v_2$, nous avons
$$
p_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2 ,
$$
c’est-à-dire que la quantité $p + \dfrac{1}{2}\rho v^2 + \rho g y$ est constante le long du conduit. Chaque terme est une énergie par unité de volume : $\dfrac{1}{2}\rho v^2$ est l’énergie cinétique, $\rho g y$ l’énergie potentielle de gravitation, $p$ le travail que les forces de pression font pour pousser un volume unitaire de fluide. Le théorème exprime la conservation de l’énergie pour un fluide sans frottement, et avec l’équation de continuité il permet de calculer les vitesses et les pressions. Dans un conduit horizontal où la vitesse passe de $1{,}0$ à $3{,}0\,\mathrm{m/s}$, la pression de l’eau diminue de $\dfrac{1}{2} \cdot 1000 \cdot (9{,}0 - 1{,}0) = 4{,}0 \cdot 10^3\,\mathrm{Pa}$.

::grafico{assi=0 uguale=1 linee="0,1.6 3,1.6 5,3.4 8,3.4;0,0.4 3,0.4 5,2.6 8,2.6" poligoni="0,1.6 3,1.6 5,3.4 8,3.4 8,2.6 5,2.6 3,0.4 0,0.4" segmenti="1.5,0.4,1.5,1.6;6.5,2.6,6.5,3.4;-0.3,1,1.5,1;-0.3,3,6.5,3" vettori="0.3,1.3,1.1,1.3,v₁;6.7,2.85,7.9,2.85,v₂" etichette="-0.3,1.15,y₁;-0.3,3.15,y₂;1.6,0.55,A₁;6.6,2.7,A₂" xmin=-0.4 xmax=8.4 ymin=0 ymax=3.8 titolo="Le fluide entre les sections $A_1$ et $A_2$ monte de la hauteur $y_1$ à la hauteur $y_2$ et accélère de $v_1$ à $v_2$"}

:::dimostrazione
Considérer le fluide qui, à l’instant $t$, se trouve entre les sections $A_1$ et $A_2$. Dans l’intervalle $dt$, la section arrière avance par $v_1\, dt$ et la section avant par $v_2\, dt$. Par l’**équation de continuité** les deux volumes balayés sont égaux, $dV = A_1 v_1\, dt = A_2 v_2\, dt$, et contiennent la même masse $dm = \rho\, dV$.

Nous calculons le travail des forces sur le fluide considéré. Le fluide derrière pousse la section arrière avec la force $p_1 A_1$ dans le sens du mouvement, ce qui fait le travail $p_1 A_1 v_1\, dt = p_1\, dV$ ; le fluide devant agit sur la section avant avec la force $p_2 A_2$ en face du mouvement, ce qui fait le travail $-p_2\, dV$. Les parois du conduit exercent des forces perpendiculaires à la vitesse, car le fluide n’a pas de friction, donc ils ne fonctionnent pas. Le débit est stable, donc la partie du fluide entre les deux positions intermédiaires a la même distribution de vitesses et de hauteurs avant et après : l’effet global du déplacement est que la masse $dm$ va de la hauteur $y_1$ avec la vitesse $v_1$ à la hauteur $y_2$ avec la vitesse $v_2$. Le travail du poids est donc $-dm\, g\,(y_2 - y_1)$ et le changement d’énergie cinétique est $\dfrac{1}{2}\, dm\,(v_2^2 - v_1^2)$.

Par le **théorème de l’énergie cinétique**
$$
\frac{1}{2}\,\rho\, dV\,(v_2^2 - v_1^2) = (p_1 - p_2)\, dV - \rho\, dV\, g\,(y_2 - y_1) ,
$$
et en divisant par $dV$ et en déplaçant les termes avec l’index $1$ vers la gauche, nous obtenons la réclamation.
:::
::::

:::osservazione{#bernoulli-e-stevino titolo="Application du théorème de Bernoulli à un fluide au repos"}
Si le liquide est au repos, le théorème de $v_1 = v_2 = 0$ et de Bernoulli se réduit à $p_2 = p_1 + \rho g\,(y_1 - y_2)$, c’est-à-dire à **la loi fondamentale de l’hydrostatique**. Si le conduit est horizontal, $y_1 = y_2$ et ce qui reste est $p_1 + \dfrac{1}{2}\rho v_1^2 = p_2 + \dfrac{1}{2}\rho v_2^2$, alors où la vitesse est plus grande, la pression est plus faible. Le tube Venturi est basé sur cette relation.
:::

## Applications du théorème de Bernoulli à la loi de Torricelli et à l’effet Venturi<span id="applications-aux-phénomènes-de-torricelli-et-de-venturi"></span>

::::teorema{#teorema-di-torricelli titolo="Théorème de Torricelli"}
Un réservoir ouvert contient un liquide idéal, et dans son mur il y a un trou de la zone $a$ beaucoup plus petit que la zone $A$ de la surface libre, à une profondeur $h$ sous la surface libre. Puis le liquide sort du trou avec vitesse
$$
v = \sqrt{2 g h} .
$$
C’est la même vitesse qu’un corps acquiert en chute libre d’une hauteur $h$. Le théorème donne le débit à travers le trou, $Q = a\sqrt{2gh}$, et, avec les lois du mouvement projectile, la trajectoire du jet ; à partir d’un trou $1{,}25\,\mathrm{m}$ sous la surface, l’eau s’écoule à $\sqrt{2 \cdot 9{,}81 \cdot 1{,}25} \approx 4{,}95\,\mathrm{m/s}$.

::grafico{assi=0 uguale=1 curve="2.5+t,0.4-t^2/8.4,0,1.833" linee="0.5,3.2 0.5,0 2.5,0 2.5,0.3;2.5,0.5 2.5,3.2;2.5,0 4.6,0" poligoni="0.5,0 2.5,0 2.5,2.5 0.5,2.5" vettori="2.5,0.4,3.2,0.4,v" segmenti="2.2,0.4,2.2,2.5" etichette="1.95,1.4,h" xmin=0 xmax=4.8 ymin=-0.2 ymax=3.3 titolo="Du trou à la profondeur $h$ sous la surface libre, le liquide s’écoule avec la vitesse $v = \sqrt{2 g h}$ et suit un arc de parabole"}

:::dimostrazione
Nous appliquons **Théorème de Bernoulli** entre un point de la surface libre et un point du jet juste à l’extérieur du trou, prenant la hauteur du trou comme zéro. Les deux points sont en contact avec l’air, donc ils ont la pression $p_0$. Par l’**équation de continuité** la surface libre descend avec la vitesse $\dfrac{a}{A}\, v$, qui est négligée parce que $a \ll A$. Alors
$$
p_0 + 0 + \rho g h = p_0 + \frac{1}{2}\rho v^2 + 0 ,
$$
et la résolution pour $v$ nous obtenons $v = \sqrt{2gh}$. Si la surface du trou n’est pas négligeable, le même calcul que la vitesse de la surface donne $v = \sqrt{\dfrac{2gh}{1 - \left( \dfrac{a}{A} \right)^2}}$.
:::
::::

::::teorema{#tubo-di-venturi titolo="Tube de Venturi"}
Un canal horizontal de la section transversale $A_1$ a une constriction de la section transversale $A_2 < A_1$ et un fluide idéal de densité $\rho$ s’écoule à travers elle. Si la différence de pression entre la section large et la constriction est $\Delta p = p_1 - p_2$, la vitesse dans la section large est
$$
v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left( \dfrac{A_1^2}{A_2^2} - 1 \right)}} ,
$$
et le débit est de $Q = A_1 v_1$. Le tube Venturi est donc un débitmètre qui ne nécessite que la mesure d’une différence de pression. Lorsque la pression est lue avec deux tubes verticaux ouverts, reliés aux deux sections et remplis du même liquide qui coule dans le conduit, **la loi fondamentale de l’hydrostatique** appliqué dans les tubes donne $\Delta p = \rho g\, \Delta h$, où $\Delta h$ est la différence de niveau entre les colonnes.

::grafico{assi=0 uguale=1 linee="0,1 1.3,1 1.3,3.6;1.7,3.6 1.7,1 2.5,1 3.5,0.5 3.8,0.5 3.8,3.6;4.2,3.6 4.2,0.5 4.5,0.5 5.5,1 8,1;0,-1 2.5,-1 3.5,-0.5 4.5,-0.5 5.5,-1 8,-1" poligoni="0,1 1.3,1 1.3,3 1.7,3 1.7,1 2.5,1 3.5,0.5 3.8,0.5 3.8,1.8 4.2,1.8 4.2,0.5 4.5,0.5 5.5,1 8,1 8,-1 5.5,-1 4.5,-0.5 3.5,-0.5 2.5,-1 0,-1" segmenti="1.7,3,4.8,3;4.2,1.8,4.8,1.8;4.8,1.8,4.8,3" etichette="4.95,2.35,Δh;0.95,-0.75,A₁;3.6,-0.3,A₂" vettori="0.3,0.4,0.7,0.4,v₁;3.2,0.2,4.8,0.2,v₂" xmin=0 xmax=8 ymin=-1.4 ymax=3.8 titolo="Tube Venturi : dans la constriction, la vitesse est plus grande et la pression plus basse, et la différence de niveau $\Delta h$ dans les tubes verticaux mesure $p_1 - p_2$"}

:::dimostrazione
Par l’**équation de continuité** $v_2 = \dfrac{A_1}{A_2}\, v_1$. Le conduit est horizontal, donc **Théorème de Bernoulli** entre les deux sections donne
$$
p_1 - p_2 = \frac{1}{2}\rho\,(v_2^2 - v_1^2) = \frac{1}{2}\rho\, v_1^2 \left( \frac{A_1^2}{A_2^2} - 1 \right) .
$$
Comme $A_1 > A_2$, le facteur $\dfrac{A_1^2}{A_2^2} - 1$ est positif, donc $p_1 > p_2$ et nous pouvons isoler $v_1$, obtenir la formule dans l’énoncé.
:::
::::

## Viscosité

:::definizione{#viscosita titolo="Viscosité"}
Dans un fluide réel, les couches qui coulent à différentes vitesses échangent des forces tangentales, comme une friction interne. Considérer deux plaques planes parallèles de la zone $A$, à la distance $d$, avec le fluide entre elles : une plaque est au repos et l’autre se déplace avec la vitesse $v$. Pour de nombreux fluides, appelés Newtonian, la force nécessaire pour maintenir le mouvement est
$$
F = \eta\, A\, \frac{v}{d} ,
$$
où $\eta$ est le **viscosité** du fluide, mesuré en $\mathrm{Pa \cdot s}$. À $20\,^{\circ}\mathrm{C}$ l’eau a $\eta \approx 1{,}0 \cdot 10^{-3}\,\mathrm{Pa \cdot s}$ et l’air $\eta \approx 1{,}8 \cdot 10^{-5}\,\mathrm{Pa \cdot s}$ ; dans les liquides, la viscosité diminue à mesure que la température augmente. La viscosité est la cause de la dissipation d’énergie dans les conduits, ce que le théorème de Bernoulli ne prend pas en compte.
:::

:::teorema{#legge-di-poiseuille titolo="Loi de Poiseuille"}
Dans un tuyau cylindrique horizontal de rayon $R$ et de longueur $L$, un fluide Newtonien de viscosité $\eta$ dans un débit laminaire stable a un débit
$$
Q = \frac{\pi R^4\, \Delta p}{8\, \eta L} ,
$$
où $\Delta p$ est la différence de pression entre les extrémités. La loi est dérivée en imposant un équilibre entre les forces de pression et les forces visqueuses sur chaque couche cylindrique de fluide ; le résultat est un profil de vitesse parabolique, maximum sur l’axe et zéro à la paroi, dont l’intégration sur la section transversale donne $Q$. Le calcul est omis. Pour le même $\Delta p$, le débit est proportionnel à la quatrième puissance du rayon, donc la réduction de moitié du rayon d’un tuyau fait le débit $\dfrac{1}{16}$ du premier.
:::

:::osservazione{#numero-di-reynolds titolo="Écoulements laminaire et turbulent"}
Le flux d’un fluide dans un tuyau est **laminaires** lorsque les couches glissent de manière ordonnée l’une à côté de l’autre, **turbulent** lorsque les tourbillons forment qui mélangent le fluide. Le régime dépend du **Numéro Reynolds**
$$
\mathrm{Re} = \frac{\rho\, v D}{\eta} ,
$$
où $v$ est la vitesse moyenne et $D$ le diamètre du tuyau ; $\mathrm{Re}$ est un nombre sans dimension. Dans les tuyaux cylindriques, le débit est laminaire pour $\mathrm{Re}$ inférieur à environ $2000$, et ce n’est que dans ce cas que la loi de Poisseouille tient. Pour l’eau à $0{,}10\,\mathrm{m/s}$ dans un tuyau de diamètre $1{,}0\,\mathrm{cm}$, nous avons $\mathrm{Re} = \dfrac{1000 \cdot 0{,}10 \cdot 0{,}010}{1{,}0 \cdot 10^{-3}} = 1000$, donc le débit est laminaire.
:::
