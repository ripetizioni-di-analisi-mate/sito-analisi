---
titolo: "Critères de résistance en état de contrainte multiaxial"
sommario: "Comparer les critères de Tresca, de von Mises, de Rankine et de Coulomb-Mohr et déterminer le coefficient de sécurité pour un chargement proportionnel."
---

## Du tenseur des contraintes aux contraintes principales

:::definizione{#tensioni-principali titolo="Contraintes principales et convention de signe"}
Le tenseur symétrique $\boldsymbol{\sigma}$ décrit l’état de contrainte en un point. Ses valeurs propres réelles sont les **contraintes principales**, rangées dans l’ordre $\sigma_1\geq\sigma_2\geq\sigma_3$. La traction est comptée positivement et la compression négativement. On classe les contraintes d’après leur valeur algébrique. Lorsque les trois sont négatives, la compression la plus forte correspond donc à $\sigma_3$.

Sur une facette perpendiculaire à une direction principale, le vecteur contrainte est parallèle à la normale. La composante tangentielle est donc nulle sur cette facette. Les directions principales permettent de décrire le même état de contrainte par trois valeurs indépendantes du choix initial des axes. Les critères isotropes étudiés ici utilisent ces valeurs car on suppose que le matériau atteint son état limite de la même façon dans toutes les directions.

Dans un état de contraintes planes, les seules composantes susceptibles d’être non nulles sont $\sigma_x$, $\sigma_y$ et $\tau_{xy}$. La direction $z$ est déjà une direction principale, de contrainte principale nulle. Le centre $m$ et le rayon $R$ du cercle de Mohr dans le plan permettent d’obtenir les deux autres contraintes principales.
$$
m=\frac{\sigma_x+\sigma_y}{2},\qquad
R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}.
$$
Leurs valeurs sont $m+R$ et $m-R$. Pour appliquer un critère tridimensionnel, classer ces deux valeurs et zéro dans le même ordre. Si les deux contraintes principales dans le plan sont positives, zéro est la plus petite valeur. Si elles sont toutes deux négatives, zéro est la plus grande. S’ils ont des signes opposés, zéro se trouve entre eux.
:::

:::esempio{titolo="Un état de contrainte plane avec trois contraintes principales distinctes"}
Soit $\sigma_x=60\,\mathrm{MPa}$, $\sigma_y=20\,\mathrm{MPa}$ et $\tau_{xy}=15\,\mathrm{MPa}$. Le centre est $40\,\mathrm{MPa}$ et le rayon est $25\,\mathrm{MPa}$, parce que $\sqrt{20^2+15^2}=25$. Les principales contraintes du plan sont $65\,\mathrm{MPa}$ et $15\,\mathrm{MPa}$. Le triple ordonné est donc $(65,15,0)\,\mathrm{MPa}$. La plus grande différence de contrainte principale est $65\,\mathrm{MPa}$ et implique la direction hors plan.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.85,0,σ_x;-1,0,-1.85,0,;0,1,0,1.6,σ_y;0,-1,0,-1.6,;1.16,-0.55,1.16,0.55,τ_xy;-1.16,0.55,-1.16,-0.55,;-0.55,1.16,0.55,1.16,;0.55,-1.16,-0.55,-1.16," titolo="Composantes normales et tangentielles en contraintes planes"}
:::

:::osservazione{titolo="Orientation des plans principaux"}
Dans le plan, la normale à une face fait un angle $\theta$ avec l’axe $x$. Projecter le vecteur de traction sur ce qui donne normal
$$
\sigma_n=\sigma_x\cos^2\theta+2\tau_{xy}\sin\theta\cos\theta+\sigma_y\sin^2\theta.
$$
En utilisant les identités à double angle, le terme variable devient $\dfrac{\sigma_x-\sigma_y}{2}\cos(2\theta)+\tau_{xy}\sin(2\theta)$. Son maximum est la norme du vecteur avec les composantes $\dfrac{\sigma_x-\sigma_y}{2}$ et $\tau_{xy}$. Cela donne une autre interprétation du rayon $R$. Dans l’exemple, la face sur lequel $\sigma_n=65\,\mathrm{MPa}$ satisfait $\cos(2\theta)=\dfrac{4}{5}$ et $\sin(2\theta)=\dfrac{3}{5}$. Sa normale fait un angle d’environ $18.4^\circ$ avec l’axe $x$. La deuxième direction principale du plan est perpendiculaire à la première, de sorte que la rotation par $90^\circ$ échange les deux valeurs principales.
:::

