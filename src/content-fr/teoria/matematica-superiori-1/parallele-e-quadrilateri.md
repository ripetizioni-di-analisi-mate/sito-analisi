---
titolo: "Droites parallèles et quadrilatères"
sommario: "Angles formés par deux parallèles et une sécante. Propriétés des parallélogrammes, des rectangles, des losanges, des carrés et des trapèzes. Critères de classification et problèmes portant sur les côtés et les angles."
---

## Droites parallèles coupées par une sécante

:::definizione{#concetti titolo="Reconnaître la position des angles"}
Dans le plan euclidien, c’est-à-dire le plan de la géométrie étudié à l’école, deux droites distinctes sont **parallèle** si elles ne se rencontrent à aucun moment. Pour indiquer que les droites $r$ et $s$ sont parallèles, nous écrivons $r\parallel s$, qui est lu « $r$ est parallèle à $s$ ».

Un **transversale** est une troisième droite qui coupe les deux droites. Le point où le transversal coupe une des deux droites est appelé une intersection. À chaque intersection, quatre angles sont formés, de sorte qu’il y a huit angles en tout.

Les angles sont comparés par paires, un à la première intersection et un à la seconde. Le nom de la paire dépend de la position des deux angles.

- Deux **angles correspondants** ont la même position aux deux intersections. Par exemple, les deux sont au-dessus de leur propre droite et à droite de la transversale.
- Deux **angles intérieurs alternés** se trouvent entre les deux droites et sur les côtés opposés de la transversale.
- Deux **angles intérieurs du même côté** se trouvent entre les deux droites et sur le même côté de la transversale.

La position relative aux droites et la transversale identifie donc la paire.

Dans la figure, les lettres grecques $\alpha$ (alpha) et $\beta$ (bêta) indiquent deux angles. L’angle $\alpha$ est au-dessus de la droite $r$ et à droite de la transversale, et l’angle $\beta$ est au-dessus de la droite $s$ et à droite de la transversale, de sorte que les deux angles sont des angles correspondants. Deux angles avec la même mesure sont appelés **Congruent**. Lorsque $r\parallel s$, les angles $\alpha$ et $\beta$ sont congruents par le théorème sur les parités et les sommes.

::grafico{assi=0 uguale=1 xmin=-2 xmax=5 ymin=-2 ymax=4 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-1,-1 3,3" punti="0,0;2,2" etichette="0.7,0.25,α;2.7,2.25,β;-1.2,0.25,r;-1.2,2.25,s" titolo="Lorsque $r\parallel s$, les angles correspondants $\alpha$ et $\beta$ sont congruents"}
:::

:::esempio{titolo="Une même sécante, deux paires différentes"}
Un angle est **aiguë** s’il mesure moins de $90^\circ$, **droite** s’il mesure $90^\circ$, et **Œufs** s’il mesure plus de $90^\circ$ et moins de $180^\circ$. Dans les deux figures, les droites horizontales sont parallèles et le transversal les rejoint à $A$ et à $B$ avec une pente de $45^\circ$.

La première figure marque l’angle intérieur aigu à $A$, à droite de la transversale, et l’angle intérieur aigu à $B$, à gauche. Les deux angles se trouvent entre les droites et sur les côtés opposés de la transversale, de sorte qu’ils sont alternés des angles intérieurs. Les deux mesures sont $45^\circ$ et sont étiquetées $\alpha$.

Dans la deuxième figure, l’angle à $A$ reste le même. Pour trouver son angle intérieur à la même face, à $B$, nous choisissons le secteur, c’est-à-dire la région du plan entre les deux côtés de l’angle, qui se trouve entre les droites et à droite de la transversale comme l’angle à $A$. Ce secteur est obtus et est étiqueté $\beta$. Sa mesure est $180^\circ-45^\circ=135^\circ$.

::grafico{assi=0 uguale=1 legenda=0 xmin=-1.7 xmax=4.8 ymin=-0.8 ymax=3.1 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-0.7,-0.7 3,3" curve="0.62*cos(t),0.62*sin(t),0,0.7853981634;2+0.62*cos(t),2+0.62*sin(t),3.1415926536,3.9269908170" punti="0,0;2,2" etichette="-0.22,-0.29,A;2.2,2.3,B;0.96,0.45,α;1.2,1.58,α" titolo="Les angles alternes-internes ont la même mesure et se situent de part et d’autre de la sécante"}

::grafico{assi=0 uguale=1 legenda=0 xmin=-1.7 xmax=4.8 ymin=-0.8 ymax=3.1 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-0.7,-0.7 3,3" curve="0.62*cos(t),0.62*sin(t),0,0.7853981634;2+0.62*cos(t),2+0.62*sin(t),3.9269908170,6.2831853072" punti="0,0;2,2" etichette="-0.22,-0.29,A;2.2,2.3,B;0.96,0.45,α;2.41,1.14,β" titolo="Les angles intérieurs du même côté occupent deux secteurs du même côté de la transversale"}
:::

## Propriétés et critères de parallélisme

:::teorema{#regole titolo="Égalités et sommes"}
Deux angles sont **supplémentaire** lorsque leurs mesures s’additionnent à $180^\circ$, comme cela se passe pour $70^\circ$ et $110^\circ$.

Si deux droites parallèles sont coupées par un transversal, alors :

- les angles correspondants sont congruents ;
- les angles intérieurs alternés sont congruents ;
- les angles intérieurs du même côté sont supplémentaires.

Si un angle mesure $64^\circ$, son angle correspondant et son angle intérieur alternatif mesure $64^\circ$. Son angle intérieur du même côté mesure $180^\circ-64^\circ=116^\circ$.

Les autres angles sont trouvés avec deux relations qui tiennent à chaque intersection. Deux **angles opposés par le sommet** ont le même sommet, et les côtés de l’un sont les extensions des côtés de l’autre ; deux angles opposés par le sommet sont congruents. Deux **angles adjacents** ont un côté en commun et les deux autres sur la même droite, sur les côtés opposés du sommet. Ensemble, ils forment un **angle plat**, c’est-à-dire un angle de $180^\circ$, de sorte que deux angles adjacents sont supplémentaires. À l’intersection où un angle mesure $64^\circ$, l’angle vertical mesure $64^\circ$ et les deux angles adjacents mesure $116^\circ$.

La **réciproque** est également maintenu, et il est utilisé pour prouver que deux droites sont parallèles à partir des angles. Deux droites coupées par un transversal sont parallèles si l’une de ces conditions est remplie :

- deux angles correspondants sont congruents ;
- deux angles intérieurs alternés sont congruents ;
- deux angles intérieurs du même côté s’additionnent jusqu’à $180^\circ$.

L’égalité ou la somme implique l’une des trois paires énumérées.

Par exemple, deux angles intérieurs du même côté mesurent $(3x+10)^\circ$ et $(2x+20)^\circ$, où $x$ est un nombre à trouver. Les droites sont parallèles lorsque les deux mesures s’additionnent à $180$ :
$$
\begin{aligned}
(3x+10)+(2x+20)&=180\\[6pt]
5x+30&=180\\[6pt]
5x&=150\\[6pt]
x&=30.
\end{aligned}
$$
Dans la deuxième étape, les termes avec $x$ sont ajoutés ensemble et les nombres sont ajoutés ensemble, dans la troisième $30$ est soustrait des deux côtés du signe égal, et dans la quatrième les deux membres sont divisés par $5$. Avec $x=30$ les angles mesurent $3\cdot30+10=100^\circ$ et $2\cdot30+20=80^\circ$, et en effet $100^\circ+80^\circ=180^\circ$.
:::

:::dimostrazione{titolo="Pourquoi les droites parallèles donnent-elles des angles égaux ?"}
Soient $A$ et $B$ soient les intersections d’un transversal avec deux droites parallèles. Une **translation** est un mouvement dans lequel tous les points se déplacent dans la même direction, de la même manière le long de celle-ci, et de la même longueur. La flèche qui décrit le mouvement est appelée vecteur de translation. Considérer la translation qui prend $A$ à $B$.

Une translation prend chaque droite à une droite parallèle. La première droite passe par $A$, donc elle est prise à la droite parallèle par $B$, c’est-à-dire à la deuxième droite. Le vecteur de translation se trouve le long de la transversale, de sorte que la transversale est prise à elle-même.

Les deux côtés d’un angle à $A$ finissent donc dans la même position à $B$, et l’angle obtenu est l’angle correspondant de l’angle de départ. Une translation préserve les mesures d’angle, de sorte que les deux angles correspondants sont congruents.
:::

:::dimostrazione{titolo="Du critère des angles correspondants aux deux autres critères"}
L’essai de l’angle correspondant est prouvé en premier. Deux droites sont coupées par une transversale à $A$ et à $B$, et un angle à $A$ est conforme à son angle correspondant à $B$. Par le point $B$, il y a exactement une droite parallèle à la droite à travers $A$. Par la propriété directe, les formes parallèles à $B$ un angle correspondant à l’angle donné à $A$. La deuxième droite forme également à $B$ un angle de cette mesure dans le même secteur. Un **Rayon** est l’une des deux parties dans lesquelles un point divise une droite. Les rayons qui lient les deux angles commencent à $B$, se trouvent du même côté de la transversale, et forment le même angle avec elle, donc ils coïncident. Les deux droites passant par $B$ sont alors la même droite, et la deuxième droite est parallèle à la première.

Les deux autres essais sont réduits à l’essai correspondant à l’angle. Fixer un angle intérieur à $A$. À $B$, son angle intérieur alternatif est vertical à son angle correspondant, donc il a la même mesure que l’angle correspondant. Si les deux angles intérieurs alternés sont congruents, les deux angles correspondants sont congruents aussi, et l’essai correspondant-angle s’applique.

Enfin, considérez deux angles intérieurs du même côté qui s’additionnent jusqu’à $180^\circ$. À $B$, l’angle intérieur du même côté est remplacé par l’angle adjacent qui se trouve entre les deux droites, de l’autre côté de la transversale. L’angle à $A$ et cet angle adjacent sont tous deux supplémentaires à l’angle intérieur du même côté, de sorte qu’ils ont la même mesure. Ils sont des angles intérieurs alternés, donc le test vient de s’appliquer.
:::

:::attenzione{titolo="Les mesures d’égalité ne permettent pas à elles seules d’identifier le type de couple."}
Deux angles opposés par le sommet sont congruents à chaque intersection, quelle que soit la direction de la deuxième droite. Leur égalité ne comporte qu’une seule intersection.

Dans la figure, une droite horizontale passe par $A$ et une droite inclinée traverse $B$. Tous deux rencontrent une transversale verticale. Les deux angles droit marqués à $A$ sont des angles opposés par le sommet et sont égaux. La droite passant par $B$ est inclinée et la droite passant par $A$ est horizontale, de sorte que les deux droites ne sont pas parallèles.

::grafico{assi=0 uguale=1 xmin=-2.5 xmax=3.5 ymin=-1.2 ymax=3.7 linee="-2.3,0 3.3,0;-2.2,1.4 3.2,3.2;0,-0.9 0,3.4;0,0.24 0.24,0.24 0.24,0;-0.24,0 -0.24,-0.24 0,-0.24" punti="0,0;0,2.1333333333" etichette="-0.45,0.35,A;0.35,2.17,B" titolo="Les angles marqués à A sont des angles opposés par le sommet. Les deux droites ont des directions différentes"}
:::

## Classification des quadrilatères

:::definizione{#metodo titolo="Propriétés générales et familles"}
Un **quadrilatère** est un polygone à quatre côtés et quatre sommets. Le quadrilatère $ABCD$ a des sommets $A$, $B$, $C$, $D$ et les côtés $AB$, $BC$, $CD$, $DA$. Deux côtés sont **consécutive** s’ils partagent un sommet, comme $AB$ et $BC$, et **opposé** s’ils ne le font pas, comme $AB$ et $CD$. Les angles de $A$ et de $B$, les sommets du même côté, sont consécutifs ; les angles de $A$ et de $C$ sont opposés. Une **diagonale** est un segment qui rejoint deux sommets opposés. $ABCD$ a deux diagonales, $AC$ et $BD$.

Un quadrilatère est **convexe** lorsque tous ses angles intérieurs mesurent moins de $180^\circ$ ; dans ce cas, les deux diagonales se trouvent à l’intérieur de la forme. Le présent chapitre porte sur les quadrilatères convexes. Une diagonale divise le quadrilatère en deux triangles et les angles intérieurs d’un triangle s’additionnent jusqu’à $180^\circ$, de sorte que les angles intérieurs d’un quadrilatère s’additionnent jusqu’à $360^\circ$.

Deux segments sont congruents lorsqu’ils ont la même longueur.

| Famille | Définition des biens |
|---|---|
| Parallélogramme | A deux paires de côtés parallèles opposés |
| Rectangle | Est un parallélogramme avec quatre angles droit |
| Losange | Est un parallélogramme avec quatre côtés congruents |
| Carré | Est un parallélogramme avec quatre angles droit et quatre côtés congruents |
| Trapèze, sous la convention utilisée ici | A exactement une paire de côtés parallèles opposés |

Un carré a quatre angles droits, donc c’est aussi un rectangle. Ses quatre côtés sont de même longueur, c’est donc aussi un losange. C’est aussi un parallélogramme. Un rectangle avec les côtés $3$ et $2$ répond à la définition d’un rectangle et a deux longueurs latérales différentes, c’est donc un rectangle qui n’est pas un carré.

Certains manuels appellent un trapèze tout quadrilatère avec **au moins** une paire de côtés parallèles. Avec cette définition, les parallélogrammes sont aussi des trapèzes. Ici, la convention est exactement une paire.
:::

:::dimostrazione{titolo="La diagonale compte exactement chaque angle une fois"}
Dans le quadrilatère convexe $ABCD$, la diagonale $AC$ se trouve à l’intérieur de la forme et la divise en triangles $ABC$ et $ACD$. La diagonale divise l’angle à $A$ et l’angle à $C$ en deux parties. Les angles à $B$ et à $D$ restent entiers, chacun dans un triangle. La somme des angles des deux triangles est donc égale à la somme des quatre angles du quadrilatère, et elle est
$$
180^\circ+180^\circ=360^\circ.
$$
Par exemple, si trois angles mesurent $80^\circ$, $95^\circ$ et $110^\circ$, leur somme est $285^\circ$ et le quatrième angle mesure $360^\circ-285^\circ=75^\circ$.
:::

## Propriétés des parallélogrammes

:::teorema{#esempi titolo="Côtés, angles et diagonales"}
Dans un parallélogramme :

- les côtés opposés sont congruents ;
- les angles opposés sont congruents ;
- les angles consécutifs sont supplémentaires ;
- les diagonales **se bisentent les uns les autres**, c’est-à-dire que chacune divise l’autre en deux parties égales.

La **Moyenne** d’un segment est le point qui le divise en deux parties égales, de sorte que les diagonales se coupent à leur point médian.

Si $ABCD$ est un parallélogramme et que les diagonales se rencontrent à $O$, alors
$$
AB=CD,\quad BC=AD,\quad AO=OC,\quad BO=OD.
$$
L’égalité $AO=OC$ implique les deux moitiés de la diagonale $AC$, et l’égalité $BO=OD$ les deux moitiés de la diagonale $BD$. Dans le parallélogramme de la figure, les diagonales ont des longueurs différentes et se rencontrent sous un angle autre que $90^\circ$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=6.5 ymin=-1 ymax=3.5 linee="0,0 4,0 5.5,2.5 1.5,2.5 0,0" segmenti="0,0,5.5,2.5;4,0,1.5,2.5" punti="0,0;4,0;5.5,2.5,pieno,C;1.5,2.5,pieno,D;2.75,1.25" etichette="-0.2,-0.35,A;4.2,-0.35,B;2.75,1.7,O" titolo="Les diagonales d’un parallélogramme se coupent en leur milieu"}

L’égalité des côtés opposés est prouvée par le dessin de la diagonale $AC$, qui divise le parallélogramme en triangles $ABC$ et $CDA$. Le symbole $\angle BAC$ indique l’angle avec le sommet $A$ et les côtés à travers $B$ et $C$ ; la lettre médiane est toujours le sommet.

- Les droites $AB$ et $CD$ sont parallèles et $AC$ est un transversal, de sorte que les angles intérieurs alternatifs $\angle BAC$ et $\angle DCA$ sont congruents.
- Les droites $BC$ et $AD$ sont parallèles et $AC$ est un transversal, de sorte que les angles intérieurs alternatifs $\angle BCA$ et $\angle DAC$ sont congruents.
- Le côté $AC$ est partagé par les deux triangles.

Le critère de congruence ASA (angle, côté, angle) indique que deux triangles sont congruents, c’est-à-dire qu’ils peuvent être placés exactement l’un sur l’autre, s’ils ont un côté congruent et les deux angles dont les sommets sont les points d’arrêt de ce côté. Les triangles $ABC$ et $CDA$ sont donc égaux d’après le critère angle-côté-angle. Dans deux triangles congruents, les côtés qui correspondent ont la même longueur, donc $AB=CD$ et $BC=AD$.
:::

:::dimostrazione{titolo="Des côtés parallèles à un milieu commun"}
Les diagonales se rencontrent à $O$, et les triangles $ABO$ et $CDO$ sont comparés. Les droites $AB$ et $CD$ sont parallèles. Diagonal $AC$ est un transversal, de sorte que les angles intérieurs alternés $\angle BAO$ et $\angle DCO$ sont congruents. Diagonal $BD$ est aussi un transversal, de sorte que les angles intérieurs alternés $\angle ABO$ et $\angle CDO$ sont congruents.

Le côté $AB$ est inclus entre les deux angles du premier triangle, le côté $CD$ entre les deux angles du second et $AB=CD$, comme suit de la congruence des deux triangles construits sur la diagonale $AC$. Par ASA, les triangles $ABO$ et $CDO$ sont alors congruents, avec $A$ correspondant à $C$ et $B$ correspondant à $D$. Les côtés correspondants sont congruents, donc $AO=CO$ et $BO=DO$.
:::

:::esempio{titolo="Récupération des quatre angles"}
En parallélogramme $ABCD$, l’angle à $A$ mesure $58^\circ$, c’est-à-dire $\angle A=58^\circ$.

Les droites $AD$ et $BC$ sont parallèles et la droite $AB$ est transversale. Les angles consécutifs à $A$ et à $B$ se situent entre les deux droites parallèles et sur le même côté de $AB$, de sorte qu’ils sont des angles intérieurs à côté identique et sont supplémentaires :
$$
\angle B=180^\circ-58^\circ=122^\circ.
$$
Le même raisonnement est répété avec $BC$ transversal des droites parallèles $AB$ et $CD$, puis avec $CD$ transversal des droites parallèles $BC$ et $AD$ :
$$
\angle C=180^\circ-122^\circ=58^\circ,\qquad \angle D=180^\circ-58^\circ=122^\circ.
$$
Les angles opposés à $A$ et à $C$ sont tous deux supplémentaires à l’angle à $B$, et pour cette raison ils sont congruents.
:::

## Reconnaissance d’un parallélogramme

:::teorema{#problemi titolo="Conditions suffisantes"}
Une condition est **suffisante** lorsque, si elle est satisfaite, la conclusion est garantie. Un quadrilatère convexe est un parallélogramme s’il satisfait à l’une des conditions suivantes.

- Les deux paires de côtés opposés sont concordantes.
- Une paire de côtés opposés est à la fois parallèle et congruent.
- Les diagonales se croisent.

Le dernier critère est prouvé ici. Les diagonales se rencontrent à $O$ et par hypothèse $AO=OC$ et $BO=OD$. Le critère de congruence SAS (face, angle, côté) indique que deux triangles sont congruents s’ils ont deux côtés congruents et l’angle compris entre eux. Dans les triangles $AOB$ et $COD$ :

- $AO=CO$ et $BO=DO$ par hypothèse ;
- les angles $\angle AOB$ et $\angle COD$, compris entre ces côtés, sont des angles opposés par le sommet et donc congruents.

Les deux triangles sont égaux d’après le critère côté-angle-côté. Les angles qui correspondent sont congruents, donc $\angle OAB=\angle OCD$. Ces deux angles sont des angles intérieurs alternés pour les droites $AB$ et $CD$ coupées par $AC$ transversal. Par l’inverse, $AB\parallel CD$. La répétition du raisonnement des triangles $AOD$ et $COB$ donne $AD\parallel BC$. Les deux paires de côtés opposés sont parallèles, de sorte que le quadrilatère est un parallélogramme.

Si les diagonales se rencontrent à $O$ avec $AO=OC=4\,\mathrm{cm}$ et $BO=OD=6\,\mathrm{cm}$, le quadrilatère est donc un parallélogramme. Ces données seules ne garantissent ni les angles droits ni quatre côtés égaux.
:::

:::dimostrazione{titolo="Une paire de côtés opposés à la fois parallèles et congruents"}
Par hypothèse $AB\parallel CD$ et $AB=CD$. Diagonal $AC$ est dessiné et les triangles $BAC$ et $DCA$ sont comparés.

- Le côté $AC$ est partagé.
- Les côtés $AB$ et $CD$ sont congruents par hypothèse.
- Les angles $\angle BAC$ et $\angle DCA$ sont des angles intérieurs alternés pour les droites parallèles $AB$ et $CD$ coupées par $AC$, de sorte qu’ils sont congruents. Chacun d’eux est inclus entre les côtés énumérés.

Les deux triangles sont égaux d’après le critère côté-angle-côté. Donc $\angle BCA=\angle DAC$. Ces deux angles sont des angles intérieurs alternés pour les droites $BC$ et $AD$ coupées par $AC$. Par l’inverse, $BC\parallel AD$ aussi, donc le quadrilatère est un parallélogramme.
:::

:::osservazione
Le premier critère est prouvé avec le critère de congruence SSS (face, côté, côté), qui indique que deux triangles avec leurs trois côtés congruent dans l’ordre sont congruents. Si les deux paires de côtés opposés sont congruents, les triangles $ABC$ et $CDA$ construits sur la diagonale $AC$ ont trois paires de côtés congruents, donc ils sont congruents par SSS. Cela donne les égalités $\angle BAC=\angle DCA$ et $\angle BCA=\angle DAC$. L’essai d’angle intérieur alternatif, appliqué deux fois, donne $AB\parallel CD$ et $BC\parallel AD$.

Deux paires d’angles opposés congruents suffisent également. Dans ce cas, $\angle A=\angle C$ et $\angle B=\angle D$, et les quatre angles s’additionnent à $360^\circ$. Par conséquent
$$
2(\angle A+\angle B)=360^\circ,\qquad \angle A+\angle B=180^\circ.
$$
Les angles consécutifs aux $A$ et aux $B$ sont des angles intérieurs du même côté pour les droites $AD$ et $BC$ coupées par $AB$ et sont supplémentaires, donc $AD\parallel BC$. De la même manière que $\angle B+\angle C=180^\circ$ donne $AB\parallel CD$.
:::

## Rectangles, losanges et carrés

:::teorema{#casi-particolari titolo="Propriétés supplémentaires des diagonales"}
Les rectangles, les losange et les carrés sont des parallélogrammes, de sorte que leurs diagonales se biscendent. Deux droites sont **perpendiculaire** lorsqu’elles se rencontrent formant quatre angles droits. Chaque famille a une propriété de plus.

- Dans un rectangle, les diagonales sont congruentes et se bisent.
- Dans un losange, les diagonales sont perpendiculaires, bisectent les unes aux autres et bisectent les angles aux sommets. Le **orientable bissectrice** d’un angle est le rayon qui le divise en deux angles congruents, de sorte que chaque diagonale du losange est le bissectrice d’angle des angles aux deux sommets qu’il joint. Si un angle du losange mesure $70^\circ$, la diagonale à partir de ce sommet le divise en deux angles de $35^\circ$.
- Dans un carré, les diagonales sont congruentes et perpendiculaires, et elles se biscendent.

Sur la figure, à gauche, il y a un rectangle avec les côtés $3$ et $2$. Ses diagonales sont congruentes et se rencontrent sous un angle autre que $90^\circ$, comme dans chaque rectangle qui n’est pas un carré. Dans un losange qui n’est pas un carré, les diagonales ont des longueurs différentes. Sur la droite il y a un carré avec un sommet en haut. Ses diagonales, une horizontale et une verticale, mesurent toutes deux $3$.

Les mêmes propriétés sont utilisées pour reconnaître les formes. Si un quadrilatère est déjà connu comme étant un parallélogramme :

- des diagonales de même longueur garantissent qu’il s’agit d’un rectangle,
- des diagonales perpendiculaires garantissent qu’il s’agit d’un losange.

Les deux critères exigent que le quadrilatère soit un parallélogramme.

::grafico{assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=4 linee="0,0 3,0 3,2 0,2 0,0;4,1.5 5.5,3 7,1.5 5.5,0 4,1.5" segmenti="0,0,3,2;3,0,0,2;4,1.5,7,1.5;5.5,0,5.5,3" titolo="Le rectangle a des diagonales congruentes. Le carré à droite a aussi des diagonales perpendiculaires"}
:::

:::dimostrazione{titolo="Ce que la condition diagonale ajoute"}
Le premier critère est prouvé en premier lieu. Dans un parallélogramme $ABCD$ avec $AC=BD$, les triangles $ABC$ et $DCB$ sont comparés.

- Le côté $BC$ est partagé.
- Les côtés $AB$ et $DC$ sont congruents, car ils sont opposés aux côtés d’un parallélogramme.
- Les côtés $AC$ et $DB$ sont les diagonales, congruents par hypothèse.

D’après le critère côté-côté-côté, les deux triangles sont égaux, donc $\angle ABC=\angle DCB$. Ces deux angles sont consécutifs dans le parallélogramme, donc ils sont également supplémentaires. Deux angles égaux dont la somme vaut $180^\circ$ mesurent chacun $90^\circ$. Les angles opposés d’un parallélogramme sont congruents, de sorte que les quatre angles sont des angles droits et la forme est un rectangle.

Le deuxième critère est prouvé suivant. Le symbole $\perp$ est « perpendiculaire à ». Dans un parallélogramme $ABCD$ avec $AC\perp BD$, laissez $O$ être le point où les diagonales se rencontrent, et comparez les triangles $AOB$ et $COB$.

- Le côté $OB$ est partagé.
- $AO=CO$, car les diagonales d’un parallélogramme se bisectent.
- Les angles de $O$, compris entre ces côtés, sont des angles droits.

Par SAS les deux triangles sont congruents, donc $AB=CB$. Les faces opposées d’un parallélogramme sont congruentes, c’est-à-dire $AB=CD$ et $CB=AD$. Les quatre côtés ont alors la même longueur et la forme est un losange.
:::

:::esempio{titolo="Un losange dont les diagonales ont des longueurs différentes"}
Dans la figure, la diagonale horizontale $AC$ mesure $6$ et la diagonale verticale $BD$ mesure $4$. Les diagonales sont perpendiculaires et se rencontrent à $O$, le point médian des deux, donc $AO=OC=3$ et $BO=OD=2$.

Les quatre moitiés forment des triangles $AOB$, $BOC$, $COD$ et $DOA$. Chacun a un angle droit à $O$ compris entre un côté de longueur $3$ et un côté de longueur $2$, de sorte que les quatre triangles sont congruents par SAS. Leurs troisièmes côtés $AB$, $BC$, $CD$ et $DA$ ont la même longueur, de sorte que la forme est un losange. Un rectangle a des diagonales congruentes, alors qu’ici, ils mesurent $6$ et $4$. La figure est donc un losange qui n’est pas un rectangle.

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-2.65 ymax=2.75 linee="-3,0 0,2 3,0 0,-2 -3,0;0.24,0 0.24,0.24 0,0.24" segmenti="-3,0,3,0;0,-2,0,2" etichette="-3.25,0.27,A;0,2.31,B;3.25,0.27,C;0,-2.31,D;0.29,-0.29,O" titolo="Des diagonales perpendiculaires de même milieu O caractérisent un losange"}
:::

## Trapèzes et problèmes de mesure<span id="trapézoïdes-et-problèmes-de-mesure"></span>

:::definizione{#applicazioni titolo="Bases, hauteur et périmètre"}
Les côtés parallèles d’un trapèze sont appelés **bases**. La plus longue est la base plus longue et la plus courte la base plus courte. Les deux autres côtés, qui ne sont pas parallèles, sont appelés **cathètes**. L’**hauteur** est la distance entre les droites contenant les bases, mesurée le long d’une droite perpendiculaire aux bases. Dans un **isoscèles trapèze**, les côtés non parallèles ont la même longueur. Dans un trapèze isocèle, les deux angles adjacents à la même base, c’est-à-dire ceux dont les sommets sont les paramètres de cette base, sont congruents.

Dans le trapèze $ABCD$ de la figure, la base plus longue est $AB=6$ et la base plus courte est $DC=3$. Le segment $DH$, perpendiculaire à $AB$, mesure $3$ et est la hauteur du trapèze. Les côtés de l’angle droit sont $AD$ et $BC$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=4 linee="0,0 6,0 4,3 1,3 0,0;1,0.25 1.25,0.25 1.25,0" segmenti="1,3,1,0" punti="0,0;6,0,pieno,B;4,3,pieno,C;1,3,pieno,D;1,0" etichette="-0.2,-0.35,A;1,-0.35,H" titolo="Les bases $AB$ et $DC$ sont parallèles. $DH$ est la hauteur perpendiculaire à $AB$"}

Le **périmètre** d’un polygone est la somme des longueurs de ses côtés. Dans un parallélogramme avec des côtés consécutifs $a$ et $b$ chaque longueur apparaît deux fois, parce que les côtés opposés sont congruents. Le périmètre est donc $P=2(a+b)$. La somme $a+b$ est la moitié du périmètre et est appelée **semi-périmètre**. Si $P=34\,\mathrm{cm}$ et $a=7\,\mathrm{cm}$, le semi-périmètre est $\dfrac{34}{2}=17\,\mathrm{cm}$ et l’autre côté mesure
$$
b=\frac{34}{2}-7=17-7=10\,\mathrm{cm}.
$$
Les quatre côtés d’un losange ont la même longueur. Son périmètre est donc égal à quatre fois la longueur d’un côté. Dans un losange de périmètre $28\,\mathrm{cm}$, chaque côté mesure $\dfrac{28}{4}=7\,\mathrm{cm}$.

Dans un quadrilatère avec trois angles de $80^\circ$, $95^\circ$ et $105^\circ$, le quatrième se trouve en soustrayant les trois mesures de $360^\circ$ :
$$
360^\circ-80^\circ-95^\circ-105^\circ=80^\circ.
$$
:::

:::osservazione{titolo="Longueur latérale et hauteur perpendiculaire"}
L’**aire** d’une forme est la mesure de sa surface. Pour un parallélogramme avec base $b$ et hauteur $h$, la surface est $A=bh$. La base est l’un des côtés, et la hauteur est la distance, mesurée le long d’une perpendiculaire, entre la droite contenant la base et la droite contenant le côté opposé.

La formule est prouvée en enveloppant le parallélogramme dans un rectangle de hauteur $h$. Le côté supérieur du parallélogramme est déplacé horizontalement par une longueur $u$ par rapport au côté inférieur, de sorte que le rectangle a la base $b+u$ et la surface $(b+u)h$. Entre le rectangle et le parallélogramme, il y a deux triangles de droite, un de chaque côté. Un triangle droit a un angle droit, et les deux côtés qui le forment sont appelés **cathètes**. Chaque triangle rectangle a pour côtés de l’angle droit $u$ et $h$ et pour aire $\dfrac{uh}{2}$. En retirant les deux triangles du rectangle, il reste
$$
(b+u)h-2\cdot\frac{uh}{2}=bh+uh-uh=bh.
$$
La longueur $u$ est la longueur **projection** du côté incliné sur la droite contenant la base. Le côté incliné est le plus long du triangle droit avec les côtés de l’angle droit $u$ et $h$, c’est-à-dire son **hypoténuse**. Par le théorème pythagore le carré de l’hypoténuse est égal à la somme des carrés des côtés de l’angle droit. Si le côté incliné mesure $5$ et que sa projection mesure $3$, alors $h^2=5^2-3^2=25-9=16$ et la hauteur mesure $h=4$.

Dans un losange avec des diagonales de longueurs $d_1$ et $d_2$, les diagonales forment quatre triangles de droite avec des côtés de l’angle droit $\dfrac{d_1}{2}$ et $\dfrac{d_2}{2}$. La surface de chaque est la moitié du produit des côtés de l’angle droit. Ajouter les quatre zones donne
$$
A=4\cdot\frac{1}{2}\cdot\frac{d_1}{2}\cdot\frac{d_2}{2}=\frac{d_1d_2}{2}.
$$
Avec des diagonales de $8\,\mathrm{cm}$ et $6\,\mathrm{cm}$, l’aire est $\dfrac{8\cdot6}{2}=24\,\mathrm{cm}^2$. Le côté du losange est l’hypoténuse d’un triangle avec les côtés de l’angle droit $4\,\mathrm{cm}$ et $3\,\mathrm{cm}$, et $4^2+3^2=25=5^2$, de sorte que le côté mesure $5\,\mathrm{cm}$. L’égalité des côtés est utilisée pour trouver le périmètre, qui est ici $4\cdot5=20\,\mathrm{cm}$. Pour la formule de zone, les diagonales perpendiculaires qui se bisectent sont suffisantes.
:::

:::dimostrazione{titolo="Calculer l’aire d’un trapèze en faisant tourner une copie de la figure"}
Soit $B$ la base plus longue, $b$ la base plus courte et $h$ la hauteur d’un trapèze. Une deuxième copie, tournée par $180^\circ$ autour du point médian d’une jambe, est jointe au trapèze. La rotation prend cette côté à elle-même, de sorte que les deux côtés de l’angle droit placées côte à côte coïncident.

Une rotation par $180^\circ$ prend chaque droite vers une droite parallèle. Sur chacun des deux bords horizontaux de la forme combinée, une base de longueur $B$ et une base de longueur $b$ sont donc placées de l’extrémité à l’extrémité. Les deux autres côtés extérieurs sont un côté et son image sous la rotation, donc ils sont parallèles. La forme combinée est donc un parallélogramme avec la base $B+b$ et la hauteur $h$. Sa zone est $(B+b)h$. Le trapèze prend la moitié de cette zone, c’est-à-dire,
$$
A=\frac{(B+b)h}{2}.
$$
Dans la figure, le trapèze ombré a $B=7$, $b=4$ et $h=3$. Le parallélogramme a la base $11$ et l’aire $33$, de sorte que le trapèze a l’aire $\dfrac{33}{2}=16.5$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=13 ymin=-0.8 ymax=3.9 linee="0,0 11,0 12,3 1,3 0,0" segmenti="7,0,5,3;1,0,1,3" poligoni="0,0 7,0 5,3 1,3" etichette="3.6,-0.38,B;9,-0.38,b;3,3.42,b;8.4,3.42,B;0.59,1.45,h" titolo="Le trapèze et son image par rotation forment un parallélogramme"}
:::

:::esempio{titolo="Retrouver la hauteur à partir de l’aire"}
Un trapèze a des bases de $12\,\mathrm{cm}$ et $8\,\mathrm{cm}$ et une aire de $70\,\mathrm{cm}^2$. Dans la formule $A=\dfrac{(B+b)h}{2}$, la hauteur est obtenue en multipliant la surface par $2$ et en divisant par la somme des bases :
$$
h=\frac{2A}{B+b}=\frac{2\cdot70}{12+8}=\frac{140}{20}=7\,\mathrm{cm}.
$$
Dans la formule $h$, la distance perpendiculaire entre les bases est la distance entre les deux. Une côté qui n’est pas perpendiculaire aux bases est plus longue que la hauteur, de sorte que la longueur d’un côté seule ne remplace pas $h$.
:::

## Déterminer ce que l’on peut déduire des données

:::osservazione{#controlli titolo="Une propriété et sa réciproque"}
Chaque rectangle a des diagonales qui se biscendent. Le point médian commun des diagonales, seul, garantit que le quadrilatère est un parallélogramme. Pour conclure qu’il s’agit d’un rectangle, il faut obtenir des renseignements supplémentaires, comme un angle droit ou des diagonales congruentes.

Un carré possède toutes les propriétés d’un losange. Un losange est aussi un carré dès qu’il a un angle droit. Les angles opposés sont congruents et les angles consécutifs sont supplémentaires. Si un angle mesure $90^\circ$, l’angle opposé mesure $90^\circ$ et les deux angles consécutifs mesure $180^\circ-90^\circ=90^\circ$. Un angle droit donne donc les trois autres.
:::

:::attenzione{titolo="Diagonales congruentes dans un trapèze"}
Les diagonales congruentes garantissent un rectangle uniquement dans un parallélogramme. Dans les isocèles trapèzes de la figure, les côtés $AB$ et $CD$ sont parallèles et ont des longueurs différentes, $6$ et $3$. Les triangles $ABC$ et $BAD$ sont comparés.

- Le côté $AB$ est partagé.
- Les côtés de l’angle droit $BC$ et $AD$ sont congruentes.
- Les angles $\angle ABC$ et $\angle BAD$, adjacents à la base plus longue et compris entre les côtés énumérés, sont congruents.

Les deux triangles sont donc congruents par SAS, qui donne $AC=BD$. Le trapèze a des diagonales congruentes et exactement une paire de côtés parallèles, donc ce n’est pas un rectangle.

::grafico{assi=0 uguale=1 xmin=-1 xmax=7 ymin=-0.9 ymax=3.8 linee="0,0 6,0 4.5,3 1.5,3 0,0" segmenti="0,0,4.5,3;6,0,1.5,3" punti="0,0;6,0;4.5,3;1.5,3" etichette="-0.15,-0.35,A;6.15,-0.35,B;4.67,3.35,C;1.33,3.35,D" titolo="Les diagonales d’un trapèze isocèle sont congruentes"}
:::

:::attenzione{titolo="Diagonales perpendiculaires avec un seul point médian"}
Dans le quadrilatère de la figure, les diagonales $AC$ et $BD$ sont perpendiculaires et se rencontrent à $O$. La diagonale horizontale $AC$ coupe $BD$ à son point médian, puisque $BO=OD=3$. Sur la diagonale $AC$, cependant, $AO=4$ et $OC=2$, donc $O$ n’est pas le point médian de $AC$. Dans un parallélogramme, le point de rencontre est le point médian des deux diagonales, de sorte que cette forme n’est pas un parallélogramme.

Ce n’est pas non plus un losange car le théorème de Pythagore donne $AB^2=4^2+3^2=25$ et $BC^2=2^2+3^2=13$. Pour cette raison, les diagonales perpendiculaires suffisent à reconnaître un losange seulement après que la forme a été prouvée comme étant un parallélogramme.

::grafico{assi=0 uguale=1 xmin=-4.8 xmax=2.8 ymin=-3.6 ymax=3.7 linee="-4,0 0,3 2,0 0,-3 -4,0;0.25,0 0.25,0.25 0,0.25" segmenti="-4,0,2,0;0,-3,0,3" etichette="-4.26,0.28,A;0,3.3,B;2.28,0.3,C;0,-3.25,D;0.3,-0.27,O" titolo="O est le point médian de la DB. Les deux segments sur AC ont des longueurs différentes"}
:::
