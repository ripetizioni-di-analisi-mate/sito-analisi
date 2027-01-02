---
titolo: "Flux du champ électrique et théorème de Gauss"
sommario: "Le théorème de Gauss relie le flux sortant du champ électrique à travers une surface fermée à la charge qu’elle contient. Calcul du champ en symétrie sphérique, cylindrique ou plane et formulation locale du théorème."
---

## Flux du champ électrique

Dans tout ce chapitre, les charges se trouvent dans le vide, au repos dans un référentiel galiléen.

:::richiamo{titolo="Flux d’un champ de vecteurs"}
Soient $S$ une surface régulière orientée de normale unitaire $\hat{n}$ variant continûment sur la surface et $\vec{F}$ un champ de vecteurs continu sur $S$. Le flux de $\vec{F}$ à travers $S$ est l’intégrale de surface $\displaystyle\iint_S \vec{F} \cdot \hat{n}\, dA$, où $dA$ désigne l’élément d’aire. Voir le chapitre d’Analyse II sur les surfaces, les flux et les théorèmes de Gauss et de Stokes.
:::

:::definizione{#flusso-campo-elettrico titolo="Flux du champ électrique"}
Soit $S$ une surface orientée de normale unitaire $\hat{n}$. Le **flux du champ électrique** à travers $S$ est
$$
\Phi_E = \iint_S \vec{E} \cdot \hat{n}\, dA = \iint_S E \cos\theta \, dA ,
$$
où $\theta$ est l’angle entre $\vec{E}$ et $\hat{n}$ au point de la surface. Le flux est un scalaire et est mesuré en $\mathrm{N \cdot m^2/C}$. Le produit $\hat{n}\,dA$ est également désigné par $d\vec{A}$ et est appelé l’élément vectoriel.

Si la surface est plate, avec la surface $A$, et que le champ est uniforme, l’intégrande est constant et
$$
\Phi_E = E A \cos\theta .
$$
Le flux est maximal lorsque le champ est perpendiculaire à la surface, c’est-à-dire parallèle à $\hat{n}$, et zéro lorsque le champ est parallèle à la surface. Pour un carré de côté $0{,}10\,\mathrm{m}$ dans un champ uniforme de $2{,}0 \cdot 10^3\,\mathrm{N/C}$ rendant l’angle $\theta = 30^\circ$ avec la normale, le flux est $2{,}0 \cdot 10^3 \cdot 0{,}010 \cdot \cos 30^\circ\,\mathrm{N \cdot m^2/C} \approx 17\,\mathrm{N \cdot m^2/C}$.

::grafico{assi=0 uguale=1 linee="1.972,2.726 4.028,0.274" segmenti="0,0.4,5.8,0.4;0,0.95,5.8,0.95;0,1.5,5.8,1.5;0,2.05,5.8,2.05;0,2.6,5.8,2.6" vettori="0.1,2.6,1.5,2.6,E;3,1.5,3.996,2.336,n̂" punti="3,1.5,pieno" etichette="3.908,1.728,θ;1.622,2.826,S" xmin=-0.2 xmax=6 ymin=-0.1 ymax=3.1 titolo="Surface plane $S$ dans un champ uniforme ; le flux $\Phi_E = E A \cos\theta$ dépend de l’angle $\theta$ entre $\vec{E}$ et la normale $\hat{n}$"}

:::

:::osservazione{#flusso-e-linee-di-campo titolo="Flux et lignes de champ"}
Les lignes de champ sont tracées avec une densité proportionnelle à la norme du champ, c’est-à-dire que le nombre de lignes traversant une petite surface perpendiculaire au champ est proportionnel à $E\,dA$. Avec cette convention, le flux à travers une surface est proportionnel au nombre de droites qui la traversent, compté avec le signe plus s’ils passent dans la direction de $\hat{n}$ et avec le signe moins s’ils passent dans la direction opposée. Lorsqu’une surface plane est inclinée par rapport à un champ uniforme, les droites qui la traversent diminuent proportionnellement à $\cos\theta$, en accord avec la formule $E A \cos\theta$. Pour la construction de lignes de champ, voir le sujet sur le champ électrique.
:::

## Flux à travers une surface fermée

:::definizione{#flusso-superficie-chiusa titolo="Flux sortant à travers une surface fermée"}
Une surface fermée $S$, telle qu’une sphère ou la surface d’un cube, divise l’espace en une région intérieure délimitée et une région extérieure. Sur une surface fermée, par convention, le vecteur normal de l’unité choisi à chaque point est celui qui pointe **vers l’extérieur** de la région intérieure, et le flux
$$
\Phi_E = \oint_S \vec{E} \cdot \hat{n}\, dA
$$
est appelé le flux extérieur à travers $S$ ; le cercle sur le signe intégral indique que la surface est fermée. Lorsque le champ quitte la surface, la contribution au flux est positive, où il entre est négatif. Un flux positif vers l’extérieur indique donc que les lignes de champ laissant $S$ sont plus nombreuses que celles entrantes, et un flux zéro qu’elles sont égales en nombre.
:::

:::esempio{titolo="Cube dans un champ uniforme"}
Un cube de bord $\ell$ est dans un champ uniforme $\vec{E} = E\,\hat{\imath}$, avec ses faces parallèles aux plans de coordonnées. Sur la face par laquelle le champ entre, le vecteur unitaire normal sortant est $-\hat{\imath}$, donc le flux vaut $-E\ell^2$. Sur la face opposée, le vecteur unitaire normal sortant est $\hat{\imath}$ et le flux vaut $+E\ell^2$. Sur les quatre autres faces, le champ est parallèle à la surface, donc le flux est nul. Le flux extérieur total est de
$$
\Phi_E = -E\ell^2 + E\ell^2 + 0 = 0 .
$$
Chaque ligne de champ qui entre dans le cube le laisse, et les deux contributions annulent. Avec $E = 2{,}0 \cdot 10^3\,\mathrm{N/C}$ et $\ell = 0{,}10\,\mathrm{m}$, l’amplitude du flux à travers chacune des deux faces perpendiculaires au champ est $20\,\mathrm{N \cdot m^2/C}$ et le flux total est zéro.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="2,0.5 4,0.5 4,2.5 2,2.5" segmenti="0,0.9,6,0.9;0,1.5,6,1.5;0,2.1,6,2.1" vettori="0.1,2.1,1.4,2.1,E;2,1.5,1,1.5,n̂₁;4,1.5,5,1.5,n̂₂" etichette="2.1,2.75,face 1;3.35,2.75,face 2" xmin=-0.1 xmax=6.1 ymin=0.1 ymax=3.1 titolo="Cube dans un champ uniforme, vu du côté ; le flux est $-E\ell^2$ à la face 1, $+E\ell^2$ à la face 2 et zéro à travers les faces parallèles au champ, donc le flux total est zéro"}

:::

## Théorème de Gauss

:::richiamo{titolo="Champ d’une charge ponctuelle"}
Une charge ponctuelle $q$ au repos au point $O$ produit, au point à la distance $r$ de $O$, le champ $\vec{E} = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q}{r^2}\,\hat{r}$, où $\hat{r}$ est le vecteur unitaire de la direction allant de $O$ au point. Voir le sujet sur le champ électrique.
:::

::::teorema{#flusso-carica-puntiforme titolo="Flux du champ d’une charge ponctuelle à travers une sphère"}
Le flux extérieur du champ d’une charge ponctuelle $q$ à travers une sphère de rayon $R$ centrée sur la charge est
$$
\Phi_E = \frac{q}{\varepsilon_0} ,
$$
quel que soit le rayon $R$. Le résultat dépend de la loi $\dfrac{1}{r^2}$ du champ, car la zone de la sphère croît à mesure que $R^2$ et les deux facteurs s’annulent. Pour une charge de $1{,}0\,\mathrm{nC}$, le flux est $\dfrac{1{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{N \cdot m^2/C} \approx 113\,\mathrm{N \cdot m^2/C}$.

:::dimostrazione
Sur la sphère, l’unité extérieure normale est $\hat{n} = \hat{r}$ et le champ a la même norme à chaque point, donc $\vec{E} \cdot \hat{n} = \dfrac{q}{4\pi\varepsilon_0 R^2}$ est constant sur toute la surface. Par conséquent
$$
\Phi_E = \frac{q}{4\pi\varepsilon_0 R^2} \oint_S dA = \frac{q}{4\pi\varepsilon_0 R^2} \cdot 4\pi R^2 = \frac{q}{\varepsilon_0} .
$$
:::
::::

:::definizione{#angolo-solido titolo="Angle solide"}
Soit $dA$ soit un élément de surface à distance $r$ d’un point $O$, avec un $\hat{n}$ normal, ce qui fait de l’angle $\alpha$ le vecteur $\hat{r}$ de l’unité de la direction allant de $O$ à l’élément. L’**angle solide** sous-tendu par l’élément vu de $O$ est
$$
d\Omega = \frac{\hat{r} \cdot \hat{n}\, dA}{r^2} = \frac{dA \cos\alpha}{r^2} .
$$
Le produit $dA\cos\alpha$ est la projection de l’élément sur la sphère du centre $O$ et du rayon $r$ ; la division par $r^2$ donne la zone que le cône avec le sommet $O$ dont les rayons passent par l’élément coupe sur la sphère du rayon unitaire. L’angle solide est mesuré en stéradiens ($\mathrm{sr}$), est sans dimension et a le signe de $\cos\alpha$. Une sphère de rayon $R$ est vue depuis son centre sous l’angle solide $\dfrac{4\pi R^2}{R^2} = 4\pi$, qui est la valeur maximale, correspondant à toutes les directions dans l’espace.

::grafico{unicolore=1 assi=0 uguale=1 curve="4*cos(t),4*sin(t),0.176,0.543;cos(t),sin(t),0.236,0.483" linee="3.267,1.712 4.25,1.024" segmenti="0,0,3.659,1.918;0,0,4.76,1.147;3.759,1.368,4.98,1.813" vettori="0,0,3.759,1.368;3.759,1.368,4.447,2.351,n̂" punti="0,0,pieno,q" etichette="4.483,1.736,α;4.2,0.574,dA;1.15,0.3,dΩ;1.9,0.95,r" xmin=-0.5 xmax=5.6 ymin=-0.6 ymax=2.9 titolo="L’élément $dA$, avec $\hat{n}$ normal incliné par $\alpha$ en fonction de la direction radiale, est vu de la charge $q$ sous l’angle solide $d\Omega = \dfrac{dA \cos\alpha}{r^2}$, qui coupe la zone $d\Omega$ sur la sphère du rayon unitaire"}

:::

::::teorema{#legge-di-gauss titolo="Théorème de Gauss"}
Soit $S$ soit une surface fermée sans charge ponctuelle et que $q_{\text{int}}$ soit la charge totale contenue dans la région fermée par $S$. Le flux électrique extérieur par $S$ est
$$
\oint_S \vec{E} \cdot \hat{n}\, dA = \frac{q_{\text{int}}}{\varepsilon_0} .
$$
Le champ $\vec{E}$ est celui produit par *toutes* les charges, à l’intérieur et à l’extérieur, tandis *que* le flux dépend uniquement des charges à l’intérieur. Si la charge est répartie avec la densité de volume $\rho$, la charge fermée est $q_{\text{int}} = \displaystyle\iiint_V \rho\, dV$, où $V$ est la région fermée par $S$. La loi établit un lien entre le domaine et les charges qui le produisent et, pour les distributions à forte symétrie, permet de calculer le champ sans additionner les contributions des charges individuelles. Pour une surface fermée qui renferme les charges $+3{,}0\,\mathrm{nC}$ et $-1{,}0\,\mathrm{nC}$, le flux extérieur est $\dfrac{2{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{N \cdot m^2/C} \approx 226\,\mathrm{N \cdot m^2/C}$, quelle que soit la forme de la surface.

::grafico{assi=0 uguale=1 curve="2.6*cos(t)+0.3*cos(2*t),1.6*sin(t)+0.25*sin(3*t),0,6.29" punti="-1,0.35,pieno,+q₁;0.9,-0.45,pieno,−q₂;3.7,1.3,pieno,+q₃" etichette="-2.1,1.45,S" xmin=-3.2 xmax=4.6 ymin=-2 ymax=2 titolo="Le flux du champ à travers la surface fermée $S$ est $\dfrac{q_1 - q_2}{\varepsilon_0}$ ; la charge extérieure $q_3$ change le champ sur $S$ sans contribuer au flux total"}

:::dimostrazione
Considérer d’abord une charge ponctuelle $q$ au point $O$. Par la définition de l’angle solide, la contribution au flux de l’élément $dA$ de la surface est
$$
\vec{E} \cdot \hat{n}\, dA = \frac{q}{4\pi\varepsilon_0}\,\frac{\hat{r} \cdot \hat{n}\, dA}{r^2} = \frac{q}{4\pi\varepsilon_0}\, d\Omega ,
$$
le flux est donc $\dfrac{q}{4\pi\varepsilon_0}$ multiplié par l’angle total signé sous lequel $S$ est vu de $O$. Un cône élémentaire avec sommet $O$ et un angle solide $d\Omega$ découpe un élément de $S$ à chaque croisement, et chacun de ces éléments donne la contribution $+d\Omega$ si le cône quitte $S$ et $-d\Omega$ s’il entre.

- Si $O$ est à l’intérieur de $S$, chaque demi-droite de $O$ traverse la surface un nombre impair de fois, en partant et en entrant alternativement. Les contributions annulent par paire, et pour chaque direction la contribution $+d\Omega$ d’une sortie reste. L’angle total de la matière solide est donc $4\pi$ et $\Phi_E = \dfrac{q}{4\pi\varepsilon_0} \cdot 4\pi = \dfrac{q}{\varepsilon_0}$.
- Si $O$ est à l’extérieur de $S$, chaque demi-droite de $O$ qui rencontre la surface la traverse un nombre pair de fois, entrant et sortant alternativement. Les contributions s’annulent par paires, donc l’angle total de la solide est zéro et $\Phi_E = 0$.

Pour une distribution arbitraire des charges ponctuelles, le champ est la somme des champs des charges individuelles, par le **principe de superposition**, et le flux dépend linéairement du champ. Le flux total est donc la somme des flux des champs des charges individuelles, c’est-à-dire $\dfrac{q_i}{\varepsilon_0}$ pour chaque charge $q_i$ à l’intérieur et zéro pour chaque charge à l’extérieur, et la somme est égale à $\dfrac{q_{\text{int}}}{\varepsilon_0}$. Pour une distribution continue, l’argument est répété sur les éléments de charge $\rho\,dV$.
:::
::::

:::osservazione{#cariche-esterne titolo="Rôle des charges extérieures"}
Une charge en dehors de $S$ change le champ à chaque point de la surface, et donc le flux à travers chaque portion de $S$ ; les contributions positives et négatives qu’elle produit annulent, et le flux total reste le même. Une charge ponctuelle positif placée en dehors d’une sphère, par exemple, donne un flux entrant à travers la partie de la sphère faisant face à la charge et un flux sortant à travers la partie opposée, avec une somme nulle. De même, si les charges à l’intérieur ajoutent jusqu’à zéro, le flux extérieur est nul même lorsque le champ sur la surface est non nul.
:::

:::attenzione{#gauss-e-simmetria}
La loi de Gauss tient pour *chaque* surface fermée et fixe la valeur d’une intégrale du champ ; la valeur du champ aux différents points reste en général indéterminée. Un dipôle électrique, formé par les charges $+q$ et $-q$, enfermé dans une sphère centrée à son point médian, a une charge fermée zéro, de sorte que le flux extérieur à travers la sphère est zéro. Le champ de la sphère, cependant, est non nul presque partout, vers l’extérieur du côté de $+q$ et vers l’intérieur du côté de $-q$. La loi de Gauss ne donne la norme du champ que lorsque la symétrie de la distribution permet de la prendre en dehors de l’intégrale.
:::

## Calcul du champ par le théorème de Gauss

:::osservazione{#superficie-gaussiana titolo="Choix de la surface de Gauss"}
Le champ de distribution de charge avec une symétrie élevée est obtenu à partir de la loi de Gauss en quatre étapes.

1. De la symétrie de la distribution on déduit la direction du champ et les variables sur lesquelles dépend sa norme ; pour une distribution avec symétrie sphérique, par exemple, le champ est radial et sa norme dépend uniquement de la distance du centre.
2. On choisit une surface fermée, appelée **Surface gaussienne**, qui passe par le point où le champ est recherché et est faite de parties sur lesquelles le champ est perpendiculaire à la surface et a une norme constante, et de parties sur lesquelles le champ est parallèle à la surface.
3. On calcule le flux, qui s’avère être le produit du composant de champ et d’une zone, et on calcule la charge à l’intérieur de la surface.
4. On définit le flux égal à $\dfrac{q_{\text{int}}}{\varepsilon_0}$ et résout pour le composant de champ.

Les surfaces gaussiennes les plus fréquemment utilisées sont la sphère concentrique avec la distribution de la symétrie sphérique, le cylindre coaxial pour la symétrie cylindrique et le cylindre avec des bases parallèles au plan chargé pour la symétrie plane. La surface gaussienne est une surface imaginaire, et elle peut passer par la distribution de charge.
:::

## Distributions à symétrie sphérique

::::teorema{#campo-guscio-sferico titolo="Champ d’une coquille sphérique chargée"}
Considérer une mince coque sphérique de rayon $R$ avec charge $Q$ répartie uniformément sur la surface, avec densité de surface $\sigma = \dfrac{Q}{4\pi R^2}$. Le champ au point à la distance $r$ du centre est
$$
\vec{E} =
\begin{cases}
\vec{0} & \text{si } r < R \\[8pt]
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q}{r^2}\,\hat{r} & \text{si } r > R
\end{cases}
$$
où $\hat{r}$ est le vecteur radial pointant vers l’extérieur du centre. À l’extérieur, la coque produit le même champ qu’une charge point $Q$ placée au centre, et à l’intérieur du champ est zéro. Avec $Q = 5{,}0\,\mathrm{nC}$ et $R = 0{,}20\,\mathrm{m}$, à $0{,}40\,\mathrm{m}$ du centre, le champ est $\dfrac{8{,}99 \cdot 10^9 \cdot 5{,}0 \cdot 10^{-9}}{0{,}40^2}\,\mathrm{N/C} \approx 281\,\mathrm{N/C}$, et à chaque point intérieur il est zéro. Le même résultat est valable pour la force gravitationnelle d’une coquille de masse ; voir le sujet sur la gravitation en physique 1.

:::dimostrazione
La distribution reste la même sous chaque rotation autour d’un axe à travers le centre, donc le champ doit aussi rester le même. Il s’ensuit que la norme du champ dépend uniquement de la distance $r$ du centre, et que le champ est radial, $\vec{E} = E(r)\,\hat{r}$, parce qu’un composant perpendiculaire à $\hat{r}$ changerait de direction sous une rotation autour de la droite reliant le centre au point, tandis que la distribution resterait la même.

Comme la surface gaussienne on choisit la sphère de rayon $r$ concentrique avec la coquille. $\hat{n} = \hat{r}$ et $E(r)$ sont constants, donc le flux extérieur est
$$
\Phi_E = E(r) \cdot 4\pi r^2 .
$$
Si $r < R$, la sphère gaussienne ne contient aucune charge, donc $E(r) \cdot 4\pi r^2 = 0$ et $E(r) = 0$. Si $r > R$, la sphère gaussienne contient la charge $Q$ entière, donc $E(r) \cdot 4\pi r^2 = \dfrac{Q}{\varepsilon_0}$ et $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$.
:::
::::

::::teorema{#campo-sfera-piena titolo="Champ d’une sphère uniformément chargée"}
Considérer une sphère de rayon $R$ avec charge $Q$ répartie uniformément sur tout son volume, avec densité $\rho = \dfrac{3Q}{4\pi R^3}$, par exemple une sphère de matériau isolant. Le champ est $\vec{E} = E(r)\,\hat{r}$, avec
$$
E(r) =
\begin{cases}
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q\,r}{R^3} = \dfrac{\rho\, r}{3\varepsilon_0} & \text{si } r \leq R \\[12pt]
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q}{r^2} & \text{si } r \geq R
\end{cases}
$$
La norme du champ se développe linéairement du centre à la surface, où il atteint la valeur maximale $\dfrac{kQ}{R^2}$, et en dehors il coïncide avec celle d’une charge ponctuelle $Q$ placée au centre. Pour une sphère avec $Q = 10\,\mathrm{nC}$ et $R = 10\,\mathrm{cm}$, le champ est d’environ $8{,}99 \cdot 10^3\,\mathrm{N/C}$ à la surface et la moitié de celui-ci, d’environ $4{,}5 \cdot 10^3\,\mathrm{N/C}$, à $5{,}0\,\mathrm{cm}$ du centre.

::grafico{f="x<0 ? NaN : (x<=1 ? x : 1/x^2);x<0 ? NaN : (x<1 ? 0 : 1/x^2)" xmin=-0.3 xmax=4.2 ymin=-0.2 ymax=1.35 nomi="r,E" segmenti="1,0,1,1" etichette="1.05,-0.12,R" legenda="\text{sphère solide};\text{coque sphérique}" titolo="Norme du champ en fonction de la distance au centre, avec $r$ en unités de $R$ et $E$ en unités de $\dfrac{kQ}{R^2}$. Pour $r > R$, les deux champs coïncident avec celui d’une charge ponctuelle"}

:::dimostrazione
La symétrie est la même que pour la coquille sphérique, de sorte que $\vec{E} = E(r)\,\hat{r}$ et le flux extérieur à travers la sphère gaussienne de rayon $r$ concentrique avec la distribution est $E(r) \cdot 4\pi r^2$. Si $r \leq R$, la sphère gaussienne contient la fraction $\dfrac{r^3}{R^3}$ du volume chargé, $q_{\text{int}} = Q\,\dfrac{r^3}{R^3}$ et **Théorème de Gauss** donne
$$
E(r) \cdot 4\pi r^2 = \frac{Q\,r^3}{\varepsilon_0 R^3}
\quad\Longrightarrow\quad
E(r) = \frac{Q\,r}{4\pi\varepsilon_0 R^3} .
$$
Substituer $Q = \dfrac{4}{3}\pi R^3 \rho$ donne $E(r) = \dfrac{\rho\, r}{3\varepsilon_0}$. Si $r \geq R$, la charge est $Q$, et on obtient $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$.
:::
::::

:::osservazione{#distribuzioni-sferiche-non-uniformi titolo="Distributions sphériques non uniformes et distributions par couches"}
La méthode s’applique à chaque densité qui dépend uniquement de la distance du centre, $\rho = \rho(r)$, parce que la distribution a encore une symétrie sphérique. La charge contenue dans la sphère de rayon $r$ est calculée en additionnant les coquilles sphériques de rayon $s$ et d’épaisseur $ds$, qui ont un volume $4\pi s^2\,ds$ :
$$
q_{\text{int}}(r) = \int_0^r \rho(s)\, 4\pi s^2\, ds ,
\qquad
E(r) = \frac{q_{\text{int}}(r)}{4\pi\varepsilon_0 r^2} .
$$
Avec $\rho = \rho_0\,\dfrac{r}{R}$ pour $r \leq R$, par exemple, on a $q_{\text{int}}(r) = \dfrac{\pi\rho_0 r^4}{R}$, donc à l’intérieur de $E(r) = \dfrac{\rho_0\, r^2}{4\varepsilon_0 R}$, qui se développe comme le carré de la distance. Pour une sphère creuse avec rayon intérieur $a$ et rayon extérieur $b$, chargée uniformément entre les deux rayons, le champ est nul dans la cavité et pour $a \leq r \leq b$, la charge fermée est $\dfrac{4}{3}\pi\rho\,(r^3 - a^3)$. Pour les distributions en couches concentriques, comme une sphère solide entourée d’une coquille, le champ de chaque région est obtenu de la même manière, en additionnant les charges des couches contenues dans la sphère gaussienne.
:::

## Distributions à symétrie cylindrique

::::teorema{#campo-filo-infinito titolo="Champ d’un fil rectiligne infini"}
Considérer un fil droit infini avec charge répartie uniformément, avec densité linéaire $\lambda$. Le champ situé au point à la distance $r$ du fil est perpendiculaire au fil, se trouve sur la droite reliant le point au fil et a un composant radial
$$
E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r} .
$$
Le champ diminue avec $\dfrac{1}{r}$, plus lentement que le champ d’une charge ponctuelle. Le modèle de fil infini décrit un fil chargé de longueur finie aux points dont la distance par rapport au fil est faible par rapport à la distance par rapport aux extrémités. Pour $\lambda = 2{,}0\,\mathrm{nC/m}$, à $10\,\mathrm{cm}$ du fil, le champ est $\dfrac{2 \cdot 8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-9}}{0{,}10}\,\mathrm{N/C} \approx 360\,\mathrm{N/C}$. Le même résultat est obtenu en intégrant les contributions des éléments du fil ; voir le sujet sur le champ électrique.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="-1.5,-1 1.5,-1 1.5,1 -1.5,1" curve="1.5*cos(t),1+0.25*sin(t),0,6.29;1.5*cos(t),-1+0.25*sin(t),0,6.29" linee="0,-2.3 0,2.3" segmenti="0,-1.6,1.5,-1.6;1.75,-1,1.75,1" vettori="0.05,0.45,2.5,0.45,E;-0.05,0.45,-2.5,0.45;0.05,-0.45,2.5,-0.45;-0.05,-0.45,-2.5,-0.45;0.8,1,0.8,1.8,n̂" etichette="0.65,-1.95,r;1.9,0.05,h;-0.45,2.1,λ;0.12,-1.9,+;0.12,-1.3,+;0.12,1.3,+;0.12,1.9,+" xmin=-2.8 xmax=2.8 ymin=-2.4 ymax=2.4 titolo="Surface gaussienne pour le fil infini, cylindre coaxial de rayon $r$ et hauteur $h$ ; le champ est radial, perpendiculaire à la surface latérale et parallèle aux bases"}

:::dimostrazione
La distribution reste la même sous les translations le long du fil, sous les rotations autour du fil et sous les réflexions dans un plan perpendiculaire au fil ou dans un plan qui le contient. La réflexion dans le plan perpendiculaire au fil passant par le point inverserait un élément du champ parallèle au fil, et la réflexion dans le plan contenant le fil et le point inverserait un élément tangent aux cercles autour du fil ; par conséquent, les deux composants sont zéro. Le champ est donc radial et, par les translations et rotations, sa norme dépend uniquement de la distance $r$.

Comme la surface gaussienne on choisit un cylindre coaxial avec le fil, de rayon $r$ et de hauteur $h$. Sur les deux bases, le champ est parallèle à la surface, de sorte que son flux est nul ; sur la surface latérale, le champ est perpendiculaire à la surface et possède un composant constant $E(r)$, de sorte que le flux est $E(r) \cdot 2\pi r h$. Le cylindre contient le segment de fil de longueur $h$, avec charge $\lambda h$, et **Théorème de Gauss** donne
$$
E(r) \cdot 2\pi r h = \frac{\lambda h}{\varepsilon_0}
\quad\Longrightarrow\quad
E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} .
$$
La hauteur $h$ s’annule, car c’est un choix arbitraire de la surface gaussienne.
:::
::::

::::teorema{#campo-cilindro-carico titolo="Champ d’un cylindre uniformément chargé"}
Considérer un cylindre infini de rayon $R$ avec charge répartie uniformément sur tout son volume avec densité $\rho$, et soit $\lambda = \rho\,\pi R^2$ être la charge par unité de longueur. Le champ est radial et son composant radial à la distance $r$ de l’axe est
$$
E(r) =
\begin{cases}
\dfrac{\rho\, r}{2\varepsilon_0} & \text{si } r \leq R \\[12pt]
\dfrac{\lambda}{2\pi\varepsilon_0 r} = \dfrac{\rho R^2}{2\varepsilon_0 r} & \text{si } r \geq R
\end{cases}
$$
À l’extérieur, le cylindre produit le même champ qu’un fil placé sur l’axe avec la même charge par unité de longueur ; à l’intérieur, le champ se développe linéairement de l’axe à la surface. Pour $\rho = 1{,}0\,\mathrm{\mu C/m^3}$ et $R = 1{,}0\,\mathrm{cm}$, le champ à la surface est $\dfrac{1{,}0 \cdot 10^{-6} \cdot 0{,}010}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} \approx 565\,\mathrm{N/C}$.

::grafico{f="x<0 ? NaN : (x<=1 ? x : 1/x)" xmin=-0.3 xmax=5.2 ymin=-0.2 ymax=1.35 nomi="r,E" segmenti="1,0,1,1" etichette="1.05,-0.12,R" legenda="E(r)" titolo="Champ d’un cylindre chargé uniformément, avec $r$ en unités de $R$ et $E$ en unités de $\dfrac{\rho R}{2\varepsilon_0}$ ; le champ se développe linéairement à l’intérieur et diminue comme $\dfrac{1}{r}$ à l’extérieur"}

:::dimostrazione
La symétrie est la même que pour le fil infini, de sorte que le champ est radial et le flux extérieur à travers le cylindre gaussien coaxial de rayon $r$ et la hauteur $h$ est $E(r) \cdot 2\pi r h$. Si $r \leq R$, le cylindre gaussien contient le volume $\pi r^2 h$ du matériau chargé et la charge $\rho\,\pi r^2 h$, par conséquent
$$
E(r) \cdot 2\pi r h = \frac{\rho\,\pi r^2 h}{\varepsilon_0}
\quad\Longrightarrow\quad
E(r) = \frac{\rho\, r}{2\varepsilon_0} .
$$
Si $r \geq R$, la charge fermée est $\rho\,\pi R^2 h = \lambda h$, et le champ du fil infini est récupéré.
:::
::::

:::osservazione{#guscio-cilindrico titolo="Surfaces cylindriques chargées et câble coaxial"}
Une surface cylindrique infinie de rayon $R$, avec charge $\lambda$ par unité de longueur répartie uniformément, produit un champ zéro pour $r < R$, car le cylindre gaussien de rayon $r < R$ ne contient aucune charge, et le champ du fil infini pour $r > R$. Pour deux surfaces cylindriques coaxiales de rayons $a < b$, avec charges par unité de longueur $\lambda_1$ et $\lambda_2$, comme dans le *Câble coaxial*, le cylindre gaussien de rayon $r$ contient zéro, une ou deux surfaces chargées, et la loi de Gauss donne
$$
E(r) =
\begin{cases}
0 & \text{si } r < a \\[8pt]
\dfrac{\lambda_1}{2\pi\varepsilon_0 r} & \text{si } a < r < b \\[12pt]
\dfrac{\lambda_1 + \lambda_2}{2\pi\varepsilon_0 r} & \text{si } r > b
\end{cases}
$$
Lorsque $\lambda_2 = -\lambda_1$ le champ n’est pas zéro seulement entre les deux surfaces. Pour le câble coaxial en tant que condensateur, voir le sujet sur les conducteurs, condensateurs et diélectriques.
:::

## Distributions à symétrie plane

::::teorema{#campo-piano-infinito titolo="Champ d’un plan infini chargé"}
Considérer un plan infini avec charge répartie uniformément, avec densité de surface $\sigma$. Le champ est perpendiculaire au plan, a à chaque point la norme
$$
E = \frac{\sigma}{2\varepsilon_0}
$$
et, pour $\sigma > 0$, il se trouve à l’écart du plan des deux côtés. Dans chacun des deux demi-espaces, le champ est uniforme et ne dépend pas de la distance du plan. Le modèle décrit une mince feuille chargée de taille finie en des points dont la distance par rapport à la feuille est faible par rapport à la distance par rapport aux bords. Pour $\sigma = 1{,}0\,\mathrm{nC/m^2}$, on a $E = \dfrac{1{,}0 \cdot 10^{-9}}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} \approx 56\,\mathrm{N/C}$. Le même résultat est obtenu comme la limite du champ d’un disque chargé que le rayon tend vers l’infini ; voir le sujet sur le champ électrique.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="-1.2,-0.7 1.2,-0.7 1.2,0.7 -1.2,0.7" curve="1.2+0.22*cos(t),0.7*sin(t),0,6.29;-1.2+0.22*cos(t),0.7*sin(t),0,6.29" linee="0,-2.2 0,2.2" vettori="1.2,0,2.5,0,E;-1.2,0,-2.5,0;0.1,1.15,2.5,1.15;-0.1,1.15,-2.5,1.15;0.1,-1.15,2.5,-1.15;-0.1,-1.15,-2.5,-1.15" etichette="0.95,-1,A;-1.45,-1,A;-0.4,2.05,σ;0.1,-1.9,+;0.1,-1.35,+;0.1,1.35,+;0.1,1.9,+" xmin=-2.8 xmax=2.8 ymin=-2.3 ymax=2.3 titolo="Plan infini chargé vu de profil et cylindre de Gauss qui le traverse. Le flux ne sort que par les deux bases d’aire $A$"}

:::dimostrazione
La distribution reste la même sous des translations parallèles au plan, sous des rotations autour d’une droite perpendiculaire au plan et sous réflexion dans le plan lui-même. Par conséquent, le champ est perpendiculaire au plan, sa norme dépend uniquement de la distance du plan, et à deux points symétriques par rapport au plan, le champ a la même norme et la même direction opposée. Comme la surface gaussienne on choisit un cylindre avec son axe perpendiculaire au plan et avec des bases de la zone $A$ à la même distance du plan, sur les côtés opposés. Sur la surface latérale, le champ est parallèle à la surface et le flux est nul ; sur chaque base, le champ est perpendiculaire et vers l’extérieur, avec une norme $E$. Le cylindre contient la partie du plan de la zone $A$, avec la charge $\sigma A$, donc
$$
2 E A = \frac{\sigma A}{\varepsilon_0}
\quad\Longrightarrow\quad
E = \frac{\sigma}{2\varepsilon_0} .
$$
:::
::::

::::teorema{#campo-due-piani titolo="Champ de deux plans parallèles portant des charges opposées"}
Considérer deux plans parallèles infinis avec des densités de surface uniformes $+\sigma$ et $-\sigma$. Le champ est nul dans les deux régions en dehors des plans, tandis que dans la région entre les plans il est uniforme, perpendiculaire aux plans, dirigé du plan positif au plan négatif et de norme
$$
E = \frac{\sigma}{\varepsilon_0} .
$$
C’est l’arrangement des plaques du condensateur de plaque parallèle ; voir le sujet sur les conducteurs, condensateurs et diélectriques. Pour $\sigma = 2{,}0\,\mathrm{nC/m^2}$, le champ entre les plans est d’environ $226\,\mathrm{N/C}$.

::grafico{unicolore=1 assi=0 uguale=1 linee="0,-2 0,2;3,-2 3,2" vettori="0.25,1.2,2.75,1.2,E;0.25,0,2.75,0;0.25,-1.2,2.75,-1.2" etichette="-0.38,-1.6,+;-0.38,-0.8,+;-0.38,0,+;-0.38,0.8,+;-0.38,1.6,+;3.12,-1.6,−;3.12,-0.8,−;3.12,0,−;3.12,0.8,−;3.12,1.6,−;-1.7,0.1,E = 0;3.8,0.1,E = 0;-0.25,2.25,+σ;2.8,2.25,−σ" xmin=-2 xmax=5 ymin=-2.2 ymax=2.5 titolo="Deux plans parallèles avec densités $+\sigma$ et $-\sigma$ ; les champs des deux plans s’additionnent entre les plaques et annulent à l’extérieur"}

:::dimostrazione
Par le **principe de superposition**, le champ est la somme des champs des deux plans, chacun de norme $\dfrac{\sigma}{2\varepsilon_0}$ ; le champ du plan positif se situe à l’écart du plan, celui du plan négatif se dirige vers lui. Entre les plans, les deux champs sont dirigés du plan positif vers le plan négatif, de sorte que les normes ajoutent et $E = \dfrac{\sigma}{\varepsilon_0}$. Dans chacune des deux régions extérieures, les deux champs ont la même grandeur et les mêmes directions opposées, leur somme est donc nulle.
:::
::::

::::teorema{#campo-lastra-carica titolo="Champ d’une plaque uniformément chargée"}
Considérer une dalle d’épaisseur infinie $d$ avec charge répartie uniformément sur tout son volume avec densité $\rho$, et soit $x$ être l’axe perpendiculaire à la dalle avec l’origine sur le plan médian. Le champ est parallèle à l’axe $x$ et son composant est
$$
E_x(x) =
\begin{cases}
-\dfrac{\rho\, d}{2\varepsilon_0} & \text{si } x \leq -\dfrac{d}{2} \\[12pt]
\dfrac{\rho\, x}{\varepsilon_0} & \text{si } -\dfrac{d}{2} \leq x \leq \dfrac{d}{2} \\[12pt]
\dfrac{\rho\, d}{2\varepsilon_0} & \text{si } x \geq \dfrac{d}{2}
\end{cases}
$$
À l’extérieur, la dalle produit le même champ qu’un plan avec une densité de surface $\sigma = \rho d$, égale à la charge par unité de surface de la dalle ; à l’intérieur, le champ varie linéairement et est zéro sur le plan médian. Pour $\rho = 1{,}0 \cdot 10^{-5}\,\mathrm{C/m^3}$ et $d = 1{,}0\,\mathrm{cm}$, le champ extérieur est d’environ $5{,}6 \cdot 10^3\,\mathrm{N/C}$.

::grafico{f="x<-1 ? -1 : (x>1 ? 1 : x)" xmin=-3.2 xmax=3.2 ymin=-1.5 ymax=1.5 nomi="x,Eₓ" segmenti="-1,-1.5,-1,1.5;1,-1.5,1,1.5" etichette="1.08,-0.3,½d;-1.6,0.3,−½d" legenda="E_x(x)" titolo="Composant $E_x$ du champ d’une dalle d’épaisseur uniformément chargée $d$, en unités de $\dfrac{\rho d}{2 \varepsilon_0}$ ; le champ est linéaire à l’intérieur, constant à l’extérieur"}

:::dimostrazione
La symétrie est celle du plan infini, et la distribution reste également la même sous réflexion dans le plan médian ; ainsi le champ est parallèle à l’axe $x$, dépend seulement de $x$ et satisfait $E_x(-x) = -E_x(x)$. Comme la surface gaussienne on choisit un cylindre avec son axe parallèle à l’axe $x$ et avec des bases de la zone $A$ aux positions $-x$ et $x$, avec $x > 0$. Le flux à travers la surface latérale est nul, et sur chaque base le flux extérieur est $E_x(x)\,A$, de sorte que le flux total est $2E_x(x)\,A$. Si $x \leq \dfrac{d}{2}$, le cylindre contient la charge $\rho \cdot 2xA$, donc
$$
2E_x(x)\,A = \frac{2\rho\, x A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_x(x) = \frac{\rho\, x}{\varepsilon_0} .
$$
Si $x \geq \dfrac{d}{2}$, la charge est $\rho\, d A$, et on obtient $E_x(x) = \dfrac{\rho\, d}{2\varepsilon_0}$. Les valeurs pour $x < 0$ découlent de la relation $E_x(-x) = -E_x(x)$.
:::
::::

:::osservazione{#discontinuita-campo titolo="Discontinuité du champ à la traversée d’une surface chargée"}
Traverser un plan avec la densité $\sigma$, le composant du champ perpendiculaire au plan va de $-\dfrac{\sigma}{2\varepsilon_0}$ à $+\dfrac{\sigma}{2\varepsilon_0}$, c’est-à-dire qu’il a un saut de $\dfrac{\sigma}{\varepsilon_0}$. Le même saut se produit lorsque vous traversez une surface chargée. En effet, en appliquant la loi de Gauss à un petit cylindre avec des bases parallèles à la surface et très proches de lui, sur les côtés opposés, le flux à travers la surface latérale devient négligeable, et on obtient
$$
E_{n,2} - E_{n,1} = \frac{\sigma}{\varepsilon_0} ,
$$
où $\sigma$ est la densité de surface au point considéré et $E_{n,1}$, $E_{n,2}$ sont les composants du champ le long de la normale orientée de côté 1 à côté 2. Pour la coque sphérique, par exemple, le champ va de $0$ à $\dfrac{Q}{4\pi\varepsilon_0 R^2} = \dfrac{\sigma}{\varepsilon_0}$. Une distribution de volume avec une densité limitée, comme la dalle, produit un champ continu. Le saut est utilisé pour le champ près de la surface d’un conducteur ; voir le sujet sur les conducteurs, condensateurs et diélectriques.
:::

## Forme locale du théorème de Gauss

:::richiamo{titolo="Théorème de la divergence"}
Soit $V$ un domaine régulier dans l’espace avec la limite $S$ orientée par l’unité extérieure normale $\hat{n}$, et soit $\vec{F}$ un champ vectoriel de classe $C^1$ sur un ensemble ouvert contenant $V$. Alors
$$
\oint_S \vec{F} \cdot \hat{n}\, dA = \iiint_V \nabla \cdot \vec{F}\, dV ,
\qquad
\nabla \cdot \vec{F} = \frac{\partial F_x}{\partial x} + \frac{\partial F_y}{\partial y} + \frac{\partial F_z}{\partial z} .
$$
Voir le chapitre d’Analyse II sur les surfaces, les flux et les théorèmes de Gauss et de Stokes.
:::

::::teorema{#forma-locale-gauss titolo="Forme locale du théorème de Gauss"}
Si la charge est distribuée avec une densité de volume continue $\rho$ et que le champ électrique est de classe $C^1$, la relation suivante est maintenue à chaque point
$$
\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0} .
$$
La forme intégrale de la loi de Gauss concerne une surface et la charge qu’elle contient ; la forme locale relie les dérivées du champ en un point à la densité de charge au même point, et permet d’obtenir la densité de charge d’un champ connu. Lorsqu’il n’y a pas de charges, la divergence du champ est nulle ; lorsque les lignes de champ $\rho > 0$ proviennent et que l’$\rho < 0$ se termine. Le champ $\vec{E} = a\,x\,\hat{\imath}$, avec la constante $a$, par exemple, a une divergence $a$, donc il est produit par la densité uniforme $\rho = \varepsilon_0 a$. Cette relation est la première des équations de Maxwell ; voir le sujet sur les équations de Maxwell et les ondes électromagnétiques.

:::dimostrazione
Soit $V$ soit n’importe quel domaine régulier avec la limite $S$. Par la loi de Gauss et par la loi de **Théorème de divergence**,
$$
\iiint_V \nabla \cdot \vec{E}\, dV = \oint_S \vec{E} \cdot \hat{n}\, dA = \frac{1}{\varepsilon_0} \iiint_V \rho\, dV ,
$$
Ainsi, la fonction $g = \nabla \cdot \vec{E} - \dfrac{\rho}{\varepsilon_0}$, qui est continue, a zéro intégrale sur chaque domaine régulier. Si à un point $P_0$ on avait $g(P_0) > 0$, par le théorème de la préservation des signes, on aurait $g > 0$ dans une balle centrée à $P_0$, et l’intégrale de $g$ sur cette balle serait positive ; de la même manière $g(P_0) < 0$ est exclu. Donc $g = 0$ à chaque point, c’est-à-dire $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$.
:::
::::

:::esempio{titolo="Divergence du champ d’une sphère uniformément chargée"}
Dans une sphère chargée uniformément, le champ est $\vec{E} = \dfrac{\rho}{3\varepsilon_0}\, r\,\hat{r}$, et $r\,\hat{r} = x\,\hat{\imath} + y\,\hat{\jmath} + z\,\hat{k}$ est le vecteur de position $\vec{r}$. Donc
$$
\nabla \cdot \vec{E} = \frac{\rho}{3\varepsilon_0}\left( \frac{\partial x}{\partial x} + \frac{\partial y}{\partial y} + \frac{\partial z}{\partial z} \right) = \frac{\rho}{3\varepsilon_0} \cdot 3 = \frac{\rho}{\varepsilon_0} ,
$$
en accord avec la forme locale. À l’extérieur, le champ est $\vec{E} = \dfrac{Q}{4\pi\varepsilon_0}\,\dfrac{\vec{r}}{r^3}$. Comme $\dfrac{\partial}{\partial x}\left( \dfrac{x}{r^3} \right) = \dfrac{1}{r^3} - \dfrac{3x^2}{r^5}$, et de la même manière pour $y$ et $z$, la somme des trois dérivées est
$$
\frac{3}{r^3} - \frac{3\,(x^2 + y^2 + z^2)}{r^5} = \frac{3}{r^3} - \frac{3}{r^3} = 0 ,
$$
donc la divergence est nulle, en accord avec $\rho = 0$ en dehors de la sphère.
:::
