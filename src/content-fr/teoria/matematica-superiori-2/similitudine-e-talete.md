---
titolo: "Similitude et théorème de Thalès"
sommario: "Utiliser le théorème de Thalès et les critères de similitude des triangles. Repérer les côtés homologues, comparer les longueurs, les périmètres et les aires, puis travailler à l’échelle."
---

## Correspondance entre figures<span id="correspondance-entre-chiffres"></span>

:::definizione{#rapporto titolo="Le facteur d’échelle"}
Deux figures sont **similaire** quand elles ont la même forme et diffèrent au maximum en taille, comme une photographie et son élargissement. Dans les polygones, nous comparons les éléments **correspondant**, c’est-à-dire les angles et les côtés qui occupent la même position dans les deux figures. Deux polygones sont similaires si leurs angles correspondants sont **Congruent**, ce qui signifie qu’ils ont la même taille, et leurs côtés correspondants sont **proportionnelle**, ce qui signifie que le rapport d’un côté de la deuxième figure par rapport au côté correspondant de la première est le même nombre pour chaque paire. Ce numéro est écrit $k$ et est appelé **facteur d’échelle** de la première figure à la seconde. Il est positif, car il est un rapport de deux longueurs.

Si un côté va de $4$ à $10$, le facteur d’échelle est $k=\dfrac{10}{4}=\dfrac52$. Un autre côté de la mesure $6$ devient alors $6\cdot\dfrac52=15$. Pour revenir de la deuxième figure à la première, nous utilisons le rapport réciproque $\dfrac25$, et en effet $10\cdot\dfrac25=4$.

Avec $k>1$ la deuxième figure est un **élargissement** du premier, et avec $k<1$, c’est un **réduction**. Avec $k=1$ les côtés correspondants sont égaux, de sorte que les deux figures similaires sont congruentes, c’est-à-dire, elles peuvent être placées exactement les unes sur les autres.
:::

:::esempio{titolo="Les angles homologues seuls ou les côtés homologues seuls"}
Le premier rectangle a des côtés $2$ et $3$, et le second a des côtés $2$ et $4$. Tous les angles sont droits, de sorte que les angles correspondants sont congruents. Le côté plus court va de $2$ à $2$, avec le rapport $\dfrac22=1$, tandis que le côté plus long va de $3$ à $4$, avec le rapport $\dfrac43$. Les deux rapports sont différents, il n’y a donc pas de facteur unique qui convertit le premier rectangle en seconde, et les rectangles ne sont pas semblables.

À l’inverse, un carré et un losange (un quadrilatère avec quatre côtés égaux) avec un angle $60^\circ$, dont les côtés ont la même longueur, ont tous les rapports latéraux égaux à $1$. Leurs angles sont cependant différents, $90^\circ$ dans le carré et $60^\circ$ et $120^\circ$ dans le losange, de sorte que ces deux figures ne sont pas similaires non plus. Pour les polygones ayant plus de trois côtés, les deux conditions de la définition sont donc vérifiées.

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=9.6 ymin=-0.65 ymax=2.75 linee="0,0 3,0 3,2 0,2 0,0;5,0 9,0 9,2 5,2 5,0" etichette="1.5,-0.32,3;-0.25,1,2;7,-0.32,4;4.75,1,2" titolo="Les rectangles ont les mêmes angles, mais les rapports des côtés diffèrent"}
:::

## Segments proportionnels

