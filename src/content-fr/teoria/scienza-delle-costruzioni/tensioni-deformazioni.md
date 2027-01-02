---
titolo: "Contraintes, déformations et loi de Hooke"
sommario: "Du vecteur contrainte sur une surface au tenseur des contraintes, au cercle de Mohr et aux déformations d’un solide élastique isotrope."
---

## Vecteur contrainte et tenseur des contraintes de Cauchy

:::definizione{#vettore-tensione titolo="Vecteur contrainte sur une surface intérieure"}
Une section droite de poutre transmet une force répartie. Pour décrire ce qui se passe en un point donné, considérer une petite partie de la surface de coupe entourant ce point. Orienter la surface à l’aide de la normale unitaire $\mathbf n$ dirigée vers l’extérieur de la partie isolée. Si $\Delta\mathbf F$ est la force de contact que la partie retirée exerce sur l’aire $\Delta A$, le **vecteur contrainte** vaut
$$
\mathbf t(\mathbf n)=\lim_{\Delta A\to0}\frac{\Delta\mathbf F}{\Delta A}.
$$
On prend la limite en un point matériel régulier. La projection $\sigma_n=\mathbf n\cdot\mathbf t(\mathbf n)$ est la contrainte normale. La composante restante $\mathbf t(\mathbf n)-\sigma_n\mathbf n$ est tangente à la surface. C’est la contrainte de cisaillement. Une valeur positive de $\sigma_n$ indique une traction puisque la normale est dirigée vers l’extérieur. Une valeur négative indique une compression.

::struttura{poligoni="0,0 2.4,0 0,1.8" frecce="1.2,0.9,1.74,1.62,n;1.2,0.9,0.48,1.44,t;1.2,0.9,2.05,1.42,traction" titolo="Normale, tangente et vecteur contrainte sur une coupe inclinée"}

Les proportions des composantes normale et tangentielle d’une même force dépendent de l’orientation de la facette. Par exemple, si un vecteur contrainte a pour composantes $30\,\mathrm{MPa}$ selon la normale et $40\,\mathrm{MPa}$ selon la tangente, sa norme vaut $50\,\mathrm{MPa}$. Un mégapascal équivaut à un newton par millimètre carré.
:::

::::teorema{#relazione-cauchy titolo="Formule de Cauchy pour le vecteur contrainte"}
Dans un milieu continu classique soumis à des actions de contact, tout vecteur contrainte en un point régulier s’obtient à partir d’un unique tenseur $\boldsymbol{\sigma}$ par la relation
$$
\mathbf t(\mathbf n)=\boldsymbol{\sigma}\mathbf n,\qquad
\boldsymbol{\sigma}=
\begin{pmatrix}
\sigma_x & \tau_{xy} & \tau_{xz}\\
\tau_{xy} & \sigma_y & \tau_{yz}\\
\tau_{xz} & \tau_{yz} & \sigma_z
\end{pmatrix}.
$$
Les trois colonnes sont les vecteurs contraintes sur les facettes dont les normales sortantes sont dirigées dans le sens positif des axes de coordonnées. Le bilan du moment cinétique impose la symétrie du tenseur en l’absence de couples répartis. En particulier, la composante $y$ du vecteur contrainte sur la face de normale $\mathbf e_x$ est égale à la composante $x$ du vecteur contrainte sur la face de normale $\mathbf e_y$.

:::dimostrazione
Isoler un tétraèdre possédant une face inclinée d’aire $A$ et trois faces dans les plans de coordonnées. Lorsque les cosinus directeurs $n_i$ sont positifs, les faces situées dans les plans de coordonnées ont pour aires $An_i$ et pour normales $-\mathbf e_i$. Les forces surfaciques varient comme le carré des dimensions linéaires du tétraèdre, tandis que les forces volumiques varient comme leur cube. Diviser l’équation d’équilibre par $A$ et passer à la limite donne $\mathbf t(\mathbf n)+\sum_i n_i\mathbf t(-\mathbf e_i)=0$. Les vecteurs contraintes sur deux faces opposées étant de sens opposés, $\mathbf t(\mathbf n)=\sum_i n_i\mathbf t(\mathbf e_i)$. Le même raisonnement s’applique aux autres octants en inversant les signes des composantes correspondantes de la normale. L’équilibre des moments d’un élément cubique impose l’égalité des contraintes de cisaillement deux à deux.
:::

La formule permet de retrouver, à partir des composantes cartésiennes, les contraintes sur un plan de normale donnée, même si ce plan est oblique aux trois axes.
::::

:::definizione{#tensione-piana titolo="État de contraintes planes"}
Dans **contrainte plane** par rapport à $xy$, $\sigma_z=\tau_{xz}=\tau_{yz}=0$. La troisième colonne du tenseur est zéro, il n’y a donc pas de traction sur les faces perpendiculaires à $z$. Ce modèle décrit une mince plaque chargée dans son plan, avec des faces larges sans traction, dans des régions éloignées des points d’application de la charge. Deux contraintes normales et une contrainte de cisaillement restent dans le plan.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.7,0,σ_x;-1,0,-1.7,0;0,1,0,1.7,σ_y;0,-1,0,-1.7;1.15,-0.6,1.15,0.6,τ_xy;-1.15,0.6,-1.15,-0.6;-0.6,1.15,0.6,1.15;0.6,-1.15,-0.6,-1.15" titolo="Faces d’un élément plan avec des composantes de contrainte positives"}

Sur la face avec $+\mathbf e_x$ normal, un $\tau_{xy}$ positif pointe vers $+y$. Sur la face avec $-\mathbf e_x$ normal, le même composant est attiré vers $-y$. Dans le problème de Saint-Venant, cette interprétation relie les forces internes et les moments de la poutre aux tractions sur sa section transversale.
:::

:::esempio{titolo="De la contrainte uniforme au résultat sur la section transversale"}
Une barre prismatique de l’aire $A=300\,\mathrm{mm^2}$ porte une force de traction axiale. Dans une section où la contrainte normale est uniforme et égale à $\sigma_x=40\,\mathrm{MPa}$, la traction sur la face avec $+\mathbf e_x$ normal a une norme $40\,\mathrm{MPa}$ le long de $+x$. Son intégrale sur cette face réduit au produit $N=\sigma_x A=12\,000\,\mathrm N$. La valeur $40\,\mathrm{MPa}$ est une quantité locale avec la même valeur à chaque point de cette section. La valeur $12\,\mathrm{kN}$ se réfère à la section entière. Si la contrainte varie d’une face à l’autre, intégrer la traction locale pour obtenir le résultat et inclure le bras moment de chaque contribution lors du calcul du moment résultat.
:::

:::esempio{titolo="Éprouvettes pour essais de traction"}
La partie centrale de chaque spécimen a une section transversale plus petite que les extrémités préhensées. Sur la longueur utile, loin des congés de raccordement, un modèle uniaxial relie la force, la contrainte moyenne et la déformation axiale. La forme de l’échantillon indique où ce modèle s’applique.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/provini-trazione.webp" alt="Échantillons de traction métalliques allongés à extrémités plus larges et à coupe plus étroite" width="806" height="1024" loading="lazy" decoding="async"><figcaption>Éprouvettes pour essais de traction. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Proba_rozciagania_probki_1.jpg">Andrzej Otrębski</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Équilibre d’un milieu continu

::::teorema{#equilibrio-locale titolo="Équations locales d’équilibre"}
Considérer le matériau au repos avec une tension de contrainte cauchy différente et une force corporelle $\mathbf b$, exprimée en force par unité de volume. L’équilibre de la force est $\operatorname{div}\boldsymbol{\sigma}+\mathbf b=\mathbf0$. Pour les champs planaires indépendants de $z$, les deux équations sont
$$
\begin{cases}
\frac{\partial\sigma_x}{\partial x}+\frac{\partial\tau_{xy}}{\partial y}+b_x=0,\\[4pt]
\frac{\partial\tau_{xy}}{\partial x}+\frac{\partial\sigma_y}{\partial y}+b_y=0.
\end{cases}
$$
Sur une limite avec la traction externe prescrite $\overline{\mathbf t}$, imposer $\boldsymbol{\sigma}\mathbf n=\overline{\mathbf t}$. Ce sont deux vérifications distinctes. L’équilibre local s’applique aux points intérieurs, tandis que l’état de la frontière précise la force par unité de surface sur la surface.

::struttura{poligoni="0,0 3,0 3,2 0,2" frecce="0,0,3.9,0,x;0,0,0,2.7,y;1.45,1,2.1,1.5,b;3,0.72,3.8,1.12,t(n)" punti="1.45,1,P,pieno" riferimento=0 titolo="Force de la carrosserie en un point et traction à la limite"}

:::dimostrazione
Considérer un élément rectangulaire infinitésimal. Le long de $x$, les deux faces perpendiculaires à $x$ contribuent à la différence entre leurs valeurs de $\sigma_x$ fois la surface de la face. Les faces perpendiculaires à $y$ contribuent à la différence en $\tau_{xy}$. Ajouter la force corporelle le long de $x$, diviser par le volume, et prendre la limite. La division des différences par les longueurs correspondantes donne les dérivées dans la première équation. La projection le long de $y$ donne la seconde.
:::
::::

:::esempio{titolo="Variation des contraintes d’un point à l’autre"}
Soit $\sigma_x=kx$ et $\tau_{xy}=0$, avec la constante $\sigma_y$. La première équation donne $b_x=-k$, et la seconde donne $b_y=0$. Si $k=3\,\mathrm{MPa/m}$, la force corporelle le long de $x$ est $-3\,\mathrm{MN/m^3}$. Son signe négatif équilibre la force nette des tractions sur les deux faces normales à $x$. Selon les mêmes hypothèses, un champ uniforme nécessite une force de corps nulle car les tractions opposées ont des grandeurs égales.
:::

:::osservazione{titolo="Bords libres et bords chargés"}
Sur une partie libre de la limite, le vecteur de traction prescrit est zéro. Si la normale est $+\mathbf e_x$, cela nécessite $\sigma_x=\tau_{xy}=0$. La valeur $\sigma_y$ peut rester non nulle car elle est un élément de traction sur une face ayant une normale différente. Par exemple, dans le champ uniforme $\sigma_x=\tau_{xy}=0$, $\sigma_y=20\,\mathrm{MPa}$, le bord vertical est libre pendant que le bord horizontal est chargé. Ce champ satisfait aux équations d’équilibre local en l’absence de forces corporelles. Les conditions limites identifient les faces qui peuvent physiquement réaliser cet exemple.
:::

## Déplacements, déformations et compatibilité

:::definizione{#deformazioni titolo="Tenseur des petites déformations"}
Soit $\mathbf u$ le champ des déplacements. Son gradient $\nabla\mathbf u$ décrit la variation du déplacement entre deux points voisins. Sa partie symétrique est le tenseur des petites déformations $\boldsymbol{\varepsilon}=\dfrac12(\nabla\mathbf u+(\nabla\mathbf u)^{\mathsf T})$. Sa partie antisymétrique décrit la rotation infinitésimale. Dans le plan, par exemple,
$$
\varepsilon_x=\frac{\partial u_x}{\partial x},\qquad
\varepsilon_y=\frac{\partial u_y}{\partial y},\qquad
\gamma_{xy}=\frac{\partial u_x}{\partial y}+\frac{\partial u_y}{\partial x}
=2\varepsilon_{xy}.
$$
La déformation normale $\varepsilon_x$ mesure la variation relative de longueur d’un segment initialement parallèle à $x$. La déformation angulaire de cisaillement $\gamma_{xy}$ mesure la diminution algébrique de l’angle, initialement droit, entre deux segments orientés selon $+x$ et $+y$. Lorsque les gradients de déplacement sont petits, on néglige les termes quadratiques en ces gradients. Au premier ordre, la variation relative du volume est égale à la trace $\varepsilon_x+\varepsilon_y+\varepsilon_z$.

::struttura{poligoni="0,0 2,0 2,1.7 0,1.7" tratteggi="0,0 2.5,0 3.1,1.7 0.6,1.7 0,0" frecce="0,1.7,0.6,1.7,u_x;2,0,2.5,0" etichette="1.2,1.25,initiale;2.95,1.98,déformé" titolo="Extension horizontale et déformation par cisaillement d’un élément"}

Si $u_x=ay$ et $u_y=-ax$, les deux dérivées croisés sont égaux et opposés. Cela donne $\gamma_{xy}=0$, et toutes les déformations normales disparaissent. Le champ représente une rotation du solide indéformable infinitésimale. Il modifie donc l’orientation des segments tout en préservant leur longueur et l’angle entre eux.
:::

::::teorema{#compatibilita-piana titolo="Compatibilité des déformations planes"}
Si un champ de déformation suffisamment lisse est dérivé de déplacements à une valeur unique dans le plan, alors
$$
\frac{\partial^2\varepsilon_x}{\partial y^2}
+\frac{\partial^2\varepsilon_y}{\partial x^2}
=\frac{\partial^2\gamma_{xy}}{\partial x\partial y}.
$$
Dans un domaine planaire simplement connecté avec des champs suffisamment lisses, cette identité est également suffisante pour qu’un champ de déplacement dans le plan existe. Le déplacement est unique jusqu’à un mouvement planaire de solide indéformable. L’équation vérifie si les déformations spécifiées séparément le long de $x$, le long de $y$, et en cisaillement peuvent décrire une seule configuration.

:::dimostrazione
Pour prouver la nécessité, remplacer les dérivées de $u_x,u_y$ dans la relation. Le premier terme à gauche est $\partial_x\partial_y^2u_x$ et le second est $\partial_y\partial_x^2u_y$. La différenciation de $\gamma_{xy}$ donne les mêmes termes parce que les dérivées mixtes se déplacent. Pour prouver la suffisance, introduire $\omega=\dfrac12(\partial_xu_y-\partial_yu_x)$. Les équations $\partial_x\omega=\dfrac12\partial_x\gamma_{xy}-\partial_y\varepsilon_x$ et $\partial_y\omega=\partial_x\varepsilon_y-\dfrac12\partial_y\gamma_{xy}$ définissent un champ de gradient précisément lorsque l’identité est retenue. Le domaine simplement connecté admet donc $\omega$. Les relations $\partial_xu_x=\varepsilon_x$, $\partial_yu_x=\dfrac12\gamma_{xy}-\omega$, $\partial_xu_y=\dfrac12\gamma_{xy}+\omega$ et $\partial_yu_y=\varepsilon_y$ définissent deux champs de gradient supplémentaires. Les intégrer donne $u_x,u_y$.
:::

Pour $\varepsilon_x=ay^2$, $\varepsilon_y=bx^2$ et $\gamma_{xy}=cxy$, la condition devient $2a+2b=c$. Si les coefficients ne satisfont pas à cette égalité, les déformations prescrites sont incompatibles.
::::

:::esempio{titolo="Déformation de cisaillement positive déduite d’un champ de déplacements"}
Soit $u_x=ay$ avec $a=3\cdot10^{-4}$, et laisser $u_y=0$. Un segment initialement parallèle à $x$ reste horizontal, tandis qu’un segment parallèle à $y$ acquiert un composant droit. L’angle entre eux diminue donc. Le calcul donne $\varepsilon_x=\varepsilon_y=0$ et $\gamma_{xy}=3\cdot10^{-4}$. Les deux diagonales d’un élément carré initial donnent des lectures différentes. Un segment le long de $(1,1)$ s’allonge, tandis qu’un segment le long de $(-1,1)$ s’écourte. C’est une distorsion de cisaillement qui préserve le volume à la première commande. Une mesure effectuée le long de $x$ seul donnerait zéro même si l’élément a changé de forme.
:::

## Contraintes sur un plan incliné

::::teorema{#trasformazione titolo="Transformation des contraintes en fonction de l’orientation du plan"}
Soit $\theta$ soit l’angle dans le sens antihoraire de l’axe $x$ à la normale $\mathbf n=(\cos\theta,\sin\theta)$. Obtenir la tangente positive $\mathbf m=(-\sin\theta,\cos\theta)$ en tournant dans le sens antihoraire dans $90^\circ$. Poser $p=\dfrac{\sigma_x+\sigma_y}{2}$ et $d=\dfrac{\sigma_x-\sigma_y}{2}$ donne les projections suivantes de traction :
$$
\begin{aligned}
\sigma_n&=p+d\cos2\theta+\tau_{xy}\sin2\theta,\\[6pt]
\tau_{nt}&=-d\sin2\theta+\tau_{xy}\cos2\theta.
\end{aligned}
$$
L’angle est mesuré à la normale de la face. En particulier, une face horizontale a une normale verticale et correspond à $\theta=90^\circ$ si le côté orienté vers le haut est choisi.

::struttura{poligoni="0,0 2.4,0 0,1.8" frecce="0,0,3,0,x;0,0,0,2.3,y;1.2,0.9,1.74,1.62,n;1.2,0.9,0.48,1.44,m" riferimento=0 titolo="Axes globaux et base orientée de la face inclinée"}

:::dimostrazione
Par la formule de Cauchy, la traction dans le plan est le produit de la matrice de contrainte plane et $(\cos\theta,\sin\theta)^{\mathsf T}$. Le produit scalaire avec $\mathbf n$ donne $\sigma_x\cos^2\theta+\sigma_y\sin^2\theta+2\tau_{xy}\sin\theta\cos\theta$. Le produit scalaire avec $\mathbf m$ donne $(\sigma_y-\sigma_x)\sin\theta\cos\theta+\tau_{xy}(\cos^2\theta-\sin^2\theta)$. La substitution des identités à double angle donne les deux formules.
:::
::::

:::esempio{titolo="Facette inclinée à quarante-cinq degrés"}
Dans un essai uniaxial avec $\sigma_x=80\,\mathrm{MPa}$, $\sigma_y=0$ et $\tau_{xy}=0$, nous avons $p=d=40\,\mathrm{MPa}$. Pour $\theta=45^\circ$, le cosinus du double angle est zéro et la sinus est un, donc $\sigma_n=40\,\mathrm{MPa}$ et $\tau_{nt}=-40\,\mathrm{MPa}$. Le signe du deuxième composant indique que la traction au cisaillement est opposée à la tangente $\mathbf m$. Même une charge uniaxiale produit donc un cisaillement sur les faces inclinées.
:::

## Cercle de Mohr et directions principales

::::teorema{#mohr titolo="Cercle de Mohr et contraintes principales"}
Dans le plan $(\sigma_n,\tau_{nt})$, le point représentant la face trace un cercle de centre $(p,0)$ et de rayon $R=\sqrt{d^2+\tau_{xy}^2}$. Ses interceptes horizontaux sont les **contraintes principales dans le plan**
$$
\sigma_1=p+R,\qquad \sigma_2=p-R.
$$
Si $R>0$, la direction normale associée à $\sigma_1$ suit $\cos 2\theta_1=\dfrac dR$ et $\sin 2\theta_1=\dfrac{\tau_{xy}}R$. Ensemble, ils déterminent le quadrant du double angle. L’autre principale normale est perpendiculaire à la première. Lorsque $R=0$, chaque normale dans le plan est principale et la traction de cisaillement disparaît pour chaque $\theta$.

::grafico{curve="50+25*cos(t),25*sin(t),0,6.283185307" xmin=-10 xmax=90 ymin=-35 ymax=35 uguale=1 nomi="σ,τ" punti="50,0,pieno,C;65,20,pieno,X;35,-20,pieno,Y;75,0,pieno,σ₁;25,0,pieno,σ₂" segmenti="50,0,65,20;35,-20,50,0" legenda="(\sigma_n-50)^2+\tau_{nt}^2=25^2" titolo="Cercle de Mohr pour 65 MPa, 35 MPa et 20 MPa"}

:::dimostrazione
Soustraire $p$ de la contrainte normale. La paire $(\sigma_n-p,\tau_{nt})$ est ensuite obtenue en tournant $(d,\tau_{xy})$ à $-2\theta$, de sorte que sa norme carrée est $d^2+\tau_{xy}^2$. Pour atteindre la contrainte principale plus grande, fixez la paire à $(R,0)$. La composante normale est $p+R$ et la composante cisaillement disparaît. La contrainte principale plus petit donne $(-R,0)$.
:::

Les principales normales sont aussi les vecteurs propres du tenseur. En effet, dans le problème de plan $\tau_{nt}=0$ implique $\boldsymbol{\sigma}\mathbf n=\sigma_n\mathbf n$.
::::

:::osservazione{titolo="Contraintes de cisaillement maximales dans le plan et dans l’espace"}
La norme maximale de la contrainte de cisaillement dans le plan $xy$ est de $R$, car la plus grande coordonnée absolue du cercle est de $R$. Le maximum tridimensionnel utilise les plus grandes et les plus petites des trois principales contraintes. Pour la contrainte plane, inclure la contrainte principale zéro associée à la normale hors plan.

::grafico{curve="50+25*cos(t),25*sin(t),0,6.283185307;37.5+37.5*cos(t),37.5*sin(t),0,6.283185307" xmin=-10 xmax=90 ymin=-50 ymax=50 uguale=1 nomi="σ,τ" punti="0,0,pieno;25,0,pieno;75,0,pieno" legenda="\text{les plans entre les axes }1,2;\text{les plans entre les axes }1,3" titolo="Pour cet état de contrainte plane, la contrainte de cisaillement maximale en trois dimensions dépasse la contrainte maximale en plane."}

Si les contraintes principales dans le plan sont $75\,\mathrm{MPa}$ et $25\,\mathrm{MPa}$, la contrainte maximale de cisaillement dans le plan est $25\,\mathrm{MPa}$. Dans trois dimensions, les extrêmes sont $75\,\mathrm{MPa}$ et zéro, de sorte que la contrainte de cisaillement maximale est $37.5\,\mathrm{MPa}$. Il agit sur les faces dont la normale biscelle l’angle entre les directions principales correspondant à ces extrêmes. Cette distinction est importante lorsqu’un critère de résistance tient compte de toutes les directions.
:::

:::osservazione{titolo="Invariants par rotation"}
La somme des contraintes normales sur deux faces perpendiculaires est la trace de la matrice dans le plan. Sur une base tournante, les normales des deux faces sont $\mathbf n$ et $\mathbf m$. L’insertion de $\theta$ et $\theta+90^\circ$ dans la formule de transformation annule les termes sinus et cosinus, laissant $\sigma_x+\sigma_y=2p$. Le déterminant $\sigma_x\sigma_y-\tau_{xy}^2$ est également invariant et égal à $\sigma_1\sigma_2$. Par exemple, avec $\sigma_x=65\,\mathrm{MPa}$, $\sigma_y=35\,\mathrm{MPa}$ et $\tau_{xy}=20\,\mathrm{MPa}$, la trace est $100\,\mathrm{MPa}$ et le déterminant est $1\,875\,\mathrm{MPa^2}$. La paire de contraintes principale $(75,25)\,\mathrm{MPa}$ satisfait les deux vérifications.
:::

## Élasticité linéaire et contraintes planes

:::definizione{#hooke-tridimensionale titolo="Loi de Hooke en trois dimensions"}
Pour un matériau élastique isotrope homogène et linéaire, **Module de Young** $E$ fait référence à la contrainte et à la déformation axiales dans un essai uniaxial. Le coefficient de Poisson $\nu$ est le négatif du rapport de déformation transverse-longitudinale dans le même essai. Le module de cisaillement est $G=\dfrac{E}{2(1+\nu)}$. Une réponse élastique stable nécessite $E>0$ et $-1<\nu<\dfrac12$. Superposition des contributions normales et la loi de cisaillement donnent, dans la direction $x$,
$$
\varepsilon_x=\frac{\sigma_x-\nu(\sigma_y+\sigma_z)}{E},
\qquad
\gamma_{xy}=\frac{\tau_{xy}}{G}.
$$
Les relations pour $y,z$ suivent en permutant les indices. Dans un essai de traction uniaxiale avec $\nu>0$, la déformation transversale est négative, de sorte que l’échantillon se contracte latéralement. La superposition s’applique tant que la réponse est linéaire et que les déformations sont petites.

::struttura{poligoni="-2,-0.8 2,-0.8 2,0.8 -2,0.8" tratteggi="-2.4,-0.5 2.4,-0.5 2.4,0.5 -2.4,0.5 -2.4,-0.5" frecce="2.45,0,3.1,0,σ_x;-2.45,0,-3.1,0;0,0.8,0,0.52;0,-0.8,0,-0.52" titolo="Élongation axiale et contraction latérale d’un échantillon de traction"}
:::

::::teorema{#hooke-tensione-piana titolo="Loi de Hooke en contraintes planes"}
Si $\sigma_z=\tau_{xz}=\tau_{yz}=0$ et le matériau sont isotropes et linéairement élastiques, alors
$$
\begin{aligned}
\varepsilon_x&=\frac{\sigma_x-\nu\sigma_y}{E},\\[6pt]
\varepsilon_y&=\frac{\sigma_y-\nu\sigma_x}{E},\\[6pt]
\gamma_{xy}&=\frac{\tau_{xy}}{G},\\[6pt]
\varepsilon_z&=-\frac{\nu(\sigma_x+\sigma_y)}{E}.
\end{aligned}
$$
Les faces sans traction permettent de changer d’épaisseur. Les contraintes dans le plan suivent les déformations dans le plan en résolvant les deux équations de déformation normales couplées.

:::dimostrazione
Pour la relation directe, fixez $\sigma_z$ à zéro dans les trois équations de déformation normales de la loi de Hooke. Pour inverser la relation, ajouter la deuxième équation multipliée par $\nu$ à la première. Le terme contenant $\sigma_y$ annule, donc $\sigma_x=\dfrac{E}{1-\nu^2}(\varepsilon_x+\nu\varepsilon_y)$. Interchanger $x$ et $y$ donne $\sigma_y=\dfrac{E}{1-\nu^2}(\varepsilon_y+\nu\varepsilon_x)$.
:::
::::

:::esempio{titolo="Tôle en traction biaxiale"}
Avec $E=200\,000\,\mathrm{MPa}$, $\nu=0.25$, $\sigma_x=120\,\mathrm{MPa}$ et $\sigma_y=60\,\mathrm{MPa}$, la déformation le long de $x$ est $\dfrac{120-0.25\cdot60}{200\,000}=525\cdot10^{-6}$. Le long de $y$, il est $150\cdot10^{-6}$. Comme les deux contraintes normales dans le plan sont en traction, l’épaisseur diminue et $\varepsilon_z=-225\cdot10^{-6}$. Le nombre $525$ est exprimé en microstrain. Un microstrain correspond à une déformation de $10^{-6}$ sans dimension.
:::

:::osservazione{titolo="Déformation volumique et énergie élastique"}
Ajouter les trois équations de déformation normales de la loi de Hooke donne $\operatorname{tr}\boldsymbol{\varepsilon}=\dfrac{1-2\nu}{E}\operatorname{tr}\boldsymbol{\sigma}$. Sous une pression uniforme de norme $p_{\mathrm h}$, les trois contraintes normales sont égales à $-p_{\mathrm h}$. Le changement relatif de volume est donc $-\dfrac{p_{\mathrm h}}K$, où $K=\dfrac{E}{3(1-2\nu)}$ est le module en vrac. Pour une charge élastique linéaire à partir d’un état initialement déchargé, la masse volumique d’énergie stockée est $w=\dfrac12\boldsymbol{\sigma}:\boldsymbol{\varepsilon}$. La double contraction indique la somme des produits des composants correspondants. Pour la paire de composants de cisaillement $xy$, la contribution à la contraction est $2\tau_{xy}\varepsilon_{xy}=\tau_{xy}\gamma_{xy}$. La pression uniforme donne $w=\dfrac{p_{\mathrm h}^2}{2K}$. Le chapitre sur les méthodes énergétiques utilise ces expressions pour intégrer la masse volumique sur le volume de la structure.
:::

## Déformations planes

::::teorema{#hooke-deformazione-piana titolo="Loi de Hooke en déformations planes"}
Si $\varepsilon_z=\gamma_{xz}=\gamma_{yz}=0$ et le matériau sont isotropes et linéairement élastiques, alors
$$
\sigma_z=\nu(\sigma_x+\sigma_y),\qquad
\varepsilon_x=\frac{(1-\nu^2)\sigma_x-\nu(1+\nu)\sigma_y}{E}.
$$
On obtient la relation suivant $y$ en permutant les indices. Ce modèle peut représenter l’intérieur d’un solide prismatique allongé dont la géométrie et le chargement sont uniformes suivant $z$ et dont les liaisons empêchent la déformation normale hors du plan. La contrainte $\sigma_z$ est la réaction locale à l’allongement ou à la contraction empêchés.

::struttura{poligoni="0,0 2.8,0 2.8,1.8 0,1.8" linee="2.8,0 3.6,0.65 3.6,2.45 0.8,2.45 0,1.8;2.8,1.8 3.6,2.45" frecce="2.8,1.8,4.1,2.86,z" etichette="1.25,0.95,ε_z = 0" titolo="Éléments adjacents d’un solide dont la déformation suivant z est bloquée"}

:::dimostrazione
Dans la loi de Hooke pour $\varepsilon_z$, le numérateur contient $\sigma_z-\nu(\sigma_x+\sigma_y)$. Comme $\varepsilon_z=0$, ce numérateur disparaît. La substitution de la valeur de $\sigma_z$ dans l’équation de $\varepsilon_x$ donne les deux coefficients indiqués. Si les déformations sont connues, la relation inverse en trois dimensions est $\boldsymbol{\sigma}=2G\boldsymbol{\varepsilon}+\lambda\operatorname{tr}(\boldsymbol{\varepsilon})\mathbf I$, où $\mathbf I$ est le tenseur d’identité et $\lambda=\dfrac{E\nu}{(1+\nu)(1-2\nu)}$. Pour $\varepsilon_z=0$, le terme volumétrique donne $\sigma_z=\lambda(\varepsilon_x+\varepsilon_y)$.
:::
::::

:::attenzione{titolo="Effet de la condition hors du plan sur le résultat"}
Supposons que $\sigma_x=100\,\mathrm{MPa}$, $\sigma_y=0$, $E=200\,000\,\mathrm{MPa}$ et $\nu=0.25$. Sous la contrainte plane, $\varepsilon_x=500\cdot10^{-6}$ et l’épaisseur se contracte. Sous la déformation plane, $\sigma_z=25\,\mathrm{MPa}$ et $\varepsilon_x=468.75\cdot10^{-6}$. Les mêmes contraintes dans le plan donnent différentes déformations, car la contrainte le long de $z$ diffère.
:::

## Déformations principales et rosette de jauges de déformation

:::definizione{#deformazioni-principali titolo="Déformation normale dans une direction donnée"}
Pour un vecteur $\mathbf n=(\cos\theta,\sin\theta)$ dans le plan, la déformation normale est $\varepsilon_n=\mathbf n^{\mathsf T}\boldsymbol{\varepsilon}\mathbf n$. Élargir le produit donne
$$
\varepsilon_n=
\frac{\varepsilon_x+\varepsilon_y}{2}
+\frac{\varepsilon_x-\varepsilon_y}{2}\cos2\theta
+\frac{\gamma_{xy}}{2}\sin2\theta.
$$
On peut donc trouver les déformations principales dans le plan en utilisant le cercle de Mohr pour la tenseur de la déformation. Sa coordonnée de cisaillement est la moitié de la déformation de cisaillement technique. Les principales déformations sont les valeurs extrêmes de la variation relative de la longueur, car la direction du segment varie.
:::

::::teorema{#rosetta titolo="Rosette rectangulaire à 0°, 45° et 90°"}
Un jaugeur mesure la déformation normale dans la direction de sa grille. Que les valeurs $\varepsilon_0$, $\varepsilon_{45}$ et $\varepsilon_{90}$ soient obtenues à partir de trois grilles orientées vers $0^\circ$, $45^\circ$ et $90^\circ$ dans le sens antihoraire, à partir de $x$, au même point dans un champ de déformation homogène localement. Alors
$$
\varepsilon_x=\varepsilon_0,\qquad
\varepsilon_y=\varepsilon_{90},\qquad
\gamma_{xy}=2\varepsilon_{45}-\varepsilon_0-\varepsilon_{90}.
$$

::struttura{poligoni="-0.2,-0.2 3.2,-0.2 3.2,2.8 -0.2,2.8" frecce="0,0,2.6,0,0°;0,0,1.75,1.75,45°;0,0,0,2.35,90°" titolo="Orientations du réseau dans une rosette rectangulaire à jauge de déformation"}

:::dimostrazione
La déformation mesurée à $0^\circ$ est $\varepsilon_x$, tandis que la déformation à $90^\circ$ est $\varepsilon_y$. A $45^\circ$, le cosinus du double angle disparaît et le sinus est égal à un, donc $\varepsilon_{45}=\dfrac{\varepsilon_x+\varepsilon_y+\gamma_{xy}}2$. Le fait de se résoudre à $\gamma_{xy}$ donne la troisième relation.
:::
::::

:::esempio{titolo="Des trois mesures des jauges à la contrainte de cisaillement"}
Pour les lectures $420\cdot10^{-6}$, $300\cdot10^{-6}$ et $-180\cdot10^{-6}$ prises par ordre d’angle croissant, le résultat est $\gamma_{xy}=(600-420+180)\cdot10^{-6}=360\cdot10^{-6}$. Si le matériau est isotrope et linéairement élastique, avec $G=80\,000\,\mathrm{MPa}$, la contrainte de cisaillement est $G\gamma_{xy}=28.8\,\mathrm{MPa}$. La détermination des contraintes normales nécessite également l’état hors plan. Un seul gabarit de surface mesure la longueur relative de changement dans sa propre direction et laisse le champ complet indéterminé.
:::

:::attenzione{titolo="Orientation des grilles et signe de la déformation de cisaillement"}
Si la grille inclinée fait un angle de $-45^\circ$ plutôt que de $+45^\circ$, le sinus de deux fois cet angle est $-1$. Sa lecture est donc $\varepsilon_{-45}=\dfrac{\varepsilon_x+\varepsilon_y-\gamma_{xy}}2$. Pour $\varepsilon_x=200\cdot10^{-6}$, $\varepsilon_y=0$ et $\gamma_{xy}=100\cdot10^{-6}$, les valeurs de $+45^\circ$ et $-45^\circ$ sont respectivement $150\cdot10^{-6}$ et $50\cdot10^{-6}$. L’orientation physique de la grille détermine la relation qui s’applique. Si une autre convention angulaire est utilisée pour la mesure, exprimer les angles dans le même portique que le tenseur.
:::

## Des contraintes à la vérification de la résistance

:::richiamo{#von-mises titolo="Critère de von Mises"}
Pour un matériau ductile obéissant au critère de von Mises, on évalue le début de la plastification en comparant la contrainte équivalente à la limite d’élasticité mesurée lors d’un essai de traction uniaxiale. Dans le cas d’une contrainte plane, la contrainte équivalente est
$$
\sigma_{\mathrm{eq}}=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}.
$$
En cisaillement pur avec $|\tau_{xy}|=40\,\mathrm{MPa}$, cela donne $\sigma_{\mathrm{eq}}=40\sqrt3\,\mathrm{MPa}$. Le chapitre sur [Critères de résistance](/fr/scienza-delle-costruzioni/criteri-resistenza/teoria) développe la formule tridimensionnelle et la compare au critère de Tresca et aux critères pour les matériaux fragiles.
:::

:::osservazione{titolo="Une tôle, trois questions distinctes"}
Compte tenu des tractions, utiliser les équations d’équilibre local et les conditions limites pour vérifier si un champ est en équilibre. Pour trouver les contraintes sur une face inclinée, appliquer le tenseur sur la face normale et résoudre la traction résultante. À partir des mesures de la déformation, reconstruire d’abord la tenseur de la déformation et ensuite utiliser la loi constitutive avec les conditions hors plan appropriées. Les trois opérations se produisent dans l’analyse de la contrainte de la poutre, où la force interne et le moment résultants, les contraintes transversales locales et la réponse élastique du matériau ont des rôles distincts.
:::

:::esempio{titolo="Vecteur contrainte sur une section droite et sur une soudure"}
Considérer une feuille avec $\sigma_x=60\,\mathrm{MPa}$ et tous les autres composants de contrainte zéro. Une coupe perpendiculaire à $x$ a une contrainte normale $60\,\mathrm{MPa}$ et une contrainte de cisaillement zéro. Une soudure inclinée entre $45^\circ$ et $x$ a un angle normal de $-45^\circ$ avec le même axe. Avec la tangente positive définie dans ce chapitre, les deux projections sont égales à $30\,\mathrm{MPa}$. La tension de contrainte matérielle est la même dans les deux calculs. Ce qui change, c’est la surface sur laquelle elle détermine la traction. Pour vérifier la soudure, utiliser les deux projections sur la face inclinée comme charge de surface. Le chapitre sur les critères de résistance évalue plutôt le matériau en utilisant les composants tenseurs et les contraintes principales.
:::
