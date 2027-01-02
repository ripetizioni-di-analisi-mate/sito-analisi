---
titolo: "Équilibre d’un point matériel"
sommario: "Dresser le bilan des forces et écrire les conditions d’équilibre à partir de leurs composantes. Étudier les plans inclinés, les frottements et les forces de liaison."
---

## Conditions d’équilibre

:::teorema{#condizioni titolo="Résultante nulle"}
Une **force** est une poussée ou une traction qu’un corps exerce sur un autre. Son unité est le **newton**, symbole $\mathrm N$. Un objet d’une masse de $100$ grammes pèse environ $1\,\mathrm N$.

Un **point matériel** est un corps que l’on assimile à un point unique. Ce modèle convient lorsque la forme et les rotations du corps n’interviennent pas dans le problème étudié. Dans le cas d’un anneau tiré par trois cordes, on cherche uniquement à savoir si l’anneau se déplace. On l’assimile donc à un point.

Un point matériel est en **équilibre statique** s’il reste au repos par rapport à un **référentiel inertiel**. Dans un tel référentiel, un corps qui ne subit aucune force reste au repos ou se déplace en ligne droite à vitesse constante. Dans ce chapitre, on utilise le référentiel lié au sol de la salle de classe, que l’on suppose inertiel.

La **résultante** est la somme vectorielle de toutes les forces extérieures, c’est-à-dire des forces que les autres corps exercent sur le point matériel. On la note $\vec R$. La flèche indique qu’il s’agit d’un vecteur, caractérisé par une norme (ici l’intensité de la force en newtons), une direction et un sens. À l’équilibre, la résultante est le **vecteur nul** $\vec 0$, c’est-à-dire le vecteur de norme nulle.

Pour calculer la résultante, on choisit deux axes perpendiculaires $x$ et $y$ et on fixe un sens positif sur chacun d’eux. La **composante** d’une force suivant un axe est la partie de cette force qui agit dans la direction de l’axe. Elle porte le signe $+$ si elle est orientée dans le sens positif, et le signe $-$ dans le cas contraire. L’axe $x$ étant positif à droite, une force de $6\,\mathrm N$ à gauche a la composante $F_x=-6\,\mathrm N$. Dans un plan, la condition $\vec R=\vec 0$ est équivalente à deux équations indépendantes, à satisfaire ensemble :
$$
\begin{cases}
R_x=\sum F_x=0,\\
R_y=\sum F_y=0.
\end{cases}
$$
Le symbole $\sum$ est la lettre majuscule grecque sigma et est lu « somme de ». L’expression $\sum F_x$ désigne la somme des composantes le long de $x$ de toutes les forces, chacune avec son signe, et $R_x$ est la composante du résultat le long de $x$.

Si la particule est déjà au repos et que le résultat reste nul, la particule reste au repos. Si elle se déplace déjà, un zéro résultat maintient sa vitesse.
:::

:::esempio{titolo="Un anneau en équilibre sur un guide"}
Une bague est filetée sur un guide horizontal, c’est-à-dire une tige le long de laquelle elle glisse. Deux cordes le tirent le long du guide. Le premier exerce une force de $11\,\mathrm N$ à droite et le second une force de $6\,\mathrm N$ à gauche. La droite est considérée comme positive, de sorte que la première force a la composante $+11\,\mathrm N$ et la seconde $-6\,\mathrm N$. Leur somme est
$$
R_x=11\,\mathrm N-6\,\mathrm N=5\,\mathrm N.
$$
Une troisième corde porte la somme à zéro si son composant $F_{3x}$ satisfait $5\,\mathrm N+F_{3x}=0$, donc $F_{3x}=-5\,\mathrm N$. La troisième corde exerce donc $5\,\mathrm N$ à gauche.

Toutes les forces agissent le long du guide horizontal, donc aucune d’entre elles n’a de composante verticale et l’équation $R_y=0$ est déjà satisfaite.
:::

:::osservazione{titolo="Une force nette zéro peut maintenir des vitesses différentes"}
Un chariot est sur une piste horizontale sans **frottement**, c’est-à-dire sans la force de contact qui empêche le glissement. Une force de $6\,\mathrm N$ à droite et une de $6\,\mathrm N$ à gauche agir sur le chariot, donc $R_x=6\,\mathrm N-6\,\mathrm N=0$. Le poids est équilibré verticalement par la réaction de la piste, c’est-à-dire par la force avec laquelle la piste supporte le chariot. Le résultat est donc zéro.

Si le chariot commence au repos, il reste dans sa position initiale. Si au contraire il passe par ce point avec une vitesse de $2\,\mathrm{m/s}$ à droite, il maintient cette vitesse aussi longtemps que l’équilibre de force reste le même. Dans le prochain $3\,\mathrm s$, il voyage donc
$$
2\,\mathrm{m/s}\cdot3\,\mathrm s=6\,\mathrm m.
$$
La condition $\vec R=\vec 0$ établit que la vitesse est maintenue. Pour conclure que le chariot reste au repos, il est donc également nécessaire de savoir que sa vitesse initiale est nulle.

::grafico{f="2*x;0" nomi="t (s),x (m)" punti="3,6,pieno,A;3,0,pieno,B" legenda="\text{chariot mobile};\text{chariot fixe}" xmin=0 xmax=4 ymin=-1 ymax=9 titolo="Avec le même équilibre de force, la pente dépend de la vitesse initiale."}
:::

## Représenter et projeter les forces

:::osservazione{#componenti titolo="Un corps à la fois"}
Le **diagramme du corps libre** est le dessin d’un seul corps, isolé des autres, avec une flèche pour chaque force extérieure agissant sur lui. Pour un crochet suspendu à une corde il y a deux flèches. La première est le **poids**, c’est-à-dire la force avec laquelle la Terre attire le crochet, vertical et vers le bas. La seconde est la **tension**, c’est-à-dire la force avec laquelle la corde tendue tire le crochet. La force que le crochet exerce sur la corde agit sur la corde, donc elle appartient au diagramme de la corde.

Une fois les axes choisis, chaque force est résolue, c’est-à-dire que ses deux composantes sont calculées. Le composant le long d’un axe est aussi appelé **projection** et est positif s’il pointe dans le sens positif de l’axe. L’expression $\vec R=(6;8)\,\mathrm N$ signifie $R_x=6\,\mathrm N$ et $R_y=8\,\mathrm N$.

La force qui équilibre un groupe de forces est appelée la **force d’équilibrage** et est le contraire de leur résultat, c’est-à-dire qu’elle a les mêmes composantes avec le signe changé. Pour $\vec R=(6;8)\,\mathrm N$, la force d’équilibrage est $\vec F=(-6;-8)\,\mathrm N$. Les deux éléments sont les jambes d’un triangle à angle droit et la flèche de la force est l’hypoténuse. Par le théorème de Pythagore, la norme est
$$
F=\sqrt{6^2+8^2}\,\mathrm N=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
Le résultat est vérifié en remplaçant les deux composantes dans la somme, qui donne $6\,\mathrm N-6\,\mathrm N=0$ le long de $x$ et $8\,\mathrm N-8\,\mathrm N=0$ le long de $y$.
:::

::grafico{assi=0 uguale=1 vettori="0,0,6,0,6 N;0,0,0,8,8 N;0,0,-6,-8" punti="0,0,pieno,O" etichette="-2.1,-5,F" xmin=-8 xmax=8 ymin=-10 ymax=10 titolo="Force d’équilibrage F sur l’anneau O. Les éléments de la flèche diagonale s’opposent aux deux forces données"}

:::esempio{titolo="Une corde avec une direction prescrite"}
Les forces qui agissent déjà sur un anneau ont donc $\vec R=(16;-18)\,\mathrm N$, ce qui signifie $16\,\mathrm N$ à droite et $18\,\mathrm N$ vers le bas. Une corde est ajoutée, pointée vers le haut et vers la gauche, qui monte des unités $3$ pour chaque unité $4$ de distance horizontale.

Un cordon qui avance $4$ horizontalement et qui monte $3$ a une longueur $\sqrt{4^2+3^2}=\sqrt{25}=5$, par théorème de Pythagore. La tension $T$ est dirigée le long de la corde, de sorte que ses composantes sont à $T$ comme les côtés $4$ et $3$ sont à la longueur $5$. Les dimensions des composantes sont $\dfrac45 T$ horizontalement et $\dfrac35 T$ verticalement.

L’équilibre horizontal, avec positif vers la droite, est
$$
16\,\mathrm N-\frac45T=0
\quad\Longrightarrow\quad
T=16\,\mathrm N\cdot\frac54=20\,\mathrm N.
$$
La flèche $\Longrightarrow$ est « donc ». À cette tension, la composante verticale du câble est $\dfrac35\cdot20\,\mathrm N=12\,\mathrm N$ vers le haut, tandis que l’équilibre nécessite $18\,\mathrm N$ vers le haut. Le déficit est de $18\,\mathrm N-12\,\mathrm N=6\,\mathrm N$. Un **cravate** est donc ajouté, c’est-à-dire une deuxième corde qui fonctionne en tirant, verticalement et avec $6\,\mathrm N$ vers le haut. La somme de toutes les forces est
$$
\left(16-16;\,-18+12+6\right)\,\mathrm N=(0;0)\,\mathrm N,
$$
Donc l’anneau est en équilibre.

Dans le dessin, les forces sont disposées **tête à queue**, c’est-à-dire que chaque flèche commence à partir de la pointe de la précédente. Le résultat est zéro lorsque les flèches forment un polygone fermé. À partir de l’origine, le résultat donné est tiré. La tension inclinée $T$, avec les composantes $(-16;12)\,\mathrm N$, retourne ensuite le chemin vers l’axe vertical, à $-6\,\mathrm N$. La liaison verticale $T_v$ ferme le chemin à l’origine. Sans cette cravate, le polygone reste ouvert par $6\,\mathrm N$ et les points qui en résultent vers le bas.

::grafico{uguale=1 nomi="Fₓ (N),Fᵧ (N)" vettori="0,0,16,-18,R;16,-18,0,-6,T;0,-6,0,0,Tᵥ" punti="16,-18,pieno;0,-6,pieno" xmin=-6 xmax=20 ymin=-21 ymax=7 titolo="La fermeture du polygone de force nécessite le segment vertical de 6 N."}
:::

## Cordes verticales

::::teorema{#corde titolo="Répartir une charge"}
Un **cordon idéal** est un cordon de masse négligeable qui ne s’étire pas. Quand il est tendu, il tire le corps, il est attaché à son propre sens, vers le point de suspension. La norme de cette force est la tension $T$.

Si un corps de poids $P$ au repos est supporté par un seul cordon vertical, la tension est $T=P$. Avec deux cordons verticaux qui le supportent d’en haut, $T_1+T_2=P$, où $T_1$ et $T_2$ sont les tensions des deux cordons.

Lorsque le problème donne la masse $m$ en kilogrammes ($\mathrm{kg}$), le poids est calculé avec $P=mg$. Le nombre $g$ est le poids d’un kilogramme et est mesuré en newtons par kilogramme ($\mathrm{N/kg}$). Sur Terre, il est d’environ $9.8\,\mathrm{N/kg}$, arrondi à $10\,\mathrm{N/kg}$ dans de nombreux exercices. Avec cette valeur, un corps de masse $9\,\mathrm{kg}$ pèse $9\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=90\,\mathrm N$.

:::dimostrazione
En haut, c’est positif. Les tensions ont ensuite les composantes $+T_1$ et $+T_2$ et le poids a la composante $-P$. La condition d’équilibre $R_y=0$ devient $T_1+T_2-P=0$, donc $T_1+T_2=P$. Avec un seul cordon, la même équation est $T-P=0$, donc $T=P$.
:::
::::

:::esempio{titolo="Du total à une seule tension"}
Deux cordons verticaux supportent une bague pesant $84\,\mathrm N$. La tension mesurée dans le premier cordon est $30\,\mathrm N$. La relation $T_1+T_2=P$ donne la seconde :
$$
T_2=P-T_1=84\,\mathrm N-30\,\mathrm N=54\,\mathrm N.
$$
Si seulement le poids était connu, la relation aurait plusieurs paires de solutions, comme $40\,\mathrm N$ et $44\,\mathrm N$. La valeur de $\dfrac{84}{2}\,\mathrm N=42\,\mathrm N$ pour chaque cordon est obtenue en ajoutant l’hypothèse que les deux tensions sont égales.
:::

:::esempio{titolo="Support d’une charge soumise à deux limites"}
Un point de pesage $90\,\mathrm N$ est supporté par deux cordes verticales. La première résiste à une tension de $35\,\mathrm N$ au maximum et la seconde $60\,\mathrm N$ au maximum. Les deux tensions s’ajoutent au poids, donc $T_1+T_2=90\,\mathrm N$ et $T_2=90\,\mathrm N-T_1$.

La deuxième corde porte au plus $60\,\mathrm N$, donc la première porte au moins $90\,\mathrm N-60\,\mathrm N=30\,\mathrm N$. La première porte au plus $35\,\mathrm N$, donc la seconde porte au moins $90\,\mathrm N-35\,\mathrm N=55\,\mathrm N$. Le symbole $\leq$ est « inférieur ou égal à ». Les deux tensions s’amenuisent

$$
30\,\mathrm N\leq T_1\leq35\,\mathrm N,\qquad
55\,\mathrm N\leq T_2=90\,\mathrm N-T_1\leq60\,\mathrm N.
$$

Ces intervalles contiennent les distributions de charge admissibles, c’est-à-dire celles qui se situent dans les deux limites. L’un d’eux est choisi si le réglage des cordes le permet. La paire $T_1=32\,\mathrm N$ et $T_2=58\,\mathrm N$ s’ajoute à $90\,\mathrm N$ et se situe dans les deux limites. Une division égale donnerait $45\,\mathrm N$ à chaque corde et dépasserait la limite de $35\,\mathrm N$ de la première corde.

::grafico{f="90-x" nomi="T₁ (N),T₂ (N)" punti="30,60,pieno,A;35,55,pieno,B" segmenti="27,60,30,60;35,52,35,55" xmin=27 xmax=39 ymin=50 ymax=64 titolo="L’équilibre corrige la droite. Les limites mécaniques des câbles limitent les options au segment de A à B."}
:::

## Ressorts en équilibre

:::teorema{#molla titolo="Déformation requise par la charge"}
Un ressort sans charge a une longueur propre, appelé la **longueur naturelle**. L’**extension** $x$ est la différence entre la longueur du ressort tendu et la longueur naturelle. Un ressort étiré tire le corps suspendu avec une force appelée **force du ressort** ou force de rappel. Dans le **plage élastique linéaire**, c’est-à-dire tant que la force est directement proportionnelle à l’extension (si l’extension double, la force double aussi), la force du ressort est de $kx$. Le nombre $k$ est la **constante du ressort**, également appelé rigidité. Il est mesuré en newtons par mètre ($\mathrm{N/m}$) et donne le nombre de newtons nécessaires pour étirer le ressort d’un mètre.

Un corps de poids $P$ suspendu à un ressort vertical est au repos lorsque la force du ressort ascendant équilibre le poids vers le bas. Avec $x\ge0$ (le symbole $\ge$ est l’expression « plus grand que ou plus grand que »), cela donne
$$
kx=P
\quad\Longrightarrow\quad
x=\frac Pk.
$$
Le rapport $\dfrac{P}{k}$ est une longueur, puisque les newtons sont divisés par newtons par mètre et par mètres.

Avec $P=16\,\mathrm N$ et $k=200\,\mathrm{N/m}$, le résultat est
$$
x=\frac{16\,\mathrm N}{200\,\mathrm{N/m}}=0.08\,\mathrm m=8\,\mathrm{cm}.
$$
Si, pour ce ressort, la proportionnalité n’a été vérifiée par mesure que jusqu’à $0.06\,\mathrm m$, c’est-à-dire jusqu’à une force de $200\,\mathrm{N/m}\cdot0.06\,\mathrm m=12\,\mathrm N$, le résultat de $8\,\mathrm{cm}$ est en dehors de l’intervalle vérifié. Une description du ressort au-delà de cette limite est nécessaire pour connaître la déformation réelle.

La même balance s’applique horizontalement, lorsque la force du ressort équilibre les autres forces le long de l’axe du ressort. Il tient aussi pour un ressort comprimé, c’est-à-dire un raccourci par rapport à sa longueur naturelle. Dans ce cas, $x$ est le raccourcissement et le ressort pousse. Deux ressorts verticaux côte à côte, de même longueur naturelle, supportant le même corps ont la même extension $x$, et leurs forces s’ajoutent. Avec les constantes $100\,\mathrm{N/m}$ et $300\,\mathrm{N/m}$ et un poids de $24\,\mathrm N$, $(100+300)\,\mathrm{N/m}\cdot x=24\,\mathrm N$, donc $x=0.06\,\mathrm m$.
:::

::grafico{f="16" linee="0,0 6,12" segmenti="6,12,8,16" nomi="x (cm),F (N)" punti="6,12,pieno,B;8,16,vuoto,A" xmin=0 xmax=10 ymin=0 ymax=23 titolo="B marque la fin de la plage vérifiée. L’extension en tirets répond à la droite de charge 16 N à A, à 8 cm."}

:::esempio{titolo="Équilibre d’un ressort en présence d’une butée"}
Un ressort vertical de rigidité $k=250\,\mathrm{N/m}$ supporte un poids qui descend à une distance de $x$ de la longueur naturelle du ressort. En dessous du poids, il y a un arrêt, c’est-à-dire une surface horizontale rigide qui arrête sa descente, à la distance $x_s=0.04\,\mathrm m=4\,\mathrm{cm}$. L’arrêt pousse le poids vers le haut seulement. Cette poussée est une **réaction normale**, c’est-à-dire une force de contact perpendiculaire à la surface de support. Sa norme est écrite en italique $N$, alors que la $\mathrm N$ verticale est le symbole du newton.

Sans l’arrêt, un poids de $18\,\mathrm N$ serait en équilibre avec
$$
x=\frac{18}{250}\,\mathrm m=0.072\,\mathrm m=7.2\,\mathrm{cm},
$$
qui est au-delà de la position de l’arrêt. Le poids se repose donc à $x_s$. Dans cette position, le ressort exerce $kx_s=250\,\mathrm{N/m}\cdot0.04\,\mathrm m=10\,\mathrm N$ vers le haut. L’équilibre vertical $10\,\mathrm N+N-18\,\mathrm N=0$ donne $N=8\,\mathrm N$.

Le contact commence lorsque le poids est $P=kx_s=10\,\mathrm N$. Les deux cas sont les suivants.

- Pour un poids inférieur à $10\,\mathrm N$, le corps reste au-dessus de l’arrêt, donc $x=\dfrac Pk$ et $N=0$.
- Pour un poids supérieur à $10\,\mathrm N$, la position reste à $x_s$ et le ressort exerce toujours $10\,\mathrm N$. Seule la réaction de l’arrêt augmente, et c’est $N=P-10\,\mathrm N$.

L’équation d’équilibre change lorsque la **contrainte** active change, c’est-à-dire l’objet qui limite le mouvement du corps (ici l’arrêt). Si le poids est en contact et que sa masse est lentement réduite, la réaction retourne à zéro à $P=10\,\mathrm N$. En dessous de ce seuil, le poids soulève l’arrêt.

::grafico{linee="0,0 10,4 24,4" nomi="P (N),x (cm)" punti="10,4,pieno,C;18,4,pieno" xmin=0 xmax=24 ymin=0 ymax=6 titolo="En C, la force normale est toujours nulle. Au-delà de C, la réaction augmente alors que l’extension reste à 4 cm."}
:::

## Plans inclinés

::::teorema{#piano titolo="Axes parallèles et perpendiculaires au plan"}
Un **plan incliné** est une surface plane en pente, telle qu’une rampe. Vu de côté, la rampe est un triangle à angle droit avec la hauteur $h$, la base horizontale $b$ et le côté incliné $\ell$ (la lettre l), qui est l’hypoténuse. L’angle entre le plan et l’horizontale est écrit avec la lettre grecque $\alpha$ (alpha), avec $0\leq\alpha<90^\circ$.

Dans un triangle à angle droit, le **sinus** d’un angle aigu, écrit $\sin\alpha$, est le rapport du côté opposé à l’angle par rapport à l’hypoténuse. Le **Cosinus**, écrit $\cos\alpha$, est le rapport du côté adjacent à l’angle de l’hypoténuse. Dans le triangle de la rampe, le côté opposé à $\alpha$ est la hauteur et le côté adjacent est la base, de sorte que
$$
\sin\alpha=\frac{h}{\ell},\qquad\cos\alpha=\frac{b}{\ell}.
$$
Pour une rampe avec $h=3\,\mathrm m$, $b=4\,\mathrm m$ et $\ell=5\,\mathrm m$, $\sin\alpha=\dfrac35$ et $\cos\alpha=\dfrac45$. Pour un angle de $30^\circ$, $\sin30^\circ=\dfrac12$. Pour un angle de $45^\circ$, les deux jambes sont égales, si sinus et cosinus sont égaux.

Sur un plan incliné, un axe est choisi parallèlement au plan et un axe perpendiculaire à celui-ci. Le poids $P$, qui est vertical, est résolu le long de ces deux axes. Le composant parallèle au plan est écrit $P_\parallel$, pointe vers le bas du plan et a une norme $P_\parallel=P\sin\alpha$. La composante perpendiculaire est écrite $P_\perp$, pointe dans le plan et a une norme $P_\perp=P\cos\alpha$.

:::dimostrazione
La verticale est obtenue en tournant l’horizontale à travers un angle droit. La direction perpendiculaire au plan est obtenue en tournant la rampe à travers un angle droit, dans le même sens. Deux droites ont tourné dans le même angle former le même angle entre elles qu’avant. La rampe et l’horizontale forment l’angle $\alpha$, de sorte que la perpendiculaire au plan et la verticale forment également l’angle $\alpha$. Le poids est vertical, de sorte que l’angle entre le poids et la direction dans le plan est $\alpha$.

Les deux composantes et le poids forment un triangle à angle droit, dans lequel le poids $P$ est l’hypoténuse. Le côté adjacent à $\alpha$ est $P_\perp$, donc $\cos\alpha=\dfrac{P_\perp}{P}$ et $P_\perp=P\cos\alpha$. Le côté opposé à $\alpha$ est $P_\parallel$, donc $\sin\alpha=\dfrac{P_\parallel}{P}$ et $P_\parallel=P\sin\alpha$.
:::
::::

:::esempio{titolo="Réaction normale et corde sur une rampe lisse"}
Une rampe **lisse**, c’est-à-dire une rampe sans frottement, a $(h,b,\ell)=(3,4,5)\,\mathrm m$ et supporte un corps de poids $P=60\,\mathrm N$. Les composantes du poids sont :
$$
P_\parallel=60\,\mathrm N\cdot\frac35=36\,\mathrm N,\qquad
P_\perp=60\,\mathrm N\cdot\frac45=48\,\mathrm N.
$$
Une corde parallèle à la rampe maintient le corps au repos. Sur l’axe parallèle seulement la tension, le haut de la rampe, et $P_\parallel$, en bas de la rampe, agir, donc $T=36\,\mathrm N$. Le long de l’axe perpendiculaire, seule la réaction normale, qui se pointe hors du plan, et $P_\perp$ agir, donc $N=48\,\mathrm N$. Avec la résolution, chacune des deux forces inconnues apparaît dans une seule équation.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3" riferimento="2,1.5,36.87,1.5,x,y" vettori="2,1.5,2,-0.5,P" etichette="2.3,-0.3,4 m;4.4,1.5,3 m" xmin=-1 xmax=5.8 ymin=-1 ymax=4.4 titolo="Axes pivotées avec la rampe. Le côté incliné est de 5 m et la flèche de poids reste verticale"}

:::esempio{titolo="Une poussée horizontale sur une pente lisse"}
Une pente lisse est de $3\,\mathrm m$ haut, a une base $4\,\mathrm m$ et un côté incliné de $5\,\mathrm m$. Un bloc pesant $50\,\mathrm N$ est poussé avec une force horizontale de $20\,\mathrm N$, dirigée vers le côté supérieur de la pente. Une corde parallèle à la pente la maintient en équilibre.

La poussée est horizontale et la pente forme l’angle $\alpha$ avec l’horizontale, de sorte que l’angle entre la poussée et la pente est $\alpha$. Les composantes de la poussée sont
$$
20\,\mathrm N\cdot\frac45=16\,\mathrm N\ \text{montée},\qquad
20\,\mathrm N\cdot\frac35=12\,\mathrm N\ \text{dans la pente}.
$$
Les composantes du poids sont :
$$
50\,\mathrm N\cdot\frac35=30\,\mathrm N\ \text{descente},\qquad
50\,\mathrm N\cdot\frac45=40\,\mathrm N\ \text{dans la pente}.
$$
Le long de la pente, avec une pente positive, l’équilibre est de $T+16\,\mathrm N-30\,\mathrm N=0$, donc la corde exerce $T=(30-16)\,\mathrm N=14\,\mathrm N$. Le long de l’axe perpendiculaire, avec le sens positif qui pointe de la pente, l’équilibre est de $N-40\,\mathrm N-12\,\mathrm N=0$, de sorte que la force normale est de $N=(40+12)\,\mathrm N=52\,\mathrm N$.

Les axes étant parallèles et perpendiculaires à la pente, la force horizontale apparaît donc dans les deux équations.
:::

## Frottement et conditions d’équilibre<span id="frottement-et-conditions-du-maintien-au-repos"></span>

:::teorema{#attrito-equilibrio titolo="Déterminer la force nécessaire puis vérifier la limite"}
Le **frottement statique** est la force, parallèle à la surface de contact, avec laquelle une surface rugueuse retient un corps au repos. Sa norme a une valeur maximale, qui est le produit $\mu_s N$. Ici $N$ est la norme de la réaction normale et $\mu_s$ (la lettre grecque mu, avec la $s$ de statique) est le **coefficient de frottement statique**, un nombre sans unités qui dépend des deux surfaces. Avec $\mu_s=0.4$ et $N=40\,\mathrm N$, le maximum est $0.4\cdot40\,\mathrm N=16\,\mathrm N$.

Pour un corps supposé se reposer, la friction requise, avec sa direction, est d’abord obtenue à partir des équations d’équilibre. Sa norme, écrite $f_{\mathrm{rich}}$ (précisement de frottement), est alors comparée à $\mu_s N$. Le repos est admissible, c’est-à-dire que le corps reste vraiment au repos, si $f_{\mathrm{rich}}\leq\mu_sN$ et le corps restent en contact avec la surface. Sur une rampe sans autres forces parallèles au plan, le frottement requis équilibre la composante de pente descendante du poids, donc il agit en montée et équivaut à $P_\parallel$.

Si une corde tire en montée avec la tension $T$, l’équilibre le long de la rampe, avec la montée positive, est $T+f_x-P_\parallel=0$, où $f_x$ est la composante de la friction. Cela donne $f_x=P_\parallel-T$. Le signe de $f_x$ change lorsque $T$ dépasse $P_\parallel$. Avec $P_\parallel=12\,\mathrm N$ et $T=15\,\mathrm N$, le résultat est
$$
f_x=12\,\mathrm N-15\,\mathrm N=-3\,\mathrm N.
$$
Le signe négatif signifie que le frottement requis agit en descente, et sa norme est $3\,\mathrm N$. Si la limite $\mu_sN$ est $4\,\mathrm N$, le repos est admissible parce que $3\,\mathrm N\leq4\,\mathrm N$. Avec les mêmes données, le repos est admissible pour toutes les tensions entre $12\,\mathrm N-4\,\mathrm N=8\,\mathrm N$ et $12\,\mathrm N+4\,\mathrm N=16\,\mathrm N$.
:::

:::osservazione{titolo="Pente maximale sans corde"}
Sur une pente où seul le poids, la réaction normale et le frottement agissent, le frottement requis est $P\sin\alpha$ en montée. Le poids presse le corps sur la pente et la réaction normale est $N=P\cos\alpha$, de sorte que le frottement maximal est $\mu_sP\cos\alpha$. Pour $0\leq\alpha<90^\circ$, le nombre $P\cos\alpha$ est positif, de sorte que les deux membres sont divisés par $P\cos\alpha$ sans changer la direction de l’inégalité. Le rapport $\dfrac{\sin\alpha}{\cos\alpha}$ est appelé **tangente** de l’angle et est écrit $\tan\alpha$. Le symbole $\Longleftrightarrow$ signifie que les deux conditions sont équivalentes.

$$
P\sin\alpha\leq\mu_s P\cos\alpha
\quad\Longleftrightarrow\quad
\tan\alpha\leq\mu_s.
$$

Dans le triangle de pente, la tangente est le rapport hauteur/base, car $\tan\alpha=\dfrac{h}{\ell}\cdot\dfrac{\ell}{b}=\dfrac hb$. Avec $\mu_s=0.5$ et une base de $4\,\mathrm m$, l’état est $\dfrac{h}{4\,\mathrm m}\leq0.5$, donc la hauteur maximale est $0.5\cdot4\,\mathrm m=2\,\mathrm m$.

Le poids $P$ n’apparaît pas dans l’état final. Deux blocs de poids différent, avec le même coefficient, ont donc la même pente limite, car le poids multiplie à la fois la friction requise et la friction maximale. Avec une traction supplémentaire ou pousser les deux quantités changent différemment et le solde complet est utilisé à la place de $\tan\alpha\leq\mu_s$.

La même relation est utilisée pour mesurer $\mu_s$. Une extrémité de la pente est lentement relevée jusqu’à ce que le bloc commence à glisser. Si cela se produit à $h=1.8\,\mathrm m$, avec une base horizontale de $4\,\mathrm m$ mesurée à cet instant, l’estimation est
$$
\mu_s=\frac{1.8\,\mathrm m}{4\,\mathrm m}=0.45,
$$
car au moment du glissement, la friction requise est égale au maximum. Un seul essai dans lequel le bloc reste au repos, par exemple à $h=1.6\,\mathrm m$ avec la même base, ne donne que $\mu_s\geq\dfrac{1.6}{4}=0.40$.

Dans le graphique, la droite de pente est le rapport $\dfrac fN=\dfrac{h}{4\,\mathrm m}$ de frottement requis à la réaction normale.

::grafico{f="x/4;0.5" nomi="h (m),f/N" punti="2,0.5,pieno,C" legenda="\text{rapport requis};\mu_s" xmin=0 xmax=3 ymin=0 ymax=1 titolo="Avec une base fixe de 4 m et un coefficient de 0,5, les deux courbes se rencontrent à une hauteur de 2 m."}
:::

## Cordes inclinées symétriques

::::teorema{#corde-inclinate titolo="Additionner les composantes verticales"}
Un anneau de poids $P$ s’accroche à deux cordes, l’une montant à gauche et l’autre à droite. Les deux cordons sont au même angle $\alpha$ au-dessus de l’horizontale, avec $0<\alpha\leq90^\circ$, et tirent l’anneau dans des sens horizontaux opposés. Si les deux tensions ont la même norme $T$, l’état d’équilibre vertical est
$$
2T\sin\alpha=P.
$$
:::dimostrazione
Chaque tension est l’hypoténuse d’un triangle à angle droit dont les jambes sont la composante horizontale et verticale. Le côté opposé à l’angle $\alpha$ est la composante verticale, qui a donc une norme $T\sin\alpha$ et des points vers le haut.

Les composantes horizontales des deux tensions sont égales en valeur absolue et opposées en sens, leur somme est donc nulle. Verticalement, avec une valeur positive vers le haut, les deux tensions donnent $T\sin\alpha+T\sin\alpha$ et le poids donne $-P$. La condition $R_y=0$ est $2T\sin\alpha-P=0$.
:::
::::

:::esempio{titolo="Une charge suspendue à des fils presque horizontaux"}
Pour $P=48\,\mathrm N$ et $\sin\alpha=\dfrac{3}{5}$, la condition $2T\sin\alpha=P$ devient
$$
2T\cdot\frac35=48\,\mathrm N
\quad\Longrightarrow\quad
T=48\,\mathrm N\cdot\frac56=40\,\mathrm N.
$$
La composante verticale de chaque cordon est $40\,\mathrm N\cdot\dfrac35=24\,\mathrm N$.

Si l’angle est réduit au même poids, $\sin\alpha$ diminue, c’est-à-dire que la fraction de la tension agissant verticalement diminue. La tension augmente alors pour fournir la même composante verticale de $24\,\mathrm N$. Pour les cordons parfaitement horizontaux $\sin\alpha=0$, la composante verticale est nulle pour toute tension et le poids est impossible avec cette disposition seule.
:::

::grafico{assi=0 uguale=1 vettori="0,0,-4,3,T;0,0,4,3;0,0,0,-6,P" etichette="2.4,1.25,T" punti="0,0,pieno,O" xmin=-5 xmax=5 ymin=-7 ymax=4 titolo="Composants horizontaux opposés et composantes verticales ascendants. Une unité de dessin représente 8 N"}

:::esempio{titolo="Cordes formant des angles différents"}
Une bague de poids $50\,\mathrm N$ est supportée par deux cordes à angles différents. Les tensions sont écrites $T_\mathrm s$ pour la corde gauche et $T_\mathrm d$ pour la corde droite. La corde gauche est composée de composantes horizontaux $\dfrac45T_\mathrm s$ et verticaux $\dfrac35T_\mathrm s$. La corde droite est composée de composantes horizontaux $\dfrac35T_\mathrm d$ et verticaux $\dfrac45T_\mathrm d$.

horizontalement, les deux composantes sont opposées, de sorte qu’elles sont égales en valeur absolue et $\dfrac45T_\mathrm s=\dfrac35T_\mathrm d$, c’est-à-dire $4T_\mathrm s=3T_\mathrm d$ après avoir multiplié par $5$. Verticalement, les deux composantes pointent vers le haut et leur somme est le poids. Les deux équations se tiennent ensemble :

$$
\begin{cases}
4T_\mathrm s=3T_\mathrm d,\\[2pt]
\dfrac35T_\mathrm s+\dfrac45T_\mathrm d=50\,\mathrm N.
\end{cases}
$$

La première équation donne $T_\mathrm d=\dfrac43 T_\mathrm s$, de sorte que la tension de droite est plus grande que celle de gauche. Substituant dans la seconde :
$$
\begin{aligned}
\frac35T_\mathrm s+\frac45\cdot\frac43T_\mathrm s&=50\,\mathrm N\\[6pt]
\frac{9}{15}T_\mathrm s+\frac{16}{15}T_\mathrm s&=50\,\mathrm N\\[6pt]
\frac53T_\mathrm s&=50\,\mathrm N\\[6pt]
T_\mathrm s&=50\,\mathrm N\cdot\frac35=30\,\mathrm N.
\end{aligned}
$$
Donc $T_\mathrm d=\dfrac43\cdot30\,\mathrm N=40\,\mathrm N$. Les composantes horizontales sont de grandeur égale $\dfrac45\cdot30\,\mathrm N=24\,\mathrm N$ et $\dfrac35\cdot40\,\mathrm N=24\,\mathrm N$. Les composantes verticaux sont $\dfrac35\cdot30\,\mathrm N=18\,\mathrm N$ et $\dfrac45\cdot40\,\mathrm N=32\,\mathrm N$, et leur somme est $50\,\mathrm N$, c’est-à-dire le poids entier.

::grafico{assi=0 uguale=1 vettori="0,0,-24,18,Tₛ;0,0,24,32;0,0,0,-50,P" etichette="14.5,15.5,Tᵈ" punti="0,0,pieno,O" xmin=-28 xmax=28 ymin=-55 ymax=36 titolo="Les cordes ont des tensions différentes. Les composantes horizontaux annulent et les composantes verticales supportent 50 N."}
:::

## Contact avec une surface

:::osservazione{#contatto titolo="Réaction normale et forces verticales"}
Un support **non adhésifs** est une surface sur laquelle le corps n’est ni collé ni accroché. Une surface de ce genre pousse le corps et ne le retient pas. Pour un support horizontal non adhésif, comme un tableau, la réaction normale se situe donc vers le haut et sa norme est $N\geq0$.

Un corps de poids $P$ repose sur une table et un cordon vertical fixé au plafond le tire vers le haut avec la tension $T$. Avec positif à la hausse, le solde est de $N+T-P=0$, donc $N=P-T$. Avec $P=60\,\mathrm N$ et $T=25\,\mathrm N$, la réaction normale est $35\,\mathrm N$. La formule donne $N\geq0$ seulement pour $0\leq T\leq P$. À $T=P$, le cas limite $N=0$ est trouvé. Pour $T>P$, la formule donnerait une réaction normale négative, c’est-à-dire une force descendante de la table. Le simple contact n’exerce pas une telle force, donc pour $T>P$, le corps ne reste pas au repos sur la table.

La réaction normale est perpendiculaire à la surface au point de contact. Si la surface est inclinée, la réaction normale est inclinée de la verticale. La réaction normale n’a pas de composant le long d’un axe parallèle au plan, de sorte qu’elle n’apparaît pas dans l’équation d’équilibre écrite le long de cet axe.
:::

:::esempio{titolo="Une force normale vers le bas"}
Un corps de poids $P=26\,\mathrm N$ est poussé contre un plafond horizontal par une force ascendante de norme $S$. Le plafond est au-dessus du corps et le repousse de lui-même, de sorte que la force normale par rapport au plafond se trouve en bas. En prenant comme positif, le solde est $S-P-N=0$, donc $N=S-P$. Pour $S=40\,\mathrm N$ ceci donne
$$
N=40\,\mathrm N-26\,\mathrm N=14\,\mathrm N,
$$
donc le plafond exerce $14\,\mathrm N$ vers le bas. Un support placé sous le corps exercerait sa force normale dans le sens opposé, vers le haut.

Si la poussée tombe à $20\,\mathrm N$, la formule donne $N=20\,\mathrm N-26\,\mathrm N=-6\,\mathrm N$. Pour maintenir le corps au repos, le plafond devrait le tirer vers le haut avec $6\,\mathrm N$. Un contact non adhésif ne fournit pas cette force, donc le corps s’éloigne du plafond. Pour $S=26\,\mathrm N$, le contact est à son seuil et la réaction est nulle.

::grafico{f="x-26" nomi="S (N),N (N)" punti="26,0,pieno,C;40,14,pieno,A" xmin=26 xmax=44 ymin=0 ymax=20 titolo="Pour une poussée contre le plafond, la branche d’équilibre a une force normale non négative et commence à C."}
:::

## Corps appuyés contre un mur

:::teorema{#parete titolo="Réaction normale horizontale et frottement vertical"}
Un corps de poids $P$ est maintenu au repos contre une paroi verticale par une force horizontale de norme $S$, comme un livre pressé contre la paroi avec une main. La paroi est verticale, sa réaction normale est donc horizontale. Si aucune autre force horizontale n’agit, l’équilibre horizontal donne $N=S$. La friction est parallèle au mur, donc elle est verticale. Si le poids est la seule autre force verticale, les points de frottement requis sont supérieurs et égaux à $P$. La frottement statique maximale est de $\mu_sN=\mu_sS$, de sorte que la paroi supporte le corps fourni
$$
P\leq\mu_s S.
$$
Pour $P=15\,\mathrm N$ et $\mu_s=0.25$, la condition est $15\,\mathrm N\leq0.25\cdot S$, donc la poussée minimale est
$$
S=\frac{15\,\mathrm N}{0.25}=60\,\mathrm N.
$$
Si la poussée augmente à $72\,\mathrm N$, la friction maximale augmente à $0.25\cdot72\,\mathrm N=18\,\mathrm N$, alors que la friction réelle reste $15\,\mathrm N$, car elle est fixée par le poids. La poussée horizontale augmente la réaction normale et, avec la réaction normale, la friction verticale maximale augmente.
:::

:::esempio{titolo="Frottement dirigé vers le bas le long d’un mur"}
Un corps pèse $18\,\mathrm N$ et reçoit une poussée oblique, avec la composante $S_x=32\,\mathrm N$ vers la paroi et la composante $S_y=24\,\mathrm N$ vers le haut. Horizontalement, la paroi réagit avec une force normale de $32\,\mathrm N$. Verticalement, sans frottement, la somme est $24\,\mathrm N-18\,\mathrm N=6\,\mathrm N$ vers le haut. Le maintien de la caisse au repos nécessite donc une force de frottement statique de norme $6\,\mathrm N$ vers le bas. Avec $\mu_s=0.25$ le maximum est $0.25\cdot32\,\mathrm N=8\,\mathrm N$. Comme $6\,\mathrm N\leq8\,\mathrm N$, la configuration est possible.

On trouve la direction de frottement en ajoutant tous les autres composantes **tangentielle**, c’est-à-dire ceux parallèles à la surface de contact. Ils sont ici le poids et $S_y$. Avec le poids seul, la friction pointerait vers le haut. Puisque $S_y$ dépasse le poids, le frottement se fait en bas.
:::