:::teorema{#proporzioni titolo="Ordre des termes"}
Un **pourcentage** est une égalité entre deux rapports. Il est écrit $a:b=c:d$, ou $\dfrac ab=\dfrac cd$, et la lecture « $a$ est à $b$ comme $c$ est à $d$ », avec les dénominateurs $b$ et $d$ non nul. Les nombres $a$ et $d$ sont les **extrêmes**, et $b$ et $c$ sont les **signifie**. Multiplier les deux côtés de $\dfrac ab=\dfrac cd$ par $bd$ donne $ad=bc$, donc la proportion est équivalente à l’égalité entre le produit des extrêmes et le produit des moyens. Cette étape est également appelée **multiplication croisée**. Dans les problèmes géométriques, les longueurs sont positives.

Si $\dfrac{x}{6}=\dfrac{4}{3}$, la multiplication croisée donne $3x=6\cdot4=24$, donc $x=\dfrac{24}{3}=8$. Si un rapport est inversé, l’autre est inversé aussi, et en effet $\dfrac6x=\dfrac68=\dfrac34$.

La correspondance fait partie des données de l’énoncé. Le symbole $\sim$ est lu « est similaire à », et $\triangle$ indique un triangle. Dans $\triangle ABC\sim\triangle DEF$, les sommets dans la même position correspondent, c’est-à-dire $A$ et $D$, $B$ et $E$, $C$ et $F$. $AB$ correspond donc à $DE$, $BC$ à $EF$, et $AC$ à $DF$.
:::

:::esempio{titolo="Repérer les côtés homologues grâce à l’ordre des sommets"}
Supposons que $ABC\sim DEF$, avec $AB=4$, $BC=6$, $AC=5$ et $DE=10$. L’ordre des lettres établit que $AB$ et $DE$ sont des côtés correspondants, donc
$$
k=\frac{DE}{AB}=\frac{10}{4}=\frac52.
$$
Les autres côtés du deuxième triangle sont obtenus en multipliant les côtés correspondants du premier par $k$ :
$$
EF=\frac52\cdot6=15,\qquad DF=\frac52\cdot5=\frac{25}{2}.
$$
Dans la direction inverse, du deuxième triangle au premier, tous les rapports sont égaux à $\dfrac25$ :
$$
\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}=\frac25.
$$
Le calcul commence par deux paires de côtés correspondants lus à partir des noms des triangles, et seulement alors sont substitués les nombres.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=16 ymin=-0.75 ymax=13.2 linee="0,0 4,0 0.625,4.960783708 0,0;5.3,0 15.3,0 6.8625,12.40195927 5.3,0" etichette="-0.21,-0.31,A;4.19,-0.31,B;0.56,5.27,C;5.11,-0.31,D;15.56,-0.31,E;6.76,12.72,F" titolo="Coques correspondantes"}
:::

:::osservazione{titolo="Inverser toutes les fractions ensemble"}
Pour deux longueurs correspondantes positives, le rapport inverse est la réciproque de la longueur antérieure. Donc, à partir de $\dfrac{DE}{AB}=\dfrac{EF}{BC}$, inversement des deux fractions, il s’ensuit que $\dfrac{AB}{DE}=\dfrac{BC}{EF}$. Avec $AB=4$, $DE=10$, $BC=6$ et $EF=15$, les deux fractions dans la première direction sont égales à $\dfrac52$ et les deux dans la direction inverse sont égales à $\dfrac25$. Si les directions sont mélangées dans une comparaison, l’égalité devient $\dfrac{DE}{AB}=\dfrac{BC}{EF}$, c’est-à-dire $\dfrac52=\dfrac25$, ce qui est faux. Le facteur du chiffre réduit au chiffre important et le facteur du chiffre important au chiffre réduit décrivent en effet deux transformations différentes, l’élargissement et la réduction.
:::

## Critères de similitude des triangles

