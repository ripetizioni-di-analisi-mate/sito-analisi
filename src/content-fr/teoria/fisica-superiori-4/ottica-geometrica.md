---
titolo: "Réflexion, réfraction, miroirs et lentilles"
sommario: "Suivre le trajet des rayons lumineux d’un milieu à l’autre et prévoir les caractéristiques des images formées par les miroirs et les lentilles."
---

## Rayons et indice de réfraction

:::definizione{#indice titolo="Le modèle du rayon lumineux"}
L’**optique géométrique** représente la propagation de la lumière par des rayons orientés dans le sens de propagation. Dans un milieu homogène et isotrope, les rayons lumineux sont rectilignes. Ce modèle convient lorsque les dimensions des obstacles et des ouvertures sont très grandes devant la longueur d’onde. Pour une fente de largeur comparable à la longueur d’onde, il faut recourir au modèle ondulatoire pour décrire la diffraction.

L’**indice de réfraction** $n$ compare la vitesse de la lumière dans le vide $c$ à la vitesse de phase $u$ dans le milieu.
$$
n=\frac{c}{u},\qquad c=3.00\cdot10^8\,\mathrm{m/s}.
$$
L’indice est un rapport de deux vitesses, donc il est sans dimension. En verre avec $n=1.50$, la vitesse de phase est $u=\dfrac{c}{1.50}=2.00\cdot10^8\,\mathrm{m/s}$. Différents indices à différentes fréquences expliquent pourquoi un prisme sépare les couleurs. Dans l’air $n=1.0003$, une valeur qui est définie égale à $1.00$ dans les problèmes.
:::

:::esempio{titolo="Fréquence et longueur d’onde"}
À une interface stationnaire, les oscillations des deux côtés ont la même fréquence $\nu$. Comme $u=\lambda\nu$ et $c=\lambda_0\nu$ sous vide, la longueur d’onde du milieu est $\lambda=\dfrac{\lambda_0}{n}$.

La lumière avec une longueur d’onde sous vide de $600\,\mathrm{nm}$ a une longueur d’onde de $400\,\mathrm{nm}$ en verre d’index $1.50$. Sa fréquence est $5.00\cdot10^{14}\,\mathrm{Hz}$ dans les deux médias.
:::

## Réflexion

:::teorema{#riflessione titolo="Loi de la réflexion"}
La **normale** est la droite perpendiculaire à la surface au point d’incidence. Le rayon incident, le rayon réfléchi et la normale se trouvent dans le même plan. Mesuré à partir de la normale, l’angle de réflexion $\theta_r$ et l’angle d’incidence $\theta_i$ sont égaux.
$$
\theta_r=\theta_i.
$$
Un rayon à $30^\circ$ du miroir est à $60^\circ$ à la normale. Le rayon réfléchi est donc aussi à $60^\circ$ à la normale, de l’autre côté. L’angle entre les deux segments de rayon au-dessus de la surface est $120^\circ$.

::grafico{assi=0 uguale=1 linee="-3.7,0 3.7,0" segmenti="0,-0.4,0,3.1" vettori="-2.6,1.5,0,0;0,0,2.6,1.5" etichette="-2.45,2.05,incident;2.35,2.05,réfléchi;0.55,2.7,normale;-2.65,-0.5,miroir;-0.95,0.9,60°;0.95,0.9,60°" xmin=-4 xmax=4 ymin=-0.9 ymax=3.25 titolo="L’incidence et les angles de réflexion sont à la fois $60^\circ$. Ils sont mesurés à partir de la normale en tirets."}
:::

:::esempio{titolo="Image dans un miroir plan"}
Les extensions de rayons réfléchies par un miroir plan se rencontrent au point symétrique de l’objet à travers le miroir. L’image d’un objet $0.80\,\mathrm m$ devant le miroir apparaît donc $0.80\,\mathrm m$ derrière lui. Il est virtuel, droit et de la même hauteur que l’objet.

Si l’objet a une coordination $x_O$ sur un axe perpendiculaire à un miroir à $x_S$, alors $x_I-x_S=x_S-x_O$. Donc $x_I=2x_S-x_O$. Avec l’objet fixé, déplacer le miroir par $10\,\mathrm{cm}$ déplace l’image par $20\,\mathrm{cm}$ dans la même direction dans le référentiel de laboratoire.
:::

:::esempio{titolo="Deux miroirs perpendiculaires"}
Deux miroirs plan forment un angle de $90^\circ$ et le rayon se trouve dans un plan perpendiculaire à la droite où ils se rencontrent. Le rayon frappe le premier miroir à l’angle $\theta$ de la normale et se réfléchit au même angle. Les normales des deux miroirs sont perpendiculaires, de sorte que, au deuxième miroir, l’angle d’incidence est $90^\circ-\theta$. Après la seconde réflexion, le rayon a la direction du rayon initial et le sens opposé, quel que soit $\theta$.

Avec $\theta=30^\circ$ les deux angles de réflexion sont $30^\circ$ et $60^\circ$, et l’écart global est $180^\circ$. Grâce à cette propriété, trois miroirs perpendiculaires disposés à un angle cube renvoient la lumière dans la direction d’où elle vient, comme le fait un rétroréfléchissant.
:::

## Réfraction et loi de Snell-Descartes

:::teorema{#snell titolo="Passage entre deux milieux transparents"}
Lorsqu’un rayon transmis se déplace entre deux milieux isotropes homogènes, le rayon incident, le rayon réfractaire et la normale se trouvent dans le même plan. **Loi de Snell-Descartes** correspond aux angles $\theta_1$ et $\theta_2$, tous deux mesurés à partir de la normale.
$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$
Puisque le sinus augmente entre $0^\circ$ et $90^\circ$, l’incidence oblique dans un milieu à indice supérieur donne $\theta_2<\theta_1$. Dans un milieu à indice inférieur, le rayon transmis se courbe loin de la normale lorsque la transmission est possible. À l’incidence normale, $\theta_1=\theta_2=0^\circ$ même lorsque les indices diffèrent.
:::

:::esempio{titolo="De l’air au verre"}
Un rayon passe de l’air de l’indice $n_1=1.00$ en verre de l’indice $n_2=1.50$, avec $\theta_1=30^\circ$. D’abord isoler $\sin\theta_2$, puis utiliser la sinus inverse en degrés.
$$
\begin{aligned}
\sin\theta_2 &= \frac{1.00}{1.50}\sin30^\circ
             =\frac{1}{3}\\[6pt]
\theta_2 &= \arcsin\left(\frac{1}{3}\right)\simeq19.5^\circ.
\end{aligned}
$$
Le résultat est inférieur à $30^\circ$, comme prévu lorsqu’on entre dans un milieu à indice supérieur. Le rayon réfractaire est à peu près $70.5^\circ$ de la surface.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-3.2,0,3.2" vettori="-1.6,2.77,0,0;0,0,1.025,-2.9" etichette="-2.4,2.85,air;2.55,-2.6,verre;0.55,2.7,normale;-0.78,1.88,30°;0.22,-1.75,θ₂" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 titolo="Dans le verre, l’angle de la normale diminue de $30^\circ$ à environ $19.5^\circ$."}
:::

:::esempio{titolo="De l’eau au verre"}
La loi de Snell est valable pour deux médias. Un rayon passe de l’eau ($n_1=1.33$) à la vitre ($n_2=1.50$) avec $\theta_1=40^\circ$.
$$
\begin{aligned}
\sin\theta_2&=\frac{1.33}{1.50}\sin40^\circ\simeq0.570\\[6pt]
\theta_2&\simeq34.7^\circ.
\end{aligned}
$$
Le verre a un indice plus élevé que l’eau, donc $\theta_2<\theta_1$. Le rayon se penche vers la normale moins que ce qu’il ferait en passant de l’air, parce que le rapport $\dfrac{n_1}{n_2}\simeq0.887$ est plus proche de $1$ que $\dfrac{1}{1.50}$.
:::

:::attenzione
La loi de Snell implique des angles mesurés à partir de la normale. Un rayon à $30^\circ$ à la surface du verre de l’indice $1.50$ a une incidence $\theta_1=60^\circ$, donc $\sin\theta_2=\dfrac{\sin60^\circ}{1.50}\simeq0.577$ et $\theta_2\simeq35.3^\circ$. L’insertion de $30^\circ$ à la place de $60^\circ$ donne $\theta_2\simeq19.5^\circ$, une valeur qui est incorrecte par presque $16^\circ$.
:::

:::esempio{titolo="Deux couleurs dans le même verre"}
L’indice de la couronne est d’environ $1.51$ pour la lumière rouge et $1.53$ pour la lumière violette. Un rayon de lumière blanche est un incident de l’air avec $\theta_1=40^\circ$.
$$
\begin{aligned}
\theta_{2,\text{rouge}}&=\arcsin\left(\frac{\sin40^\circ}{1.51}\right)\simeq25.2^\circ\\[6pt]
\theta_{2,\text{violet}}&=\arcsin\left(\frac{\sin40^\circ}{1.53}\right)\simeq24.8^\circ.
\end{aligned}
$$
Les rayons violettes se penchent plus près de la normale que le rouge et les deux rayons se séparent par environ $0.35^\circ$. Cette séparation angulaire est l’origine des couleurs vues avec un prisme.
:::

:::osservazione{#lastra titolo="Lame à faces parallèles"}
Lorsque le milieu avant et après une dalle a le même indice $n_1$, le même angle interne $\theta_2$ se produit aux deux interfaces, puisque les normales sont parallèles. La première réfraction donne $n_1\sin\theta_1=n_2\sin\theta_2$, et la seconde donne $n_2\sin\theta_2=n_1\sin\theta_3$. Par conséquent, $\theta_3=\theta_1$. Pour l’incidence oblique, l’épaisseur non nulle et différents indices, le rayon émergent est parallèle au rayon incident et déplacé latéralement.
:::

::::teorema{#spostamento-lastra titolo="Décalage latéral dans une lame"}
Une dalle d’épaisseur $t$ et un indice $n$ à flanc parallèle, entourée d’air, est traversée par un rayon avec un angle d’incidence $\theta_1$ et un angle interne $\theta_2$. Le rayon émergent est parallèle à l’incident un et la distance entre les deux droites est
$$
d=\frac{t\,\sin(\theta_1-\theta_2)}{\cos\theta_2},\qquad \sin\theta_2=\frac{\sin\theta_1}{n}.
$$
La formule indique la quantité par laquelle un rayon traversant un morceau plat de verre est déplacé, par exemple une diapositive au microscope.

::grafico{assi=0 uguale=1 poligoni="-3.2,0 3.6,0 3.6,-2 -3.2,-2" segmenti="0,1.7,0,-2.2;1.069,-1,1.069,-3.2;2.6,-2.6,0,0;1.069,-2,1.5345,-1.5345" vettori="-2.2,2.2,0,0;0,0,1.069,-2;1.069,-2,3.069,-4" etichette="-2.9,1.9,air;-2.9,-1.6,verre;-0.45,1.3,θ₁;0.2,-0.7,θ₂;1.85,-1.45,d;3,-0.4,t = 2 cm" xmin=-3.4 xmax=3.9 ymin=-4.3 ymax=2.7 titolo="Le rayon émergent est parallèle au rayon incident. Pour $t=2.0\,\mathrm{cm}$, $n=1.50$ et $\theta_1=45^\circ$, le déplacement $d$ est d’environ $0.66\,\mathrm{cm}$."}

:::dimostrazione
Soit $A$ soit le point où le rayon entre dans la dalle et $B$ le point où il part. Dans la dalle, le rayon fait l’angle $\theta_2$ avec la normale, perpendiculaire aux faces, et traverse l’épaisseur $t$, donc $\overline{AB}=\dfrac{t}{\cos\theta_2}$. L’extension du rayon incident passe par $A$ et rend l’angle $\theta_1$ avec la normale. Le segment $AB$ fait plutôt l’angle $\theta_2$ dans la même direction, de sorte que l’angle entre $AB$ et l’extension est $\theta_1-\theta_2$.

A la seconde interface, la loi de Snell donne $n\sin\theta_2=\sin\theta_3$ avec $\sin\theta_2=\dfrac{\sin\theta_1}{n}$, donc $\theta_3=\theta_1$ et le rayon émergent est parallèle à l’extension du rayon incident. La distance entre les deux droites parallèles est la distance de $B$ par rapport à l’extension, c’est-à-dire $d=\overline{AB}\,\sin(\theta_1-\theta_2)$. Substituer l’expression pour $\overline{AB}$ donne la formule.
:::
::::

:::esempio{titolo="Rayon traversant une lame de verre"}
Une dalle en verre avec $n=1.50$ et $t=2.0\,\mathrm{cm}$ est heurtée par $\theta_1=45^\circ$.
$$
\begin{aligned}
\sin\theta_2&=\frac{\sin45^\circ}{1.50}\simeq0.471
\quad\Rightarrow\quad\theta_2\simeq28.1^\circ\\[6pt]
d&=\frac{2.0\,\mathrm{cm}\cdot\sin(45^\circ-28.1^\circ)}{\cos28.1^\circ}
 \simeq0.66\,\mathrm{cm}.
\end{aligned}
$$
À l’incidence normale $\theta_1=\theta_2=0^\circ$ et $d=0$. Avec $\theta_1=45^\circ$, le déplacement est d’environ un tiers de l’épaisseur.
:::

## Réflexion totale

::::teorema{#angolo-limite titolo="Condition de réflexion interne totale"}
Pour la lumière voyageant à partir d’un milieu d’indice $n_1$ vers un de l’indice $n_2<n_1$, l’**angle critique** $\theta_c$ satisfait
$$
\theta_c=\arcsin\left(\frac{n_2}{n_1}\right).
$$
Pour $\theta_1<\theta_c$, il y a un rayon transmis. À $\theta_1=\theta_c$, la direction limite est le long de l’interface, et pour la réflexion interne totale de $\theta_1>\theta_c$ se produit dans le modèle sans perte.

:::dimostrazione
La loi de Snell exige $\sin\theta_2=\dfrac{n_1}{n_2}\sin\theta_1$. Pour $n_1>n_2$, la droite augmente au-delà de $1$. La limite est atteinte lorsque $\theta_2=90^\circ$, donnant $n_1\sin\theta_c=n_2$. Le sinus d’un angle réel ne peut pas dépasser $1$, donc au-delà de $\theta_c$ il n’y a pas de rayon transmis de propagation.
:::
::::

:::esempio{titolo="Verre, air et fibres optiques"}
Pour le verre de l’indice $1.50$ et l’air de l’indice $1.00$, $\theta_c=\arcsin\left(\dfrac{1}{1.50}\right)\simeq41.8^\circ$. À l’incidence $45^\circ$, la réflexion est totale. À $30^\circ$, un rayon transmis existe et est d’environ $48.6^\circ$ de la normale.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-1.2,0,3" vettori="-2.4,2.4,0,0;0,0,2.4,2.4" etichette="-2.55,2.85,verre;-2.55,-0.55,air;0.45,2.66,normale;-0.9,1.4,45°;0.9,1.4,45°" xmin=-4 xmax=4 ymin=-1.4 ymax=3.4 titolo="Du verre à l’air à $45^\circ$ : l’incident et les rayons réfléchis restent dans le verre."}

Dans une fibre, le noyau a un indice plus élevé que le revêtement. Un rayon reste à l’intérieur du noyau tandis que ses angles d’incidence à la limite dépassent l’angle critique, toujours mesuré à partir de la limite normale.
:::

:::esempio{titolo="Cercle de lumière à la surface de l’eau"}
Une source ponctuelle est à la profondeur $h=1.0\,\mathrm m$ sous la surface immobile d’un bassin ($n=1.33$). La lumière laisse la surface des rayons avec $\theta_1\le\theta_c$, où
$$
\theta_c=\arcsin\left(\frac{1}{1.33}\right)\simeq48.8^\circ.
$$
Le rayon avec incidence $\theta_c$ rencontre la surface à la distance $r=h\tan\theta_c$ de la verticale à la source, donc
$$
r=1.0\,\mathrm m\cdot\tan48.8^\circ\simeq1.14\,\mathrm m.
$$
De l’extérieur, la source n’est visible que par un cercle de rayon $1.14\,\mathrm m$. Les rayons plus fortement inclinés se reflètent totalement vers le bas.

::grafico{assi=0 uguale=1 poligoni="-3.2,0 3.8,0 3.8,-2.1 -3.2,-2.1" vettori="0,-1,1.14,0;0,-1,-1.14,0;1.14,0,2.4,0;-1.14,0,-2.4,0;0,-1,1.8,0;1.8,0,3.6,-1" segmenti="0,0,0,-1;0,0.12,1.14,0.12" punti="0,-1,pieno,S" etichette="-2.9,0.45,air;-2.9,-1.8,eau;-0.45,-0.5,h;0.5,0.3,r" xmin=-3.4 xmax=4 ymin=-2.3 ymax=0.8 titolo="Les rayons limitatifs laissent le pâturage à la surface. Le rayon le plus incliné se reflète vers le bas."}
:::

:::attenzione
L’angle critique n’existe que pour le passage dans un milieu d’indice inférieur. De l’air au verre, même avec $\theta_1=89^\circ$, nous avons $\sin\theta_2=\dfrac{\sin89^\circ}{1.50}\simeq0.667$, donc $\theta_2\simeq41.8^\circ$ et le rayon entre toujours dans le verre.
:::

## Images et tracés de rayons

:::definizione{#immagini titolo="Images réelles et virtuelles"}
Une image est **réel** lorsque des rayons émergeant du même point d’objet se rencontrent. Un écran placé à leur intersection intercepte la lumière là-bas. L’image est **virtuel** lorsque les extensions arrière des rayons se rencontrent. La lumière peut atteindre un œil, ce qui attribue aux rayons divergents une origine apparente.

Dans une lentille mince convergente, un incident de rayon parallèle à l’axe est dévié vers le point focal du côté de la sortie. Un rayon traversant le centre optique continue approximativement droit. En traçant ces deux rayons du haut de l’objet, on localise le haut de l’image. Dans une lentille divergente, un rayon qui entre parallèlement à l’axe émerge comme s’il venait du point focal du côté d’entrée.

Ces constructions utilisent l’approximation **paraxial**, valable pour les rayons proches de l’axe et à de petits angles.
:::

:::esempio{#profondita-apparente titolo="Profondeur apparente"}
Un objet sous une surface plane peut sembler plus faible à un observateur dans l’air. Le liquide a l’indice $n_1$ et l’air $n_2$. Soit $d$ soit la profondeur réelle et $x$ la distance horizontale parcourue par le rayon avant qu’il ne traverse la surface. Dans le liquide, le rayon satisfait $x=d\tan\theta_1$. L’extension du rayon dans l’air vers l’arrière atteint la droite verticale de l’objet à la profondeur $d'$ et satisfait $x=d'\tan\theta_2$.

Aux petits angles, $\tan\theta$ est proche de $\sin\theta$. La loi de Snell donne donc
$$
d'=d\frac{\tan\theta_1}{\tan\theta_2}\simeq d\frac{n_2}{n_1}.
$$
Une pièce $12\,\mathrm{cm}$ profonde dans un liquide d’indice $1.50$, vue de l’air presque le long de la normale, apparaît donc à peu près $8\,\mathrm{cm}$ profonde. L’approximation s’applique lorsque la direction de vision est proche de la perpendiculaire à la surface.

::grafico{assi=0 uguale=1 poligoni="-2.5,0 3.5,0 3.5,-3.6 -2.5,-3.6" vettori="0,-3,1.092,0;1.092,0,2.133,1.74" segmenti="1.092,0,0,-1.827;0,0.6,0,-3.4;-0.7,0,-0.7,-1.827;-1.3,0,-1.3,-3" punti="0,-3,pieno,O;0,-1.827,vuoto,O′" etichette="-2.2,0.5,air;-2.2,-3.4,liquide;-0.55,-1,d′;-1.15,-1.5,d;1.5,0.3,θ₂;0.3,-0.9,θ₁" xmin=-2.7 xmax=3.7 ymin=-3.8 ymax=2.3 titolo="Le rayon sortant s’étend vers l’arrière jusqu’à $O'$, à la profondeur $d'<d$. Pour les petits angles $\dfrac{d'}{d}\simeq\dfrac{n_2}{n_1}$."}
:::

## Lentilles minces

::::teorema{#lenti titolo="Relation de conjugaison d’une lentille mince et grandissement"}
Pour un objectif mince en air avec un objet réel, prenez $p>0$. La distance d’image $q$ est positive pour une image réelle du côté de sortie et négative pour une image virtuelle du côté objet. La focale $f$ est positive pour une lentille convergente et négative pour une lentille divergente. Si $p\ne f$, alors
$$
\begin{aligned}
\frac{1}{f}&=\frac{1}{p}+\frac{1}{q}\\[6pt]
q&=\frac{fp}{p-f}\\[6pt]
M&=\frac{h'}{h}=-\frac{q}{p}.
\end{aligned}
$$
Les hauteurs d’objet et d’image sont $h$ et $h'$, mesurées à partir du même axe. Le grossissement transversal positif $M$ indique une image verticale, et le grossissement négatif indique une image inversée. La norme $|M|$ est le rapport des tailles.

:::dimostrazione
Pour une lentille convergente et une image réelle, le rayon à travers le centre optique forme deux triangles similaires avec des bases $p$ et $q$. Leurs hauteurs signées donnent donc $M=-\dfrac{q}{p}$. Le rayon qui entre parallèlement à l’axe commence à la hauteur $h$ sur la lentille et passe par le point focal à la distance $f$. À la distance $q$, sa hauteur est $h'=h\left(1-\dfrac{q}{f}\right)$. L’équation des deux expressions pour $M$ et la division par $q$ donne
$$
-\frac{1}{p}=\frac{1}{q}-\frac{1}{f}.
$$
L’équation de distance signée s’applique également lorsque l’intersection est formée par des extensions en arrière.
:::
::::

:::esempio{titolo="Une image capturée sur un écran"}
Avec $f=10\,\mathrm{cm}$ et $p=30\,\mathrm{cm}$, nous obtenons
$$
q=\frac{10\cdot30}{30-10}\,\mathrm{cm}=15\,\mathrm{cm},
\qquad
M=-\frac{15}{30}=-0.50.
$$
L’écran appartient à $15\,\mathrm{cm}$ sur le côté de sortie. L’image est inversée et sa hauteur absolue est la moitié de la hauteur de l’objet.

::grafico{assi=0 uguale=1 linee="-6.8,0 4.3,0;0,-2 0,2.1" unicolore=1 vettori="-6,0,-6,1.5;3,0,3,-0.75;-6,1.5,0,1.5;0,1.5,3,-0.75;-6,1.5,0,0;0,0,3,-0.75" punti="-2,0,pieno,F₁;2,0,pieno,F₂" etichette="-5.6,2,objet;3.15,0.5,écran" xmin=-7.3 xmax=4.6 ymin=-2.2 ymax=2.6 titolo="Les deux rayons commencent en haut de l’objet et se rencontrent en dessous de l’axe. L’objet est à $3f$ et l’image à $\dfrac{3}{2}f$."}
:::

:::osservazione{titolo="Position et taille de l’image"}
Dans une lentille convergente, $p>f$ donne $q>0$. Quand $p=2f$, nous obtenons $q=2f$ et $M=-1$. Pour $f<p<2f$ l’image réelle est agrandie, et pour $p>2f$ elle est réduite. À mesure que l’objet approche de l’extérieur, le dénominateur $p-f$ diminue à zéro et $q$ augmente. A $p=f$, les rayons émergent parallèles et l’image est à l’infini.

::grafico{f="10*x/(x-10)" xmin=0 xmax=50 ymin=0 ymax=50 nomi="p,q (cm)" asintoti="x=10;y=10" punti="20,20,pieno;30,15,pieno" titolo="Distance d’image en fonction de la distance objet pour $f=10\,\mathrm{cm}$. En $p=20\,\mathrm{cm}$ nous avons $q=20\,\mathrm{cm}$. Comme $p\to\infty$ la distance $q$ tend vers $f$."}

Pour $0<p<f$, l’équation donne $q<0$ et $M>1$. Avec $p=5.0\,\mathrm{cm}$ et $f=10\,\mathrm{cm}$, nous obtenons $q=-10\,\mathrm{cm}$ et $M=+2.0$. Pour une lentille divergente, nous pouvons écrire $f=-|f|$, donc $q=-\dfrac{|f|p}{p+|f|}$ et $M=\dfrac{|f|}{p+|f|}$. L’image d’un objet réel est toujours virtuelle, verticale et réduite, avec $|q|<|f|$.
:::

:::esempio{titolo="Lentilles divergentes"}
Une lentille divergente avec $f=-3.0\,\mathrm{cm}$ et un objet $1.2\,\mathrm{cm}$ haut à $p=6.0\,\mathrm{cm}$ donnent
$$
q=\frac{(-3.0)\cdot6.0}{6.0-(-3.0)}\,\mathrm{cm}=-2.0\,\mathrm{cm},
\qquad
M=-\frac{-2.0}{6.0}=+\frac{1}{3}.
$$
L’image est virtuelle, droite et haute $0.40\,\mathrm{cm}$. Il est du côté objet, entre la lentille et le point focal $F$. Le rayon parallèle à l’axe émerge de façon divergente et son extension passe par $F$.

::grafico{assi=0 uguale=1 linee="-6.8,0 4,0;0,-2 0,2" unicolore=1 vettori="-6,0,-6,1.2;-6,1.2,0,1.2;0,1.2,3,2.4;-6,1.2,3,-0.6" segmenti="0,1.2,-3,0;-2,0,-2,0.4" punti="-3,0,pieno,F;3,0,pieno,F′;-2,0.4,vuoto" etichette="-5.6,1.7,objet;-3.6,-0.5,image virtuelle" xmin=-7.2 xmax=4.3 ymin=-1.4 ymax=2.8 titolo="Le rayon parallèle à l’axe diverge et son extension en tirets passe par $F$. Le rayon central n’est pas dévié. Les extensions se rencontrent à l’image virtuelle."}
:::

:::esempio{titolo="Deux positions de lentille"}
Un objet et un écran sont séparés par $D=80\,\mathrm{cm}$. Une lentille convergente avec $f=15\,\mathrm{cm}$ forme l’image sur l’écran lorsque $p+q=D$. Substituer $q=\dfrac{fp}{p-f}$ et multiplier par $p-f$.
$$
\begin{aligned}
p+\frac{fp}{p-f}&=D\\[6pt]
p^2-Dp+Df&=0\\[6pt]
p&=\frac{D\pm\sqrt{D^2-4Df}}{2}
 =\frac{80\pm\sqrt{6400-4800}}{2}\,\mathrm{cm}
 =\frac{80\pm40}{2}\,\mathrm{cm}.
\end{aligned}
$$
Les solutions sont $p=60\,\mathrm{cm}$ avec $q=20\,\mathrm{cm}$ et $M=-\dfrac{1}{3}$, ou $p=20\,\mathrm{cm}$ avec $q=60\,\mathrm{cm}$ et $M=-3$. Il y a donc deux positions de lentille, l’une avec une image réduite et l’autre avec une image agrandie. La discriminante $D^2-4Df$ est non négative uniquement pour $D\ge4f$, de sorte que la distance minimale entre l’objet et l’écran est $4f=60\,\mathrm{cm}$.
:::

:::attenzione
Le signe de $M$ et sa norme ont des significations distinctes. Le signe indique si l’image est verticale ou inversée, la norme indique par quel facteur la taille change. Avec $M=-3$ l’image est inversée et trois fois plus grande, avec $M=+\dfrac{1}{3}$ elle est verticale et trois fois plus petite. Une valeur négative n’indique donc pas une image réduite.
:::

## Miroirs sphériques

::::teorema{#specchi titolo="Miroirs concaves et convexes"}
Pour un miroir sphérique paraxial, la longueur focale est la moitié du rayon de courbure $R$. Avec cette convention, $f>0$ pour un miroir concave et $f<0$ pour un miroir convexe. Pour un objet réel devant le miroir, $p>0$. La distance $q$ est positive pour une image réelle devant le miroir et négative pour une image virtuelle derrière elle.
$$
|f|=\frac{R}{2},\qquad
\frac{1}{f}=\frac{1}{p}+\frac{1}{q},\qquad
M=-\frac{q}{p}.
$$
Un $q$ positif identifie le côté où les rayons sortants se déplacent. Pour un miroir, c’est le côté devant la surface, puisque la lumière est réfléchie. Pour une lentille, c’est le côté au-delà de la lentille, puisque la lumière est transmise.

:::dimostrazione
Considérer un miroir concave avec le sommet $V$ et le centre de courbure $C$, avec $R=\overline{VC}$, et un objet $O$ sur l’axe avec $p>R$. Un rayon quittant $O$ frappe le miroir à $P$, à une petite hauteur $y$ de l’axe, et le rayon réfléchi rencontre l’axe à $I$. Soit $\alpha$, $\beta$, $\gamma$ soit l’angle que les droites $PO$, $PC$, $PI$ font avec l’axe et $\theta$ l’angle d’incidence, égal à l’angle de réflexion parce que la normale à $P$ est la droite $PC$.

Dans le triangle $OPC$, l’angle $\beta$ est extérieur, donc $\beta=\alpha+\theta$. Dans le triangle $CPI$, l’angle $\gamma$ est extérieur, donc $\gamma=\beta+\theta$. L’élimination de $\theta$ donne $\alpha+\gamma=2\beta$.

Pour les rayons proches de l’axe, les angles sont petits, de sorte que $\alpha\simeq\dfrac{y}{p}$, $\beta\simeq\dfrac{y}{R}$ et $\gamma\simeq\dfrac{y}{q}$. Substituer et diviser par $y$ donne
$$
\frac{1}{p}+\frac{1}{q}=\frac{2}{R}.
$$
Pour les très grands $p$ les rayons incidents sont parallèles à l’axe et $q=\dfrac{R}{2}$. Cette distance est la longueur focale, donc $f=\dfrac{R}{2}$ et $\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{q}$. Les cas avec $p<R$ sont traités de la même manière, avec des distances signées.

Le rayon qui frappe le sommet trouve la normale le long de l’axe, donc il fait le même angle avec l’axe avant et après réflexion. Si l’objet a une hauteur $h$ et que l’image réelle a une hauteur $h'<0$, les triangles de droite avec les jambes $p$, $h$ et $q$, $-h'$ sont similaires, donc $\dfrac{h'}{h}=-\dfrac{q}{p}$.
:::
::::

:::esempio{titolo="De la surface à l’image"}
Un miroir concave avec $R=40\,\mathrm{cm}$ a une focale de longueur $f=20\,\mathrm{cm}$. Avec $p=60\,\mathrm{cm}$, nous obtenons $q=30\,\mathrm{cm}$ et $M=-0.50$. L’image est donc en face du miroir, inversée et réduite. Pour un miroir convexe du même rayon, $f=-20\,\mathrm{cm}$. Avec le même objet, nous obtenons $q=-15\,\mathrm{cm}$ et $M=+0.25$, donc l’image est derrière le miroir, debout et réduit. Pour un objet réel, un miroir convexe donne toujours une image avec ces propriétés et $|q|<|f|$, et l’image réduite permet de voir une région plus large, comme dans un miroir de recul.

::grafico{assi=0 uguale=1 linee="-1,0 7.4,0" curve="4-4*cos(t),4*sin(t),-0.4,0.4" unicolore=1 vettori="6,0,6,0.8;0,0.8,3,-0.4;6,0.8,0,0;0,0,3,-0.4;3,0,3,-0.4" segmenti="6,0.8,0,0.8" punti="2,0,pieno,F;4,0,pieno,C" etichette="6.2,0.9,objet;3.1,-0.75,image" xmin=-1 xmax=7.6 ymin=-1.2 ymax=1.5 titolo="Miroir concave avec $R=40\,\mathrm{cm}$ et objet à $60\,\mathrm{cm}$ : l’image réelle et inversée forme $30\,\mathrm{cm}$ devant le miroir, entre $F$ et $C$. Les hauteurs sont augmentées par rapport aux distances."}
:::

:::esempio{titolo="Miroir de maquillage"}
Un miroir concave avec $R=60\,\mathrm{cm}$ a $f=30\,\mathrm{cm}$. Une face à $p=10\,\mathrm{cm}$, c’est-à-dire à l’intérieur de la focale, produit
$$
q=\frac{30\cdot10}{10-30}\,\mathrm{cm}=-15\,\mathrm{cm},
\qquad
M=-\frac{-15}{10}=+1.5.
$$
L’image est virtuelle, $15\,\mathrm{cm}$ derrière le miroir, verticale, et agrandie d’un facteur et demi.
:::

## Vergence et instruments d’optique

:::definizione{#diottrie titolo="Vergence d’une lentille"}
La **puissance optique** est la réciproque de la longueur focale en mètres. Il est mesuré en dioptères, désignés par $\mathrm D$, avec un dioptère égal à $1\,\mathrm{m^{-1}}$.
$$
D=\frac{1}{f}.
$$
Une lentille convergente avec $f=25\,\mathrm{cm}=0.25\,\mathrm m$ a une puissance $D=+4.0\,\mathrm D$. Une lentille de divergence avec $f=-0.50\,\mathrm m$ a une puissance $D=-2.0\,\mathrm D$. Pour deux lentilles fines en contact dans le même milieu, les puissances s’ajoutent. La combinaison de ces lentilles a puissance $+2.0\,\mathrm D$ et focale longueur $0.50\,\mathrm m$. Si la somme est zéro, le système est afocal dans le modèle de lentille mince.
:::

:::richiamo{titolo="Relation de conjugaison d’une lentille mince"}
Une lentille mince de longueur focale $f$ forme, pour un objet à distance $p$, une image à distance $q$ telle que $\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{q}$. Si l’objet est virtuel, c’est-à-dire si les rayons incidents convergent vers un point au-delà de l’objectif, nous utilisons $p<0$.
:::

::::teorema{#lenti-a-contatto titolo="Somme des vergences de lentilles accolées"}
Deux lentilles minces en contact, avec des puissances $D_1=\dfrac{1}{f_1}$ et $D_2=\dfrac{1}{f_2}$, sont équivalentes à une lentille mince de puissance
$$
D=D_1+D_2.
$$
Le résultat permet de remplacer une paire de lentilles par une seule lentille et d’ajouter les puissances sans calculer les images intermédiaires. Deux lentilles de $+4.0\,\mathrm D$ et $+1.0\,\mathrm D$ sont équivalentes à une lentille de $+5.0\,\mathrm D$, c’est-à-dire une longueur focale de $0.20\,\mathrm m$.

:::dimostrazione
Le premier objectif forme, pour un objet à distance $p$, une image à distance $q_1$, avec $\dfrac{1}{f_1}=\dfrac{1}{p}+\dfrac{1}{q_1}$. Les lentilles sont minces et en contact, de sorte que les distances par rapport à la première lentille et à la seconde coïncident. L’image de la première lentille agit comme objet pour la seconde, avec $p_2=-q_1$ : si $q_1>0$ les rayons convergent au-delà de la seconde lentille et l’objet est virtuel, si $q_1<0$ l’objet est réel.

Pour la deuxième lentille, $\dfrac{1}{f_2}=\dfrac{1}{p_2}+\dfrac{1}{q}=-\dfrac{1}{q_1}+\dfrac{1}{q}$, où $q$ est la distance d’image finale. Ajouter les deux équations côte à côte, les termes en $q_1$ annuler et
$$
\frac{1}{f_1}+\frac{1}{f_2}=\frac{1}{p}+\frac{1}{q}
$$
demeure. C’est l’équation d’un seul objectif avec $\dfrac{1}{f}=\dfrac{1}{f_1}+\dfrac{1}{f_2}$, c’est-à-dire $D=D_1+D_2$.
:::
::::

:::esempio{titolo="Verres correcteurs"}
La distance entre la lentille et l’œil est négligée. Un œil à vue rapprochée voit clairement jusqu’à $0.50\,\mathrm m$. Les objets éloignés, avec $\dfrac{1}{p}\simeq0$, doivent avoir une image virtuelle à $0.50\,\mathrm m$, donc $q=-0.50\,\mathrm m$ et
$$
D=\frac{1}{p}+\frac{1}{q}\simeq-\frac{1}{0.50\,\mathrm m}=-2.0\,\mathrm D.
$$
Un œil à la vue a son point proche à $1.00\,\mathrm m$ et doit lire à $p=0.25\,\mathrm m$, avec une image virtuelle à $q=-1.00\,\mathrm m$.
$$
D=\frac{1}{0.25\,\mathrm m}-\frac{1}{1.00\,\mathrm m}=+3.0\,\mathrm D.
$$
La lentille pour l’œil à vue rapprochée est divergente et celle pour l’œil à vue rapprochée est convergente.
:::

:::osservazione
Dans une caméra, l’objectif forme une image réelle sur le capteur. Lorsque l’objet est loin, $\dfrac{1}{p}$ est petit et la distance d’image est proche de $f$. Pour se concentrer sur un objet plus proche, un objectif de longueur focale fixe nécessite une distance d’image plus grande. Dans l’œil, la rétine est fixée, donc l’hébergement change la puissance du système optique. Dans une loupe, l’objet est à l’intérieur de la focale et l’image est virtuelle.
:::
