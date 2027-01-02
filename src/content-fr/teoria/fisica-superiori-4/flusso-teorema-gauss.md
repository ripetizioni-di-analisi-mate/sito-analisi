---
titolo: "Flux du champ électrique et théorème de Gauss"
sommario: "Orienter une surface, additionner les contributions au flux et exploiter les symétries pour déterminer le champ électrique."
---

## Surfaces orientées et composante normale

:::definizione{#superficie-orientata titolo="Aire orientée"}
Une surface plane d’aire $A$ admet deux normales possibles, perpendiculaires au plan et orientées en sens opposés. Une fois le vecteur $\hat n$ choisi, le vecteur surface vaut $\vec A=A\hat n$. Inverser l’orientation revient à remplacer $\vec A$ par $-\vec A$.

Une surface fermée délimite un volume. On choisit donc en chaque point la normale orientée **vers l’extérieur**. Les vecteurs unitaires normaux à deux faces opposées d’un cube sont de sens opposés. Sur une sphère centrée à l’origine, le vecteur unitaire normal en un point est le vecteur unitaire radial $\hat r$ dirigé du centre vers ce point. Sur une surface courbe, la normale est perpendiculaire au plan tangent au point considéré.
:::

:::esempio{titolo="Composante normale sur une face"}
Un champ électrique $\vec E$ fait un angle $\theta$ avec $\hat n$. Sa composante normale signée est $E_n=\vec E\cdot\hat n=E\cos\theta$, où $E$ est sa norme. Si le champ traverse la face vers l’extérieur, $E_n>0$. Si elle traverse la direction opposée à $\hat n$, $E_n<0$. Un champ parallèle à la face a $E_n=0$.

::grafico{assi=0 uguale=1 linee="-2.1,0 2.6,0" vettori="0,0,0,2,n;0,0,2.08,1.2,E" etichette="0.47,0.79,60°;0.76,-0.35,plan" xmin=-2.7 xmax=3 ymin=-0.75 ymax=2.25 titolo="Coupe transversale de la surface plane. Le champ fait un angle $60^\circ$ avec l’angle normal et un angle $30^\circ$ avec le plan."}

:::

## Flux électrique à travers une surface

:::definizione{#flusso titolo="Flux du champ électrique"}
Si $\vec E$ est uniforme sur une surface plane, le **flux** est le composant normal par rapport à la surface,
$$
\Phi_E=\vec E\cdot\vec A=EA\cos\theta.
$$
L’unité est $\mathrm{N\,m^2/C}$. La modification de la normale change l’angle en $180^\circ-\theta$, donc le signe de changement de cosinus et le flux devient $-\Phi_E$. Le champ dans l’espace reste le même.
:::

:::esempio{titolo="Un angle mesuré à partir du plan"}
Un champ avec norme $200\,\mathrm{N/C}$ fait un angle de $30^\circ$ avec un plan de la zone $0.030\,\mathrm{m^2}$. La normale est choisie sur le côté vers lequel le champ pointe. L’angle de la normale est $60^\circ$. Comme $\cos60^\circ=\dfrac12$,
$$
\Phi_E=200\cdot0.030\cdot\frac12\,\mathrm{N\,m^2/C}
=3\,\mathrm{N\,m^2/C}.
$$
Avec la normale opposée, l’angle est $120^\circ$ et le flux est $-3\,\mathrm{N\,m^2/C}$.
:::

:::osservazione
Sur une surface courbée ou dans un champ variable, prendre des éléments de surface suffisamment petits pour que le champ et la normale soient considérés comme constants sur chaque élément. Un élément orienté de la zone $\Delta A$ contribue à $\vec E\cdot\hat n\,\Delta A$. L’ajout des contributions signées et le passage à la limite donne $\Phi_E=\int_S\vec E\cdot\hat n\,\mathrm{d}A$.
:::

## Théorème de Gauss

:::teorema{#gauss titolo="Flux total et charge intérieure"}
Pour toute surface fermée orientée vers l’extérieur, le flux électrique total est
$$
\Phi_{E,\mathrm{fermé}}=\frac{Q_{\mathrm{int}}}{\varepsilon_0},
\qquad
\varepsilon_0=8.85\cdot10^{-12}\,\mathrm{C^2/(N\,m^2)}.
$$
Ici $Q_{\mathrm{int}}$ est la **somme algébrique** des charges jointes. Les charges situées exactement sur la frontière peuvent être évitées en déplaçant légèrement la surface gaussienne. Une charge externe affecte le champ local, tandis que sa contribution au flux net est nulle.
:::

:::esempio{titolo="Somme algébrique des charges"}
Une surface fermée renferme des charges de $+4\,\mathrm{nC}$ et $-6\,\mathrm{nC}$. Leur somme est $-2\,\mathrm{nC}$. Comme $1\,\mathrm{nC}=10^{-9}\,\mathrm{C}$, le flux total est
$$
\Phi_{E,\mathrm{fermé}}=
\frac{-2\cdot10^{-9}}{8.85\cdot10^{-12}}\,\mathrm{N\,m^2/C}
\simeq -226\,\mathrm{N\,m^2/C}.
$$
Le flux négatif signifie que les contributions intérieures dominent la somme sur toute la surface. Le champ peut encore être orienté vers l’extérieur dans les différentes régions.
:::

:::attenzione
Un cube dans un champ uniforme peut avoir **flux net zéro avec un champ non nul**. Supposons que le champ de norme $E$ soit parallèle à un bord. Il sort par une face de la zone $A$ et entre par l’autre, avec des contributions $+EA$ et $-EA$. Il est tangent aux quatre autres faces. La somme est de zéro, ce qui correspond à l’absence de charge nette fermée.

::grafico{assi=0 uguale=1 linee="-1.6,-1.35 1.6,-1.35 1.6,1.35 -1.6,1.35 -1.6,-1.35" vettori="-2.65,0.57,2.65,0.57,E;-1.63,0,-2.45,0,n₁;1.63,0,2.45,0,n₂" etichette="-2.45,-0.85,−EA;1.88,-0.85,+EA" xmin=-3.2 xmax=3.2 ymin=-1.72 ymax=1.72 titolo="Coupe transversale du cube. Les deux faces traversées par le champ ont des normales opposées et des flux annulant."}

:::

:::richiamo{titolo="Champ d’une charge ponctuelle"}
**Hypothèse :** la charge ponctuelle $Q$ est au repos sous vide et $r$ est la distance par rapport au point considéré.

**Conclusion :** le champ est radial et son composant radial signé est $E_r=\dfrac{Q}{4\pi\varepsilon_0r^2}$.
:::

::::teorema{#gauss-puntiforme titolo="Flux d’une charge ponctuelle à travers une sphère"}
Une charge ponctuelle $Q$ est située au centre d’une sphère de rayon $r$. Le flux du champ électrique à travers la sphère, avec des normales extérieures, est
$$
\Phi_E=\frac{Q}{\varepsilon_0}
$$
pour chaque valeur de $r$. C’est le cas particulier de la loi de Gauss qui découle directement de la loi de Coulomb. Le flux est indépendant du rayon, puisque le champ diminue en $\dfrac{1}{r^2}$ alors que la surface de la sphère croît en $r^2$.

:::dimostrazione
À chaque point de la sphère, le champ est radial et la normale extérieure est $\hat r$, donc $\vec E\cdot\hat n=E_r$. Par la loi de Coulomb $E_r$ dépend seulement de $r$, donc il a la même valeur à tous les points de la sphère. Le flux est le produit de $E_r$ et de la zone $4\pi r^2$,
$$
\begin{aligned}
\Phi_E&=E_r\cdot4\pi r^2\\[6pt]
&=\frac{Q}{4\pi\varepsilon_0r^2}\cdot4\pi r^2\\[6pt]
&=\frac{Q}{\varepsilon_0}.
\end{aligned}
$$
Le rayon s’annule, donc le résultat tient pour chaque sphère centrée sur la charge. Si $Q<0$ le champ pointe vers l’intérieur, $E_r<0$ et le flux est négatif.
:::
::::

:::esempio{titolo="Même flux sur différentes sphères"}
Une charge $Q=+2\,\mathrm{nC}$ est au centre de deux sphères, de rayons $0.10\,\mathrm{m}$ et $0.50\,\mathrm{m}$. Sur la première, le champ est $1.80\cdot10^{3}\,\mathrm{N/C}$ et la zone est $0.126\,\mathrm{m^2}$. Sur la seconde, le champ est $71.9\,\mathrm{N/C}$ et la zone est $3.14\,\mathrm{m^2}$. Dans les deux cas, le produit est $226\,\mathrm{N\,m^2/C}$, c’est-à-dire $\dfrac{Q}{\varepsilon_0}$.

::grafico{assi=0 uguale=1 unicolore=1 curve="1.6*cos(t),1.6*sin(t),0,6.28318530718" punti="0,0,pieno,Q" vettori="1.60,0.00,2.50,0.00;1.13,1.13,1.77,1.77;0.00,1.60,0.00,2.50;-1.13,1.13,-1.77,1.77;-1.60,0.00,-2.50,0.00;-1.13,-1.13,-1.77,-1.77;-0.00,-1.60,-0.00,-2.50;1.13,-1.13,1.77,-1.77" xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Chargez $+Q$ au centre d’une sphère gaussienne. À chaque point de la surface, le champ est parallèle à la normale extérieure."}

:::

:::attenzione
La valeur $\dfrac{Q}{\varepsilon_0}$ fait référence au flux à travers une surface *fermé* et ne tient pas pour une surface ouverte. Si la charge $+2\,\mathrm{nC}$ est au centre d’une sphère, une coiffe hémisphérique occupe la moitié de la zone. Le champ a la même norme et le même angle avec la normale à chaque point, de sorte que le bouchon reçoit la moitié du flux, c’est-à-dire $113\,\mathrm{N\,m^2/C}$ et non $226\,\mathrm{N\,m^2/C}$.
:::

## Symétrie sphérique

::::teorema{#sfera titolo="Champ d’une distribution à symétrie sphérique"}
Pour une distribution de charge sphérique symétrique, le champ est radial. Son composant radial signé $E_r=\vec E\cdot\hat r$ a la même valeur à tous les points de la même distance $r>0$ du centre. Une surface gaussienne sphérique centrée là donne
$$
E_r=\frac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}.
$$
Hors distribution, $Q_{\mathrm{int}}(r)=Q$, la charge totale. Le champ extérieur est donc égal à celui d’un point de charge $Q$ au centre. Le champ pointe vers l’extérieur si $E_r>0$ et vers l’intérieur si $E_r<0$. La norme est $E=|E_r|$.

:::dimostrazione
La symétrie rotative de la direction radiale exclut les composants tangentiels. Une rotation autour du centre peut aussi porter n’importe quel point sur la surface à n’importe quel autre point. Le composant radial a donc la même valeur sur toute la sphère. Puisque la normale extérieure est $\hat r$, le flux total est $E_r$ fois la surface $4\pi r^2$. La loi de Gauss donne $4\pi r^2E_r=\dfrac{Q_{\mathrm{int}}(r)}{\varepsilon_0}$.
:::
::::

:::esempio{titolo="Un champ extérieur pointant vers le centre"}
Une distribution sphérique avec charge totale $-1\,\mathrm{nC}$ se trouve dans un rayon de $0.10\,\mathrm{m}$. A une distance $r=0.20\,\mathrm{m}$ tout le chargement est fermé. Le résultat est
$$
E_r=\frac{-10^{-9}}{4\pi\cdot8.85\cdot10^{-12}\cdot(0.20)^2}\,\mathrm{N/C}
\simeq-225\,\mathrm{N/C}.
$$
Le panneau indique la direction vers le centre. Le doublement de la distance laisse la même charge à l’intérieur de la sphère gaussienne. La zone quadruple, de sorte que la norme du champ devient un quart comme grande et le flux total reste le même.
:::

:::teorema{#sfera-uniforme titolo="Champ à l’intérieur d’une sphère isolante chargée"}
Soit $R$ soit le rayon d’une sphère isolante avec charge totale $Q$ répartie à densité de volume uniforme. La sphère intérieure du rayon $r<R$ contient une fraction de la charge égale à sa fraction du volume total,
$$
Q_{\mathrm{int}}(r)
=Q\frac{\frac43\pi r^3}{\frac43\pi R^3}
=Q\left(\frac{r}{R}\right)^3.
$$
La substitution dans la loi de Gauss donne $E_r=\dfrac{Qr}{4\pi\varepsilon_0R^3}$. Au centre, le champ est zéro par symétrie, et la norme augmente linéairement jusqu’à $r=R$. La valeur intérieure approche la valeur extérieure comme $r\to R$, puisque ce modèle a une densité de volume sans charge de surface séparée.

::grafico{f="x<=1?x:1/(x^2)" xmin=0 xmax=3 ymin=0 ymax=1.25 punti="1,1,pieno;0.5,0.5,pieno;2,0.25,pieno" nomi="r/R,E/Eₛ" legenda="\dfrac{E}{E_s}" titolo="Norme normalisée pour la sphère isolante, avec $E_s$ norme à la surface. En $r=\dfrac R2$, nous avons $E=\dfrac{E_s}2$, et chez $r=2R$, nous avons $E=\dfrac{E_s}4$."}

:::

:::attenzione
À l’intérieur d’une sphère isolante chargée, la formule pour le champ extérieur avec la charge totale ne s’applique pas. Pour $R=0.10\,\mathrm{m}$ et $Q=1.5\,\mathrm{nC}$, à $r=0.040\,\mathrm{m}$, la formule $\dfrac{Q}{4\pi\varepsilon_0r^2}$ donnerait $8.43\cdot10^{3}\,\mathrm{N/C}$. La sphère gaussienne de ce rayon ne contient que la fraction $\left(\dfrac{r}{R}\right)^3=0.064$ de la charge, de sorte que le champ est $540\,\mathrm{N/C}$, environ $16$ fois plus petit.
:::

:::richiamo{titolo="Champ d’une distribution à symétrie sphérique"}
**Hypothèse :** la distribution de charge est sphériquement symétrique et $Q_{\mathrm{int}}(r)$ est la charge enfermée dans la sphère du rayon $r$.

**Conclusion :** $E_r=\dfrac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}$.
:::

::::teorema{#guscio titolo="Champ d’une coquille sphérique"}
Une mince coque sphérique de rayon $R$ porte la charge $Q$ avec une densité de surface uniforme $\sigma_q=\dfrac{Q}{4\pi R^2}$. Le champ est zéro à l’intérieur et, à l’extérieur, coïncide avec celui d’une charge point $Q$ au centre,
$$
E_r=
\begin{cases}
0 & \text{si } r<R,\\[6pt]
\dfrac{Q}{4\pi\varepsilon_0r^2} & \text{si } r>R.
\end{cases}
$$
Il est utilisé pour les corps creux chargés à la surface et pour la conduite de sphères.

:::dimostrazione
La distribution a une symétrie sphérique, donc $E_r=\dfrac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}$ tient. Toute la charge est sur la coque. Une sphère gaussienne avec $r<R$ se trouve à l’intérieur de la coquille et ne contient aucune charge, donc $Q_{\mathrm{int}}=0$ et $E_r=0$. Une sphère gaussienne avec $r>R$ contient la coque entière, donc $Q_{\mathrm{int}}=Q$ et la formule pour le champ d’une charge ponctuelle est obtenue.
:::
::::

:::esempio{titolo="Coquille chargée"}
Une coque de rayon $R=0.10\,\mathrm{m}$ porte $Q=+4\,\mathrm{nC}$. La densité de surface est de $\sigma_q=\dfrac{Q}{4\pi R^2}=3.18\cdot10^{-8}\,\mathrm{C/m^2}$. Dans la coquille, le champ est zéro. Juste à l’extérieur, il est $3.60\cdot10^{3}\,\mathrm{N/C}$ et à $r=0.20\,\mathrm{m}$, il est $899\,\mathrm{N/C}$, un quart de la valeur précédente.

::grafico{f="x<1?0:1/(x^2)" xmin=0 xmax=3 ymin=0 ymax=1.25 punti="1,1,pieno;1,0,vuoto;2,0.25,pieno" nomi="r/R,E/Eₛ" legenda="\dfrac{E}{E_s}" titolo="Ampleur normalisée du champ d’une coquille, avec $E_s$ la valeur juste à l’extérieur. À l’intérieur du shell $E=0$."}

:::

:::osservazione
Dans la coquille, la norme du champ saute de zéro à $\dfrac{Q}{4\pi\varepsilon_0R^2}=\dfrac{\sigma_q}{\varepsilon_0}$, ce qui est $3.60\cdot10^{3}\,\mathrm{N/C}$. Le saut est égal au rapport de la densité de surface à $\varepsilon_0$, la même valeur que le champ juste à l’extérieur d’un conducteur.
:::

## Symétrie cylindrique et fil infini

::::teorema{#filo titolo="Champ d’un fil rectiligne infini"}
Un fil infini avec une densité linéaire uniforme $\lambda_q$ porte la charge $\lambda_q L$ sur un segment de longueur $L$. À une distance de $r$ de l’axe, le champ est radial dans le plan perpendiculaire au fil, et sa composante extérieure est
$$
E_r=\frac{\lambda_q}{2\pi\varepsilon_0r}.
$$
Le champ indique le fil si $\lambda_q<0$. Le modèle décrit la partie centrale d’un fil fini lorsque le point d’observation est beaucoup plus proche de l’axe que de l’une ou l’autre des extrémités.

:::dimostrazione
Les translations le long du fil et les rotations à son sujet font chaque point sur le côté courbé d’un cylindre coaxial équivalent. La réflexion dans le plan perpendiculaire au fil par le point exclut un élément axial. La réflexion dans le plan contenant le fil et le point exclut une composante tangentiel autour de l’axe. Le champ est normal sur le côté courbé et tangent aux bouchons d’extrémité. Par conséquent
$$
\begin{aligned}
\Phi_{\mathrm{bases}} &=0,\\[6pt]
\Phi_{\mathrm{latéral}}&=E_r\,2\pi rL
=\frac{\lambda_qL}{\varepsilon_0}.
\end{aligned}
$$
La longueur $L$ s’annule. Le champ dépend de la distance radiale, tandis que la longueur du cylindre est un choix de calcul.
:::
::::

:::esempio{titolo="Contributions de la surface latérale et des deux bases"}
Pour un fil avec $\lambda_q=1\,\mathrm{nC/m}$ à $r=0.10\,\mathrm{m}$, la norme est $E\simeq180\,\mathrm{N/C}$. Le doublement de $r$ au même $L$ laisse la même charge fermée et double la surface du côté courbé. Le champ tombe de moitié à environ $90\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 linee="-2.4,-1.12 2.4,-1.12 2.4,1.12 -2.4,1.12 -2.4,-1.12" segmenti="-3.12,0,3.12,0;0,-1.12,0,0;-2.4,-1.46,2.4,-1.46" vettori="-1.5,1.13,-1.5,1.71,E;1.2,-1.13,1.2,-1.72,E;0.85,0.24,0.85,0.84,E" etichette="-0.32,-0.59,r;-0.04,-1.6,L;2.58,-0.13,fil" xmin=-3.5 xmax=3.75 ymin=-1.95 ymax=1.95 titolo="Coupe transversale le long de l’axe du cylindre gaussien. Le champ traverse le côté courbé et reste tangent aux chapeaux d’extrémité à gauche et à droite."}

:::

:::esempio{titolo="Flux constant en fonction du rayon"}
Un fil avec $\lambda_q=2.0\,\mathrm{nC/m}$ passe par deux cylindres coaxiaux de longueur $0.50\,\mathrm{m}$, de rayon $0.20\,\mathrm{m}$ et $0.40\,\mathrm{m}$. Chaque pièce contient $1.0\,\mathrm{nC}$, donc le flux est le même,
$$
\Phi_E=\frac{10^{-9}}{8.85\cdot10^{-12}}\,\mathrm{N\,m^2/C}\simeq113\,\mathrm{N\,m^2/C}.
$$
Les zones des côtés courbés sont $0.628\,\mathrm{m^2}$ et $1.26\,\mathrm{m^2}$, de sorte que le champ est $180\,\mathrm{N/C}$ sur le premier et $90\,\mathrm{N/C}$ sur le second.
:::

:::osservazione
Le champ du fil diminue comme $\dfrac{1}{r}$. Celle d’une charge ponctuelle ou d’une distribution sphérique diminue sous la forme de $\dfrac{1}{r^2}$. Si les deux normes coïncident à $r=r_0$, à $r=2r_0$, le fil donne la moitié de la valeur initiale et la sphère un quart.

::grafico{f="1/x;1/(x^2)" xmin=0.2 xmax=3 ymin=0 ymax=3 punti="1,1,pieno;2,0.5,pieno;2,0.25,pieno" nomi="r/r₀,E/E₀" legenda="\dfrac{1}{r};\dfrac{1}{r^2}" titolo="Les grandeurs normalisées à la valeur $E_0$ qu’elles ont à $r=r_0$. La courbe qui diminue plus lentement est celle du fil, $\dfrac{1}{r}$."}

:::

## Un plan chargé et deux plaques

::::teorema{#piano titolo="Champ d’un plan infini uniformément chargé"}
Pour un plan infini avec une densité de surface uniforme $\sigma_q$, le champ est perpendiculaire au plan et a la même norme des deux côtés,
$$
E=\frac{|\sigma_q|}{2\varepsilon_0}.
$$
Avec $\sigma_q>0$, les champs sont éloignés de l’avion. Avec $\sigma_q<0$, ils pointent vers elle. La norme de ce modèle est indépendante de la distance par rapport au plan.

:::dimostrazione
Utiliser une courte surface gaussienne cylindrique qui traverse le plan. Ses bouchons d’extrémités égales ont une surface $A$ et sont parallèles au plan. Le champ est tangent au côté courbé, de sorte que le côté courbé ne contribue pas au flux. Pour une charge positive, le flux passe par les deux bouchons et la somme est $2EA$. La charge ci-jointe est $\sigma_qA$, donc $2EA=\dfrac{\sigma_q A}{\varepsilon_0}$. Pour la charge négative, les deux bouchons ont un flux intérieur, et la norme du champ utilise $|\sigma_q|$.
:::
::::

:::esempio{titolo="Un cylindre de Gauss de faible hauteur"}
Soit l’avion avoir $\sigma_q=8.85\cdot10^{-9}\,\mathrm{C/m^2}$. La formule donne $E=500\,\mathrm{N/C}$ de chaque côté. Pour les plafonds de la zone $0.10\,\mathrm{m^2}$, chaque plafond a un flux extérieur $50\,\mathrm{N\,m^2/C}$ et le flux total fermé est $100\,\mathrm{N\,m^2/C}$.

::grafico{assi=0 uguale=1 linee="-2.55,0 2.55,0;-1.15,-0.65 1.15,-0.65 1.15,0.65 -1.15,0.65 -1.15,-0.65" vettori="-0.42,0.68,-0.42,1.48,E;0.42,-0.68,0.42,-1.48,E" etichette="-1.99,0.18,+σ;0.34,0.78,A;-0.5,-0.82,A" xmin=-2.85 xmax=2.85 ymin=-1.65 ymax=1.65 titolo="Le plan chargé coupe le cylindre de Gauss. Les deux plafonds de fin donnent la même contribution extérieure."}

:::

:::teorema{#due-piani titolo="Champ entre deux plaques de charges opposées"}
Deux plans parallèles infinis de densités $+\sigma_q$ et $-\sigma_q$, avec $\sigma_q>0$, produisent un champ zéro à l’extérieur et un champ uniforme à l’intérieur par superposition. Entre les plans, chaque contribution pointe du plan positif au plan négatif et a une norme $\dfrac{\sigma_q}{2\varepsilon_0}$. Par conséquent
$$
E_{\mathrm{int}}=\frac{\sigma_q}{\varepsilon_0}.
$$
Dans les régions extérieures, les deux grandeurs sont égales et leurs directions sont opposées. Pour les tôles finies, le résultat est une bonne approximation dans la région centrale lorsque leur séparation est beaucoup plus petite que leurs dimensions transversales.
:::

:::esempio{titolo="Champ le long de la perpendiculaire aux plaques"}
Deux plaques avec densités $+8.85\cdot10^{-9}\,\mathrm{C/m^2}$ et $-8.85\cdot10^{-9}\,\mathrm{C/m^2}$ sont séparées par $2\,\mathrm{cm}$. Entre les plaques, chaque plan contribue $500\,\mathrm{N/C}$ dans la même direction, donc $E_{\mathrm{int}}=\dfrac{\sigma_q}{\varepsilon_0}=1000\,\mathrm{N/C}$. À l’extérieur, les deux contributions de $500\,\mathrm{N/C}$ ont des directions opposées et le champ est nul.

::grafico{f="abs(x)<=1?1000:0" xmin=-3 xmax=3 ymin=0 ymax=1500 punti="0,1000,pieno" segmenti="-1,0,-1,1400;1,0,1,1400" etichette="-1.0,1450,+σ;1.0,1450,−σ" nomi="x,E" legenda="E" titolo="Norme du champ dans $\mathrm{N/C}$ le long de l’axe $x$ (en $\mathrm{cm}$) perpendiculaire aux plaques, située à $x=-1\,\mathrm{cm}$ ($+\sigma_q$) et à $x=1\,\mathrm{cm}$ ($-\sigma_q$)."}

:::

:::attenzione
Si les deux plaques ont la même densité $+\sigma_q$, la superposition donne le résultat inverse : entre les plans, les deux champs ont des directions opposées et annulent, en dehors ils ont la même direction et ajoutent. Avec $\sigma_q=8.85\cdot10^{-9}\,\mathrm{C/m^2}$, le champ entre les plans est zéro et à l’extérieur, il est $1000\,\mathrm{N/C}$ des deux côtés.
:::

## Conducteurs en équilibre électrostatique

:::teorema{#conduttore titolo="Champ dans le métal et juste à l’extérieur"}
Le champ électrique dans le matériau d’un conducteur en équilibre électrostatique est zéro. Un champ interne exercerait une force sur les charges mobiles et les mettrait en mouvement. Une surface gaussienne située entièrement dans le métal a donc un flux zéro. Toute charge excédentaire se trouve sur les surfaces.

Le champ juste à l’extérieur du métal est normal à sa surface. Un composant tangentiel ferait un débit de charge le long du métal. Pour une petite surface gaussienne cylindrique qui traverse la limite, le bouchon intérieur a un flux zéro. Dans la limite d’un cylindre mince, le côté courbé apporte une contribution négligeable. Si $\sigma_q$ est la densité de charge de surface locale et $A$ la surface du capuchon extérieur,
$$
E_{n,\mathrm{est}}A=\frac{\sigma_q A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_{n,\mathrm{est}}=\frac{\sigma_q}{\varepsilon_0}.
$$
Pour une sphère conductrice isolée chargée, la norme du champ va de zéro juste à l’intérieur à $\dfrac{|Q|}{4\pi\varepsilon_0R^2}$ juste à l’extérieur. Ici, la charge se trouve sur la surface et les deux limites latérales diffèrent.
:::

:::esempio{titolo="Charge induite sur une paroi de cavité"}
Une cavité fermée à l’intérieur d’un conducteur contient une charge ponctuelle $+3\,\mathrm{nC}$. Une surface fermée tirée dans le métal autour de la cavité a un flux zéro parce qu’elle se trouve là où $\vec E=0$. La charge ponctuelle et la charge induite sur la paroi intérieure doivent donc être égales à zéro. La paroi intérieure porte un total de $-3\,\mathrm{nC}$. Si le conducteur était neutre, un total de $+3\,\mathrm{nC}$ se trouve sur sa surface extérieure.

Sans charge dans la cavité, la paroi intérieure entière est au même potentiel. La solution électrostatique avec cette limite a un potentiel constant dans toute la cavité, donc son champ électrique est nul.
:::

:::esempio{titolo="Champ juste à l’extérieur d’un conducteur"}
Un conducteur a une densité de surface $\sigma_q=8.85\cdot10^{-9}\,\mathrm{C/m^2}$ à un point de sa surface. Juste à l’extérieur, le champ est perpendiculaire à la surface et égal à $\dfrac{\sigma_q}{\varepsilon_0}=1000\,\mathrm{N/C}$. Un plan isolant infini de même densité produit $\dfrac{\sigma_q}{2\varepsilon_0}=500\,\mathrm{N/C}$ de chaque côté.
:::

:::osservazione
La double valeur par rapport au plan isolant s’explique par la superposition. La charge près du point produit $\dfrac{\sigma_q}{2\varepsilon_0}$ vers l’extérieur du métal et $\dfrac{\sigma_q}{2\varepsilon_0}$ vers l’intérieur. Toutes les autres charges produisent $\dfrac{\sigma_q}{2\varepsilon_0}$ vers l’extérieur et l’intérieur. À l’intérieur des deux contributions annuler, à l’extérieur ils ajoutent.
:::

:::esempio{titolo="Coquille conductrice contenant une charge dans sa cavité"}
Une coque de conduite neutre, avec rayon intérieur $0.10\,\mathrm{m}$ et rayon extérieur $0.15\,\mathrm{m}$, a une charge $+3\,\mathrm{nC}$ au centre de la cavité. La paroi intérieure porte $-3\,\mathrm{nC}$ et la surface extérieure $+3\,\mathrm{nC}$. En dehors de la coque, la distribution présente une symétrie sphérique et une sphère gaussienne de rayon $0.30\,\mathrm{m}$ enferme la charge nette $(+3-3+3)\,\mathrm{nC}=+3\,\mathrm{nC}$. Le champ est
$$
E=\frac{3\cdot10^{-9}}{4\pi\cdot8.85\cdot10^{-12}\cdot(0.30)^2}\,\mathrm{N/C}\simeq300\,\mathrm{N/C}.
$$
Dans le métal, entre $0.10\,\mathrm{m}$ et $0.15\,\mathrm{m}$, le champ est zéro.
:::

## Quand le flux permet-il de déterminer le champ ?

:::osservazione{#uso-simmetria titolo="Choisir une surface gaussienne"}
La loi de Gauss tient pour chaque surface fermée. Pour isoler le champ dans l’équation, la symétrie de la distribution de la charge doit déterminer la composante normale sur des parties de la surface. Sur une sphère concentrique, $E_r$ est constante. Sur un cylindre autour du fil, il est constant sur le côté courbé et zéro sur les bouchons. Pour un cylindre de Gauss qui traverse un plan chargé, la composante normale est constante sur les bases et nulle sur la surface latérale.

Le déplacement d’une charge ponctuelle du centre d’une sphère gaussienne à un autre point à l’intérieur laisse la charge fermée inchangée. Le champ plus proche de la charge devient plus fort, et les directions ne sont plus toutes radiales par rapport au centre de la sphère. La division du flux total par la zone donne la composante normale moyenne, tandis que la recherche du champ à un point donné exige la loi de Coulomb.
:::

:::esempio{titolo="Flux nul et champ non nul"}
Deux charges $+2\,\mathrm{nC}$ et $-2\,\mathrm{nC}$ sont séparées par $0.10\,\mathrm{m}$ et les deux sont fermées par une sphère. La charge nette est zéro, donc le flux total est zéro. Au milieu des charges, le champ n’est pas zéro. Chaque charge est $0.050\,\mathrm{m}$ et les deux contributions ont la même direction, de la charge positive vers la charge négative, donc
$$
E=2\cdot\frac{2\cdot10^{-9}}{4\pi\cdot8.85\cdot10^{-12}\cdot(0.050)^2}\,\mathrm{N/C}\simeq1.4\cdot10^{4}\,\mathrm{N/C}.
$$
La loi de Gauss ne nous permet pas de trouver ce champ, car la distribution n’a pas de symétrie qui rend la composante normale constante sur une surface.
:::
