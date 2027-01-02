---
titolo: "Optique géométrique et ondulatoire"
sommario: "Réflexion et réfraction de la lumière selon les lois de Snell-Descartes, puis formation des images par les miroirs et les lentilles minces. Les interférences, la diffraction et la polarisation révèlent la nature ondulatoire de la lumière."
---

## Lumière, rayons et indice de réfraction

:::richiamo{titolo="Ondes électromagnétiques"}
La lumière est une onde électromagnétique transversale qui se propage dans le vide à la vitesse $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$. Sa longueur d’onde $\lambda$ et sa fréquence $\nu$ sont liées par $c = \lambda\,\nu$. Les longueurs d’onde de la lumière visible vont d’environ $400\,\mathrm{nm}$ pour le violet à $700\,\mathrm{nm}$ pour le rouge. Voir le chapitre sur les équations de Maxwell et les ondes électromagnétiques.
:::

:::definizione{#ottica-geometrica titolo="Rayon lumineux et optique géométrique"}
Un **rayon lumineux** est une ligne orientée, perpendiculaire en chaque point aux fronts d’onde, c’est-à-dire aux surfaces de phase constante. Il indique la direction de propagation. Dans un milieu homogène, les rayons sont rectilignes. L’**optique géométrique** décrit la lumière uniquement à l’aide de rayons. Cette approximation est valable lorsque les dimensions des ouvertures et des obstacles sont très grandes devant la longueur d’onde. Lorsque ces dimensions sont comparables à $\lambda$, comme pour des fentes de quelques dixièmes de millimètre de largeur, on observe des phénomènes d’interférence et de diffraction. Ils relèvent de l’**optique ondulatoire**.
:::

:::definizione{#indice-di-rifrazione titolo="Indice de réfraction"}
Dans un milieu homogène et transparent, la lumière se propage à une vitesse $v$ inférieure à $c$. L’**indice de réfraction** du milieu est le nombre sans dimension
$$
n = \frac{c}{v} \geq 1 .
$$
L’aspiration a $n = 1$, l’air $n \approx 1{,}0003$, qui dans les problèmes est approximative par $1{,}00$, l’eau $n = 1{,}33$, le verre ordinaire $n \approx 1{,}5$, diamant $n = 2{,}42$. Parmi deux médias, celui avec l’index plus grand s’appelle *densification optique*. Dans l’eau, par exemple, $v = \dfrac{c}{1{,}33} \approx 2{,}26 \cdot 10^{8}\,\mathrm{m/s}$.
:::

:::teorema{#lunghezza-onda-nel-mezzo titolo="Fréquence et longueur d’onde dans un milieu"}
Lorsque la lumière passe d’un support à un autre, la fréquence $\nu$ reste la même, car elle est imposée par la source et les champs sur les deux côtés de l’interface oscillent à la même vitesse. Dans un milieu d’indice $n$, la longueur d’onde est donc
$$
\lambda_n = \frac{v}{\nu} = \frac{c}{n\,\nu} = \frac{\lambda}{n} ,
$$
où $\lambda$ est la longueur d’onde sous vide. Lumière avec longueur d’onde $600\,\mathrm{nm}$ dans le vide a, dans l’eau, longueur d’onde $\lambda_n = \dfrac{600}{1{,}33}\,\mathrm{nm} \approx 451\,\mathrm{nm}$.
:::

## Réflexion et réfraction

Lorsqu’un rayon frappe l’interface entre deux milieux transparents, une partie de la lumière retourne dans le premier milieu et la partie entre dans le second, changeant de direction. Les angles sont mesurés de la normale à la surface au point d’incidence, et le **plan d’incidence** est le plan qui contient le rayon incident et la normale.

:::teorema{#legge-della-riflessione titolo="Loi de la réflexion"}
C’est une loi expérimentale. Le rayon réfléchi se trouve dans le plan d’incidence, du côté opposé de la normale par rapport au rayon incident, et l’angle de réflexion est égal à l’angle d’incidence :
$$
\theta_1' = \theta_1 .
$$
La loi tient pour chaque surface réfléchissante, plane ou courbée, et elle est la base de la théorie des miroirs.
:::

:::teorema{#legge-di-snell titolo="Loi de Snell-Descartes"}
C’est une loi expérimentale. Un rayon passant d’un milieu d’indice $n_1$ à un milieu d’indice $n_2$ est réfracté dans le plan d’incidence, du côté opposé de la normale, et l’angle d’incidence $\theta_1$ et l’angle de réfraction $\theta_2$ satisfont
$$
n_1 \sin\theta_1 = n_2 \sin\theta_2 .
$$
Avec la loi de la réflexion, elle compose **Les lois de Snell**, et permet de calculer la direction du rayon réfracté. Un rayon qui passe de l’air au verre avec $n_2 = 1{,}50$ et $\theta_1 = 45^\circ$ a $\sin\theta_2 = \dfrac{\sin 45^\circ}{1{,}50} \approx 0{,}471$, donc $\theta_2 \approx 28{,}1^\circ$.

::grafico{assi=0 uguale=1 poligoni="-4,0 4,0 4,-3 -4,-3" linee="-4,0 4,0" segmenti="0,-3,0,3" vettori="-2.83,2.83,0,0;0,0,2.83,2.83;0,0,1.41,-2.65" etichette="-0.65,1.2,θ₁;0.3,1.2,θ₁;0.12,-1.3,θ₂;-3.7,0.35,n₁;-3.7,-0.65,n₂;-3.4,2.45,incident;2.15,2.45,réfléchi;1.55,-2.1,réfracté" xmin=-4.2 xmax=4.2 ymin=-3.2 ymax=3.3 titolo="Incident, rayons réfléchis et réfractés : les angles sont mesurés à partir de la normale en tirets ; avec $n_2 > n_1$, les rayons réfractés se plient vers la normale"}

:::

:::osservazione{#verso-della-deviazione titolo="Sens de la déviation"}
La loi de Snell donne $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, et le sinus augmente entre $0$ et $\dfrac{\pi}{2}$.

- Si $n_2 > n_1$, alors $\theta_2 < \theta_1$ : le rayon qui entre dans un milieu optiquement plus dense courbe **vers** la normale.
- Si $n_2 < n_1$, alors $\theta_2 > \theta_1$ : le rayon se replie loin de la normale.
- Si $\theta_1 = 0$, alors $\theta_2 = 0$ : le rayon perpendiculaire à la surface n’est pas dévié.

Par les couches avec faces parallèles la quantité $n \sin\theta$ est conservée à chaque surface, de sorte que l’angle dans le dernier milieu dépend seulement des indices du premier et du dernier.
:::

:::osservazione{#dispersione titolo="Dispersion de la lumière"}
L’indice de réfraction dépend de la longueur d’onde ; dans le verre et dans l’eau il diminue à mesure que $\lambda$ augmente, de sorte que la lumière violette est déviée plus que la lumière rouge. À cause de ce **dispersion** un prisme sépare la lumière blanche en couleurs. Dans les problèmes où l’indice est donné en un seul chiffre, la dispersion est négligée.
:::

::::teorema{#lamina-a-facce-parallele titolo="Lame à faces parallèles"}
Considérer une dalle transparente d’épaisseur $t$ et d’index $n$, avec deux faces parallèles plates, immergées dans l’air, et un rayon qui frappe la première face à l’angle $\theta_1$. Puis le rayon émerge **parallèle** au rayon incident, déplacé latéralement par la distance
$$
d = \frac{t \sin(\theta_1 - \theta_2)}{\cos\theta_2} , \qquad \sin\theta_2 = \frac{\sin\theta_1}{n} .
$$
Pour cette raison, un panneau de fenêtre ne modifie pas la direction à partir de laquelle les objets sont vus. Avec $t = 1{,}0\,\mathrm{cm}$, $n = 1{,}50$ et $\theta_1 = 45^\circ$, nous avons $\theta_2 \approx 28{,}1^\circ$ et $d \approx 0{,}33\,\mathrm{cm}$.

:::dimostrazione
Les deux faces ont des normales parallèles, de sorte que le rayon intérieur frappe la seconde face au même angle $\theta_2$ où il a été réfracté au premier. **Loi de Snell-Descartes** aux deux faces donne $\sin\theta_1 = n \sin\theta_2 = \sin\theta_3$, donc $\theta_3 = \theta_1$ et le rayon émergent est parallèle à l’incident un.

Soient $A$ et $B$ soient les points d’entrée et de sortie. Le segment $AB$ forme l’angle $\theta_2$ avec la normale et croise l’épaisseur $t$, donc $AB = \dfrac{t}{\cos\theta_2}$. Le déplacement $d$ est la distance de $B$ par rapport à l’extension du rayon incident, qui passe par $A$ et forme avec $AB$ l’angle $\theta_1 - \theta_2$ ; donc $d = AB \sin(\theta_1 - \theta_2)$.
:::
::::

## Réflexion totale

::::teorema{#angolo-limite titolo="Réflexion totale et angle limite"}
Considérer un rayon qui passe d’un milieu d’indice $n_1$ à un milieu *moins* dense d’optique, d’indice $n_2 < n_1$. L’**angle critique** est l’angle $\theta_c$ de telle sorte que
$$
\sin\theta_c = \frac{n_2}{n_1} .
$$
Pour $\theta_1 = \theta_c$, les rayons réfractés recouvrent la surface ; pour $\theta_1 > \theta_c$, il n’y a pas de rayon réfracté et toute la lumière est réfléchie. Ce phénomène est appelé **Réflexion interne totale**, et il guide la lumière dans les fibres optiques. Entre l’eau et l’air $\theta_c = \arcsin\dfrac{1}{1{,}33} \approx 48{,}8^\circ$, entre le verre avec $n = 1{,}50$ et l’air $\theta_c \approx 41{,}8^\circ$ ; d’où un rayon qui frappe la face interne d’un prisme de verre à $45^\circ$ est totalement réfléchi.

::grafico{assi=0 uguale=1 poligoni="-1,0 7,0 7,-2.6 -1,-2.6" linee="-1,0 7,0" segmenti="2.28,-2.4,2.28,1.2;3.76,-2.4,3.76,1.2" vettori="0,-2,0.93,0;0.93,0,2.17,1.82;0,-2,2.28,0;2.28,0,4.6,0.02;0,-2,3.76,0;3.76,0,6.77,-1.6" punti="0,-2,pieno,S" etichette="1.85,-0.75,θc;3.3,-0.75,θ₁;-0.8,0.3,air;-0.8,-0.5,eau" xmin=-1.2 xmax=7.2 ymin=-2.8 ymax=2.2 titolo="Rayons émis par la source $S$ dans l’eau : sous l’angle critique ils émergent réfractaires, sous l’angle critique $\theta_c$ ils émergent du pâturage, au-delà de l’angle critique ils sont totalement réfléchis"}

:::dimostrazione
Par **Loi de Snell-Descartes** $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, avec $\dfrac{n_1}{n_2} > 1$. Le côté droit grandit avec $\theta_1$ et équivaut à $1$ pour $\theta_1 = \theta_c$, et dans ce cas $\theta_2 = 90^\circ$. Pour $\theta_1 > \theta_c$, la droite dépasse $1$, donc aucun angle $\theta_2$ ne satisfait à la loi de Snell et le rayon réfracté n’existe pas ; on observe expérimentalement *que* toute l’énergie lumineuse se trouve alors dans le rayon réfléchi. Si au contraire $n_2 > n_1$, la droite est toujours inférieure à $1$, la réflexion interne totale ne se produit que vers un milieu moins dense d’un point de vue optique.
:::
::::

:::richiamo{titolo="Approximation des petits angles"}
Pour $\theta$ dans les radians, à partir des extensions Taylor $\sin\theta = \theta + o(\theta^2)$, $\tan\theta = \theta + o(\theta^2)$ et $\cos\theta = 1 + o(\theta)$, suivre, pour les petites $\theta$, les approximations $\sin\theta \approx \tan\theta \approx \theta$ et $\cos\theta \approx 1$. Voir le sujet de l’analyse mathématique 1 sur le calcul différentiel et Taylor.
:::

::::teorema{#profondita-apparente titolo="Profondeur apparente"}
Considérer un objet à la profondeur $h$ sous la surface plane d’un milieu d’indice $n_1$, observé à partir d’un milieu d’indice $n_2$ dans une direction presque perpendiculaire à la surface. Ensuite, l’image de l’objet est à la profondeur
$$
h' = \frac{n_2}{n_1}\, h .
$$
Vu de l’air, le fond d’une piscine $2{,}0\,\mathrm{m}$ apparaît à $\dfrac{2{,}0}{1{,}33}\,\mathrm{m} \approx 1{,}5\,\mathrm{m}$.

::grafico{assi=0 uguale=1 poligoni="-3,0 3,0 3,-3.4 -3,-3.4" linee="-3,0 3,0" vettori="0,-3,1,0;1,0,1.84,1.81;0,-3,-1,0;-1,0,-1.84,1.81" segmenti="1,0,0,-2.16;-1,0,0,-2.16;0,-3.4,0,1.5" punti="0,-3,pieno,O;0,-2.16,vuoto,O′" etichette="-2.8,0.3,air;-2.8,-0.5,eau" xmin=-3.2 xmax=3.2 ymin=-3.6 ymax=2.1 titolo="Les rayons sortant de l’eau semblent provenir de $O'$, plus près de la surface que l’objet $O$ : pour les rayons presque verticaux $h' = \dfrac{n_2}{n_1}\,h$"}

:::dimostrazione
Un rayon qui quitte l’objet $O$ à l’angle $\theta_1$ de la verticale atteint la surface à la distance horizontale $x = h\tan\theta_1$ de la verticale à $O$, et est réfracté à l’angle $\theta_2$. Son extension arrière répond à la verticale à travers $O$ à la profondeur $h'$ de telle sorte que $x = h'\tan\theta_2$. Par conséquent
$$
h' = h\,\frac{\tan\theta_1}{\tan\theta_2} \approx h\,\frac{\sin\theta_1}{\sin\theta_2} = \frac{n_2}{n_1}\, h ,
$$
où l’approximation se maintient pour les petits angles et la dernière égalité suit de **Loi de Snell-Descartes**. La valeur approximative ne dépend pas de $\theta_1$, d’où les rayons presque verticaux semblent tous provenir du même point, qui est l’image.
:::
::::

## Miroirs plans et sphériques

:::definizione{#oggetto-e-immagine titolo="Objet et image"}
Considérer un système de miroirs ou de lentilles et un point $P$ d’où partent les rayons lumineux. Si après le système les rayons convergent en un point $P'$, le point $P'$ est une **image réelle** de $P$, et un écran placé à $P'$ le capture. Si au contraire les rayons divergent comme s’ils venaient de $P'$, c’est-à-dire si leurs extensions passent par $P'$, alors $P'$ est une **image virtuelle** : l’œil le voit, mais un écran ne le capture pas.
:::

:::teorema{#specchio-piano titolo="Image dans un miroir plan"}
L’image d’un point $P$ dans un miroir plan est le point $P'$ symétrique à $P$ par rapport au miroir ; l’image est virtuelle, verticale et de la même taille que l’objet. En effet, par la **loi de la réflexion** chaque rayon réfléchi est symétrique au rayon incident par rapport à la normale, de sorte que son extension derrière le miroir passe par le point symétrique de $P$, quel que soit le point d’incidence.
:::

:::definizione{#specchio-sferico titolo="Miroir sphérique"}
Un **miroir sphérique** est un capuchon sphérique réfléchissant de rayon $R$, avec **centre de courbure** $C$, **sommet** $V$ au point central du culot et **axe optique** $CV$. Le miroir est *concave* s’il réfléchit sur le côté de $C$, *convexe* s’il réfléchit sur le côté opposé. Nous travaillons dans l’**approximation paraxiale**, c’est-à-dire avec des rayons proches de l’axe et légèrement inclinés vers lui, pour lesquels les approximations des petits angles tiennent.
:::

::::teorema{#equazione-degli-specchi titolo="Relation de conjugaison d’un miroir sphérique"}
Considérer un miroir sphérique concave de rayon $R$, dans l’approximation paraxiale, et un objet point sur l’axe à la distance $p$ du sommet. Ensuite, l’image est sur l’axe à la distance $q$ du sommet, avec
$$
\frac{1}{p} + \frac{1}{q} = \frac{2}{R} = \frac{1}{f} , \qquad f = \frac{R}{2} .
$$
Pour $p \to \infty$ on obtient $q = f$ : les rayons parallèles à l’axe convergent à la **foyer** $F$, à mi-chemin entre le sommet et le centre, et $f$ est la **longueur focale**. Avec la convention de signe, l’équation tient aussi pour le miroir convexe, avec $R$ et $f$ négatif. Pour un miroir concave avec $R = 40\,\mathrm{cm}$ et un objet à $60\,\mathrm{cm}$, nous avons $\dfrac{1}{q} = \dfrac{1}{20} - \dfrac{1}{60} = \dfrac{1}{30}$, donc $q = 30\,\mathrm{cm}$.

:::dimostrazione
Nous traitons le cas où l’objet $O$ est au-delà du centre de courbure ; les autres cas sont analogues. Un rayon quitte $O$, frappe le miroir au point $A$, à la distance $h$ de l’axe, et après réflexion rencontre l’axe à $I$. Que les $\alpha$, $\beta$ et $\gamma$ soient les angles que les droites $OA$, $CA$ et $IA$ forment avec l’axe. La droite $CA$ est un rayon de la sphère, donc elle est normale à $A$, et l’angle d’incidence $\theta$ est l’angle entre $OA$ et $CA$.

Dans le triangle $OAC$, l’angle extérieur à $C$ est la somme des deux angles intérieurs non adjacents, donc $\beta = \alpha + \theta$. Par la **loi de la réflexion**, l’angle entre $CA$ et $AI$ est également $\theta$, et dans le triangle $CAI$, l’angle extérieur à $I$ donne $\gamma = \beta + \theta$. Éliminer $\theta$ que nous obtenons
$$
\alpha + \gamma = 2\beta .
$$
Dans l’approximation paraxiale, les angles sont petits et la distance de $A$ par rapport au plan tangent à $V$ est négligeable, donc $\alpha \approx \dfrac{h}{p}$, $\beta \approx \dfrac{h}{R}$ et $\gamma \approx \dfrac{h}{q}$. La revendication est remplacée et divisée par $h$. Le résultat ne dépend pas de $h$, donc tous les rayons paraxiaux laissant $O$ passer par $I$, qui est l’image de $O$.
:::
::::

:::definizione{#convenzione-dei-segni titolo="Convention de signes et grandissement"}
Pour les miroirs et les lentilles, la convention suivante est utilisée.

- La distance $p$ est positive pour un objet réel, placé sur le côté d’où la lumière arrive.
- La distance $q$ est positive pour une image réelle, devant le miroir ou derrière l’objectif, et négative pour une image virtuelle.
- La focale $f$ est positive pour le miroir concave et pour la lentille convergente, négative pour le miroir convexe et pour la lentille divergente.
- Les hauteurs $y$ de l’objet et $y'$ de l’image sont positives au-dessus de l’axe.

Le **grossissement linéaire** est
$$
m = \frac{y'}{y} = -\frac{q}{p} .
$$
Si $m < 0$ l’image est inversée, si $|m| > 1$ elle est agrandie. Pour le miroir, la formule suit du rayon dirigé vers le sommet, qui est réfléchi symétriquement par rapport à l’axe et forme deux triangles similaires avec l’objet et l’image. Dans l’exemple du miroir avec $R = 40\,\mathrm{cm}$, nous avons $m = -\dfrac{30}{60} = -0{,}5$ : l’image est réelle, inversée et la moitié aussi grande que l’objet.
:::

:::osservazione{#costruzione-specchi titolo="Construction des images par les miroirs"}
L’image de la pointe d’un objet est l’intersection de deux des rayons principaux : le rayon parallèle à l’axe, qui se reflète par le foyer ; le rayon par le foyer, qui se reflète par le foyer, qui se reflète par le l’axe ; le rayon traversant le centre, qui retrace son chemin ; le rayon dirigé vers le sommet, qui est réfléchi symétriquement par rapport à l’axe.

- Miroir concave, objet au-delà de $C$ : image réelle, inversée et réduite, entre $F$ et $C$.
- Miroir concave, objet entre $F$ et $C$ : image réelle, inversée et agrandie, au-delà de $C$.
- Miroir concave, objet entre $F$ et le miroir : image virtuelle, verticale et agrandie.
- Miroir Convex : image toujours virtuelle, verticale et réduite.

::grafico{assi=0 uguale=1 curve="-6+6*cos(t),6*sin(t),-0.3,0.3" linee="-10,0 0.5,0;-9,1.5 0,1.5 -4.5,-0.75;-9,1.5 -3,0 0,-0.75 -4.5,-0.75;-9,1.5 0,0 -4.5,-0.75" vettori="-9,0,-9,1.5;-4.5,0,-4.5,-0.75" punti="-6,0,pieno,C;-3,0,pieno,F;0,0,pieno,V" etichette="-9.7,1.8,objet;-5.3,-1.25,image" xmin=-10.2 xmax=1 ymin=-2.2 ymax=2.3 titolo="Miroir concave avec l’objet à distance $p = 3f$ : les rayons principaux se rencontrent à $q = \dfrac{3}{2}\,f$, où une image réelle, inversée et réduite se forme avec $m = -\dfrac{1}{2}$"}

:::

## Lentilles minces

:::definizione{#lente-sottile titolo="Lentille mince"}
Un **lentille** est un corps transparent délimité par deux surfaces sphériques, ou par une surface sphérique et une surface plane ; c’est **mince** si son épaisseur est négligeable par rapport aux rayons de courbure et aux distances d’objet et d’image, qui sont mesurées à partir du centre $O$ de la lentille. Un objectif dans l’air qui est plus épais au centre est **Convergence** : il fait converger les rayons parallèles à l’axe au second foyer $F'$. Une lentille plus mince au centre est **les différences** : elle fait diverger les rayons parallèles comme s’ils venaient du foyer $F$, sur le côté d’où la lumière arrive. Les deux foyers sont symétriques par rapport à la lentille, à la distance $|f|$, avec $f > 0$ pour les lentilles convergentes et $f < 0$ pour les lentilles divergentes. La **puissance optique** est
$$
P = \frac{1}{f} ,
$$
et il est mesuré en dioptères, $1\,\mathrm{D} = 1\,\mathrm{m^{-1}}$ ; une lentille avec $f = 25\,\mathrm{cm}$ a $P = 4{,}0\,\mathrm{D}$.
:::

:::teorema{#formula-del-costruttore titolo="Formule des fabricants de lentilles"}
Considérer une lentille mince de l’indice $n$ immergée dans l’air, avec des rayons de courbure $R_1$ de la face que la lumière rencontre en premier, et $R_2$ ; un rayon de courbure est positif si le centre de courbure est sur le côté duquel la lumière sort. Alors
$$
\frac{1}{f} = (n - 1)\left( \frac{1}{R_1} - \frac{1}{R_2} \right) .
$$
La formule est dérivée en appliquant la loi de Snell, dans l’approximation paraxiale, aux deux surfaces sphériques ; la preuve est omise. Une lentille biconvexe avec $R_1 = 20\,\mathrm{cm}$, $R_2 = -20\,\mathrm{cm}$ et $n = 1{,}50$ a $\dfrac{1}{f} = 0{,}50 \cdot \dfrac{2}{20\,\mathrm{cm}}$, c’est-à-dire $f = 20\,\mathrm{cm}$ et $P = 5{,}0\,\mathrm{D}$.
:::

:::osservazione{#costruzione-lenti titolo="Rayons principaux d’une lentille"}
Pour construire l’image de la pointe d’un objet, deux des rayons suivants suffisent.

- Le rayon parallèle à l’axe sort par $F'$ si la lentille est convergente ; s’il est divergent, son extension arrière passe par $F$.
- Le rayon passant par le centre $O$ n’est pas dévié, car près du centre, la lentille se comporte comme une dalle avec des faces parallèles d’épaisseur négligeable.
- Le rayon dirigé vers $F$ dans la lentille convergente, ou vers $F'$ dans la lentille divergente, sort parallèlement à l’axe.

::grafico{assi=0 uguale=1 poligoni="0.20,0.00 0.19,0.65 0.17,1.25 0.14,1.77 0.10,2.17 0.05,2.41 0.00,2.50 -0.05,2.41 -0.10,2.17 -0.14,1.77 -0.17,1.25 -0.19,0.65 -0.20,0.00 -0.19,-0.65 -0.17,-1.25 -0.14,-1.77 -0.10,-2.17 -0.05,-2.41 0.00,-2.50 0.05,-2.41 0.10,-2.17 0.14,-1.77 0.17,-1.25 0.19,-0.65" linee="-4,0 7,0;-3,1 0,1 6,-2;-3,1 6,-2;-3,1 0,-2 6,-2" vettori="-3,0,-3,1;6,0,6,-2" punti="-2,0,pieno,F;2,0,pieno,F′;0,0,pieno,O" xmin=-4.2 xmax=7.2 ymin=-2.8 ymax=2.8 titolo="L’objectif convergateur avec $f = 10\,\mathrm{cm}$ et objet à $p = 15\,\mathrm{cm}$ : les trois rayons principaux se rencontrent à $q = 30\,\mathrm{cm}$, où l’image est réelle et inversée, avec $m = -2$"}

:::

::::teorema{#equazione-delle-lenti titolo="Relation de conjugaison d’une lentille mince"}
Considérer une lentille mince de longueur focale $f$, dans l’approximation paraxiale, et un objet à la distance $p$ de la lentille. Ensuite, l’image est à la distance $q$ de l’objectif, avec
$$
\frac{1}{p} + \frac{1}{q} = \frac{1}{f} , \qquad m = -\frac{q}{p} ,
$$
dans la convention de signalisation pour les miroirs et les lentilles, pour les lentilles convergentes et divergentes. Avec $f = 10\,\mathrm{cm}$ et $p = 15\,\mathrm{cm}$, on obtient $q = 30\,\mathrm{cm}$ et $m = -2$. Avec $p = 5{,}0\,\mathrm{cm}$, c’est-à-dire avec l’objet entre le foyer et l’objectif, on obtient $\dfrac{1}{q} = \dfrac{1}{10} - \dfrac{1}{5} = -\dfrac{1}{10}$, donc $q = -10\,\mathrm{cm}$ et $m = 2$ : l’image est virtuelle, verticale et agrandie, et l’objectif fonctionne comme une loupe.

:::dimostrazione
Nous traitons le cas de la lentille convergente avec une image réelle ; les autres cas sont analogues aux signes de la convention. Soit $B$ soit le pied de l’objet sur l’axe et $A$ son extrémité, à la hauteur $y$ ; que $B'$ et $A'$ soient le pied et l’extrémité de l’image, à la hauteur $y' < 0$.

Le rayon passant par le centre n’est pas dévié, de sorte que $A$, $O$ et $A'$ sont collinéaires, et les triangles droit $ABO$ et $A'B'O$ sont similaires parce que leurs angles à $O$ sont des angles opposés par le sommet ; donc $\dfrac{-y'}{y} = \dfrac{q}{p}$. Le rayon qui laisse $A$ parallèle à l’axe rencontre la lentille au point $H$ à la hauteur $y$ et continue à travers $F'$ et $A'$. Les triangles de droite $HOF'$ et $A'B'F'$ sont similaires, avec les jambes $OF' = f$ et $B'F' = q - f$, donc $\dfrac{-y'}{y} = \dfrac{q - f}{f}$. L’équation des côtés droit donne $qf = pq - pf$ et la division par $pqf$ donne $\dfrac{1}{f} = \dfrac{1}{p} + \dfrac{1}{q}$. La première proportion donne également $m = \dfrac{y'}{y} = -\dfrac{q}{p}$.
:::
::::

:::esempio{titolo="Lentilles divergentes"}
Une lentille divergente a $f = -30\,\mathrm{cm}$ et un objet est à $p = 60\,\mathrm{cm}$. L’équation de la lentille donne
$$
\frac{1}{q} = -\frac{1}{30\,\mathrm{cm}} - \frac{1}{60\,\mathrm{cm}} = -\frac{1}{20\,\mathrm{cm}}
\quad\Longrightarrow\quad
q = -20\,\mathrm{cm} ,
$$
et $m = \dfrac{20}{60} = \dfrac{1}{3}$. L’image est virtuelle, du même côté que l’objet, verticale et réduite, comme pour chaque objet réel devant une lentille divergente.

::grafico{assi=0 uguale=1 poligoni="0.37,2.40 0.24,1.80 0.15,1.20 0.09,0.60 0.07,0.00 0.09,-0.60 0.14,-1.20 0.24,-1.80 0.37,-2.40 -0.37,-2.40 -0.24,-1.80 -0.14,-1.20 -0.09,-0.60 -0.07,0.00 -0.09,0.60 -0.15,1.20 -0.24,1.80 -0.37,2.40" linee="-7,0 3.5,0;-6,1.5 0,1.5 3,3;-6,1.5 3,-0.75" segmenti="0,1.5,-3,0" vettori="-6,0,-6,1.5;-2,0,-2,0.5" punti="-3,0,pieno,F;3,0,pieno,F′" xmin=-7.2 xmax=3.6 ymin=-1.2 ymax=3.2 titolo="L’objectif de divergence avec $f = -30\,\mathrm{cm}$ et objet à $p = 60\,\mathrm{cm}$ : le rayon parallèle sort comme s’il venait de $F$, et l’image virtuelle se forme à $20\,\mathrm{cm}$ de l’objectif, avec $m = \dfrac{1}{3}$"}

:::

:::osservazione{#sistemi-di-due-lenti titolo="Systèmes de deux lentilles"}
Dans un système de deux lentilles minces sur le même axe, à la distance $D$, l’image formée par la première lentille agit comme objet pour la seconde, à la distance $p_2 = D - q_1$ ; si $p_2 < 0$, l’objet pour la deuxième lentille est virtuel. Le grossissement global est le produit $m = m_1 m_2$. Pour deux lentilles en contact avec $p_2 = -q_1$, et en ajoutant les équations des deux lentilles on constate que les puissances optiques **ajouter**.
:::

## Interférences et expérience de Young

:::teorema{#principio-di-huygens titolo="Principe de Huygens-Fresnel"}
C’est un postulat d’optique d’onde. Chaque point d’un front d’onde se comporte comme une source d’ondes secondaires sphériques, avec la fréquence de l’onde incidente, et l’onde à des instants ultérieurs est la superposition des ondes secondaires. Le principe explique pourquoi la lumière qui passe par une ouverture étroite s’étend au-delà de celle-ci.
:::

:::definizione{#interferenza titolo="Superposition et interférences"}
A un point atteint par deux ondes lumineuses, le champ électrique est la somme des deux champs, parce que les équations de Maxwell sont linéaires. Deux sources sont **cohérente** si elles émettent avec la même fréquence et avec une différence de phase constante. Si deux sources cohérentes en phase atteignent le point $P$ après les chemins $r_1$ et $r_2$, la **Différence de chemin** $\delta = r_2 - r_1$ correspond à la différence de phase $\varphi = \dfrac{2\pi\,\delta}{\lambda}$, et à $P$ il y a

- **interférence constructive** si $\delta = m\lambda$, avec $m$ un entier, parce que les ondes arrivent en phase ;
- **une interférence destructrice** si $\delta = \left( m + \dfrac{1}{2} \right) \lambda$, car les ondes arrivent en phase opposée et, avec des amplitudes égales, s’annulent mutuellement.
:::

::::teorema{#esperimento-di-young titolo="Interférences à deux fentes"}
Considérer deux fentes parallèles étroites, à la distance $d$, illuminés perpendiculairement par une onde plane monochromatique de longueur d’onde $\lambda$, et un écran parallèle aux fentes à la distance $L \gg d$. Dans la direction qui forme l’angle $\theta$ avec la perpendiculaire aux fentes, on observe

- maxima d’intensité, ou franges lumineuses, pour $d \sin\theta = m\lambda$, avec $m = 0, \pm 1, \pm 2, \dots$ ;
- Minima, ou franges sombres, pour $d \sin\theta = \left( m + \dfrac{1}{2} \right) \lambda$.

Pour les petits angles, les franges lumineuses sont à la distance $y_m = \dfrac{m \lambda L}{d}$ du centre de l’écran, également espacées avec le **espacement des franges**
$$
\Delta y = \frac{\lambda L}{d} .
$$
L’expérience permet de mesurer la longueur d’onde à partir de quantités macroscopiques. Avec $\lambda = 600\,\mathrm{nm}$, $d = 0{,}20\,\mathrm{mm}$ et $L = 1{,}5\,\mathrm{m}$, nous avons $\Delta y = \dfrac{6{,}00 \cdot 10^{-7} \cdot 1{,}5}{2{,}0 \cdot 10^{-4}}\,\mathrm{m} = 4{,}5\,\mathrm{mm}$.

::grafico{assi=0 uguale=1 linee="0,3.6 0,0.75;0,0.45 0,-0.45;0,-0.75 0,-3.6;8,-3.6 8,3.6;0,0.6 8,3;0,-0.6 8,3" segmenti="0,0,8,0;0,0,8,3;0,0.6,0.45,-0.4" punti="0,0.6,pieno;0,-0.6,pieno;8,3,pieno,P" etichette="-0.75,0.75,S₁;-0.75,-0.95,S₂;1.3,0.12,θ;0.5,-0.8,δ;8.15,0.1,écran;3.8,-0.45,L" xmin=-0.8 xmax=9.6 ymin=-3.8 ymax=4 titolo="Les ondes qui quittent $S_1$ et $S_2$ atteignent $P$ avec la différence de chemin $\delta = d \sin\theta$ ; la figure n’est pas à l’échelle, parce que dans l’expérience $d$ est beaucoup plus petit que $L$"}

:::dimostrazione
Par le **Principe de Huygens-Fresnel**, les fentes, éclairées par le même front d’onde, sont deux sources cohérentes en phase. Soit $P$ soit un point de l’écran dans la direction $\theta$. Comme $L \gg d$, les rayons $S_1P$ et $S_2P$ sont presque parallèles et forment l’angle $\theta$ avec la perpendiculaire aux fentes. Soit $H$ soit le pied de la droite qui tombe de $S_1$ à la droite $S_2P$ ; puis $HP \approx S_1P$, et la différence de trajectoire est la jambe $S_2H$ du triangle droit $S_1HS_2$, en face de l’angle $\theta$ :
$$
\delta = S_2 H = d \sin\theta .
$$
Les conditions d’interférence constructive et destructrice donnent le maxima et le minimum. Le point $P$ est à la distance $y = L\tan\theta$ du centre de l’écran, et pour les petits angles $\tan\theta \approx \sin\theta$, donc $y_m = \dfrac{m\lambda L}{d}$.
:::
::::

:::richiamo{titolo="Formules de transformation d’une somme en produit"}
Pour chaque paire d’angles $\alpha$ et $\beta$, $\sin\alpha + \sin\beta = 2 \sin\dfrac{\alpha + \beta}{2} \cos\dfrac{\alpha - \beta}{2}$. Voir le sujet du cours préparatoire sur les équations trigonométriques et les inégalités.
:::

::::teorema{#intensita-young titolo="Intensité de la figure d’interférences"}
Selon les hypothèses de l’expérience de Young, si chaque fente seule produit à l’écran l’intensité $I_1$, avec des ondes d’amplitude égale, l’intensité dans la direction $\theta$ est
$$
I(\theta) = I_{\max} \cos^2\left( \frac{\pi\, d \sin\theta}{\lambda} \right) , \qquad I_{\max} = 4 I_1 ,
$$
et pour les petits angles $I(y) = I_{\max} \cos^2\left( \dfrac{\pi\, d\, y}{\lambda L} \right)$. La moyenne sur une frange est $2I_1$, donc l’interférence redistribue l’énergie des deux ondes sans en créer.

::grafico{f="cos(pi*x)^2" nomi="y,I" legenda="I = I_{\max}\cos^2\left(\dfrac{\pi d y}{\lambda L}\right)" xmin=-3.3 xmax=3.3 ymin=-0.3 ymax=1.4 titolo="Intensité relative $\dfrac{I}{I_{\max}}$ en fonction de la position $y$ sur l’écran, mesurée en unités de l’espacement des franges $\dfrac{\lambda L}{d}$ : les franges lumineuses sont également espacées et également intenses"}

:::dimostrazione
À $P$ les champs des deux ondes sont $E_1 = E_0 \sin(\omega t)$ et $E_2 = E_0 \sin(\omega t + \varphi)$, avec $\varphi = \dfrac{2\pi\, d \sin\theta}{\lambda}$. Par les **Formules de somme à produit**
$$
E_1 + E_2 = 2 E_0 \cos\frac{\varphi}{2}\, \sin\left( \omega t + \frac{\varphi}{2} \right) ,
$$
Ainsi le champ résultant oscille avec l’amplitude $2E_0 \left| \cos\dfrac{\varphi}{2} \right|$. L’intensité est proportionnelle au carré de l’amplitude et $I_1$ est proportionnelle à $E_0^2$, donc $I = 4 I_1 \cos^2\dfrac{\varphi}{2}$, qui est la revendication.
:::
::::

## Diffraction par une fente unique

::::teorema{#minimi-di-diffrazione titolo="Minimums de diffraction par une fente unique"}
Considérer une fente de largeur $a$, illuminé perpendiculairement par une onde plane monochromatique de longueur d’onde $\lambda$, et un écran à distance $L \gg a$. L’intensité est nulle dans les directions
$$
a \sin\theta = m\lambda , \qquad m = \pm 1, \pm 2, \dots
$$
Le **maximum central** se trouve entre le minimum avec $m = \pm 1$, et pour les petits angles il est large $w = \dfrac{2\lambda L}{a}$ sur l’écran ; plus la fente est étroite, plus le motif est large. Avec $\lambda = 500\,\mathrm{nm}$, $a = 0{,}10\,\mathrm{mm}$ et $L = 2{,}0\,\mathrm{m}$, nous avons $w = \dfrac{2 \cdot 5{,}00 \cdot 10^{-7} \cdot 2{,}0}{1{,}0 \cdot 10^{-4}}\,\mathrm{m} = 2{,}0\,\mathrm{cm}$.

:::dimostrazione
Par le **Principe de Huygens-Fresnel** chaque point de la fente est une source d’ondes secondaires en phase. Diviser la fente en deux moitiés et joignez chaque point de la moitié supérieure avec le point $\dfrac{a}{2}$ au-dessous. Dans la direction $\theta$, les ondes de deux points appariés ont la différence de chemin $\dfrac{a}{2}\sin\theta$, par le même raisonnement que dans l’expérience de Young. Si $\dfrac{a}{2}\sin\theta = \dfrac{\lambda}{2}$, les ondes de chaque paire arrivent en phase opposée et annulent, donc l’intensité est zéro : c’est la condition $a \sin\theta = \lambda$. En divisant les fentes en bandes $2|m|$ et en jumelant des bandes adjacentes deux par deux, le même raisonnement donne un minimum lorsque $\dfrac{a}{2|m|}\sin\theta = \dfrac{\lambda}{2}$, c’est-à-dire $a \sin\theta = |m|\lambda$, et par symétrie également dans la direction $-\theta$. Pour $\theta = 0$, toutes les ondes arrivent en phase, et c’est là que se trouve le maximum central.
:::
::::

:::osservazione{#intensita-diffrazione titolo="Intensité de la figure de diffraction"}
Ajouter les contributions de tous les points de la fente avec une partie intégrante obtient, avec un calcul qui est omis,
$$
I(\theta) = I_0 \left( \frac{\sin\beta}{\beta} \right)^{2} , \qquad \beta = \frac{\pi\, a \sin\theta}{\lambda} .
$$
Les zéros de $\sin\beta$ avec $\beta \neq 0$ sont les minima déjà trouvés. Le premier maximum secondaire est d’environ $4{,}7\,\%$ de $I_0$, donc presque toute la lumière tombe dans le maximum central, qui est deux fois plus large que les maxima secondaires.

::grafico{f="(sin(pi*x+1e-9)/(pi*x+1e-9))^2" nomi="y,I" legenda="I = I_0\left(\dfrac{\sin\beta}{\beta}\right)^2" xmin=-3.3 xmax=3.3 ymin=-0.3 ymax=1.4 titolo="Intensité relative $\dfrac{I}{I_0}$ de la diffraction à simple fente en fonction de la position $y$ sur l’écran, mesurée en unités de $\dfrac{\lambda L}{a}$ : le minimum tombe au multiple entier non nul"}

:::

## Réseau de diffraction

:::definizione{#reticolo-di-diffrazione titolo="Réseau de diffraction"}
Un **diffraction des réseaux** est un ensemble de $N$ identiques, également espacés par des fentes parallèles, en très grand nombre. La distance $d$ entre les centres de deux fentes adjacentes est la **Espacement des réseaux**, et elle est obtenue à partir du nombre de droites par unité de longueur : un réseau avec des droites $600$ par millimètre a $d = \dfrac{1}{600}\,\mathrm{mm} \approx 1{,}67\,\mu\mathrm{m}$.
:::

::::teorema{#massimi-del-reticolo titolo="Maximums principaux d’un réseau"}
Considérer un réseau d’espacement $d$, éclairée perpendiculairement par une onde plane monochromatique de longueur d’onde $\lambda$, et un écran éloigné. Les **maxima principal** sont observés dans les directions
$$
d \sin\theta = m\lambda , \qquad m = 0, \pm 1, \pm 2, \dots ,
$$
et le nombre entier $m$ est l’**ordre** du maximum. Comme $|\sin\theta| \leq 1$, seules les commandes avec $|m| \leq \dfrac{d}{\lambda}$ sont visibles. Avec les droites $600$ par millimètre et $\lambda = 500\,\mathrm{nm}$ nous avons $\sin\theta = 0{,}30\,m$ : les trois premiers ordres sont $17{,}5^\circ$, $36{,}9^\circ$ et $64{,}2^\circ$, et le quatrième n’existe pas.

:::dimostrazione
Par le même raisonnement que dans l’expérience de Young, les ondes de deux fentes adjacentes ont dans la direction $\theta$ la différence de chemin $d \sin\theta$. Si $d \sin\theta = m\lambda$, chaque paire de fentes adjacentes envoie des ondes en phase, toutes les ondes $N$ arrivent en phase ; l’amplitude est $N$ fois celle d’une fente et l’intensité $N^2$ fois.
:::
::::

:::osservazione{#larghezza-dei-massimi titolo="Largeur des maximums et séparation des couleurs"}
Les directions des maxima principaux sont celles de l’expérience de Young avec la même distance $d$, mais avec $N$ fentes $N - 1$ minima tombent entre deux maxima principaux consécutifs, et les maxima sont plus étroits le plus grand $N$ est. C’est pourquoi le réseau sépare fortement les longueurs d’onde à proximité. Dans chaque ordre, la lumière violette $m \geq 1$ est déviée *moins* que la lumière rouge, dans l’ordre inverse par rapport au prisme.

::grafico{f="sin(6*pi*x+1e-7)*sin(6*pi*x+1e-7)/(36*sin(pi*x+1e-7)*sin(pi*x+1e-7));cos(pi*x)^2" nomi="u,I" legenda="N = 6;N = 2" xmin=-2.4 xmax=2.4 ymin=-0.3 ymax=1.4 titolo="Intensité relative en fonction de $u = \dfrac{d \sin\theta}{\lambda}$ pour les fentes $N = 6$ et pour $N = 2$ : les maxima principaux ont la même position, et avec plus de fentes, ils sont beaucoup plus étroits"}

:::

## Polarisation

:::definizione{#luce-polarizzata titolo="Lumière polarisée"}
La lumière est **linéairement polarisé** si le champ électrique oscille toujours dans la même direction, appelée direction de polarisation. La lumière du Soleil et des feux ordinaires est *non polarisée* : la direction du champ électrique change aléatoirement parmi tous ceux perpendiculaires à la propagation. Un **polariseur**, tel qu’un filtre Polaroid, ne transmet que la composante du champ électrique parallèle à son **axe de transmission**, et la lumière transmise est polarisée le long de cet axe.
:::

:::teorema{#legge-di-malus titolo="Loi de Malus"}
C’est une loi expérimentale. Si la lumière linéaire polarisée de l’intensité $I_0$ est incidente sur un polariseur dont l’axe de transmission forme l’angle $\theta$ avec la direction de la polarisation, l’intensité transmise est
$$
I = I_0 \cos^2\theta .
$$
La loi est interprétée en observant que le polariseur transmet le composant $E_0 \cos\theta$ du champ, et l’intensité est proportionnelle au carré de l’amplitude. Pour la lumière polarisée *non* la valeur moyenne de $\cos^2\theta$ dans toutes les directions est $\dfrac{1}{2}$, de sorte que l’intensité transmise est $\dfrac{I_0}{2}$ ; deux polariseurs avec axes perpendiculaires ne laissent pas passer la lumière. La lumière non polarisée de $40\,\mathrm{W/m^2}$ sort d’un polariseur avec $20\,\mathrm{W/m^2}$, et d’un second polariseur tourné par $60^\circ$ avec $20 \cdot \cos^2 60^\circ\,\mathrm{W/m^2} = 5{,}0\,\mathrm{W/m^2}$.
:::

:::teorema{#angolo-di-brewster titolo="Polarisation par réflexion et angle de Brewster"}
On observe expérimentalement que la lumière non polarisée réfléchie par une surface transparente est totalement polarisée, perpendiculaire au plan d’incidence, lorsque le rayon réfléchi et le rayon réfracté sont perpendiculaires. Cela se produit à **Angle de Brewster** $\theta_B$, qui pour la lumière allant du milieu de l’indice $n_1$ au milieu de l’indice $n_2$ satisfait
$$
\tan\theta_B = \frac{n_2}{n_1} .
$$
En effet, la perpendiculaire des deux rayons est équivalente à $\theta_B + \theta_2 = 90^\circ$, donc $\sin\theta_2 = \cos\theta_B$ et la loi de Snell devient $n_1 \sin\theta_B = n_2 \cos\theta_B$. Pour le passage de l’air au verre avec $n = 1{,}50$, on obtient $\theta_B = \arctan 1{,}50 \approx 56{,}3^\circ$. Pour cette raison, les lunettes polarisées avec un axe vertical réduisent l’éblouissement des surfaces horizontales.
:::
