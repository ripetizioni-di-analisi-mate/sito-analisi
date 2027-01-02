---
titolo: "Poussée hydrostatique sur les surfaces planes et courbes et poussée d’Archimède"
sommario: "Déterminer la résultante des forces de pression sur une surface plane, situer le centre de poussée et tracer le diagramme des pressions. Calculer les efforts sur les vannes planes ou articulées, les surfaces courbes, les murs de soutènement et les barrages. Appliquer le principe d’Archimède et étudier la stabilité des corps flottants."
---

## Poussée hydrostatique sur une surface plane

Un liquide au repos exerce une pression sur toutes les parois qui le contiennent. La pression augmente avec la profondeur et varie donc le long de la paroi. On obtient la résultante des forces par intégration.

:::richiamo{#stevin titolo="Loi fondamentale de l’hydrostatique"}
Considérons un liquide incompressible de poids volumique $\gamma$ soumis à la pesanteur et au repos. À une profondeur $h$ sous le plan de charge hydrostatique, la pression manométrique est
$$
p = \gamma\,h .
$$
Voir le chapitre sur les propriétés des fluides et la statique des fluides. Toutes les pressions ici sont des pressions de jauge. La surface libre est exposée à la pression atmosphérique, donc elle coïncide avec le plan de charge hydrostatique.
:::

:::definizione{#spinta titolo="Résultante des forces de pression sur une surface"}
Soit $A$ soit une surface en contact avec un liquide au repos, et que $\hat{n}$ soit l’unité normale à $A$ pointant vers le liquide. La pression sur chaque élément $dA$ produit une force élémentaire $-p\,\hat{n}\,dA$ normale à la surface et dirigée vers la paroi. La **poussée hydrostatique** est le résultat de ces forces élémentaires,
$$
\vec{S} = -\int_A p\,\hat{n}\,dA ,
$$
et son point d’application est appelé le **centre de poussée**. Sur une surface plane, les forces élémentaires sont parallèles. Leur résultat est normal dans le plan et a une norme $S = \displaystyle\int_A p\,dA$. Sur une surface incurvée, la normale varie de point en point, de sorte que les éléments de force sont calculés séparément.
:::

::::teorema{#spinta-superficie-piana titolo="Résultante des forces de pression sur une surface plane"}
Considérer une surface plane $A$ de forme arbitraire en contact avec un liquide de poids spécifique $\gamma$ au repos sous la gravité. Soit $h_G$ soit la profondeur du centroïde $G$ de $A$ sous le plan de la charge hydrostatique. La norme du résultat est alors
$$
S = \gamma\,h_G\,A ,
$$
la pression au centroïde multipliée par la surface. La force est normale à la surface et dirigée vers le mur.

Cette expression tient à n’importe quelle inclination. Le même calcul s’applique aux vannes verticales, inclinées et horizontales une fois que la profondeur centroïde est connue. Pour une vanne rectangulaire de largeur $2\,\mathrm{m}$ et de hauteur $3\,\mathrm{m}$ avec son bord supérieur à la surface libre, $h_G = 1.5\,\mathrm{m}$ et $A = 6\,\mathrm{m}^2$, donc $S = 9.81 \cdot 1.5 \cdot 6 = 88.3\,\mathrm{kN}$.

:::dimostrazione
La pression varie linéairement avec la profondeur, de sorte que son intégrale sur la surface réduit au premier moment de $A$.

Soit $\alpha$ soit l’angle entre la surface et l’horizontale. Sur la surface, prendre l’axe $y$ le long de la pente la plus raide, avec son origine sur la droite où le plan de surface rencontre le plan de charge hydrostatique. Un point avec la coordination $y$ est à la profondeur $h = y\,\sin\alpha$. La loi sur la pression hydrostatique donne donc la pression $p = \gamma\,y\,\sin\alpha$. La substitution dans la définition du résultat donne
$$
S = \int_A \gamma\,y\,\sin\alpha\,dA = \gamma\,\sin\alpha\int_A y\,dA .
$$
L’intégrale restante est le premier moment de $A$ autour de l’axe sur lequel $y = 0$. Par la définition du centroïde, il est égal à $y_G\,A$. Ainsi $S = \gamma\,\sin\alpha\,y_G\,A$, et depuis $y_G \sin\alpha = h_G$, il s’ensuit que $S = \gamma\,h_G\,A$.
:::
::::

::schema{nodi="A,1.5,0.5,-;B,3.5,2.5,-" aste="A-B" acqua="0,0 6,0 6,4 0,4" solidi="-0.4,-0.7 6.4,-0.7 6.4,0 -0.4,0" pelo="0,6,4,p_g = 0" pressioni="A,B,1.4,0.6,p" punti="2.5,1.5,,centre de gravité" tratteggi="1.5,0.5 2.75,0.5" quote="2.5 1.5,2.5 4,h_G,1.4" etichette="2.05,0.72,α;2.9,1.12,G" riferimento=0 titolo="Surface plane inclinée à $\alpha$ vers l’horizontale. La force hydrostatique dépend de la profondeur du centroïde $h_G$ et de la surface"}

:::osservazione{#fondo-orizzontale titolo="Surfaces horizontales et paradoxe hydrostatique"}
La pression sur une surface horizontale à la profondeur $h$ est uniforme, donc $S = \gamma\,h\,A$ et le centre de poussée coïncide avec le centroïde. La force du fond dépend de la profondeur et de la surface du fond, indépendamment du volume de liquide dans le réservoir. Les conteneurs ayant le même niveau de base et d’eau subissent la même force sur le fond, même si l’un des éclats est à l’extérieur et l’autre cylindrique. C’est le **paradoxe hydrostatique**. Le liquide exerce une composante verticale de force sur les parois inclinées qui équilibre la différence de poids.
:::

## Centre de poussée

On connaît la norme et la direction du résultat. Prendre des moments pour une vanne nécessite aussi sa ligne d’action, qui passe par le centre de poussée.

:::richiamo{#momento-dinerzia titolo="Moment quadratique d’une figure plane"}
Soit $A$ soit une figure plane avec centroïde $G$ et deuxième moment de l’aire $I_G$ autour d’un axe centroïdal parallèle à un axe $t$ à distance $d$. Le théorème de l’axe parallèle donne
$$
I_t = I_G + d^2 A .
$$
Pour un rectangle de base $b$ et de hauteur $\ell$ avec l’axe centroïdal parallèle à la base, $I_G = \dfrac{b\,\ell^3}{12}$. Pour un cercle de diamètre $D$, $I_G = \dfrac{\pi D^4}{64}$. Pour un triangle de base $b$ et de hauteur $\ell$, $I_G = \dfrac{b\,\ell^3}{36}$. Voir le traitement des propriétés géométriques des aires dans les Statics.
:::

::::teorema{#centro-di-spinta titolo="Centre de poussée d’une surface plane"}
Soit $A$ une surface plane en contact avec un liquide au repos sous la gravité, inclinée à $\alpha$ vers l’horizontale. Mesurer les coordonnées $y$ le long de la surface depuis son intersection avec le plan de charge hydrostatique. Soit $y_G$ indiquer la coordonnée centroïde et $I_G$ le deuxième moment de l’aire de $A$ autour de l’axe centroïdal perpendiculaire à $y$. La coordination du centre de poussée est
$$
y_C = y_G + \frac{I_G}{y_G\,A} .
$$

Puisque $I_G$, $y_G$ et $A$ sont positifs, $y_C > y_G$. Le centre de poussée se trouve sous le centroïde par la distance $\dfrac{I_G}{y_G A}$. Pour une vanne circulaire de diamètre $D$, $\dfrac{I_G}{y_G A} = \dfrac{D^2}{16\,y_G}$. Une vanne de diamètre $0.80\,\mathrm{m}$ centrée à la profondeur $2.5\,\mathrm{m}$ dans une paroi verticale a donc son centre de poussée $16\,\mathrm{mm}$ sous son centre.

:::dimostrazione
Réglez le moment du résultat sur la droite $y = 0$ égale au moment des forces de pression élémentaire. L’intégrale qui en résulte est le deuxième moment de l’aire.

En utilisant les coordonnées définies pour la force sur une surface plane, la pression à la coordonnée $y$ est $p = \gamma\,y\,\sin\alpha$. Le moment des forces élémentaires autour de $y = 0$ est donc
$$
M = \int_A y\,p\,dA = \gamma\,\sin\alpha \int_A y^2\,dA = \gamma\,\sin\alpha\,I_t ,
$$
où $I_t$ est le deuxième moment de l’aire de $A$ autour de cette droite. Le résultat agissant au centre de la pression a un moment $S\,y_C = \gamma\,\sin\alpha\,y_G\,A\,y_C$. L’équateur des deux moments donne
$$
y_C = \frac{I_t}{y_G\,A} .
$$
Le théorème de l’axe parallèle donne $I_t = I_G + y_G^2 A$, donc
$$
y_C = \frac{I_G + y_G^2 A}{y_G A} = y_G + \frac{I_G}{y_G A} .
$$
:::
::::

:::attenzione
Sauf sur une surface horizontale, le centre de poussée et le centroïde de surface sont distincts. Pour une vanne verticale rectangulaire de hauteur $3\,\mathrm{m}$ avec son bord supérieur à la surface libre, le centroïde se trouve à la profondeur $1.50\,\mathrm{m}$ et le centre de poussée à $2.00\,\mathrm{m}$. Utiliser le centroïde comme bras de moment autour d’une charnière de la face supérieure sous-estimerait le moment d’un quart.
:::

:::osservazione{#momento-rispetto-al-baricentro titolo="Moment des forces de pression par rapport au centre de gravité"}
Le moment des forces de pression élémentaire autour de l’axe centroïdal de $A$ perpendiculaire à $y$ est
$$
M_G = S\,(y_C - y_G) = \gamma\,\sin\alpha\,y_G\,A\cdot\frac{I_G}{y_G A} = \gamma\,\sin\alpha\,I_G ,
$$
Ainsi, il dépend uniquement de l’inclinaison et de la forme de la surface, indépendamment de sa profondeur. Une vanne circulaire articulée le long d’un diamètre horizontal nécessite donc le même moment de maintien à toute profondeur. Pour une vanne verticale de diamètre $D = 1\,\mathrm{m}$, le moment est $\gamma\,I_G = 9.81 \cdot \dfrac{\pi}{64} = 0.482\,\mathrm{kN\,m}$.
:::

:::osservazione{#asse-di-simmetria titolo="Position transversale du centre de poussée"}
La deuxième coordonnée du centre de poussée suit de la même manière. C’est $x_C = x_G + \dfrac{I_{xy}}{y_G A}$, où $I_{xy}$ est le produit d’inertie autour des axes centroïdaux. Si l’aire a un axe de symétrie parallèle à $y$, son produit d’inertie est nul et le centre de poussée se trouve sur cet axe. Les rectangles avec côtés horizontaux et verticaux, les cercles et les ellipses avec axes horizontaux et verticaux ont cette symétrie. Il suffit de calculer $y_C$.
:::

## Diagramme des pressions

Pour une surface de largeur constante, un diagramme de pression donne la force directement sans calculer un deuxième moment de surface.

:::definizione{#diagramma-delle-pressioni titolo="Diagramme des pressions"}
On dessine un **diagramme des pressions** en traçant la valeur de $p = \gamma h$ perpendiculairement à la surface à chaque point le long de son profil. La loi sur la pression hydrostatique est linéaire. Le diagramme est triangulaire lorsque la surface atteint la surface libre et trapèze lorsque son bord supérieur est submergé. Pour une surface de largeur constante $b$, le résultat est
$$
S = b \cdot (\text{aire du diagramme}) ,
$$
et sa ligne d’action passe par le centroïde du diagramme. Trouver le centre de poussée est donc un calcul centroïde. Un diagramme trapézoïdal peut être divisé en un rectangle et un triangle.
:::

:::esempio{titolo="Vanne verticale entièrement immergée"}
Une vanne rectangulaire de largeur $b = 1.50\,\mathrm{m}$ ferme une ouverture s’étendant de la profondeur $1.20\,\mathrm{m}$ à $3.20\,\mathrm{m}$.

::schema{nodi="A,0,0;B,0,2" aste="A-B" acqua="0,0 5,0 5,3.2 0,3.2" solidi="-0.5,-0.6 5.4,-0.6 5.4,0 -0.5,0;-0.5,0 0,0 0,3.6 -0.5,3.6" pelo="0,5,3.2,p_g = 0" pressioni="B,A,0.6,1.6,γ·h" quote="0 0,0 2,2.00 m,-1.3" riferimento=0 titolo="Diagramme de pression trapézoïdale pour une vanne de hauteur $2\,\mathrm{m}$"}

Les pressions aux bords sont $p_1 = 9.81 \cdot 1.20 = 11.77\,\mathrm{kPa}$ et $p_2 = 9.81 \cdot 3.20 = 31.39\,\mathrm{kPa}$. Le trapèze a une aire $\dfrac{11.77 + 31.39}{2}\cdot 2.00 = 43.16\,\mathrm{kN/m}$ et la force résultante est $S = 1.50 \cdot 43.16 = 64.7\,\mathrm{kN}$. La formule générale donne le même résultat, puisque $h_G = 2.20\,\mathrm{m}$ et $A = 3.00\,\mathrm{m}^2$ donnent $S = 9.81 \cdot 2.20 \cdot 3.00 = 64.7\,\mathrm{kN}$. Le centre de poussée est à la profondeur $y_C = 2.20 + \dfrac{1.00}{2.20 \cdot 3.00} = 2.35\,\mathrm{m}$, ou $0.849\,\mathrm{m}$ au-dessus du bord inférieur.
:::

:::osservazione{#paratoia-rettangolare titolo="Vanne rectangulaire dont le bord supérieur affleure la surface libre"}
Si une vanne rectangulaire de largeur $b$ et de hauteur $h$ a son bord supérieur à la surface libre, le diagramme est un triangle de base $\gamma h$ et de hauteur $h$. Ainsi
$$
S = \gamma\,\frac{b\,h^2}{2} ,
$$
et le centre de poussée est au centroïde triangles, à la profondeur $\dfrac{2h}{3}$ et à une distance $\dfrac{h}{3}$ du bord inférieur. Cette configuration se produit dans la plupart des diagrammes de vanne-canal, de sorte que sa force et son centre de poussée se maintiennent ensemble.

::schema{nodi="A,0,0;B,0,3" aste="A-B" acqua="0,0 5,0 5,3 0,3" solidi="-0.5,-0.6 5.4,-0.6 5.4,0 -0.5,0" pelo="0,5,3,p_g = 0" pressioni="B,A,0,1.6,γ·h" punti="0,1,C,pieno" forze="0 1,-1.5,0,S" quote="0 0,0 3,h,-1.6" riferimento=0 titolo="Diagramme de pression triangulaire. La force résultante est $\gamma\,\dfrac{b\,h^2}{2}$ et agit par le point $C$, une distance $\dfrac{h}{3}$ au-dessus du bas"}
:::

## Vannes planes

Les calculs de la vanne utilisent l’équilibre du moment autour de la charnière. Il faut à la fois la norme et l’emplacement du centre de poussée.

:::osservazione{#paratoia-incernierata titolo="Moment par rapport à l’axe d’articulation d’une vanne"}
Une vanne articulée sur un bord est maintenue fermée par une force ou un moment appliqué à l’extérieur. L’équilibre des moments autour de l’axe de la charnière donne
$$
M = S\,d ,
$$
où $d$ est la distance entre la charnière et le centre de poussée mesuré le long de la vanne. Si la force de maintien $F$ agit au bord opposé à une distance de $\ell$ de la charnière, $F = \dfrac{S\,d}{\ell}$. Pour une vanne rectangulaire de largeur $2\,\mathrm{m}$ et de hauteur $3\,\mathrm{m}$ articulée à un bord supérieur sur la surface libre, $S = 88.3\,\mathrm{kN}$ et $d = 2.00\,\mathrm{m}$, donnant $F = 58.9\,\mathrm{kN}$.

::schema{nodi="A,0,0;B,0,3" aste="A-B" cerniere="B" acqua="0,0 5,0 5,3 0,3" solidi="-0.6,-0.6 5.4,-0.6 5.4,0 -0.6,0" pelo="0,5,3,p_g = 0" pressioni="B,A,0,1.5,γ·h" punti="0,1,C,pieno" forze="0 1,-1.4,0,S" reazioni="0 0,1.4,0,F" riferimento=0 titolo="Vanne articulée à son bord supérieur $B$ et maintenue par la force $F$ à son bord inférieur"}
:::

:::osservazione{#spinta-netta titolo="Vanne en contact avec le liquide des deux côtés"}
Pour une vanne séparant l’eau à différents niveaux, calculez séparément les deux forces hydrostatiques, chacune par rapport à son propre plan de charge hydrostatique, puis combinez-les. La force nette est la différence de norme,
$$
S = S_1 - S_2 ,
$$
direction vers l’aval du côté amont. Déterminer sa ligne d’action en prenant des moments sur un point choisi, comme le bas de canal, en utilisant $S\,z = S_1 z_1 - S_2 z_2$. La différence entre les diagrammes de pression est linéaire à la pièce, donc sa surface permet un contrôle.

::schema{nodi="A,0,0;B,0,2.5;D,0,1.5,-" aste="A-B" acqua="-2.6,0 0,0 0,4 -2.6,4;0,0 2.6,0 2.6,1.5 0,1.5" solidi="-3,-0.7 3,-0.7 3,0 -3,0" pelo="-2.6,-1.2,4,en amont;1.2,2.6,1.5,en aval" pressioni="A,B,1.5,0.56,γ·h_1;D,A,0,0.56,γ·h_2" quote="0 0,0 2.5,2.50 m,-2.3" riferimento=0 titolo="L’eau agit des deux côtés de la vanne. Les deux diagrammes de pression représentent les forces dans des directions opposées"}
:::

## Poussée hydrostatique sur des surfaces courbes

Sur une surface courbée, les forces élémentaires ne sont pas parallèles. Résoudre le résultat en composants, chacun d’eux pouvant être déterminé à l’aide d’un calcul familier.

:::definizione{#volume-di-pressione titolo="Volume de fluide au-dessus d’une surface courbe"}
Le **volume de fluide sus-jacent** est limité par la surface courbée, le plan de charge hydrostatique et les droites verticales tracées à travers la limite de la surface. Si le liquide est au-dessus de la surface, il occupe le volume, qui est appelé réel. Si le liquide est en dessous, le volume est celui qu’il occuperait autrement et est appelé imaginaire. La distinction fixe la direction de la composante de force verticale. Elle agit en descendant dans le premier cas et en ascendant dans le second.
:::

::::teorema{#spinta-superficie-curva titolo="Composantes de la poussée sur une surface courbe"}
Soit $A$ une surface courbée en contact avec un liquide de poids spécifique $\gamma$ au repos sous la gravité. La composante de force horizontale dans une direction $x$ est
$$
S_x = \gamma\,h_G\,A_x ,
$$
où $A_x$ est la projection de $A$ sur le plan vertical normal jusqu’à $x$ et $h_G$ est la profondeur du centroïde de cette projection. La composante verticale est
$$
S_z = \gamma\,V_p ,
$$
où $V_p$ est le volume de liquide surjacent. Sa ligne d’action passe par le centroïde de $V_p$.

Le calcul réduit ainsi à une force sur une projection plane et au poids d’un volume de liquide. La norme résultante est $S = \sqrt{S_x^2 + S_z^2}$. Pour une transition en quart de cercle du rayon $R$ entre une paroi verticale et le plancher, avec la profondeur d’eau $H$, la projection verticale est un rectangle de hauteur $R$ et le volume de fluide surplombant par unité de largeur est $R(H - R) + \dfrac{\pi R^2}{4}$.

:::dimostrazione
Appliquer l’équilibre sur un volume de liquide avec la surface courbée comme une seule face. Les forces sur ses autres faces sont connues.

Pour le composant horizontal, il faut tenir compte du volume entre la surface courbe $A$ et sa projection $A_x$, délimité latéralement par des surfaces cylindriques générées par des droites parallèles à $x$. Ce volume est au repos, donc la somme de ses forces extérieures est zéro. Le long de l’action $x$, la force exercée par la surface courbe sur le liquide, avec la composante $-S_x$, et la force de pression sur la face du plan $A_x$. Le théorème plan-surface donne à ce dernier $\gamma h_G A_x$. Les normales de surface latérale sont perpendiculaires à $x$, et le poids est vertical. Il n’y a pas non plus de contribution dans ce sens. L’équilibre donne donc $S_x = \gamma h_G A_x$.

Pour la composante vertical, considérer le volume de liquide supérieur $V_p$ délimité ci-dessous par la surface courbe, au-dessus par le plan de charge hydrostatique, et latéralement par la surface cylindrique verticale à travers la limite de $A$. Ce volume est également au repos. Les forces verticales sont le poids $\gamma V_p$ vers le bas, la force de pression zéro sur la face supérieure où la pression manométrique disparaît, et la réaction de la surface courbée, égale et opposée à la force de pression verticale sur elle. Les côtés verticaux ne constituent pas un élément vertical. Par conséquent, le liquide exerce une composante de force vers le bas $S_z = \gamma V_p$ sur la surface courbe. Si le liquide se trouve de l’autre côté de la surface, appliquer le même argument au volume imaginaire au-dessus donne une force de même grandeur dirigée vers le haut.
:::
::::

::schema{nodi="P0,0,1.5,-;P1,0.051,1.112,-;P2,0.201,0.75,-;P3,0.439,0.439,-;P4,0.75,0.201,-;P5,1.112,0.051,-;P6,1.5,0,-" aste="P0-P1;P1-P2;P2-P3;P3-P4;P4-P5;P5-P6" acqua="0,4 0,1.5 0.051,1.112 0.201,0.75 0.439,0.439 0.75,0.201 1.112,0.051 1.5,0 5.5,0 5.5,4" solidi="-0.8,-0.7 5.5,-0.7 5.5,0 1.5,0 1.112,0.051 0.75,0.201 0.439,0.439 0.201,0.75 0.051,1.112 0,1.5 0,4.4 -0.8,4.4" pelo="0,5.5,4,p_g = 0" tratteggi="0,4 1.5,4 1.5,0" forze="0.25 0.9,-1.3,0,S_x;0.9 0.25,0,-1.3,S_z" etichette="0.62,2.6,V_p" titolo="Transition cylindrique entre le mur et le fond. La composante de force horizontale est trouvée à partir de la projection verticale et la composante verticale à partir du volume de pression $V_p$"}

:::osservazione{#superficie-cilindrica titolo="Surfaces cylindriques et vannes secteur"}
Pour une surface cylindrique circulaire, chaque force de pression élémentaire est normale à la surface, de sorte que sa ligne d’action coupe l’axe de la bouteille. Toutes les forces élémentaires traversent l’axe. Le résultat passe donc aussi par elle et a zéro moment à ce sujet. Cette propriété est utilisée en **vannes secteur**, qui tourne autour d’un pivot sur l’axe du cylindre. Le moment hydrostatique autour du pivot est zéro à chaque niveau d’eau, donc la fonctionnement nécessite de surmonter seulement le poids et la friction.

::schema{nodi="Q0,0,3,-;Q1,0.102,2.224,-;Q2,0.402,1.5,-;Q3,0.879,0.879,-;Q4,1.5,0.402,-;Q5,2.224,0.102,-;Q6,3,0,-" aste="Q0-Q1;Q1-Q2;Q2-Q3;Q3-Q4;Q4-Q5;Q5-Q6" acqua="-3,0 3,0 2.224,0.102 1.5,0.402 0.879,0.879 0.402,1.5 0.102,2.224 0,3 -3,3" solidi="-3.4,-0.7 4.6,-0.7 4.6,0 -3.4,0" pelo="-3,-0.3,3,p_g = 0" punti="3,3,O,centre" tratteggi="0.879,0.879 3,3" forze="3 3,1.2,1.885,S" titolo="Vanne radiale du rayon $R$. La force résultante passe par le pivot $O$, donc son moment autour du pivot est zéro"}
:::

## Équilibre des murs de soutènement et des barrages

Les forces hydrostatiques calculées ci-dessus agissent en même temps que le poids de la structure de rétention dans ses équations d’équilibre.

:::definizione{#verifica-ribaltamento titolo="Stabilité au renversement"}
Analyser une longueur unitaire de la structure et prendre des instants autour de l’orteil en aval de la base, le bord autour duquel se retournerait. Le **facteur de sécurité contre le renversement** est le rapport
$$
F_r = \frac{M_{\text{stabilisant}}}{M_{\text{renversant}}} ,
$$
Le numérateur comprend les moments du poids de la structure et des composantes de force hydrostatique vers le bas. Le dénominateur comprend les moments de la force hydrostatique horizontale et de la force de soulèvement. En pratique, la condition requise est $F_r \geq 1.5$. Pour une paroi verticale de hauteur $4.00\,\mathrm{m}$ et de largeur de base $2.20\,\mathrm{m}$ construite en béton de poids spécifique $24\,\mathrm{kN/m^3}$ et de rétention d’eau à la profondeur $3.50\,\mathrm{m}$, $M_{\text{stabilisant}} = 232\,\mathrm{kN\,m/m}$ et $M_{\text{renversant}} = 70.1\,\mathrm{kN\,m/m}$ donnent $F_r = 3.31$.
:::

:::definizione{#verifica-scorrimento titolo="Stabilité au glissement"}
Le **facteur de sécurité contre le glissement** est le rapport entre la force de frottement maximale disponible à la base et la force horizontale tendant à faire glisser la structure,
$$
F_s = \frac{f\,N}{S_x} ,
$$
où $f$ est le coefficient de frottement entre la base et le sol. $N$ est la force verticale réellement transmise à la fondation, égale à la structure du poids plus les composantes hydrostatiques vers le bas moins le soulèvement. En pratique, la condition requise est $F_s \geq 1.3$. L’élévation a un effet marqué sur $N$, donc le glissement régit généralement la conception de la base.
:::

:::osservazione{#sottospinta titolo="Résultante des sous-pressions"}
L’eau qui s’infiltre sous la fondation exerce une pression ascendante sur la base, appelée **sous-pression**. Sans drainage, prendre la pression comme $\gamma h$ au talon en amont, tomber à zéro à l’orteil en aval. Pour une longueur unitaire, le résultat est $U = \dfrac{\gamma\,h\,B}{2}$ agissant à $\dfrac{B}{3}$ du talon, où $B$ est la largeur de base. L’élévation réduit à la fois le $N$ et le moment de stabilisation, rendant le glissement et le renversement plus critiques. Les égouts près du talon diminuent la distribution de pression et réduisent $U$.

::schema{nodi="T,0,0;K,1.5,5,-;P,3.5,0" aste="T-K;K-P;T-P" acqua="-3,0 0,0 1.2,4 -3,4" solidi="-3.4,-0.9 6,-0.9 6,0 -3.4,0" pelo="-3,-0.3,4,p_g = 0" pressioni="T,P,1.1,0,U,-1" forze="0.4 1.3333,1.5,0,S_x;0.4 1.3333,0,-1.2;1.6667 1.6667,0,-1.8" etichette="-0.05,2.8,S_z;1.33,2.95,W" quote="T,P,B = 3.50 m,1.5" riferimento=0 titolo="Digue de gravité avec une face en pente en amont, montrant la force hydrostatique, le poids du barrage $W$ et la force de levage $U$"}
:::

:::osservazione{#terzo-medio titolo="Position de la résultante à la base"}
La ligne d’action de toutes les forces externes relie le plan de fondation à la coordonnée $x_R$ mesurée à partir du talon en amont. Déterminer-le en prenant des moments sur le talon. Si $e$ est la distance entre ce point et le centre de la base, la pression de roulement reste compressive dans toute la base lorsque
$$
e \leq \frac{B}{6} ,
$$
c’est-à-dire quand le résultat se trouve au tiers médian de la base. Ce contrôle complète les contrôles coulissants et de renversement. Un résultat en dehors du tiers médian nécessiterait une tension au talon, que l’interface sol-fondation ne peut pas transmettre.
:::

## Principe d’Archimède et flottabilité

Un corps complètement submergé subit des pressions sur toute sa surface. La même méthode de volume de fluide-overlying donne leur résultat.

::::teorema{#principio-di-archimede titolo="Principe d’Archimède"}
Considérer un corps de volume $V$ immergé dans un liquide de poids spécifique $\gamma$ au repos sous la gravité. La force de pression exercée par le liquide sur le corps est verticale, agit vers le haut et a une norme
$$
S = \gamma\,V ,
$$
égale au poids du liquide déplacé. Sa ligne d’action passe par le centroïde du volume déplacé.

Le principe permet de mesurer le volume d’un corps en le pesant dans l’eau et donne la tension dans un câble qui retient un corps submergé. Un bloc de volume $0.015\,\mathrm{m}^3$ et de masse volumique $7850\,\mathrm{kg/m^3}$ pèse $1155\,\mathrm{N}$ dans l’air. Il connaît la poussée d’Archimède $147\,\mathrm{N}$, donc l’échelle lit $1008\,\mathrm{N}$ dans l’eau.

:::dimostrazione
Séparer la surface du corps en parties supérieure et inférieure, puis appliquer le théorème pour les composantes de force hydrostatique sur une surface courbée à chaque partie.

Les composants horizontaux s’annulent. Les parties faisant face à la hausse de $x$ et à la diminution de $x$ ont la même projection sur un plan vertical, et leurs forces sont égales et opposées.

Considérer la division horizontale entre la partie supérieure $A_1$ et la partie inférieure $A_2$ à l’aspect apparent du corps vu d’en haut. Le liquide se trouve au-dessus de $A_1$. La composante verticale de $A_1$ agit donc vers le bas et est égale à $\gamma V_1$, où $V_1$ est le volume entre $A_1$ et le plan de charge hydrostatique. Le liquide se trouve sous $A_2$. La composante verticale de $A_2$ agit donc vers le haut et égale $\gamma V_2$, où $V_2$ est le volume entre $A_2$ et le même plan. Le volume $V_2$ contient $V_1$, et leur différence est le volume $V$ du corps. Le résultat agit vers le haut avec norme
$$
S = \gamma V_2 - \gamma V_1 = \gamma V .
$$
Pour déterminer la ligne d’action, remplacer le corps par le même volume de liquide. Les pressions sur la frontière restent les mêmes. Ce liquide est au repos sous son poids et la poussée d’Archimède. Ces forces partagent une ligne d’action à travers le centroïde de $V$.
:::
::::

:::definizione{#carena titolo="Volume déplacé et centre de carène"}
Le **volume immergé** correspond à la partie d’un corps flottant située sous le plan de flottaison. Le **centre de carène**, noté $C$, est le centre géométrique de ce volume. Le plan de flottaison est le plan de la surface libre. Son intersection avec le corps définit l’aire de la surface de flottaison. Par principe Archimède, la poussée d’Archimède agit vers le haut à $C$. Le poids du corps agit à son centre de gravité $G$, généralement un point différent parce que sa position dépend également de la partie au-dessus de l’eau et de la distribution des charges à bord.
:::

::::teorema{#galleggiamento titolo="Condition de flottaison"}
Considérer un corps de poids $P$ flottant au repos dans un liquide de poids spécifique $\gamma$. Le volume déplacé $V_c$ satisfait
$$
\gamma\,V_c = P ,
$$
et le centre de poussée d’Archimède $C$ se trouve sur la même droite verticale que le centre de gravité $G$.

La première condition détermine le projet. Pour un ponton rectangulaire de longueur $8.00\,\mathrm{m}$, largeur $3.00\,\mathrm{m}$, et poids $120\,\mathrm{kN}$, le volume déplacé est $V_c = \dfrac{120}{9.81} = 12.23\,\mathrm{m}^3$, donnant un projet $\dfrac{12.23}{8 \cdot 3} = 0.510\,\mathrm{m}$.

:::dimostrazione
Le corps flottant est au repos. La force qui en résulte et le moment de force qui en résulte disparaissent. Les forces externes sont le poids $P$ agissant verticalement vers le bas à $G$ et la poussée d’Archimède de norme $\gamma V_c$ selon le principe Archimède, agissant verticalement vers le haut à $C$. L’équilibre de la force donne $\gamma V_c = P$. Les deux forces sont égales et opposées. Leur moment de résultat est zéro si et seulement s’ils partagent une ligne verticale d’action à travers $G$ et $C$.
:::
::::

:::osservazione{#immersione titolo="Tirant d’eau d’un corps prismatique"}
Pour un prisme de la surface de base $A_f$, hauteur $a$ et masse volumique $\rho_c$, la flottation nécessite $\rho_c\,g\,A_f\,a = \rho\,g\,A_f\,d$. Le projet est donc
$$
d = \frac{\rho_c}{\rho}\,a .
$$
La fraction submergée est égale au rapport de masse volumique, et le corps flotte seulement si $\rho_c < \rho$. Un bloc en bois de masse volumique $650\,\mathrm{kg/m^3}$ et de hauteur $0.50\,\mathrm{m}$ a donc un projet $0.325\,\mathrm{m}$.

::schema{acqua="-3.2,0 3.2,0 3.2,2 -3.2,2" solidi="-3.6,-0.7 3.6,-0.7 3.6,0 -3.6,0" pelo="-3.2,-1.3,2,p_g = 0" poligoni="-1.1,1.3 1.1,1.3 1.1,2.7 -1.1,2.7" punti="0,2.05,G,centre de gravité;0,1.65,C,centre" forze="0 2.05,0,-1.2,P" reazioni="0 1.65,0,1.1,S" quote="-1.1 1.3,-1.1 2,d,-0.8" riferimento=0 titolo="Corps flottant au repos. Son poids $P$ agit à $G$ et la poussée d’Archimède $S$ agit au centre de poussée d’Archimède $C$, sur la même droite verticale"}
:::

## Stabilité d’un corps flottant

Un corps flottant peut être en équilibre à n’importe quelle hauteur de son centre de gravité. Pour déterminer la stabilité, examiner sa réponse à une petite rotation.

:::definizione{#metacentro titolo="Métacentre et rayon métacentrique"}
Prendre un corps flottant en équilibre et faire pivoter le corps par un petit angle autour d’un axe dans le plan d’eau. Le volume déplacé change de forme, et son centroïde se déplace vers un nouveau point $C'$. Le **métacentre**, $M$, est l’intersection de la verticale à travers $C'$ avec l’axe de symétrie du corps. Le **rayon métacentrique** est la distance
$$
r = \overline{CM} = \frac{I}{V_c} ,
$$
où $I$ est le deuxième moment de l’aire du plan d’eau autour de l’axe de rotation et $V_c$ le volume déplacé. Ainsi, la forme du plan d’eau détermine la position du métacentre. Un plan d’eau large a un grand deuxième moment de l’aire et soulève le métacentre.
:::

:::osservazione{#stabilita-galleggiante titolo="Critère de stabilité"}
Après la rotation, le poids et la poussée d’Archimède ne partagent plus une ligne d’action et forment donc un couple. Si le métacentre est au-dessus du centre de gravité, de sorte que
$$
\overline{CM} > \overline{CG} ,
$$
le couple s’oppose à la rotation imposée et rétablit le corps à sa position initiale. L’équilibre est **stable**. Si le métacentre se trouve sous le centre de gravité, le couple augmente la rotation et l’équilibre est de *instable*. La distance $\overline{GM}$ est la hauteur métacentrique. Il mesure le degré de stabilité. Examinez la rotation autour de l’axe pour lequel $I$ est le plus petit, car cela donne le plus petit rayon métacentrique. Pour un ponton rectangulaire, c’est l’axe longitudinal.

::schema{acqua="-2.4,0 2.4,0 2.4,2 -2.4,2" solidi="-2.8,-0.7 2.8,-0.7 2.8,0 -2.8,0" pelo="1.5,2.4,2,p_g = 0" poligoni="-1.2,1.2 1.2,1.2 1.2,2.9 -1.2,2.9" tratteggi="0,1.2 0,3.7;-1.4,1.7 1.4,2.3" punti="0,1.6,C,centre;0,2.3,G,centre de gravité;0,3.2,M,pieno" quote="0 1.6,0 3.2,r,-1.6" etichette="1.6,2.35,θ" riferimento=0 titolo="Le métacentre $M$ se trouve au-dessus du centre de gravité $G$, de sorte que le poids et la poussée d’Archimède forment un couple rétabli"}
:::

:::esempio{titolo="Stabilité d’un ponton rectangulaire"}
Un ponton de longueur $8.00\,\mathrm{m}$ et de largeur $3.00\,\mathrm{m}$ a un projet $0.80\,\mathrm{m}$ et un centre de gravité $0.95\,\mathrm{m}$ au-dessus de la quille. Son volume déplacé est $V_c = 8 \cdot 3 \cdot 0.80 = 19.2\,\mathrm{m}^3$ et le second moment de la surface autour de l’axe longitudinal est $I = \dfrac{8 \cdot 3^3}{12} = 18.0\,\mathrm{m}^4$, donnant $r = \dfrac{18.0}{19.2} = 0.938\,\mathrm{m}$. Le centre de poussée d’Archimède est à mi-chemin du tirant d’eau, à $0.40\,\mathrm{m}$ au-dessus de la quille. Le métacentre est donc à $0.40 + 0.938 = 1.338\,\mathrm{m}$. Comme $1.338\,\mathrm{m} > 0.95\,\mathrm{m}$, le corps est **stable**, avec une hauteur métacentrique $\overline{GM} = 0.388\,\mathrm{m}$.
:::