:::teorema{#criteri titolo="Trois façons de reconnaître la similitude"}
Pour les triangles, moins de conditions que celles de la définition suffisent. Deux triangles sont semblables si l’une des trois conditions suivantes est maintenue.
- **Premier critère (angle-angle).** Deux paires d’angles correspondants sont congruentes. Ensuite, la troisième paire est aussi congruente, car les angles de chaque triangle s’additionnent à $180^\circ$.
- **Deuxième critère (SAS, deux côtés et l’angle *inclus*).** Deux paires de côtés correspondants sont proportionnelles et les angles inclus, c’est-à-dire les angles formés par ces deux côtés, sont congruents.
- **Troisième critère (SSS, trois côtés).** Les trois paires de côtés correspondants sont proportionnelles.

Les triangles avec côtés $3$, $4$, $5$ et $6$, $8$, $10$ sont similaires par le troisième critère, car
$$
\frac63=\frac84=\frac{10}{5}=2,
$$
et le facteur d’échelle est $2$. Trois longueurs sont les côtés d’un triangle lorsque le plus grand est inférieur à la somme des deux autres (les **inégalités triangulaires**), comme cela se passe pour $10<6+8$.

Un angle congruent unique ne détermine pas la forme, de sorte qu’un autre élément de données d’un des critères est nécessaire. Dans le deuxième critère, l’angle se situe entre les deux côtés dont le rapport est connu.
:::

:::dimostrazione{titolo="Ramener les critères de similitude aux critères d’égalité des triangles"}
L’idée est d’agrandir ou de réduire l’un des deux triangles jusqu’à ce qu’une paire de côtés correspondants aient la même longueur, puis d’utiliser un test de congruence. L’outil est le **dilatation** avec le centre $O$ et le facteur $k$, qui envoie chaque point $X$ au point $X'$ sur le rayon $OX$ avec $OX'=k\cdot OX$. Si un point se trouve sur les unités $3$ à droite des unités $O$ et $2$ au-dessus, son image se trouve sur les unités $3k$ à droite et $2k$ au-dessus. Chaque segment garde donc sa direction et sa longueur est multipliée par $k$, et les mesures de l’angle restent donc les mêmes.

Les essais de congruence pour les triangles sont SAS (deux côtés et l’angle inclus), ASA (un côté et les deux angles à ses extrémités), et SSS (trois côtés), où S représente pour le côté et A pour l’angle.
- Si deux angles correspondent, le troisième correspond aussi. Après avoir fait deux côtés correspondants égaux à une dilatation, les angles à leurs points d’arrêt sont égaux et l’ASA s’applique.
- Si l’on connaît deux rapports égaux et l’angle inclus, la dilatation avec le facteur égal à ce rapport fait que les deux paires de côtés sont égales, et l’angle entre eux reste congruent, donc SAS s’applique.
- Avec trois rapports égaux, la dilatation fait égaler tous les côtés correspondants et SSS s’applique.

Dans tous les cas, le triangle dilaté est semblable au premier et conforme au second, de sorte que les deux triangles originaux sont semblables.
:::

:::attenzione{titolo="L’angle doit être situé entre les deux côtés."}
Un rayon de $A$ rencontre le cercle avec le centre $B$ et le rayon $\sqrt{13}$ (la racine carrée de $13$) à $C_1$ et $C_2$. Chaque point du cercle est à la distance $\sqrt{13}$ du centre, donc $BC_1=BC_2=\sqrt{13}$. Dans le diagramme, $AB=5$, $AC_1=2$ et $AC_2=6$. Les triangles $ABC_1$ et $ABC_2$ ont donc le même côté $AB$, le même côté de la longueur $\sqrt{13}$, et le même angle à $A$.

L’angle à $A$ n’est pas inclus entre les côtés $AB$ et $BC_1$, ni entre $AB$ et $BC_2$, car ces côtés se rencontrent à $B$. Le deuxième critère ne s’applique donc pas, et les deux triangles ont aussi des formes différentes. Les côtés du premier triangle sont $2$, $\sqrt{13}\approx3.61$ et $5$, et ceux du second sont $\sqrt{13}$, $5$ et $6$. Le rapport des côtés les plus longs est $\dfrac65=1.2$, tandis que le rapport des côtés les plus courts est $\dfrac{\sqrt{13}}{2}\approx1.80$, de sorte que les côtés ne sont pas proportionnels et que les deux chiffres ne sont pas similaires.

::grafico{assi=0 uguale=1 legenda=0 xmin=-0.7 xmax=9.1 ymin=-3.9 ymax=4.55 linee="0,0 5,0 4.8,3.6 0,0;5,0 1.6,1.2" curve="5+sqrt(13)*cos(t),sqrt(13)*sin(t),0,6.2831853072" punti="0,0;5,0;1.6,1.2;4.8,3.6" etichette="-0.23,-0.29,A;5.16,-0.28,B;1.49,1.61,C₁;4.69,3.96,C₂" titolo="Deux paires égales de côtés et un angle commun non inclus donnent deux triangles différents"}
:::

## Théorème de Thalès

:::teorema{#talete titolo="Droites parallèles et transversales"}
Un **famille de droites parallèles** est un ensemble de droites qui sont toutes parallèles les unes aux autres, et un **transversale** est une droite qui les traverse toutes. Le **intercepter le théorème** indique qu’une famille de droites parallèles coupe deux transversales en segments correspondants proportionnels. Si les droites parallèles rencontrent la première transversale à $A,B,C$ et la seconde aux points correspondants $A',B',C'$ (lire « $A$ prime », et ainsi de suite), alors
$$
\frac{AB}{BC}=\frac{A'B'}{B'C'}.
$$
Avec les segments $AB=2$, $BC=3$ et $A'B'=6$, nous obtenons $\dfrac23=\dfrac{6}{B'C'}$, donc $2\cdot B'C'=18$ et $B'C'=9$.

Les segments correspondants sont déterminés par les mêmes paires de droites parallèles : $AB$ et $A'B'$ se situent entre le premier et le second, et $BC$ et $B'C'$ entre le second et le troisième. Si un segment entier est comparé à une partie sur une transversale, la même comparaison est faite sur l’autre, c’est-à-dire $\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}$. Avec les chiffres ci-dessus, les deux ratios sont égaux à $\dfrac25$, parce que $AC=2+3=5$ et $A'C'=6+9=15$.

Dans un triangle, une droite parallèle à un côté divise les deux autres en parties proportionnelles. C’est le cas le plus couramment utilisé dans les exercices.
:::

:::dimostrazione{titolo="Distances entre parallèles et longueurs mesurées sur les sécantes"}
L’idée est de comparer chaque segment avec la largeur de la bande qu’il croise. Soient $h_1$ et $h_2$ soient les distances entre les deux premières et entre les deux dernières droites parallèles, mesurées perpendiculairement aux droites. Sur une transversale oblique, les deux segments consécutifs sont les hypoténuses de deux triangles droit avec une jambe perpendiculaire aux droites parallèles, de longueur $h_1$ dans la première bande et $h_2$ dans la seconde. L’angle aigu entre les droites transversales et parallèles est le même dans les deux bandes, car toutes les droites parallèles ont la même direction. Les deux triangles de droite sont donc similaires par le premier critère, et donc $\dfrac{AB}{BC}=\dfrac{h_1}{h_2}$.

Le même calcul sur l’autre transversal donne $\dfrac{A'B'}{B'C'}=\dfrac{h_1}{h_2}$, même s’il s’incline différemment. Sur une transversale perpendiculaire, les segments ont des longueurs $h_1$ et $h_2$ directement. Dans tous les cas, le rapport des deux segments sur un transversal dépend uniquement des distances entre les droites parallèles, de sorte qu’il est le même sur tous les transversal.
:::

:::esempio{titolo="Rapport entre un segment entier et une de ses parties"}

Sur la première transversale, $AB=3$ et $BC=6$. Sur la deuxième, $A\prime B\prime=5$. Le produit en croix appliqué à l’égalité de Thalès donne $AB\cdot B\prime C\prime=BC\cdot A\prime B\prime$, puis la division par $AB\cdot BC$ donne $\dfrac{A\prime B\prime}{AB}=\dfrac{B\prime C\prime}{BC}$. Chaque segment de la deuxième transversale est donc celui correspondant de la première multiplié par le même nombre $\dfrac{A\prime B\prime}{AB}=\dfrac53$. L’ensemble du segment $AC$ mesure $3+6=9$, de sorte que l’ensemble du segment correspondant mesure $15$. Soustraire le segment connu $A\prime B\prime$ donne le segment restant, $B\prime C\prime=10$.

$$
\begin{aligned}
A\prime C\prime&=\frac53(3+6)=15 \\[5pt]
B\prime C\prime&=15-5=10
\end{aligned}
$$

Dans le diagramme, les trois droites parallèles sont horizontales, la première transversale est verticale et la seconde est oblique.

::grafico{assi=0 uguale=1 linee="-0.6,0 14,0;-0.6,3 14,3;-0.6,9 14,9;0,0 0,9;1,0 13,9" punti="0,0,pieno,A;0,3,pieno,B;0,9,pieno,C;1,0;5,3;13,9" etichette="1,-0.45,A';5.22,2.6,B';13.24,9.36,C'" xmin=-1 xmax=14.6 ymin=-1 ymax=10 titolo="Les trois parallèles délimitent des segments qui se correspondent sur les deux sécantes"}
:::

## Une droite parallèle à la base

:::teorema{#parallela titolo="Triangles imbriqués"}
Dans le triangle $ABC$, le point $D$ se trouve sur le côté $AB$, le point $E$ se trouve sur le côté $AC$, et $DE\parallel BC$, où le symbole $\parallel$ est lu « est parallèle à ». Ensuite, $ADE$ et $ABC$ sont similaires. En effet, ils partagent l’angle à $A$. De plus, la droite $AB$ croise les droites parallèles $DE$ et $BC$, de sorte que les angles $\angle ADE$ et $\angle ABC$ sont congruents, car ils sont des angles correspondants formés par deux droites parallèles et un transversal. Par le premier critère, les triangles sont similaires.

Il s’ensuit que
$$
\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}.
$$
Si $AD=3$, $AB=9$ et $BC=12$, le rapport est $\dfrac{AD}{AB}=\dfrac39=\dfrac13$, donc $DE=\dfrac13\cdot12=4$.

::grafico{assi=0 uguale=1 linee="0,0 12,0 0,9 0,0;0,6 4,6" punti="0,9,pieno,A;0,0,pieno,B;12,0,pieno,C;0,6,pieno,D;4,6,pieno,E" xmin=-1 xmax=13 ymin=-1 ymax=10 titolo="Le segment parallèle $DE$ détermine deux triangles similaires"}

Le rapport des segments du petit triangle à ceux du grand triangle est le même pour les trois côtés. Le dénominateur est le côté entier $AB$ du grand triangle. Le segment $DB$ est seulement la partie de $AB$ à l’extérieur du petit triangle et n’est pas un côté de l’un ou l’autre triangle.
:::

:::esempio{titolo="Le dénominateur change lorsque le côté entier est utilisé"}
Si $\dfrac{AD}{DB}=\dfrac23$, le côté $AB$ est divisé en parties égales de la longueur $t$, de sorte que $AD$ en contient $2$ et $DB$ en contient $3$. Par conséquent, $AD=2t$, $DB=3t$ et $AB=5t$. Le rapport du petit triangle au grand triangle est de $\dfrac{AD}{AB}=\dfrac{2t}{5t}=\dfrac25$. Avec $DE\parallel BC$ et $BC=15$, cela donne $DE=\dfrac25\cdot15=6$. De l’autre côté, $\dfrac{AE}{AC}=\dfrac25$ et $\dfrac{AE}{EC}=\dfrac23$. Le premier rapport compare les deux triangles, tandis que le second compare les deux parties du même côté.
:::

:::esempio{titolo="Un segment presque parallèle peut donner un rapport différent"}
Dans le triangle montré, le point $D$ divise $AB$ avec $\dfrac{AD}{AB}=\dfrac13$. Sur $AC$, le point $E$ donne un tiers de la façon de $A$ $DE\parallel BC$. Le point $E$ est déplacé vers un nouveau point $F$ avec $\dfrac{AF}{AC}=\dfrac5{12}$. Les ratios deviennent différents, car $\dfrac13=\dfrac4{12}$ est différent de $\dfrac5{12}$. Le segment $DF$ n’a qu’une légère inclinaison par rapport à $DE$. Si elle était parallèle à $BC$, le théorème des triangles imbriqués donnerait $\dfrac{AF}{AC}=\dfrac{AD}{AB}$, donc $DF$ n’est pas parallèle à $BC$. Le fait que les points soient situés sur les côtés ne garantit pas, à lui seul, que les triangles formés sont similaires.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=13 ymin=-0.7 ymax=9.85 linee="0,0 12,0 0,9 0,0;0,6 4,6" segmenti="0,6,5,5.25" punti="0,9;0,0;12,0;0,6;4,6;5,5.25" etichette="-0.25,9.29,A;-0.25,-0.31,B;12.24,-0.32,C;-0.26,6.23,D;4.38,6.31,E;5.28,5.56,F" titolo="L’ED est parallèle à la base. DF rejoint différentes fractions des côtés"}
:::