:::attenzione{titolo="Contraintes planes et déformations planes"}
Sous la contrainte plane, la contrainte principale hors plan est zéro. Si le déplacement le long de $z$ est limité, un modèle de déformation plane peut s’appliquer à la place. Pour un matériau isotrope linéairement élastique sans déformations imposées, $\varepsilon_z=0$ implique $\sigma_z=\nu(\sigma_x+\sigma_y)$, où $\nu$ est le coefficient de Poisson. Si $\sigma_x=90\,\mathrm{MPa}$, $\sigma_y=30\,\mathrm{MPa}$ et $\nu=0.25$, alors $\sigma_z=30\,\mathrm{MPa}$. En l’absence de cisaillement, le triple est donc $(90,30,30)\,\mathrm{MPa}$. La contrainte équivalente von Mises est $60\,\mathrm{MPa}$. Substituer zéro arbitrairement pour le troisième contrainte donnerait plutôt $30\sqrt7\,\mathrm{MPa}$. Avant d’appliquer le critère, identifiez la quantité qui disparaît dans le modèle.
:::

:::esempio{titolo="Éprouvette en acier après un essai de traction"}
La réduction localisée du diamètre au site de fracture est appelée col. Un essai de traction permet de distinguer le début de la déformation plastique de la rupture finale. Les critères de Tresca et de von Mises prennent pour seuil la limite d’élasticité. Il est obtenu à partir de l’essai avant le début du décolletage.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/strizione-provino.webp" alt="Échantillon en acier cylindrique avec décollement localisé à la fracture" width="1280" height="1004" loading="lazy" decoding="async"><figcaption>Éprouvette en acier après un essai de traction. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Proba_rozciagania_stal_probka_2.jpg">Andrzej Otrębski</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Les trois cercles de Mohr

