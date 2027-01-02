---
titolo: "Équilibre d’un solide"
sommario: "Calculer le moment d’une force et étudier les leviers, les couples de forces et les réactions d’appui d’une poutre. Localiser le centre de gravité et examiner la stabilité d’un solide."
---

## Moment d’une force

:::definizione{#momento titolo="Force et distance perpendiculaire"}
Un **solide indéformable** est un objet dont la forme ne change pas. La distance entre deux points quelconques du solide reste constante. On peut assimiler une porte ou une clé à un solide indéformable. Le solide indéformable est un *modèle*, c’est-à-dire une description simplifiée de l’objet réel, qui se déforme légèrement sous l’effet d’une charge.

Un solide peut se déplacer et tourner sur lui-même. Son équilibre impose donc aussi une condition sur la rotation. Une porte tourne autour de ses charnières, et la même poussée l’ouvre plus facilement lorsqu’elle est appliquée loin des charnières, près de la poignée. La direction de la poussée est également importante. Une force exercée le long de la porte en direction des charnières ne produit aucun effet de rotation autour de celles-ci.

Le **moment** d’une force mesure sa capacité à faire tourner un corps autour d’un point choisi, appelé point de référence et noté $O$. Trois termes sont utilisés pour le calculer.

- La *norme* $F$ mesure l’intensité de la force. Elle se mesure en newtons ($\mathrm N$), l’unité de force du Système international d’unités (SI) utilisé en physique.
- La **ligne d’action** est la droite qui passe par le point où la force est appliquée et a la direction de la force.
- Le **bras moment** $b$ est la distance perpendiculaire du point $O$ à la ligne d’action. *Perpendiculaire* signifie qu’il fait un angle droit, c’est-à-dire $90^\circ$, avec la ligne d’action.

La norme du moment dans le plan est $\lvert M_O\rvert=Fb$. Le symbole $M_O$ est lu « moment sur $O$ » et les barres verticales indiquent la valeur sans son signe. Comme une force en newtons est multipliée par une distance en mètres (symbole $\mathrm m$), l’unité de moment est le newton mètre, symbole $\mathrm{N\,m}$. Une force de $25\,\mathrm N$ avec bras de moment $0.3\,\mathrm m$ a un moment $25\,\mathrm N\cdot0.3\,\mathrm m=7.5\,\mathrm{N\,m}$.

De nombreux problèmes donnent la distance $r$ de $O$ au point d’application de la force et de l’angle $\theta$ (la lettre grecque *Thématique*) entre le segment $r$ et la force. Le segment $r$, le bras de moment $b$ et un tronçon de la ligne d’action forment un triangle à angle droit. Dans ce triangle $r$ est l’hypoténuse, c’est-à-dire le côté faisant face à l’angle droit, et $b$ est le côté faisant face à l’angle $\theta$. Le **sinus** de l’angle, écrit $\sin\theta$, est le rapport du côté faisant face à l’angle par rapport à l’hypoténuse, c’est-à-dire $\sin\theta=\dfrac br$. Puis $b=r\lvert\sin\theta\rvert$, avec les barres parce que le bras du moment est une distance. Les valeurs les plus courantes sont $\sin30^\circ=\dfrac12$, $\sin60^\circ=\dfrac{\sqrt3}{2}\approx0.87$ et $\sin90^\circ=1$.

On obtient également la norme en multipliant $r$ par la composante de la force perpendiculaire au segment. Cette *composante perpendiculaire* est égal à $F_\perp=F\lvert\sin\theta\rvert$. L’autre partie de la force pointe le long du segment. Sa ligne d’action passe par $O$, donc elle a un bras zéro moment et un moment zéro.
:::

:::esempio{titolo="Une poussée oblique sur une clé de serrage"}
Une force de $40\,\mathrm N$ agit sur un échard $0.30\,\mathrm m$ à $30^\circ$ à lui. Le point de référence $O$ est le boulon, à une extrémité de la clé. La force est appliquée à l’autre extrémité, donc $r=0.30\,\mathrm m$.

La composante effective, c’est-à-dire la perpendiculaire à la clé, est $40\sin30^\circ\,\mathrm N=40\cdot\dfrac12\,\mathrm N=20\,\mathrm N$. Multiplier par $0.30\,\mathrm m$ donne le moment, qui est $6\,\mathrm{N\,m}$.

Le bras du moment est $b=0.30\,\mathrm m\cdot\dfrac12=0.15\,\mathrm m$. En utilisant la longueur complète comme le bras moment donnerait $40\,\mathrm N\cdot0.30\,\mathrm m=12\,\mathrm{N\,m}$, c’est-à-dire, le double du résultat réel.
:::

::grafico{assi=0 uguale=1 linee="0,0 3,0;0,0 0.75,-1.3;0.75,-1.3 4.73,1" vettori="3,0,4.73,1,F" punti="0,0,pieno,O;3,0,pieno,A" etichette="1.6,0.35,r;0.2,-0.8,b" xmin=-1 xmax=5.4 ymin=-2 ymax=1.8 titolo="Le bras b du moment est perpendiculaire à la ligne d’action. OA donne la distance entre le boulon et le point d’application"}

:::esempio{titolo="Utilisation des deux composantes de la force"}
Le **pivot** est le point fixe sur lequel un corps tourne. Ici, le pivot est à $O$. Le point $A$, où la force est appliquée, se trouve $x=0.40\,\mathrm m$ à droite de $O$ et $y=0.30\,\mathrm m$ au-dessus.

Une force oblique est divisée en deux composantes, comme dans le chapitre sur les vecteurs. Le composante horizontale $F_x$ est positif à droite et la composante vertical $F_y$ est positif vers le haut.

- Le composante verticale $F_y$ a une ligne d’action verticale, à la distance $x$ de $O$, donc il a un bras moment $x$ et tend à tourner le corps dans le sens antihoraire si $F_y>0$. Dans le sens antihoraire, c’est en face de la direction des mains d’une horloge.
- Le composante horizontale $F_x$ a une ligne d’action horizontale, à la distance $y$ de $O$, donc il a un bras moment $y$ et tend à tourner le corps dans le sens des aiguilles d’une horloge, c’est-à-dire comme les mains d’une horloge, si $F_x>0$.

Prise dans le sens antihoraire comme positive,
$$
M_O=xF_y-yF_x.
$$
Pour $F_x=40\,\mathrm N$ et $F_y=30\,\mathrm N$, les produits $0.40\cdot30$ et $0.30\cdot40$ sont tous les deux $12\,\mathrm{N\,m}$, donc le moment est zéro. Le diagramme montre que la ligne d’action passe ici par $O$, de sorte que le bras du moment est zéro. Cela se produit parce que la force a la même pente que le segment $OA$. En effet, $\dfrac{F_y}{F_x}=\dfrac{30}{40}=\dfrac34$ et $\dfrac yx=\dfrac{0.30}{0.40}=\dfrac34$.

Si seulement $F_y$ est réduit de moitié à $15\,\mathrm N$, le premier produit est $0.40\,\mathrm m\cdot15\,\mathrm N=6\,\mathrm{N\,m}$ et le second reste $12\,\mathrm{N\,m}$. Le moment devient $6-12=-6\,\mathrm{N\,m}$, donc la tendance dans le sens horaire prévaut.

::grafico{assi=0 uguale=1 linee="0,0 .4,0 .4,.3;0,0 .75,.5625" vettori=".4,.3,.75,.5625,F" punti="0,0,pieno,O;.4,.3,pieno,A" etichette=".2,-.06,0.40 m;.49,.13,0.30 m" xmin=-.12 xmax=.93 ymin=-.14 ymax=.69 titolo="Le résultat des composantes se situe le long de l’OA lorsque les composantes de la force sont dans le même rapport que les coordonnées"}
:::

## Signes des moments

:::osservazione{#segni titolo="Dans le sens horaire et antihoraire"}
Un moment a un signe, qui indique la direction dans laquelle la force tend à tourner le corps. En regardant le plan d’un côté fixe, on peut prendre le sens antihoraire comme positif et le sens horaire est négatif. Pour attribuer un signe, on considère de quelle façon la seule force tournerait le corps sur le point choisi si les autres forces étaient absentes. Une poussée vers le bas à droite d’un pivot descend le côté droit, donc il tend à tourner le corps dans le sens horaire et a un moment négatif. À gauche, la même poussée descend le côté gauche, tend à tourner le corps dans le sens antihoraire et a un moment positif.

Une **poutre** est une longue tige rigide droite. Pour un faisceau le long de l’axe $x$ avec pivot à l’origine, c’est-à-dire à $x=0$, et les forces verticales seulement, le signe vient du calcul en écrivant $M_O=xF_y$ avec des composantes signés. La coordonnée $x$ du point d’application est positive à droite du pivot et négative à gauche. Le composant $F_y$ est positif vers le haut et négatif vers le bas.

Si une force vers le bas $12\,\mathrm N$ agit à $x=-0.4\,\mathrm m$, alors $F_y=-12\,\mathrm N$ et le produit $(-0.4)(-12)$ donne $+4.8\,\mathrm{N\,m}$. Une force $8\,\mathrm N$ plus basse à $x=+0.3\,\mathrm m$ ajoute $(+0.3)(-8)=-2.4\,\mathrm{N\,m}$. Le moment total est $+4.8-2.4=+2.4\,\mathrm{N\,m}$, positif, donc la tendance antihoraire prévaut.
:::

:::esempio{titolo="Le même système à deux points de référence"}
Une force vers le bas de $10\,\mathrm N$ agit sur une tige à $x=-1\,\mathrm m$, et une force vers le haut de $20\,\mathrm N$ agit à $x=2\,\mathrm m$.

En prenant $O$ à $x=0$, les contributions sont $(-1)(-10)=10$ et $(2)(20)=40$, en newton mètres. Ils ont le même signe car les deux forces ont tendance à tourner la tige dans le sens antihoraire autour de $O$, et le moment total est $50\,\mathrm{N\,m}$.

Si le point de référence est $O'$ à $x=1\,\mathrm m$, les coordonnées des points d’application par rapport à $O'$ deviennent $-1-1=-2$ et $2-1=1\,\mathrm m$. Les contributions deviennent $(-2)(-10)=20$ et $(1)(20)=20\,\mathrm{N\,m}$, avec le total $40\,\mathrm{N\,m}$.

Le déplacement du point de référence $1\,\mathrm m$ vers la droite a réduit le moment total de $50-40=10\,\mathrm{N\,m}$. La **résultante** est la somme de toutes les forces. Ici, le résultat vertical est $-10\,\mathrm N+20\,\mathrm N=10\,\mathrm N$ vers le haut. Le montant soustrait correspond au moment du résultat par rapport à ce décalage, soit $10\,\mathrm N\cdot1\,\mathrm m=10\,\mathrm{N\,m}$.

::grafico{assi=0 uguale=1 linee="-1.7,0 2.7,0" vettori="-1,0,-1,-.8,10 N;2,0,2,1.6,20 N" punti="0,0,pieno,O;1,0,pieno,O′" etichette="-1,-1.1,x = −1 m;2,-.35,x = 2 m" xmin=-2 xmax=3.2 ymin=-1.4 ymax=2 titolo="Le déplacement du point de référence de O à O′ change les bras de levier et le moment total"}
:::

## Équilibre d’un solide

::::teorema{#equilibrio-rigido titolo="La somme vectorielle des forces et celle des moments doivent toutes deux être nulles"}
Un corps est en **équilibre** quand il reste au repos. Un corps rigide au repos sous les forces dans un plan reste en équilibre si la force résultante et la somme des moments autour d’un point $O$ sont tous les deux zéro. La première condition concerne le mouvement et la seconde rotation. Les conditions sont les suivantes :
$$
\sum F_x=0,\qquad \sum F_y=0,\qquad \sum M_O=0.
$$
Le symbole $\sum$ est la lettre grecque capitale *Sigma* et est lu « somme de ». $\sum F_x$ est la somme des composantes horizontales de toutes les forces, $\sum F_y$ la somme des composantes verticales et $\sum M_O$ la somme des moments autour de $O$, chacun avec son signe.

Le choix de $O$ est gratuit. Une **réaction** est la force qu’un support, tel qu’un repos ou un pivot, exerce sur le corps. Pour simplifier les calculs, on choisit souvent un point sur la ligne d’action d’une réaction inconnue. A ce sujet, la réaction a un bras à zéro moment, donc elle est absente de l’équation du moment.

:::dimostrazione
Il est montré que, lorsque le résultat est zéro, la somme des moments a la même valeur sur n’importe quel point.

Considérer une tige le long de l’axe $x$ avec des forces verticales. Le point $O$ est à l’origine et le point $O'$ se trouve à une distance $d$ à droite de $O$. Une force avec la composante $F_y$ appliqué au point avec la coordonnée $x$ a un moment $xF_y$ autour de $O$. Par rapport à $O'$ sa coordonnée est $x-d$, donc le moment est
$$
(x-d)F_y=xF_y-dF_y.
$$
Le déplacement de la référence de $O$ à $O'$ soustrait donc $dF_y$ de chaque moment. En ajoutant toutes les forces, les contributions soustraites donnent $d\sum F_y$. Ce produit est le moment du résultat calculé en utilisant le même déplacement $d$. Donc
$$
\sum M_{O'}=\sum M_O-d\sum F_y.
$$
Lorsque le résultat est zéro, ce changement est zéro. Ainsi, un moment total zéro environ $O$ est également zéro environ $O'$.

Pour les forces dans n’importe quelle direction, le raisonnement est le même, avec le vecteur $\overrightarrow{OO'}$, la flèche de $O$ à $O'$, au lieu de $d$. De chaque moment on soustrait la contribution due à ce vecteur et cette seule force.
:::
::::

:::attenzione
Deux forces opposées avec des droites d’action distinctes ont un résultat zéro mais un moment non nul. Par exemple, deux forces de $10\,\mathrm N$, une vers le haut et une vers le bas, appliquées à l’écart de $0.5\,\mathrm m$, ont résulté $10\,\mathrm N-10\,\mathrm N=0$. A propos du point d’application du premier, le moment a norme $10\,\mathrm N\cdot0.5\,\mathrm m=5\,\mathrm{N\,m}$.

Une seule force dont la droite passe par le pivot a un moment zéro sur ce pivot mais un résultat non nul. Chaque balance teste un aspect distinct de l’équilibre.
:::

:::osservazione{titolo="Examiner séparément les deux conditions d’équilibre"}
Le tableau compare le résultat et le moment total autour de $O$. Les deux cas avec des forces opposées prennent des proportions égales. Dans chaque cas, tous les **forces extérieures** comptent, c’est-à-dire les forces exercées sur le corps par d’autres objets, réactions incluses.

| Système de force | Résultat | Moment autour de $O$ |
| --- | --- | --- |
| Deux forces opposées sur une droite | Zéro | Zéro |
| Une force par $O$ | Non nul | Zéro |
| Deux forces opposées sur des droites distinctes | Zéro | Non nul |
| Une force avec un bras de levier non nul | Non nul | Non nul |

Une réaction peut annuler le résultat d’une charge et laisser un moment si les droites d’action sont distinctes, comme dans le troisième cas de la table.

Un **point matériel** est un corps si petit qu’il est traité comme un point, donc toutes les forces agissent à ce point et la rotation est exclue. Lorsque toutes les forces sont verticales, vérifier leur somme suffit pour une particule. L’équilibre rigide du corps exige également que le moment total soit zéro.

Si le diagramme montre une force horizontale et que les autres sont verticaux, $\sum F_x$ a un seul terme et n’est pas zéro. L’équilibre horizontal nécessite alors une autre force avec une composante opposée, généralement la réaction d’un pivot. L’équation du moment ne détermine pas à elle seule ce composant, par exemple lorsqu’il agit le long du faisceau, car il a alors un bras à zéro moment. Sa valeur est la suivante de $\sum F_x=0$.
:::

:::esempio{titolo="Une charnière et un câble avec des réactions le long des deux axes"}
Un **charnière** est un pivot fixé au mur, qui tient un point de la tige en place et le laisse tourner, de sorte que sa réaction a généralement une composante horizontal et vertical. La **tension** est la force, le long du câble, avec laquelle un câble tendu tire l’objet auquel il est lié.

Une tige horizontale de poids négligeable, de longueur $1.20\,\mathrm m$, est articulée sur une paroi à A. Une charge $96\,\mathrm N$ agit à mi-chemin, $0.60\,\mathrm m$ de A. Un câble relie l’extrémité libre B à un point du mur qui, dans le diagramme, est $0.90\,\mathrm m$ au-dessus de A.

La tige, le mur et le câble forment un triangle à angle droit dont les côtés plus courts sont $1.20\,\mathrm m$ et $0.90\,\mathrm m$. Par le théorème de Pythagore, le câble, l’hypoténuse, est
$$
\sqrt{1.20^2+0.90^2}\,\mathrm m=\sqrt{2.25}\,\mathrm m=1.50\,\mathrm m.
$$
La tension se situe à partir de B vers le mur et vers le haut. Ses composantes sont à $T$ comme les côtés plus courts sont à l’hypoténuse. Comme $\dfrac{1.20}{1.50}=\dfrac45$ et $\dfrac{0.90}{1.50}=\dfrac35$, si la tension a une norme $T$, sa composante horizontale est $-\dfrac45T$ et sa composante verticale est $\dfrac35T$. Le signe moins signifie à gauche, vers le mur.

Prendre des moments autour de A supprime la réaction de la charnière parce qu’elle passe par A. La composante horizontale de la tension a également un bras à zéro moment, car elle agit le long de la tige et passe par A. Il reste le moment antihoraire de la composante verticale de la tension, avec bras $1.20\,\mathrm m$, et le moment horaire de la charge, avec bras $0.60\,\mathrm m$. À l’équilibre, les deux moments ont la même ampleur.
$$
\dfrac35T\cdot1.20=96\cdot0.60
\qquad\Longrightarrow\qquad T=80\,\mathrm N.
$$
Le côté gauche est égal à $0.72\,T$ et le côté droit est égal à $57.6\,\mathrm{N\,m}$, donc $T=\dfrac{57.6}{0.72}\,\mathrm N=80\,\mathrm N$.

Les composantes de la tension sont $-\dfrac45\cdot80=-64\,\mathrm N$ et $+\dfrac35\cdot80=+48\,\mathrm N$. La réaction de la charnière annule les sommes des forces horizontales et verticales, de sorte que les balances donnent une réaction de $64\,\mathrm N$ à droite et de $96-48=48\,\mathrm N$ vers le haut. La charnière et le câble supportent la moitié de la charge verticalement. Les composantes horizontaux annulent, c’est-à-dire ajoutent à zéro, car le câble tire vers le mur et la charnière s’éloigne de lui.

::grafico{assi=0 uguale=1 linee="0,-.21 0,1.03;0,0 1.2,0;0,.90 1.2,0" punti="0,0,pieno,A;1.2,0,pieno,B" vettori=".6,0,.6,-.42,96 N;1.2,0,.78,.315,T" etichette=".6,.12,0.60 m;1.13,-.13,1.20 m" xmin=-.24 xmax=1.43 ymin=-.5 ymax=1.12 titolo="La composante verticale de T équilibre le moment de la charge autour de la charnière A"}
:::

## Leviers

:::teorema{#leve titolo="Des moments de même valeur absolue et de signes opposés"}
Un **levier** est une tige rigide qui tourne autour d’un pivot, appelé le **point d’appui**. Une scie et une paire de ciseaux sont des leviers. Le levier est *idéal* quand son poids est négligé et le pivot est sans frottement.

Dans un levier idéal avec un pivot sans frottement, deux forces tendent à produire des rotations opposées équilibrent autour du pivot si $F_1b_1=F_2b_2$, à condition que tous les autres moments disparaissent ou sont déjà équilibrés. Ici $b_1$ et $b_2$ sont les bras de moment des deux forces autour du pivot. Les deux moments ont alors une ampleur égale et des directions opposées, donc ils se résument à zéro.

La **force de charge** est celui à surmonter, comme le poids d’une charge. Le **effort** est celui qui est appliqué pour l’équilibrer. Le rapport force de charge/force d’effort est le rapport inverse de leurs bras de moment. Si $F_1$ est la force de charge et $F_2$ la force d’effort, diviser les deux côtés de $F_1b_1=F_2b_2$ par $F_2b_1$ donne
$$
\frac{F_1}{F_2}=\frac{b_2}{b_1}.
$$
Ce rapport est le **avantage mécanique** du levier. Si le bras moment de la force d’effort est le double de la force de charge, l’avantage mécanique est $2$ et la force d’effort est la moitié de la force de charge.

La réaction de pivot est trouvée séparément, de l’équilibre de force.
:::

:::esempio{titolo="Équilibre d’un levier dont le pivot supporte les deux forces"}
Une force $45\,\mathrm N$ vers le bas agit $0.2\,\mathrm m$ à gauche du pivot. À droite, à $0.6\,\mathrm m$, une force vers le bas de $15\,\mathrm N$ agit. La première force tend à tourner le levier dans le sens antihoraire et le second dans le sens horaire. Comme $45\cdot0.2=9$ et $15\cdot0.6=9$, leurs moments sont $+9$ et $-9\,\mathrm{N\,m}$, avec une somme nulle. Les deux forces descendantes ajoutent à $60\,\mathrm N$, donc le pivot fournit $60\,\mathrm N$ vers le haut pour annuler la somme verticale. Sa ligne d’action passe par le pivot, donc il a bras à zéro moment et ne change pas l’équation du moment qui vient d’être utilisée.
:::

::grafico{assi=0 uguale=1 linee="-1.8,0 3.8,0;-0.32,-0.55 0,0 0.32,-0.55 -0.32,-0.55" vettori="-1,0,-1,-1.8,45 N;3,0,3,-0.6,15 N;0,0,0,2.4,60 N" etichette="-0.5,0.45,0.2 m;1.65,0.45,0.6 m" xmin=-2.5 xmax=4.4 ymin=-2.3 ymax=3 titolo="Servez-vous des moments opposés et d’une réaction de pivot vers le haut"}

:::esempio{titolo="Forces opposées du même côté du pivot"}
Une charge $60\,\mathrm N$ agit vers le bas $0.30\,\mathrm m$ à droite du pivot. Une main soulève la tige $0.90\,\mathrm m$ du pivot sur le même côté, avec une force vers le haut $F$. Les deux points d’application sont le droit du pivot et les forces agissent dans des directions opposées. La charge baisse le côté droit et a un moment dans le sens horaire, donc négatif. La main lève le côté droit, donc sa force a un moment positif.
$$
0.90F-0.30\cdot60=0,\qquad F=20\,\mathrm N.
$$
Le calcul est $0.90\,F=18\,\mathrm{N\,m}$, donc $F=\dfrac{18}{0.90}\,\mathrm N=20\,\mathrm N$.

Dans l’équilibre vertical, la main se soulève avec $20\,\mathrm N$ et la charge se fait descendre avec $60\,\mathrm N$, de sorte que le pivot alimente le $60\,\mathrm N-20\,\mathrm N=40\,\mathrm N$ restant vers le haut. Les directions des forces de ce côté donnent les moments opposés.

::grafico{assi=0 uguale=1 linee="-.26,0 1.05,0;-.06,-.1 0,0 .06,-.1 -.06,-.1" vettori=".3,0,.3,-.3,60 N;.9,0,.9,.1,20 N;0,0,0,.2,40 N" etichette=".3,.07,0.30 m;.85,-.09,0.90 m" xmin=-.35 xmax=1.2 ymin=-.39 ymax=.32 titolo="La charge et la main sont du même côté du pivot. Leurs forces verticales agissent dans des directions opposées."}
:::

## Couples de forces

::::teorema{#coppie titolo="Résultante nulle et moment non nul"}
Un **couple de force** se compose de deux forces parallèles avec une norme commune $F$, des directions opposées et des droites d’action distinctes. Deux mains tournant le volant, l’une poussant vers le haut et l’autre poussant vers le bas, exercent un couple. Son résultat est zéro, car les forces ont une ampleur égale et des directions opposées. Son moment a norme $Fd$, où $d$ est la distance perpendiculaire entre les droites.

:::dimostrazione
Pour calculer le moment, choisissez un point de référence sur la ligne d’action d’une force. Cette force a un bras de zéro moment, donc son moment est zéro. L’autre a le bras $d$, donc le moment total a la norme $Fd$.

Par la preuve de l’équilibre rigide-corps, la modification du point de référence soustrait le moment du résultat du moment total. Le résultat zéro du couple rend donc le résultat indépendant du point de référence.
:::
::::

::grafico{assi=0 uguale=1 linee="-2,-2 -2,2;2,-2 2,2" vettori="-2,0,-2,1.6,F;2,0,2,-1.6,F" etichette="0,0.2,d" xmin=-3 xmax=3 ymin=-2.4 ymax=2.4 titolo="Forces verticales opposées séparées par d. Les deux ont tendance à produire une rotation dans le sens horaire autour du point central"}

:::esempio{titolo="Additionner les moments de couples de sens opposés"}
Le premier couple est constitué de forces verticales de norme $35\,\mathrm N$ séparées par $0.40\,\mathrm m$. La force sur la gauche est vers le bas et celle sur la droite est vers le haut, de sorte que le moment est dans le sens antihoraire et égale $+35\cdot0.40=+14\,\mathrm{N\,m}$. Un second couple de forces $20\,\mathrm N$ séparées par $0.30\,\mathrm m$ tend à tourner le corps dans le sens horaire. Sa contribution est $-20\cdot0.30=-6\,\mathrm{N\,m}$. Chaque couple a zéro résultat, donc ensemble ils donnent un résultat zéro et un moment de $+14-6=+8\,\mathrm{N\,m}$. Un troisième couple de $8\,\mathrm{N\,m}$ dans le sens horaire annulerait le moment total.

::grafico{assi=0 uguale=1 linee="0,0 .4,0;.7,0 1,0" vettori="0,0,0,-.28,35 N;.4,0,.4,.28,35 N;.7,0,.7,.16,20 N;1,0,1,-.16,20 N" etichette=".2,.07,0.40 m;.85,-.08,0.30 m" xmin=-.13 xmax=1.14 ymin=-.37 ymax=.36 titolo="Couple dans le sens antihoraire sur le couple gauche et dans le sens horaire sur le couple droit. Les moments s’ajoutent à leurs signes."}
:::

## Poutres sur deux appuis

:::osservazione{#travi titolo="Déterminer les réactions d’appui"}
Un **appui** est un repos sur lequel le faisceau est placé et qui le pousse vers le haut avec une réaction verticale. Les réactions de deux supports A et B sont indiquées par $R_A$ et $R_B$.

Pour un faisceau horizontal de longueur $L$ entre deux supports, un seul poids $P$ à la distance $a$ de A donne la réaction $R_B=\dfrac{Pa}{L}$ à l’autre support si le poids du faisceau est négligeable. La formule suit des moments autour de A, qui éliminent $R_A$, parce que $R_A$ agit à A et a un bras à zéro moment. Le poids $P$ a un bras $a$ et un moment dans le sens horaire, la réaction $R_B$ a un bras $L$ et un moment dans le sens antihoraire. La somme des moments est zéro, donc
$$
R_BL-Pa=0,\qquad R_B=\frac{Pa}{L}.
$$
L’équilibre vertical $R_A+R_B-P=0$ donne alors $R_A=P-R_B$.

Pour $L=4\,\mathrm m$, $a=1\,\mathrm m$ et $P=100\,\mathrm N$, nous trouvons
$$
R_B=\frac{100\,\mathrm N\cdot1\,\mathrm m}{4\,\mathrm m}=25\,\mathrm N,\qquad
R_A=100\,\mathrm N-25\,\mathrm N=75\,\mathrm N.
$$
Si le faisceau a son propre poids, il est ajouté comme force verticale à son **centre de gravité**, le point où le poids d’un corps est considéré comme agissant. Un faisceau est **uniforme** lorsqu’il est fait d’un seul matériau et a la même épaisseur tout au long. Son centre de gravité est alors au milieu. Un faisceau uniforme de poids $40\,\mathrm N$ ajoute $20\,\mathrm N$ à chaque réaction, car son poids agit au point médian. Les réactions deviennent $R_B=45\,\mathrm N$ et $R_A=95\,\mathrm N$.

Le même résultat est vérifié avec des moments sur B, qui donnent $R_A\cdot4=100\cdot3+40\cdot2=380$, en newton mètres, donc $R_A=95\,\mathrm N$.
:::

:::esempio{titolo="Perte de contact en présence d’une charge au-delà d’un appui"}
Une charge est **surplombant** lorsqu’elle agit sur une partie du faisceau au-delà d’un support. Un **un simple soutien** ne pousse vers le haut, car le faisceau repose dessus sans être attaché.

Les supports A et B sont séparés par $3\,\mathrm m$. Un faisceau de poids négligeable s’étend à droite de B. Une charge $90\,\mathrm N$ est $4\,\mathrm m$ de A, donc $1\,\mathrm m$ au-delà de B. Prendre des moments autour de A nécessite $3R_B=90\cdot4$, donc $R_B=\dfrac{360}{3}\,\mathrm N=120\,\mathrm N$. L’équilibre vertical donnerait $R_A=90-120=-30\,\mathrm N$. A aurait besoin d’une force vers le bas, qu’un simple support n’exerce pas, donc le faisceau soulève A et tourne autour de B.

Un **contrepoids** est un poids ajouté pour équilibrer un autre. Avec un contrepoids $60\,\mathrm N$ $0.50\,\mathrm m$ de A, les moments autour de A gagnent le terme $60\cdot0.50$ et le poids total devient $90\,\mathrm N+60\,\mathrm N=150\,\mathrm N$. Alors
$$
R_B=\frac{90\cdot4+60\cdot0.50}{3}\,\mathrm N=130\,\mathrm N,\qquad
R_A=150\,\mathrm N-130\,\mathrm N=20\,\mathrm N.
$$
Les deux réactions pointent maintenant vers le haut, de sorte que les supports peuvent les fournir.

Un contrôle indépendant prend des moments sur B, par rapport auxquels $R_A$ est $3\,\mathrm m$ à gauche, la charge $1\,\mathrm m$ à droite et le contrepoids $2.50\,\mathrm m$ à gauche. La somme est $-20\cdot3-90\cdot1+60\cdot2.50=-60-90+150=0$, en newton mètres.

::grafico{assi=0 uguale=1 linee="-.25,0 4.32,0;-.16,-.28 0,0 .16,-.28 -.16,-.28;2.84,-.28 3,0 3.16,-.28 2.84,-.28" vettori=".5,0,.5,-.56,60 N;4,0,4,-.84,90 N" punti="0,0,pieno,A;3,0,pieno,B" etichette=".62,.24,0.50 m;2.75,.24,3 m;4.05,.24,4 m" xmin=-.55 xmax=4.7 ymin=-1.07 ymax=.55 titolo="Avec le contrepoids 60 N en place, la charge au-delà de B peut être portée par les deux supports"}
:::

## Centre de gravité

:::definizione{#baricentro titolo="Position du poids résultant"}
Chaque partie d’un corps a son propre poids. Le **centre de gravité** $G$ est le point où le poids total est appliqué pour obtenir le même moment que tous les poids des pièces.

Le poids d’une masse $m$ est $P=mg$. La masse est mesurée en kilogrammes, symbole $\mathrm{kg}$. La lettre $g$ est le poids de chaque kilogramme et à la surface de la Terre est d’environ $9.8\,\mathrm{N/kg}$. Le champ gravitationnel est *uniforme* lorsque $g$ est le même à chaque point du corps. Le **centre de masse** est le point dont la position est la moyenne des positions des masses, chaque position comptant en proportion de sa masse. Dans un champ uniforme, le centre de gravité coïncide avec le centre de masse.

Une masse de $1\,\mathrm{kg}$ est fixée à $x=0$ et une masse de $3\,\mathrm{kg}$ à $x=4\,\mathrm m$. La coordination du centre de gravité est obtenue en multipliant chaque masse par sa position, en ajoutant les produits et en divisant par la masse totale.
$$
x_G=\frac{1\,\mathrm{kg}\cdot0\,\mathrm m+3\,\mathrm{kg}\cdot4\,\mathrm m}{1\,\mathrm{kg}+3\,\mathrm{kg}}=\frac{12\,\mathrm{kg\,m}}{4\,\mathrm{kg}}=3\,\mathrm m.
$$
Le centre de gravité est plus proche de la masse la plus grande.

Avec des lettres, les masses sont numérotées $m_1,m_2,\dots$ et leurs positions $x_1,x_2,\dots$ Le symbole $m_i$ indique l’une de ces masses et $x_i$ sa position. Pour les masses $m_i$ fixées le long d’une droite aux positions $x_i$, la coordonnée du centre de gravité est $x_G=\dfrac{\sum m_i x_i}{\sum m_i}$. Une moyenne calculée de cette façon est appelée une **moyenne pondérée**.

La formule suivante est la suivante : le poids total à $x_G$ doit avoir le même moment que la somme des poids individuels. Pour deux masses, avec des moments pris sur l’origine,
$$
(m_1+m_2)\,g\,x_G=m_1g\,x_1+m_2g\,x_2.
$$
Le facteur $g$ annule, car il multiplie chaque terme. La division par $m_1+m_2$ donne la formule.

Le point médian est le centre de gravité d’une tige uniforme de coupe transversale constante, c’est-à-dire avec la même épaisseur à chaque point, par symétrie. En effet, chaque tronçon à gauche du point médian est assorti d’un tronçon égal à droite. L’ajout d’une masse à droite du centre de gravité d’origine déplace la moyenne pondérée vers la droite. La nouvelle position se situe entre l’ancienne position et celle de la masse ajoutée.
:::

:::esempio{titolo="Ramener le centre de masse au milieu"}
Une tige uniforme de masse $3\,\mathrm{kg}$ s’étend de $x=0$ à $x=2\,\mathrm m$. Son centre de gravité est au milieu, $1\,\mathrm m$. Dans le calcul, la tige compte donc comme $3\,\mathrm{kg}$ à $x=1\,\mathrm m$. L’ajout de $1\,\mathrm{kg}$ à la fin droite, à $x=2\,\mathrm m$, donne
$$
x_G=\frac{3\cdot1+1\cdot2}{3+1}\,\mathrm m=1.25\,\mathrm m.
$$
Le déplacement est de $1.25\,\mathrm m-1\,\mathrm m=0.25\,\mathrm m=25\,\mathrm{cm}$ (centimètres), vers la masse ajoutée.

Pour ramener le centre de gravité à $x=1\,\mathrm m$, une masse peut être ajoutée à $x=0$. Vers le milieu, le poids de la tige a un bras zéro moment et les deux poids ajoutés ont des bras égaux de $1\,\mathrm m$ sur les côtés opposés. Leurs moments sont opposés et annuler si les deux poids sont égaux. L’équilibre nécessite donc un autre $1\,\mathrm{kg}$. Le même résultat est le suivant : la moyenne pondérée est égale à sa valeur initiale. En effet $\dfrac{1\cdot0+3\cdot1+1\cdot2}{1+3+1}\,\mathrm m=\dfrac55\,\mathrm m=1\,\mathrm m$.

Dans le diagramme $P_a$, le poids de la tige, appliqué au point médian $C$, et $P_m$ le poids de la masse ajoutée à $B$.

::grafico{assi=0 uguale=1 linee="-.12,0 2.12,0" vettori="1,0,1,-.45,P_a;2,0,2,-.15" punti="0,0,pieno,O;1,0,pieno,C;1.25,0,pieno,G;2,0,pieno,B" etichette=".94,.24,1 m;1.35,-.26,1.25 m;2,.22,2 m;2.07,-.19,P_m" xmin=-.25 xmax=2.43 ymin=-.6 ymax=.42 titolo="Avant d’ajouter le contrepoids, G se situe entre C, le point médian de la tige, et la masse ajoutée à B"}
:::

## Stabilité et basculement

:::teorema{#stabilita titolo="La verticale passant par le centre de gravité"}
La **base d’appui** est la partie de la surface délimitée par les points où un corps le touche. Pour une boîte, c’est la face inférieure. La *verticalement à travers le centre de gravité* est la ligne verticale passant par ce point, c’est-à-dire la ligne d’action du poids.

Avec seulement le poids et les réactions d’un support horizontal, l’équilibre exige que la verticale à travers le centre de gravité réponde à la base de support. Quand il atteint le bord, le système est à son **seuil**, le cas limite entre l’équilibre et le basculement. Lorsqu’il se trouve au-delà du bord, le poids a un moment qui tend à donner un coup de bout au corps sur le bord, c’est-à-dire le bord de la base sur lequel le corps tourne.

Un poussoir horizontal $F$ à la hauteur $h$ a un moment $Fh$ sur le bord vers lequel le corps tend à tourner. Le bras est $h$ parce que la poussée est horizontale et sa droite passe à la hauteur $h$ au-dessus du bord, qui se trouve sur la surface. Si le poids est $P$ et que sa ligne d’action est à la distance $b$ de ce bord, le poids a un moment $Pb$ dans la direction opposée, qui maintient le corps sur sa base. Au seuil $Fh=Pb$.

La friction doit également être suffisante pour éviter de glisser avant ce seuil. **frottement statique** est la force avec laquelle la surface s’oppose au glissement d’un corps au repos. Sa valeur maximale est le produit du coefficient de frottement statique et de la réaction verticale de la surface, comme dans le chapitre sur les forces.
:::

:::esempio{titolo="Comparer les risques de glissement et de basculement"}
Une boîte pesant $200\,\mathrm N$ repose sur une surface horizontale. La verticale passant par son centre de gravité est $0.20\,\mathrm m$ du bord de basculement. Une poussée horizontale appliquée $0.80\,\mathrm m$ au-dessus de la surface atteint le seuil de rotation, donné par $Fh=Pb$, à
$$
F_{\mathrm{rib}}=\frac{200\cdot0.20}{0.80}\,\mathrm N=50\,\mathrm N.
$$
Le sous-titre « côte » abrévie le *ribaltamamento* italien.

Avant de bouger, la réaction verticale est $200\,\mathrm N$, car elle équilibre le poids. Avec un coefficient de frottement statique de $0.20$, le frottement maximal est de $0.20\cdot200\,\mathrm N=40\,\mathrm N$. Lorsque la poussée augmente lentement, elle atteint $40\,\mathrm N$ avant $50\,\mathrm N$, de sorte que la boîte commence à glisser. Avec un coefficient de $0.40$, le seuil de glissement passe à $0.40\cdot200\,\mathrm N=80\,\mathrm N$. Puisque $50\,\mathrm N$ est inférieur à $80\,\mathrm N$, le seuil de basculement est atteint en premier et le pointage de la boîte est dépassé. L’équation du moment identifie la rotation possible, tandis que le frottement détermine si la boîte reste au repos assez longtemps pour l’atteindre.

Dans le graphique, la courbe $F=\dfrac{40}{h}$ est la poussée de basculement, la hauteur $h$ variant, et les deux droites horizontales sont les seuils de glissement.

::grafico{f="40/x;40;80" legenda="basculement;frottement 0,20;frottement 0,40" punti=".8,50,pieno,R;.8,40,pieno,S;.8,80,pieno,T" xmin=.45 xmax=1.1 ymin=30 ymax=96 nomi="h (m),F (N)" titolo="À 0,80 m, le seuil de basculement se situe entre les deux seuils coulissants."}
:::

:::osservazione{titolo="Inclinaison de la surface de support"}
Une pente est un plan à angle $\theta$ par rapport à l’horizontale. Le côté *descente* est le côté inférieur. Pour une boîte sur une pente, $h$ est mesurée perpendiculairement à la base, du plan au centre de gravité, et $b$ le long du plan, de la projection perpendiculaire du centre de gravité au bord de descente. La **projection perpendiculaire** du centre de gravité est le point de la base atteint en se déplaçant de lui à un angle droit vers le plan.

Le poids reste vertical, de sorte que lorsque le plan est incliné par $\theta$, la verticale passant par le centre de gravité atteint la base plus loin en descente que la projection. Le centre de gravité, sa projection et le point où la verticale rencontre la base forment un triangle à angle droit. L’un des côtés plus courts est $h$. L’angle au centre de gravité, entre la perpendiculaire au plan et la verticale, est égal à $\theta$. La **tangente** d’un angle, écrit $\tan\theta$, est le rapport du côté faisant face à l’angle par rapport à l’autre côté plus court. Le côté faisant face à $\theta$, c’est-à-dire la distance entre la projection et le point où la verticale rencontre la base, a donc une longueur $h\tan\theta$.

Le corps est à son seuil lorsque cette distance est égale à $b$, parce que la verticale atteint alors le bord, de sorte que le seuil de basculement est $h\tan\theta=b$. Avec $h=0.30\,\mathrm m$ et $b=0.15\,\mathrm m$ il nécessite
$$
\tan\theta=\frac{b}{h}=\frac{0.15}{0.30}=0.50,
$$
qui correspond à un angle d’environ $27^\circ$.

Sur une pente, le glissement commence lorsque $\tan\theta$ atteint le coefficient de frottement statique, car $\tan\theta$ est le rapport de la partie du poids parallèle au plan à la partie perpendiculaire à celui-ci. Un coefficient de frottement statique inférieur à $0.50$ ferait glisser la boîte en premier.
:::