:::dimostrazione{titolo="Quand les ratios garantissent le parallélisme"}
Le théorème inverse affirme que des rapports égaux sur les deux côtés garantissent le parallélisme. Soit $D$ se trouver à l’intérieur de $AB$ et $E$ à l’intérieur de $AC$, avec $\dfrac{AD}{AB}=\dfrac{AE}{AC}$. Par $D$, la droite parallèle à $BC$ est tracée, et son intersection avec $AC$ est appelée $E_0$. Par le théorème direct $\dfrac{AE_0}{AC}=\dfrac{AD}{AB}$, donc $\dfrac{AE_0}{AC}=\dfrac{AE}{AC}$ et donc $AE_0=AE$. Les deux points sont situés sur le même rayon de $A$ à la même distance de $A$, donc $E_0=E$. $DE$ est donc parallèle à $BC$. Si les rapports diffèrent, le parallélisme est impossible, car une droite parallèle donnerait des rapports égaux par le théorème direct.
:::

## Périmètres et hauteurs

:::teorema{#perimetri titolo="Taux linéaires"}
Toutes les longueurs correspondantes dans des chiffres similaires sont multipliées par $k$. Cela vaut pour :
- côtés ;
- **hauteurs**, où la hauteur d’un côté est le segment tiré du sommet opposé perpendiculairement à la droite de ce côté ;
- **médianes**, où la médiane d’un côté est le segment qui relie le point médian de ce côté au sommet opposé ;
- **périmètres**, c’est-à-dire les sommes des parties.

Si les côtés sont multipliés par $3$, leur somme est également multipliée par $3$. Un triangle de périmètre $14$ a donc un triangle similaire de périmètre $3\cdot14=42$.

Une correspondance cohérente correspond également aux sommets opposés aux bases en question. La hauteur d’un côté correspond à la hauteur du côté correspondant de l’autre triangle, tirée du sommet correspondant.
:::

:::dimostrazione{titolo="Périmètres, hauteurs et projections correspondantes"}
Chaque côté du deuxième polygone est $k$ fois son côté correspondant dans le premier. Pour un triangle avec les côtés $a$, $b$, $c$, les côtés du triangle similaire sont $ka$, $kb$, $kc$, et les ajouter donne
$$
P_2=ka+kb+kc=k(a+b+c)=kP_1.
$$
La même dilatation préserve les angles, elle envoie donc une droite perpendiculaire à un côté de la droite perpendiculaire à la partie correspondante par le sommet correspondant. Par conséquent, la hauteur et le **Prévisions** sur les côtés correspondants sont multipliés par $k$ ; une projection est le segment d’un point de terminaison du côté au **pied** de la hauteur, le point où la hauteur rencontre la droite du côté. Cela se maintient également lorsque le pied de la hauteur se trouve sur l’extension du côté, comme dans les triangles obtus. La dilatation multiplie également les deux moitiés d’un côté par $k$, ce qui fait que le point médian est envoyé au point médian du côté correspondant, et les médianes sont multipliées par $k$ également.
:::

## Projections dans un triangle rectangle

:::teorema{#proiezioni titolo="Projections des côtés de l’angle droit sur l’hypoténuse"}
Dans le triangle $ABC$ avec un angle droit à $A$, côté $BC$, en face de l’angle droit, est l’**hypoténuse**, et $AB$, $AC$ sont le **cathètes**. Soit $H$ le pied de la perpendiculaire de $A$ à $BC$. Les longueurs $BH$ et $CH$ sont celles des projections des côtés $AB$ et $AC$ sur l’hypoténuse.

Les triangles $ABH$ et $CBA$ sont similaires au premier critère, car ils partagent l’angle à $B$ et ont des angles droits à $H$ et à $A$. Dans cette correspondance, $BH$ correspond à $BA$, et $AB$ à $CB$. De même, $ACH\sim BCA$, avec l’angle partagé à $C$. Les deux correspondances donnent

$$
\frac{BH}{AB}=\frac{AB}{BC},\qquad
\frac{CH}{AC}=\frac{AC}{BC}.
$$

La multiplication croisée donne $AB^2=BH\cdot BC$ et $AC^2=CH\cdot BC$, qui est le premier théorème d’Euclid. Divisant la première égalité par la seconde, le facteur commun $BC$ s’annule et nous sommes laissés avec
$$
\frac{BH}{CH}=\frac{AB^2}{AC^2}.
$$

Si $AB=6$, $AC=8$ et $BC=10$, les projections sont $BH=\dfrac{36}{10}=3.6$ et $CH=\dfrac{64}{10}=6.4$. Ils ajoutent à $10$, l’hypoténuse, et leur rapport est $\dfrac{36}{64}=\dfrac9{16}$, tandis que le rapport des côtés de l’angle droit est $\dfrac68=\dfrac34$. En effet $\left(\dfrac34\right)^2=\dfrac9{16}$.

::grafico{assi=0 uguale=1 xmin=-0.75 xmax=10.8 ymin=-0.65 ymax=5.75 linee="0,0 10,0 3.6,4.8 0,0;3.6,0.28 3.88,0.28 3.88,0" segmenti="3.6,0,3.6,4.8" punti="0,0;10,0;3.6,4.8;3.6,0" etichette="-0.22,-0.31,B;10.22,-0.31,C;3.55,5.16,A;3.57,-0.35,H;1.78,0.29,3.6;7.1,0.29,6.4" titolo="La somme des longueurs des projections est égale à la longueur de l’hypoténuse"}
:::

:::osservazione
Le raisonnement fonctionne aussi à l’envers. Si $\dfrac{BH}{CH}=\dfrac49$, le rapport $\dfrac{AB}{AC}$ est la racine carrée positive $\sqrt{\dfrac49}=\dfrac23$. Si l’hypoténuse est $13$, les projections sont $4$ et $9$, car elles doivent être dans le rapport $\dfrac49$ et leur somme doit être $4+9=13$. On déduit alors les longueurs des deux côtés de l’angle droit du premier théorème d’Euclide.
$$
AB=\sqrt{13\cdot4}=\sqrt{52},\qquad AC=\sqrt{13\cdot9}=\sqrt{117}.
$$
Le rapport $\dfrac49$ compare deux segments du même triangle et est le carré de $\dfrac{AB}{AC}$. Le facteur d’échelle, en revanche, compare deux chiffres différents.
:::

## Rapports d’aires<span id="taux-de-surface"></span>

:::teorema{#aree titolo="Le carré du rapport de similitude"}
Le ratio des zones de chiffres similaires est de $k^2$. Un triangle avec base $b$ et altitude $h$ a la surface $A_1=\dfrac{bh}{2}$. Dans le triangle similaire, la base et la hauteur sont multipliées par $k$, donc
$$
A_2=\frac{(kb)(kh)}2=k^2A_1.
$$
Le même résultat est valable pour des polygones similaires en les décomposant en triangles, car chaque triangle a sa surface multipliée par $k^2$, et leur somme aussi.

Avec un rapport de longueur de $3$, une surface de $8$ devient $3^2\cdot8=72$. Si le rapport de surface est $25$, c’est-à-dire $k^2=25$, le rapport de longueur est $k=\sqrt{25}=5$. Nous prenons la racine carrée positive du rapport de surface, parce que $k$ est un rapport de longueurs.

Dans le diagramme, le rapport de longueur est $2$ et les zones vont de $2$ à $8$, c’est-à-dire qu’elles sont multipliées par $2^2=4$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1;4,0 8,0 8,2 4,2" xmin=-1 xmax=9 ymin=-1 ymax=3 titolo="Avec le rapport de longueur $2$, les rectangles ont des surfaces $2$ et $8$"}
:::

:::esempio{titolo="Superficie restante"}

Une droite parallèle à $BC$ coupe le triangle $ADE$ en triangle $ABC$, dont la surface est $45$. Si $\dfrac{AD}{AB}=\dfrac23$, les deux triangles sont similaires avec le rapport $\dfrac23$ et l’aire de $ADE$ est $\left(\dfrac23\right)^2\cdot45=\dfrac49\cdot45=20$. **Trapèze** $DBCE$, le quadrilatère avec les deux côtés parallèles $DE$ et $BC$, occupe l’aire restante de $45-20=25$. Le carré du rapport s’applique aux deux triangles semblables, tandis que la surface du trapèze est trouvée par soustraction.

::grafico{assi=0 uguale=1 poligoni="0,0 10,0 7,3 0.3333,3" linee="0,0 10,0 1,9 0,0;0.3333,3 7,3" punti="1,9,pieno,A;0,0,pieno,B;10,0,pieno,C;0.3333,3,pieno,D;7,3,pieno,E" xmin=-1 xmax=11 ymin=-1 ymax=10 titolo="Le trapèze occupe la partie du triangle plus grand sous le segment parallèle"}
:::

:::esempio{titolo="Vérifier la cohérence des rapports de périmètres et d’aires"}
Si deux figures similaires ont des périmètres de $28$ et $42$, le facteur de longueur du premier au second est $\dfrac{42}{28}=\dfrac32$. Pour une aire initiale de $40$, la nouvelle zone est $\left(\dfrac32\right)^2\cdot40=\dfrac94\cdot40=90$. Dans la direction inverse, le périmètre retourne à $28$ par facteur $\dfrac23$, et l’aire retourne à $40$ par facteur $\left(\dfrac23\right)^2=\dfrac49$. Ces déductions utilisent la similitude donnée. Deux figures arbitraires avec la même zone peuvent avoir des formes et des périmètres différents. Par exemple, un rectangle avec les côtés $2$ et $8$ et un carré avec le côté $4$ ont tous deux la surface $16$, mais les périmètres $20$ et $16$.
:::

:::esempio{titolo="Lorsque l’aire du trapèze est connue"}
Si $k=\dfrac{AD}{AB}$ pour les triangles imbriqués avec $DE\parallel BC$, le petit triangle occupe la fraction $k^2$ de l’aire d’origine et le trapèze occupe la fraction restante $1-k^2$. Lorsque $k=\dfrac23$, cette fraction est $1-\dfrac49=\dfrac59$. Si le trapèze a l’aire $50$, alors $\dfrac59$ de l’aire du triangle entier est égale à $50$, de sorte que le triangle entier a l’aire $50\cdot\dfrac95=90$ et le triangle coupé a l’aire $90-50=40$. Comme un chèque, $\dfrac{40}{90}=\dfrac49$.
:::

## Échelles et applications

:::osservazione{#scale titolo="Longueurs sur papier et en réalité"}
Une **échelle** $1:N$, lu « un à $N$ », signifie qu’une longueur sur le dessin est $\dfrac1N$ de la longueur réelle correspondante, les deux longueurs étant dans la même unité. Ainsi, $l_{\mathrm{réel}}=N\cdot l_{\mathrm{application}}$.

À l’échelle $1:200$, un segment de $3\,\mathrm{cm}$ représente $200\cdot3=600\,\mathrm{cm}$, c’est-à-dire $6\,\mathrm m$, parce que $1\,\mathrm m=100\,\mathrm{cm}$. Le dessin et la réalité sont des chiffres similaires avec le rapport $N$, donc les zones sont dans le rapport $1:N^2$, et la conversion d’une aire utilise le carré du facteur.

La même chose est également utilisée pour la mesure indirecte, c’est-à-dire pour trouver une longueur sans la mesurer directement. Avec des rayons solaires parallèles et un sol plat, la hauteur d’un objet vertical et son ombre forment un triangle droit semblable à celui formé par un objet de hauteur connue.
:::

:::esempio{titolo="Des centimètres sur un plan aux mètres carrés"}
À l’échelle $1:500$, chaque centimètre du plan représente $500\,\mathrm{cm}=5\,\mathrm m$. Un carré d’un centimètre sur le dessin représente donc un carré réel avec le côté $5\,\mathrm m$ et la surface $5\cdot5=25\,\mathrm{m}^2$. Si une région occupe $3.2\,\mathrm{cm}^2$ sur le plan, son aire réelle est $3.2\cdot25=80\,\mathrm{m}^2$. Le même résultat découle de l’échelle de surface en centimètres carrés, $1:500^2$, qui donne $3.2\cdot250\,000=800\,000\,\mathrm{cm}^2$. Comme $1\,\mathrm{m}^2=100\cdot100\,\mathrm{cm}^2$, diviser à la fin par $100^2$ donne $80\,\mathrm{m}^2$.
:::

:::esempio{titolo="Ombres mesurées en même temps"}
Un pôle vertical de hauteur $1.5\,\mathrm m$ jette une ombre horizontale de longueur $2\,\mathrm m$. Au même moment, un arbre vertical sur le même sol jette une ombre de longueur $6\,\mathrm m$. Chaque objet forme un triangle droit avec son ombre et avec le rayon du soleil à travers son sommet, parce que les verticales sont perpendiculaires au sol. Les rayons parallèles forment le même angle aigu que le sol, de sorte que les triangles sont similaires par le premier critère. Les ombres ont le rapport $\dfrac62=3$, donc les hauteurs sont aussi dans le rapport $3$ et l’arbre est $1.5\cdot3=4.5\,\mathrm m$ haut.

::grafico{assi=0 uguale=1 xmin=-0.86 xmax=11.8 ymin=-0.7 ymax=5.4 linee="0,0 11.5,0;0.5,0 0.5,1.5 2.5,0;4.7,0 4.7,4.5 10.7,0;0.5,0.2 0.7,0.2 0.7,0;4.7,0.22 4.92,0.22 4.92,0" etichette="0.15,0.84,1.5;1.5,-0.34,2;4.33,2.28,4.5;7.7,-0.34,6" titolo="Les rayons inclinés sont parallèles et les hauteurs perpendiculaires au sol"}
:::

:::attenzione
Les triangles d’ombre sont similaires lorsque les objets sont verticaux, les ombres sont mesurées en même temps et dans la même direction, et ils tombent sur le sol avec la même pente. Si le pôle s’incline, l’angle à la base change, et si les ombres tombent sur des surfaces avec des pentes différentes, l’angle entre le rayon et le sol change, de sorte que les mesures ne doivent pas former deux triangles similaires. Une échelle de carte, par contre, a un facteur fixe défini par le dessin. Les unités sont converties d’abord, puis $N$ est utilisé pour les longueurs et $N^2$ pour les zones.
:::