:::definizione{#cerchi-mohr-tridimensionali titolo="Cercles associés aux paires de contraintes principales"}
Dans le plan de Mohr, tracer la contrainte normale $\sigma_n$ sur l’axe horizontal et la contrainte de cisaillement $\tau$ sur l’axe vertical. Chaque paire de contraintes principales $\sigma_i,\sigma_j$ définit un cercle de centre $c_{ij}=\dfrac{\sigma_i+\sigma_j}{2}$ et de rayon $r_{ij}=\dfrac{|\sigma_i-\sigma_j|}{2}$. Ses ordonnées à l’origine horizontales sont les deux valeurs principales. Pour un triple ordonné, le cercle de la paire $(1,3)$ a le plus grand diamètre car $\sigma_1-\sigma_3$ inclut les deux autres intervalles.

Le cercle de la paire $(1,3)$ décrit les contraintes sur les faces dont les normales se trouvent dans le plan des directions principales $1$ et $3$. Sur d’autres plans, la paire $(\sigma_n,|\tau|)$ peut également occuper des points à l’intérieur de la région délimitée par les trois cercles. La contrainte de cisaillement tridimensionnelle maximale est toujours le rayon du cercle extérieur. Il se produit sur une face dont les bisectes normaux sont l’angle entre les deux directions principales extrêmes.
:::

:::esempio{titolo="Cercle extérieur et contrainte de cisaillement maximale"}
Pour le triple $(90,30,-30)\,\mathrm{MPa}$, les trois diamètres sont $60\,\mathrm{MPa}$, $60\,\mathrm{MPa}$ et $120\,\mathrm{MPa}$. Le centre du cercle extérieur est à $30\,\mathrm{MPa}$. Son point le plus élevé donne donc $\sigma_n=30\,\mathrm{MPa}$ et $\tau=60\,\mathrm{MPa}$. Les deux contraintes agissent sur la même face, dont la normale se situe $45^\circ$ entre les deux directions principales extrêmes.

::grafico{curve="30+60*cos(t),60*sin(t),0,6.2831853;60+30*cos(t),30*sin(t),0,6.2831853;30*cos(t),30*sin(t),0,6.2831853" xmin=-48 xmax=112 ymin=-72 ymax=72 uguale=1 nomi="σ,τ" legenda="(1,3);(1,2);(2,3)" punti="30,60,pieno,P" titolo="Trois cercles de Mohr pour les principaux contrainte de 90, 30 et -30 MPa"}
:::

:::attenzione{titolo="Contraintes de cisaillement maximales dans le plan et dans l’espace"}
La contrainte maximale de cisaillement sur les faces avec des normales dans le plan $xy$ peut différer du maximum sur toutes les faces. Pour le triple $(65,15,0)\,\mathrm{MPa}$, les valeurs dans le plan sont $65\,\mathrm{MPa}$ et $15\,\mathrm{MPa}$. Le cercle de cette paire dans le plan a un rayon $25\,\mathrm{MPa}$. Le cercle extérieur a intercepté $65\,\mathrm{MPa}$ et $0$ et donc rayon $32.5\,\mathrm{MPa}$. La deuxième valeur est atteinte avec une normale dans le plan de la première direction principale et dans la direction $z$. La détermination de la contrainte maximale de cisaillement en trois dimensions nécessite donc l’inclusion de la contrainte principale hors plan.
:::

## Le critère de Tresca

::::teorema{#criterio-tresca titolo="Début de plastification selon Tresca"}
Le **Critère de Tresca** suppose qu’un matériau ductile isotrope commence à se plastifier lorsque la contrainte de cisaillement maximale atteint sa valeur à la limite d’élasticité en traction uniaxiale. Si $f_y$ est la limite d’élasticité dans cet essai, la contrainte de cisaillement limite est $\dfrac{f_y}{2}$. Définir la contrainte équivalente comme
$$
\sigma_{\mathrm{eq,T}}=2\tau_{\max}=\sigma_1-\sigma_3.
$$
Le seuil du critère est $\sigma_{\mathrm{eq,T}}=f_y$. Le taux d’utilisation est de $\eta_T=\dfrac{\sigma_{\mathrm{eq,T}}}{f_y}$.

:::dimostrazione
Dans la base principale, l’unité normale à une face a des composants $n_i$. Le paramètre $w_i=n_i^2$ donne $\sum_iw_i=1$. La contrainte normale vaut $m_n=\sum_iw_i\sigma_i$ et le carré de la contrainte de cisaillement vaut $\sum_iw_i\sigma_i^2-m_n^2$. Pour chaque $\sigma_i$ dans l’intervalle $[\sigma_3,\sigma_1]$, nous avons $(\sigma_1-\sigma_i)(\sigma_i-\sigma_3)\geq0$. L’expansion, la multiplication par $w_i$, et le summing donne
$$
\sum_iw_i\sigma_i^2\leq(\sigma_1+\sigma_3)m_n-\sigma_1\sigma_3.
$$
Il s’ensuit que $\tau^2\leq(\sigma_1-m_n)(m_n-\sigma_3)$. Le produit a un maximum de $\dfrac{(\sigma_1-\sigma_3)^2}{4}$ lorsque $m_n=\dfrac{\sigma_1+\sigma_3}{2}$. Le choix des $w_1=w_3=\dfrac{1}{2}$ et des $w_2=0$ atteint l’égalité. À la limite d’élasticité en traction uniaxiale, les trois contraintes principales valent $(f_y,0,0)$. La contrainte de cisaillement maximale vaut donc $\dfrac{f_y}{2}$.
:::
::::

:::esempio{titolo="Cisaillement pur selon Tresca"}
Dans le cisaillement pur de norme $t$, les principales contraintes sont $t$, $0$ et $-t$. Le cercle extérieur est centré à l’origine et a un rayon $t$. Par conséquent, $\sigma_{\mathrm{eq,T}}=2t$. Si $f_y=240\,\mathrm{MPa}$, le seuil est atteint à $t=120\,\mathrm{MPa}$. Le cisaillement pur montre pourquoi il n’est pas possible de comparer directement une contrainte de cisaillement à la limite d’élasticité en traction uniaxiale.

::grafico{curve="120*cos(t),120*sin(t),0,6.2831853" xmin=-140 xmax=140 ymin=-136 ymax=136 uguale=1 nomi="σ,τ" legenda="\tau_{\max}=120" punti="0,120,pieno,P" titolo="Cercle extérieur au seuil de plasticité de Tresca en cisaillement pur"}
:::

:::esempio{titolo="Trois contraintes principales de compression"}
Un triple ordonné peut être composé entièrement de valeurs négatives. Pour $(-30,-50,-110)\,\mathrm{MPa}$, la plus grande valeur est $-30\,\mathrm{MPa}$ et la plus petite est $-110\,\mathrm{MPa}$. Leur différence est de $80\,\mathrm{MPa}$, donc la contrainte équivalent Tresca est de $80\,\mathrm{MPa}$. Pour une limite de $f_y=200\,\mathrm{MPa}$, le rapport d’utilisation est $\dfrac{2}{5}$. Bien que la contrainte moyenne soit compressive, la différence entre les extrêmes produit le cisaillement sur les plans inclinés. Ordonner les extrêmes par norme perdrait le lien entre le diamètre du cercle et la différence de contrainte algébrique.
:::

## Critère de von Mises

::::teorema{#criterio-von-mises titolo="Début de plastification selon von Mises"}
Le **Critère von Mises** suppose que la plastification est régie par le déviateur du tenseur des contraintes, obtenu en retranchant la contrainte moyenne à chaque contrainte principale. La contrainte équivalent von Mises est
$$
\sigma_{\mathrm{eq,V}}=
\sqrt{\frac{
(\sigma_1-\sigma_2)^2+
(\sigma_2-\sigma_3)^2+
(\sigma_3-\sigma_1)^2}{2}}.
$$
Le seuil est $\sigma_{\mathrm{eq,V}}=f_y$. Le taux d’utilisation est de $\eta_V=\dfrac{\sigma_{\mathrm{eq,V}}}{f_y}$.

:::dimostrazione
Soit $\bar\sigma=\dfrac{\sigma_1+\sigma_2+\sigma_3}{3}$ indique la contrainte moyenne. Le déviateur est $\boldsymbol{s}=\boldsymbol{\sigma}-\bar\sigma\boldsymbol I$, où $\boldsymbol I$ est le tenseur d’identité. Le deuxième invariant déviatoire est défini comme $J_2=\dfrac{\operatorname{tr}(\boldsymbol{s}^2)}{2}$. Dans les coordonnées principales, la trace du déviateur carré est la somme des carrés de $\sigma_i-\bar\sigma$. Dans la traction uniaxiale de norme $f_y$, ces différences sont $\dfrac{2f_y}{3}$, $-\dfrac{f_y}{3}$ et $-\dfrac{f_y}{3}$, donc $J_2=\dfrac{f_y^2}{3}$. $\sqrt{3J_2}$ est donc l’équivalent de la contrainte normalisée à l’essai uniaxial. L’élargissement des différences carrées par rapport à la moyenne donne la formule en termes de différences de contrainte principale.
:::
::::

:::esempio{titolo="Traction et cisaillement en un même point"}
Sous la contrainte plane, la formule peut être écrite directement dans les composants de contrainte d’origine.
$$
\sigma_{\mathrm{eq,V}}
=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}.
$$
Pour obtenir cette formule, remplacer la trace du tenseur $\sigma_x+\sigma_y$ et la trace de son carré $\sigma_x^2+\sigma_y^2+2\tau_{xy}^2$ par la forme invariante. Avec $\sigma_x=80\,\mathrm{MPa}$, $\sigma_y=0$ et $\tau_{xy}=40\,\mathrm{MPa}$, la contrainte équivalente est $\sigma_{\mathrm{eq,V}}=\sqrt{80^2+3\cdot40^2}\,\mathrm{MPa}=40\sqrt7\,\mathrm{MPa}$. Le cisaillement intervient même si la contrainte normale suivant $y$ est nulle.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.8,0,σ_x;-1,0,-1.8,0,;1.16,-0.55,1.16,0.55,τ_xy;-1.16,0.55,-1.16,-0.55,;-0.55,1.16,0.55,1.16,;0.55,-1.16,-0.55,-1.16," titolo="Traction suivant x combinée à un cisaillement positif"}
:::

:::osservazione{titolo="Énergie de distorsion élastique"}
Pour un matériau isotrope, élastique linéairement, la déformation déviatorique est $\boldsymbol e=\dfrac{\boldsymbol s}{2G}$, où $G$ est le module de cisaillement. L’énergie de distorsion élastique par unité de volume est $\dfrac12\boldsymbol{s}:\boldsymbol e$. Le symbole $:$ indique la somme des produits des composants correspondants des deux tenseurs. Puisque $\boldsymbol s$ est symétrique, $\boldsymbol s:\boldsymbol s=\operatorname{tr}(\boldsymbol s^2)$. L’énergie de distorsion est donc $\dfrac{J_2}{2G}$. Après étalonnage à l’essai uniaxial, le seuil de von Mises est équivalent à la prescription d’une énergie de distorsion limite. Un changement de contrainte hydrostatique modifie la contribution volumétrique mais laisse l’énergie de distorsion inchangée.
:::

## État de contrainte hydrostatique et comparaison des critères de plasticité des matériaux ductiles

:::definizione{#parte-deviatorica titolo="Composantes hydrostatique et déviatorique"}
Une contrainte égal dans les trois directions principales est **hydrostatique**. L’ajout de la même valeur $h$ à chaque contrainte principale laisse chaque différence $\sigma_i-\sigma_j$ inchangé. Les rayons du cercle de Mohr et les contraintes équivalentes de Tresca et von Mises sont donc inchangés. La contrainte moyenne et les contraintes normales sur les plans individuels changent.

Par exemple, passer de $(90,30,-30)\,\mathrm{MPa}$ à $(120,60,0)\,\mathrm{MPa}$ ajoute $30\,\mathrm{MPa}$ dans chaque direction. Le centre du cercle extérieur se déplace de $30\,\mathrm{MPa}$ à $60\,\mathrm{MPa}$, tandis que le rayon reste $60\,\mathrm{MPa}$. Le diagramme montre ce déplacement horizontal. Les deux cercles atteignent la même hauteur maximale.

::grafico{curve="30+60*cos(t),60*sin(t),0,6.2831853;60+60*cos(t),60*sin(t),0,6.2831853" xmin=-42 xmax=130 ymin=-70 ymax=70 uguale=1 nomi="σ,τ" legenda="\text{état initial};\text{incrément hydrostatique}" titolo="Les deux cercles changent de 30 MPa sans changer de rayon"}
:::

::::teorema{#confronto-criteri titolo="Bounds relatifs aux contraintes équivalentes de Tresca et von Mises"}
Pour chaque triple de contraintes principales ordonnées,
$$
\frac{\sqrt3}{2}\sigma_{\mathrm{eq,T}}
\leq\sigma_{\mathrm{eq,V}}
\leq\sigma_{\mathrm{eq,T}}.
$$
À limite d’élasticité uniaxiale identique, le seuil de Tresca est donc atteint pour un multiplicateur de charge inférieur ou égal à celui de von Mises.

:::dimostrazione
Définit les valeurs $a=\sigma_1-\sigma_2$ et $b=\sigma_2-\sigma_3$. Les deux sont non négatifs. La substitution donne $\sigma_{\mathrm{eq,T}}=a+b$ et $\sigma_{\mathrm{eq,V}}^2=a^2+ab+b^2=(a+b)^2-ab$. Comme $ab\geq0$, la borne supérieure suit. Aussi, $4ab\leq(a+b)^2$ parce que $(a-b)^2\geq0$. Substituer cette limite au produit donne la borne inférieure. La borne supérieure est atteinte lorsque deux contraintes principales coïncident. La borne inférieure est atteinte lorsque la contrainte intermédiaire est la moyenne des deux autres.
:::
::::

:::osservazione{titolo="Limites d’élasticité en contraintes planes"}
Pour les contraintes principales $\sigma_A$ et $\sigma_B$ dans le plan, utiliser les coordonnées $x=\dfrac{\sigma_A}{f_y}$ et $y=\dfrac{\sigma_B}{f_y}$ sans dimension. La troisième contrainte principale est zéro. Tresca nécessite $|x|\leq1$, $|y|\leq1$ et $|x-y|\leq1$ simultanément, de sorte que son domaine est hexagonal. La limite von Mises est l’ellipse $x^2-xy+y^2=1$. En cisaillement pur $y=-x$. Le seuil de Tresca est donc $|x|=\dfrac{1}{2}$, alors que le seuil de von Mises est $|x|=\dfrac{1}{\sqrt3}$.

::grafico{curve="cos(t)+sin(t)/sqrt(3),cos(t)-sin(t)/sqrt(3),0,6.2831853" linee="-1,-1 0,-1 1,0 1,1 0,1 -1,0 -1,-1" xmin=-1.4 xmax=1.4 ymin=-1.4 ymax=1.4 uguale=1 legenda="\mathrm{von\ Mises}" titolo="Axes normalisés, ellipse von Mises et hexagone de Tresca"}
:::

:::esempio{titolo="Comparaison en cisaillement pur"}
Considérer un état de cisaillement pur avec $t=130\,\mathrm{MPa}$ et $f_y=240\,\mathrm{MPa}$. Tresca donne $2t=260\,\mathrm{MPa}$, donc son taux d’utilisation dépasse un. Von Mises donne $\sqrt3\,t\simeq225.17\,\mathrm{MPa}$, avec un rapport inférieur à un. La différence est conforme à l’inégalité entre les contraintes équivalentes. Les deux critères sont d’accord dans l’essai uniaxial utilisé pour étalonner $f_y$. En cisaillement pur, la contrainte principale intermédiaire est égale à la moyenne des extrêmes, de sorte que le rapport $\dfrac{\sigma_{\mathrm{eq,V}}}{\sigma_{\mathrm{eq,T}}}$ atteint sa borne inférieure $\dfrac{\sqrt3}{2}$. Le choix du modèle peut donc modifier l’évaluation des états intermédiaires proches du seuil de plasticité.
:::

## Le critère de Rankine

:::definizione{#criterio-rankine titolo="Critère de la contrainte normale maximale de Rankine"}
Le **Critère de classement** compare la plus grande contrainte principale positive et la norme de la contrainte principale la plus compressive avec deux forces uniaxiales distinctes. Soit $f_t>0$ soit la résistance à la traction et $f_c>0$ la norme de la résistance à la compression. La contrainte de rupture de compression signée est donc $-f_c$. Le taux d’utilisation est de
$$
\eta_R=\max\left(\frac{\sigma_1}{f_t},-\frac{\sigma_3}{f_c},0\right).
$$
Le seuil est $\eta_R=1$. Si le rapport est inférieur à un, l’état se trouve dans le domaine du critère. Cette comparaison utilise les valeurs principales. En présence de cisaillement, une contrainte principale de traction peut se développer même si tous les composants normaux d’origine sont compressifs.

Sous la contrainte plane, le domaine exige que les deux contraintes principales dans le plan se trouvent dans l’intervalle $[-f_c,f_t]$. C’est donc un carré dans le plan de contrainte principale, déplacé si les limites de traction et de compression ont des grandeurs différentes. Le bord droit représente la contrainte horizontale de l’axe atteignant sa limite de traction. Le bord inférieur représente la contrainte verticale qui atteint sa limite de compression.

::grafico{linee="-120,-120 40,-120 40,40 -120,40 -120,-120" punti="24,-48,pieno,E;-15,-72,pieno,F" xmin=-140 xmax=60 ymin=-140 ymax=60 uguale=1 nomi="a,b" titolo="Domaine de Rankine avec a = σ_A et b = σ_B en MPa"}
:::

:::esempio{titolo="Quelle contrainte extrême est déterminante ?"}
Pour le triple $(24,0,-48)\,\mathrm{MPa}$ et les limites $f_t=40\,\mathrm{MPa}$ et $f_c=120\,\mathrm{MPa}$, le rapport de traction est $\dfrac{3}{5}$ et le rapport de compression est $\dfrac{2}{5}$. La première est plus grande, donc le taux d’utilisation est $\dfrac{3}{5}$. La contrainte de compression est plus grande que la contrainte de traction, mais sa limite de résistance est trois fois plus grande. Le critère compare donc les ratios à la limite appropriée à chaque signe.
:::

:::esempio{titolo="Contraintes normales de compression et contrainte principale de traction"}
Soit $\sigma_x=\sigma_y=-10\,\mathrm{MPa}$ et $\tau_{xy}=35\,\mathrm{MPa}$. Le centre du cercle de Mohr est $-10\,\mathrm{MPa}$ et son rayon est $35\,\mathrm{MPa}$. Le triple ordonné est donc $(25,0,-45)\,\mathrm{MPa}$. Avec $f_t=30\,\mathrm{MPa}$ et $f_c=150\,\mathrm{MPa}$, le rapport de traction est $\dfrac{5}{6}$ et le rapport de compression est $\dfrac{3}{10}$. Le taux d’utilisation de Rankine est de $\dfrac{5}{6}$. La contrainte principale de traction produite par le cisaillement gouverne, même si les deux contraintes normales dans les axes d’origine étaient compressives. Un contrôle de Rankine nécessite donc la diagonalisation du tenseur ou la recherche des deux intersections horizontales du cercle.
:::

## Critère de Coulomb-Mohr

::::teorema{#criterio-coulomb-mohr titolo="Enveloppe de Coulomb-Mohr pour les matériaux fragiles"}
Dans la forme utilisée ici, le **Critère Coulomb–Mohr** combine les deux forces uniaxiales $f_t$ et $f_c$. Pour un état de traction totale, le rapport d’utilisation est $\dfrac{\sigma_1}{f_t}$. Pour un état entièrement compressif, c’est $-\dfrac{\sigma_3}{f_c}$. Pour un état mixte avec $\sigma_1>0>\sigma_3$, il est
$$
\eta_{CM}=\frac{\sigma_1}{f_t}-\frac{\sigma_3}{f_c}.
$$
Le seuil est $\eta_{CM}=1$. Les formules conviennent que l’une ou l’autre des contraintes principales extrêmes est nulle. Dans le régime mixte, le ratio est la somme de deux contributions positives et est donc supérieur ou égal à la contribution plus importante utilisée par Rankine.

:::dimostrazione
Dans le plan de Mohr, considérez les cercles limitatifs des essais uniaxiaux. Pour la traction, le centre et le rayon sont $\dfrac{f_t}{2}$. Pour la compression, le centre est $-\dfrac{f_c}{2}$ et le rayon est $\dfrac{f_c}{2}$. Écrire la tangente commune supérieure comme $\tau=m\sigma+b$, avec $b>0$, et définissez $d=\sqrt{1+m^2}$. La distance entre chaque centre et la tangente est égale au rayon de ce cercle. Ainsi
$$
b+m\frac{f_t}{2}=d\frac{f_t}{2},\qquad
b-m\frac{f_c}{2}=d\frac{f_c}{2}.
$$
Ces conditions donnent $\dfrac{m}{d}=\dfrac{f_t-f_c}{f_t+f_c}$ et $\dfrac{b}{d}=\dfrac{f_tf_c}{f_t+f_c}$. Pour un état de contrainte mixte, le cercle extérieur a le centre $\dfrac{\sigma_1+\sigma_3}{2}$ et le rayon $\dfrac{\sigma_1-\sigma_3}{2}$. L’équation du rayon à la distance de la tangente commune et le remplacement par $\dfrac{m}{d}$ et $\dfrac{b}{d}$ donne $\sigma_1 f_c-\sigma_3 f_t=f_tf_c$. La division par $f_tf_c$ donne la relation limitative.
:::
::::

:::esempio{titolo="Tangente commune et branche des contraintes de signes opposés"}
Avec $f_t=40\,\mathrm{MPa}$ et $f_c=120\,\mathrm{MPa}$, la tangente supérieure est $\tau=\dfrac{60-\sigma_n}{\sqrt3}$ lorsque les deux coordonnées sont exprimées en mégapascals. Le cercle de compression est centré sur $-60\,\mathrm{MPa}$ et le cercle de traction sur $20\,\mathrm{MPa}$. La tangente les touche à des distances de leur centre égales à leurs rayons respectifs, $60\,\mathrm{MPa}$ et $20\,\mathrm{MPa}$.

::grafico{f="(60-x)/sqrt(3)" curve="-60+60*cos(t),60*sin(t),0,6.2831853;20+20*cos(t),20*sin(t),0,6.2831853" xmin=-132 xmax=54 ymin=-66 ymax=88 uguale=1 nomi="σ,τ" legenda="\mathrm{tangente};\mathrm{compression};\mathrm{traction}" titolo="Circles de contrainte uniaxiaux et leur tangent commun supérieur"}

Avec $(24,0,-48)\,\mathrm{MPa}$, le rapport d’utilisation est $\dfrac{3}{5}+\dfrac{2}{5}=1$. Rankine donne $\dfrac{3}{5}$ pour le même état. La branche mixte de Coulomb-Mohr combine les deux extrêmes, alors que le rapport plus grand gouverne dans Rankine. Dans le plan de contrainte principale, la limite mixte est le segment de $(0,-120)$ à $(40,0)$, ou sa réflexion sur le bisecteur d’angle si les directions de l’intérieur du plan sont échangées.

::grafico{linee="-120,-120 0,-120 40,0 40,40 0,40 -120,0 -120,-120" punti="24,-48,pieno,E" xmin=-140 xmax=60 ymin=-140 ymax=60 uguale=1 nomi="a,b" titolo="Domaine de Coulomb–Mohr avec a = σ_A et b = σ_B en MPa"}
:::

:::osservazione{titolo="Cisaillement pur avec des limites différentes en traction et en compression"}
Les principales contraintes en cisaillement pur sont $(t,0,-t)$ avec $t\geq0$. Coulomb–Mohr donne $\eta_{CM}=t\left(\dfrac{1}{f_t}+\dfrac{1}{f_c}\right)$. La contrainte de cisaillement limite est donc $\dfrac{f_tf_c}{f_t+f_c}$. Avec $f_t=40\,\mathrm{MPa}$ et $f_c=120\,\mathrm{MPa}$, c’est $30\,\mathrm{MPa}$. Rankine donne $\min(f_t,f_c)=40\,\mathrm{MPa}$ parce qu’il compare les deux extrêmes séparément. Lorsqu’il est disponible, un essai de cisaillement permet de vérifier séparément des essais uniaxiaux. La branche mixte de Coulomb–Mohr est une idéalisation construite à partir de ces deux limites originales.
:::

## Facteur de sécurité et limites de la comparaison

::::teorema{#fattore-sicurezza titolo="Multiplication de la charge limite sous charge proportionnelle"}
Un chemin de chargement est **proportionnelle** si l’ensemble du courant tenseur des contraintes $\boldsymbol{\sigma}_0$ est multiplié par un nombre positif $\lambda$. Ses principales directions restent les mêmes et les principales contraintes deviennent $\lambda\sigma_i$. Si le critère donne un rapport d’utilisation $\eta_0>0$ à l’état initial, le multiplicateur de charge à la limite est
$$
n=\frac{1}{\eta_0}.
$$
Une valeur $n>1$ signifie que l’atteinte de la limite nécessite une augmentation de la charge. Une valeur $n=1$ signifie que l’état initial est à la limite. Une valeur $n<1$ signifie que le seuil est atteint en réduisant le multiplicateur de l’état donné.

:::dimostrazione
Pour $\lambda>0$, les contraintes principales conservent leur ordre. Chaque contrainte garde également son signe, de sorte que la même branche s’applique sur tout le chemin. Les contraintes équivalentes Tresca et von Mises et les ratios d’utilisation Rankine et Coulomb-Mohr sont homogènes de degré un pour les multiplicateurs positifs. Ainsi, $\eta(\lambda\boldsymbol{\sigma}_0)=\lambda\eta_0$. Au seuil, le rapport est un, donc $\lambda=\dfrac{1}{\eta_0}$.
:::
::::

:::esempio{titolo="Intersection d’un rayon de chargement avec la limite"}
Pour Tresca et les contraintes principales normalisées dans le plan de $0.6$ et $-0.2$, le rapport d’utilisation est de $0.8$ parce que les extrêmes positifs et négatifs sont séparés de $0.8$. Le facteur de sécurité est $1.25$. L’échelle des deux coordonnées donne $(0.75,-0.25)$. Leur différence est une, donc le point se trouve sur la frontière.

::grafico{linee="-1,-1 0,-1 1,0 1,1 0,1 -1,0 -1,-1;0,0 1.1,-0.3666667" punti="0.6,-0.2,pieno,P;0.75,-0.25,pieno,L" xmin=-1.25 xmax=1.25 ymin=-1.25 ymax=1.25 uguale=1 titolo="P est l’état de contrainte initial et L l’état de limitation le long de la trajectoire de chargement"}
:::

:::attenzione{titolo="Charges indépendantes et conditions d’applicabilité"}
Si une partie du chargement reste fixe, le tenseur suit un chemin de la forme $\boldsymbol{\sigma}_{\mathrm{fixe}}+\lambda\boldsymbol{\sigma}_{\mathrm{variable}}$. Les principaux contrainte peuvent changer d’ordre et leurs directions peuvent tourner. En général, la réciprocité du rapport d’utilisation initial ne donne pas le multiplicateur limite. Par exemple, sous traction uniaxiale avec une contrainte fixe de $60\,\mathrm{MPa}$ et une contrainte variable de $40\,\mathrm{MPa}$, une limite de $200\,\mathrm{MPa}$ est atteinte à $60+40\lambda=200$, donnant $\lambda=3.5$. L’augmentation des deux contributions à la contrainte donnerait plutôt $n=2$.

Sous les hypothèses propres à chacun des modèles, les critères de Tresca et de von Mises décrivent le début de la plastification des matériaux ductiles. Rankine et Coulomb-Mohr décrivent les limites idéales pour les matériaux cassants. Ces formules utilisent l’état de contrainte local et les forces fournies par le problème. La fatigue, la propagation des fissures, l’instabilité des éléments et les contrôles de conception exigent leurs propres données et modèles. Pour la charge purement hydrostatique, Tresca et von Mises ne donnent aucune utilisation et aucun seuil fini le long du rayon de charge dans ces modèles.
:::

:::osservazione{titolo="Comparaison de deux points dans la même section"}
Appliquer chaque critère point par point. Dans une section soumise à la flexion et au cisaillement, une fibre extrême peut présenter une forte contrainte normale et un cisaillement nul, tandis qu’en un point intérieur la contrainte normale peut être plus faible et le cisaillement important. Par exemple, une contrainte normale de $80\,\mathrm{MPa}$ avec cisaillement zéro donne une contrainte équivalente de von Mises de $80\,\mathrm{MPa}$. La contrainte normale zéro et la contrainte de cisaillement de $50\,\mathrm{MPa}$ donnent $50\sqrt3\,\mathrm{MPa}$, environ $86.6\,\mathrm{MPa}$. Pour un même matériau, le deuxième état est donc plus proche du seuil de plasticité selon le critère de von Mises. Cette comparaison maintient les composants agissant à chaque point.
:::
