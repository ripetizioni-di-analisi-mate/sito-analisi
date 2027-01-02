---
titolo: "Champ électrique"
sommario: "Définition et calcul du champ électrique créé par des charges ponctuelles, un dipôle ou des distributions continues sur un fil, un anneau, un disque ou un plan. Représentation par les lignes de champ et étude du mouvement d’une charge dans un champ uniforme."
---

## Définition du champ électrique

Dans tout ce chapitre, les charges qui créent le champ sont dans le vide, au repos dans un référentiel galiléen.

:::richiamo{titolo="Loi de Coulomb"}
Deux charges ponctuelles $q_1$ et $q_2$ séparées par une distance $r$ dans le vide exercent l’une sur l’autre des forces de norme $F = k\,\dfrac{|q_1 q_2|}{r^2}$, avec $k = \dfrac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2}$. Ces forces sont portées par la droite joignant les deux charges. Elles sont répulsives si les charges sont de même signe et attractives si elles sont de signes opposés. La force due à plusieurs charges est la somme vectorielle des forces exercées par chacune d’elles. Voir le chapitre sur la charge électrique et la loi de Coulomb.
:::

:::definizione{#campo-elettrico titolo="Champ électrique"}
Considérons un ensemble de charges immobiles, appelées **charges sources**. Plaçons au point $P$ une charge ponctuelle $q_0$, appelée *charge d’essai*, suffisamment faible pour ne pas déplacer les charges sources. Si $\vec{F}$ désigne la force exercée par les charges sources sur $q_0$, le **champ électrique** au point $P$ est
$$
\vec{E}(P) = \frac{\vec{F}}{q_0} .
$$
Par la loi de Coulomb la force est proportionnelle à $q_0$, donc le rapport ne dépend pas de la charge de test et décrit une propriété du point $P$. Le champ électrique assigne un vecteur à chaque point d’espace, c’est-à-dire un champ vecteur, pour lequel nous nous référons au sujet des champs vecteurs dans l’analyse mathématique 2. Il est mesuré en $\mathrm{N/C}$, une unité qui coïncide avec le $\mathrm{V/m}$, comme on le verra dans le sujet sur le potentiel électrique.

Par exemple, si une charge d’essai $q_0 = 2{,}0\,\mathrm{nC}$ éprouve à $P$ une force d’intensité $6{,}0 \cdot 10^{-5}\,\mathrm{N}$, le champ à $P$ a une norme $E = \dfrac{6{,}0 \cdot 10^{-5}}{2{,}0 \cdot 10^{-9}}\,\mathrm{N/C} = 3{,}0 \cdot 10^{4}\,\mathrm{N/C}$ et des points dans la même direction que la force.
:::

:::osservazione{#forza-in-un-campo titolo="Force exercée sur une charge placée dans le champ"}
Si le champ $\vec{E}$ à un point est connu, la force sur un point de charge $q$ placé à ce point est
$$
\vec{F} = q\,\vec{E} .
$$
Si $q > 0$ la force a la même direction que le champ, si $q < 0$ elle a la direction opposée. Le champ divise donc le problème en deux parties : d’abord le champ produit par les sources est calculé, puis la force sur toute charge placée dans le champ. Un électron dans un champ de $3{,}0 \cdot 10^{4}\,\mathrm{N/C}$ éprouve la force de norme $eE = 1{,}60 \cdot 10^{-19} \cdot 3{,}0 \cdot 10^{4}\,\mathrm{N} = 4{,}8 \cdot 10^{-15}\,\mathrm{N}$, en face du champ.
:::

## Champ créé par des charges ponctuelles

::::teorema{#campo-carica-puntiforme titolo="Champ d’une charge ponctuelle"}
Le champ produit par une charge ponctuelle $q$ au repos sous vide, à un point $P$ à la distance $r$ de la charge, est
$$
\vec{E} = k\,\frac{q}{r^2}\,\hat{r} = \frac{1}{4\pi\varepsilon_0}\,\frac{q}{r^2}\,\hat{r} ,
$$
où $\hat{r}$ est le vecteur unitaire dirigé depuis la charge vers $P$. Le champ a une norme $E = k\,\dfrac{|q|}{r^2}$ et est radial, vers l’extérieur de la charge si $q > 0$ et vers l’intérieur si $q < 0$. Puisque la norme est inversement proportionnelle au carré de la distance, lorsque la distance double le champ devient quatre fois plus faible. À $10\,\mathrm{cm}$ d’une charge de $5{,}0\,\mathrm{nC}$ nous avons $E = \dfrac{8{,}99 \cdot 10^{9} \cdot 5{,}0 \cdot 10^{-9}}{0{,}10^2}\,\mathrm{N/C} \approx 4{,}5 \cdot 10^{3}\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 linee="0.7,0 1.9,0;1.75,0.1 1.9,0 1.75,-0.1;1.29,0.54 1.57,0.65;1.43,0.68 1.57,0.65 1.49,0.53;0.49,0.49 1.34,1.34;1.17,1.31 1.34,1.34 1.31,1.17;0.54,1.29 0.65,1.57;0.53,1.49 0.65,1.57 0.68,1.43;0,0.7 0,1.9;-0.1,1.75 0,1.9 0.1,1.75;-0.54,1.29 -0.65,1.57;-0.68,1.43 -0.65,1.57 -0.53,1.49;-0.49,0.49 -1.34,1.34;-1.31,1.17 -1.34,1.34 -1.17,1.31;-1.29,0.54 -1.57,0.65;-1.49,0.53 -1.57,0.65 -1.43,0.68;-0.7,0 -1.9,0;-1.75,-0.1 -1.9,0 -1.75,0.1;-1.29,-0.54 -1.57,-0.65;-1.43,-0.68 -1.57,-0.65 -1.49,-0.53;-0.49,-0.49 -1.34,-1.34;-1.17,-1.31 -1.34,-1.34 -1.31,-1.17;-0.54,-1.29 -0.65,-1.57;-0.53,-1.49 -0.65,-1.57 -0.68,-1.43;0,-0.7 0,-1.9;0.1,-1.75 0,-1.9 -0.1,-1.75;0.54,-1.29 0.65,-1.57;0.68,-1.43 0.65,-1.57 0.53,-1.49;0.49,-0.49 1.34,-1.34;1.31,-1.17 1.34,-1.34 1.17,-1.31;1.29,-0.54 1.57,-0.65;1.49,-0.53 1.57,-0.65 1.43,-0.68" punti="0,0,pieno,+q" xmin=-2.2 xmax=2.2 ymin=-2.2 ymax=2.2 titolo="Champ d’une charge ponctuelle positive : les vecteurs pointent vers l’extérieur et, à deux fois la distance, leur longueur devient un quart"}

:::dimostrazione
À $P$, placez une charge d’essai $q_0$. Par **Loi de Coulomb**, la force que $q$ exerce sur $q_0$ est $\vec{F} = k\,\dfrac{q\,q_0}{r^2}\,\hat{r}$, avec $\hat{r}$ dirigé de $q$ vers $q_0$ ; la direction est correcte pour chaque combinaison de signes, parce que le produit $q\,q_0$ est positif entre les charges du même signe, qui se repoussent, et négatif entre les charges du signe opposé, qui s’attirent. Diviser par $q_0$, par la définition du champ électrique, nous obtenons la réclamation.
:::
::::

:::teorema{#sovrapposizione-campi titolo="Principe de superposition pour le champ électrique"}
Le champ produit à un point $P$ par le point charge $q_1, \dots, q_n$ est la somme vectorielle des champs que chaque charge produirait seule :
$$
\vec{E}(P) = \sum_{i=1}^{n} k\,\frac{q_i}{r_i^2}\,\hat{r}_i ,
$$
où $r_i$ est la distance de $P$ de $q_i$ et $\hat{r}_i$ le vecteur unitaire dirigé de $q_i$ vers $P$. Le principe découle du principe de superposition des forces électriques, qui est une loi expérimentale, en divisant la force totale sur la charge d’essai par $q_0$. Dans les calculs, chaque champ est écrit en composantes cartésiennes, les composantes sont ajoutées, et seulement à la fin sont la norme et la direction du champ résultant obtenu.
:::

:::esempio{titolo="Champ de deux charges opposées"}
Une charge $q = 4{,}0\,\mathrm{nC}$ est à $A = (-3{,}0\,\mathrm{cm},\, 0)$ et une charge $-q$ à $B = (3{,}0\,\mathrm{cm},\, 0)$. Le point $P = (0,\, 4{,}0\,\mathrm{cm})$ est $5{,}0\,\mathrm{cm}$ des deux, de sorte que les deux champs ont la même norme
$$
E_1 = E_2 = \frac{8{,}99 \cdot 10^{9} \cdot 4{,}0 \cdot 10^{-9}}{0{,}050^2}\,\mathrm{N/C} \approx 1{,}44 \cdot 10^{4}\,\mathrm{N/C} .
$$
Le champ $\vec{E}_1$ pointe vers l’extérieur de $A$ et a la direction du vecteur $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$ de l’unité ; le champ $\vec{E}_2$ est dirigé vers $B$, avec le vecteur $\left( \dfrac{3}{5}, -\dfrac{4}{5} \right)$. Les composants $y$ annulent et les composants $x$ s’additionnent, donc
$$
\vec{E} = 2 E_1 \cdot \frac{3}{5}\,\hat{\imath} \approx 1{,}7 \cdot 10^{4}\,\mathrm{N/C}\;\hat{\imath} ,
$$
c’est-à-dire que le champ à $P$ est parallèle à la droite $AB$ joignant les charges et pointe vers la charge négative.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,+q;3,0,pieno,−q;0,4,pieno,P" segmenti="-3,0,0,4;3,0,0,4;1.08,5.44,2.16,4;1.08,2.56,2.16,4" vettori="0,4,2.16,4,E;0,4,1.08,5.44,E₁;0,4,1.08,2.56,E₂" xmin=-3.8 xmax=3.8 ymin=-0.8 ymax=6 titolo="Le champ $\vec{E}_1$ des points de charge positifs vers l’extérieur, le champ $\vec{E}_2$ des points de charge négatifs vers l’intérieur ; la somme $\vec{E}$ est parallèle à la droite reliant les charges"}

:::

:::attenzione{#somma-vettoriale-dei-campi}
En général, les grandeurs des champs ne s’additionnent *pas*. Dans l’exemple précédent $E_1 + E_2 \approx 2{,}9 \cdot 10^{4}\,\mathrm{N/C}$, alors que le champ résultant a norme $1{,}7 \cdot 10^{4}\,\mathrm{N/C}$, parce que les deux vecteurs forment un angle et que leurs composantes $y$ s’annulent. La somme des normes donne la norme du champ résultant seulement lorsque les champs sont parallèles et ont la même direction.
:::

## Lignes de champ

:::definizione{#linee-di-campo titolo="Lignes de champ"}
Une **ligne de champ** est une courbe orientée qui, à chacun de ses points, est tangente au champ électrique et pointe dans la direction du champ. Les droites sont tracées de façon à ce que leur nombre par unité de surface, sur une surface perpendiculaire, soit proportionnel à la norme du champ ; par conséquent, les droites sont plus denses là où le champ est plus fort. Pour une charge ponctuelle positive, les droites sont des rayons pointant vers l’extérieur de la charge, et à travers une sphère de rayon $r$ centrée à la charge, le même nombre de droites passe toujours, répartie sur une zone $4\pi r^2$ ; la densité des droites diminue donc comme $\dfrac{1}{r^2}$, comme la norme du champ.
:::

:::osservazione{#proprieta-linee-di-campo titolo="Propriétés des lignes de champ"}
Pour un champ produit par des charges au repos, les propriétés suivantes sont détenues.

- Les droites laissent des charges positives et entrent des charges négatives, ou viennent de l’infini ou aller à elle ; le nombre de droites laissant une charge est proportionnel à la charge.
- Deux lignes de champ ne se croisent *pas* aux points où $\vec{E} \neq \vec{0}$, car à chaque point le champ n’a qu’une direction.
- Aucune droite avec une direction définie ne passe par des points où le champ est zéro.

Dans le dipôle, formé par deux charges opposées, toutes les droites qui laissent la charge positive entrent dans la charge négative, sauf la droite qui laisse $+q$ le long de l’axe, sur le côté opposé à $-q$, et s’en va à infinité ; entre deux charges positives égales aucune droite ne va d’une charge à l’autre, les droites se replient du point médian et à ce point le champ est zéro.

::grafico{assi=0 uguale=1 linee="1.12,0.03 1.23,0.06 1.35,0.09 1.47,0.13 1.58,0.16 1.7,0.19 1.82,0.23 1.93,0.27 2.05,0.3 2.17,0.34 2.29,0.38 2.4,0.42 2.52,0.46 2.64,0.5 2.75,0.54 2.86,0.58 2.98,0.62 3.09,0.66 3.2,0.71 3.3,0.75;-1.12,0.03 -1.23,0.06 -1.35,0.09 -1.47,0.13 -1.58,0.16 -1.7,0.19 -1.82,0.23 -1.93,0.27 -2.05,0.3 -2.17,0.34 -2.29,0.38 -2.4,0.42 -2.52,0.46 -2.64,0.5 -2.75,0.54 -2.86,0.58 -2.98,0.62 -3.09,0.66 -3.2,0.71 -3.3,0.75;1.08,0.08 1.17,0.17 1.25,0.26 1.33,0.34 1.42,0.43 1.49,0.52 1.57,0.62 1.65,0.71 1.72,0.81 1.79,0.9 1.86,1 1.93,1.11 2,1.21 2.06,1.31 2.12,1.42 2.18,1.53 2.23,1.64 2.28,1.75 2.33,1.86 2.37,1.97 2.41,2.08 2.45,2.2 2.49,2.3;-1.08,0.08 -1.17,0.17 -1.25,0.26 -1.33,0.34 -1.42,0.43 -1.49,0.52 -1.57,0.62 -1.65,0.71 -1.72,0.81 -1.79,0.9 -1.86,1 -1.93,1.11 -2,1.21 -2.06,1.31 -2.12,1.42 -2.18,1.53 -2.23,1.64 -2.28,1.75 -2.33,1.86 -2.37,1.97 -2.41,2.08 -2.45,2.2 -2.49,2.3;1.03,0.12 1.06,0.24 1.09,0.36 1.12,0.48 1.14,0.6 1.15,0.72 1.16,0.83 1.17,0.95 1.17,1.08 1.16,1.2 1.15,1.32 1.13,1.44 1.1,1.56 1.06,1.67 1.01,1.79 0.96,1.9 0.9,2 0.82,2.1 0.74,2.19 0.65,2.27 0.62,2.3;-1.03,0.12 -1.06,0.24 -1.09,0.36 -1.12,0.48 -1.14,0.6 -1.15,0.72 -1.16,0.83 -1.17,0.95 -1.17,1.08 -1.16,1.2 -1.15,1.32 -1.13,1.44 -1.1,1.56 -1.06,1.67 -1.01,1.79 -0.96,1.9 -0.9,2 -0.82,2.1 -0.74,2.19 -0.65,2.27 -0.62,2.3;0.97,0.12 0.94,0.24 0.9,0.35 0.86,0.47 0.82,0.58 0.76,0.69 0.7,0.79 0.63,0.9 0.55,0.99 0.46,1.07 0.36,1.14 0.25,1.19 0.14,1.22 0.02,1.24 -0.1,1.23 -0.22,1.2 -0.33,1.15 -0.43,1.09 -0.53,1.01 -0.61,0.92 -0.68,0.82 -0.75,0.72 -0.8,0.61 -0.85,0.5 -0.89,0.38 -0.93,0.26 -0.96,0.15 -0.97,0.11;0.92,0.08 0.83,0.17 0.74,0.25 0.65,0.34 0.55,0.41 0.45,0.48 0.34,0.53 0.23,0.58 0.1,0.6 -0.01,0.61 -0.13,0.6 -0.25,0.57 -0.36,0.52 -0.47,0.46 -0.57,0.4 -0.66,0.32 -0.75,0.24 -0.84,0.16 -0.92,0.08;0.88,0.03 0.77,0.06 0.65,0.09 0.53,0.12 0.41,0.15 0.29,0.17 0.16,0.18 0.04,0.19 -0.08,0.19 -0.2,0.18 -0.32,0.16 -0.44,0.14 -0.56,0.11 -0.68,0.08 -0.8,0.05 -0.89,0.03;0.88,-0.03 0.77,-0.06 0.65,-0.09 0.53,-0.12 0.41,-0.14 0.3,-0.16 0.18,-0.18 0.05,-0.19 -0.07,-0.19 -0.19,-0.18 -0.31,-0.16 -0.43,-0.14 -0.55,-0.11 -0.67,-0.09 -0.79,-0.06 -0.89,-0.03;0.92,-0.08 0.83,-0.17 0.74,-0.25 0.65,-0.34 0.55,-0.41 0.45,-0.48 0.34,-0.53 0.23,-0.58 0.1,-0.6 -0.01,-0.61 -0.13,-0.6 -0.25,-0.57 -0.36,-0.52 -0.47,-0.46 -0.57,-0.4 -0.66,-0.32 -0.75,-0.24 -0.84,-0.16 -0.92,-0.08;0.97,-0.12 0.94,-0.24 0.9,-0.35 0.86,-0.47 0.82,-0.58 0.76,-0.69 0.7,-0.79 0.63,-0.9 0.55,-0.99 0.46,-1.07 0.36,-1.14 0.25,-1.19 0.14,-1.22 0.02,-1.24 -0.1,-1.23 -0.22,-1.2 -0.33,-1.15 -0.43,-1.09 -0.53,-1.01 -0.61,-0.92 -0.68,-0.82 -0.75,-0.72 -0.8,-0.61 -0.85,-0.5 -0.89,-0.38 -0.93,-0.26 -0.96,-0.15 -0.97,-0.11;1.03,-0.12 1.06,-0.24 1.09,-0.36 1.12,-0.48 1.14,-0.6 1.15,-0.72 1.16,-0.83 1.17,-0.95 1.17,-1.08 1.16,-1.2 1.15,-1.32 1.13,-1.44 1.1,-1.56 1.06,-1.67 1.01,-1.79 0.96,-1.9 0.9,-2 0.82,-2.1 0.74,-2.19 0.65,-2.27 0.62,-2.3;-1.03,-0.12 -1.06,-0.24 -1.09,-0.36 -1.12,-0.48 -1.14,-0.6 -1.15,-0.72 -1.16,-0.83 -1.17,-0.95 -1.17,-1.08 -1.16,-1.2 -1.15,-1.32 -1.13,-1.44 -1.1,-1.56 -1.06,-1.67 -1.01,-1.79 -0.96,-1.9 -0.9,-2 -0.82,-2.1 -0.74,-2.19 -0.65,-2.27 -0.62,-2.3;1.08,-0.08 1.17,-0.17 1.25,-0.26 1.33,-0.34 1.42,-0.44 1.5,-0.53 1.58,-0.62 1.65,-0.72 1.73,-0.81 1.8,-0.91 1.87,-1.01 1.94,-1.12 2,-1.22 2.06,-1.32 2.12,-1.43 2.18,-1.54 2.23,-1.65 2.28,-1.76 2.33,-1.87 2.38,-1.98 2.42,-2.09 2.46,-2.21 2.49,-2.3;-1.08,-0.08 -1.17,-0.17 -1.25,-0.26 -1.33,-0.34 -1.42,-0.44 -1.5,-0.53 -1.58,-0.62 -1.65,-0.72 -1.73,-0.81 -1.8,-0.91 -1.87,-1.01 -1.94,-1.12 -2,-1.22 -2.06,-1.32 -2.12,-1.43 -2.18,-1.54 -2.23,-1.65 -2.28,-1.76 -2.33,-1.87 -2.38,-1.98 -2.42,-2.09 -2.46,-2.21 -2.49,-2.3;1.12,-0.03 1.23,-0.06 1.35,-0.09 1.47,-0.13 1.58,-0.16 1.7,-0.19 1.82,-0.23 1.93,-0.27 2.05,-0.3 2.17,-0.34 2.29,-0.38 2.4,-0.42 2.52,-0.46 2.64,-0.5 2.75,-0.54 2.86,-0.58 2.98,-0.62 3.09,-0.66 3.2,-0.71 3.3,-0.75;-1.12,-0.03 -1.23,-0.06 -1.35,-0.09 -1.47,-0.13 -1.58,-0.16 -1.7,-0.19 -1.82,-0.23 -1.93,-0.27 -2.05,-0.3 -2.17,-0.34 -2.29,-0.38 -2.4,-0.42 -2.52,-0.46 -2.64,-0.5 -2.75,-0.54 -2.86,-0.58 -2.98,-0.62 -3.09,-0.66 -3.2,-0.71 -3.3,-0.75;1.12,0 -1.12,0;1.12,0 3.3,0;-3.3,0 -1.12,0;2.1,0.43 2.29,0.38 2.17,0.23;-2.4,0.53 -2.29,0.38 -2.47,0.33;1.76,1.03 1.93,1.11 1.93,0.92;-1.93,1.3 -1.93,1.11 -2.1,1.18;1.07,1.14 1.15,1.32 1.28,1.17;-1.02,1.46 -1.15,1.32 -1.23,1.49;0.07,1.15 -0.1,1.23 0.04,1.36;0.15,0.51 -0.01,0.61 0.14,0.72;0.09,0.09 -0.08,0.19 0.08,0.3;0.09,-0.3 -0.07,-0.19 0.1,-0.09;0.14,-0.72 -0.01,-0.61 0.15,-0.51;0.04,-1.36 -0.1,-1.23 0.07,-1.15;1.28,-1.17 1.15,-1.32 1.07,-1.14;-1.23,-1.49 -1.15,-1.32 -1.02,-1.46;1.94,-0.93 1.94,-1.12 1.76,-1.04;-2.11,-1.19 -1.94,-1.12 -1.93,-1.31;2.17,-0.23 2.29,-0.38 2.1,-0.43;-2.47,-0.33 -2.29,-0.38 -2.4,-0.53;0.16,-0.1 0,0 0.16,0.1;2.24,0.1 2.4,0 2.24,-0.1;-2.56,0.1 -2.4,0 -2.56,-0.1" punti="1,0,pieno,+q;-1,0,pieno,−q" xmin=-3.3 xmax=3.3 ymin=-2.3 ymax=2.3 titolo="Lignes de champ de deux charges opposées $+q$ et $-q$ : elles laissent la charge positive et entrent la charge négative"}

::grafico{assi=0 uguale=1 linee="1.12,0 1.24,0 1.36,0 1.48,0 1.6,0 1.72,0 1.84,0 1.96,0 2.08,0 2.2,0 2.32,0 2.44,0 2.56,0 2.68,0 2.8,0 2.92,0 3.04,0 3.16,0 3.28,0 3.3,0;-1.12,0 -1.24,0 -1.36,0 -1.48,0 -1.6,0 -1.72,0 -1.84,0 -1.96,0 -2.08,0 -2.2,0 -2.32,0 -2.44,0 -2.56,0 -2.68,0 -2.8,0 -2.92,0 -3.04,0 -3.16,0 -3.28,0 -3.3,0;1.1,0.06 1.21,0.12 1.32,0.18 1.42,0.24 1.53,0.3 1.64,0.35 1.75,0.41 1.86,0.47 1.97,0.52 2.08,0.58 2.19,0.63 2.3,0.68 2.41,0.73 2.53,0.78 2.63,0.83 2.75,0.88 2.86,0.93 2.97,0.98 3.08,1.03 3.19,1.08 3.3,1.13;-1.1,0.06 -1.21,0.12 -1.32,0.18 -1.42,0.24 -1.53,0.3 -1.64,0.35 -1.75,0.41 -1.86,0.47 -1.97,0.52 -2.08,0.58 -2.19,0.63 -2.3,0.68 -2.41,0.73 -2.53,0.78 -2.63,0.83 -2.75,0.88 -2.86,0.93 -2.97,0.98 -3.08,1.03 -3.19,1.08 -3.3,1.13;1.06,0.1 1.12,0.21 1.19,0.32 1.25,0.42 1.32,0.52 1.39,0.62 1.46,0.71 1.53,0.81 1.6,0.91 1.68,1 1.76,1.09 1.83,1.18 1.92,1.28 2,1.37 2.08,1.46 2.16,1.54 2.24,1.63 2.32,1.72 2.41,1.8 2.49,1.89 2.58,1.98 2.66,2.06 2.75,2.15 2.84,2.24 2.9,2.3;-1.06,0.1 -1.12,0.21 -1.19,0.32 -1.25,0.42 -1.32,0.52 -1.39,0.62 -1.46,0.71 -1.53,0.81 -1.6,0.91 -1.68,1 -1.76,1.09 -1.83,1.18 -1.92,1.28 -2,1.37 -2.08,1.46 -2.16,1.54 -2.24,1.63 -2.32,1.72 -2.41,1.8 -2.49,1.89 -2.58,1.98 -2.66,2.06 -2.75,2.15 -2.84,2.24 -2.9,2.3;1,0.12 1,0.24 1.01,0.36 1.01,0.48 1.02,0.6 1.04,0.72 1.06,0.84 1.09,0.96 1.12,1.08 1.15,1.2 1.19,1.31 1.23,1.43 1.27,1.54 1.31,1.66 1.36,1.77 1.41,1.88 1.45,1.99 1.5,2.11 1.55,2.21 1.59,2.3;-1,0.12 -1,0.24 -1.01,0.36 -1.01,0.48 -1.02,0.6 -1.04,0.72 -1.06,0.84 -1.09,0.96 -1.12,1.08 -1.15,1.2 -1.19,1.31 -1.23,1.43 -1.27,1.54 -1.31,1.66 -1.36,1.77 -1.41,1.88 -1.45,1.99 -1.5,2.11 -1.55,2.21 -1.59,2.3;0.94,0.1 0.88,0.21 0.82,0.32 0.77,0.43 0.72,0.54 0.69,0.65 0.65,0.77 0.63,0.89 0.62,1.01 0.62,1.13 0.62,1.25 0.62,1.38 0.63,1.5 0.65,1.62 0.66,1.75 0.68,1.86 0.7,1.98 0.72,2.1 0.74,2.22 0.75,2.3;-0.94,0.1 -0.88,0.21 -0.82,0.32 -0.77,0.43 -0.72,0.54 -0.69,0.65 -0.65,0.77 -0.63,0.89 -0.62,1.01 -0.62,1.13 -0.62,1.25 -0.62,1.38 -0.63,1.5 -0.65,1.62 -0.66,1.75 -0.68,1.86 -0.7,1.98 -0.72,2.1 -0.74,2.22 -0.75,2.3;0.9,0.06 0.79,0.12 0.69,0.18 0.59,0.25 0.49,0.32 0.4,0.41 0.33,0.5 0.27,0.61 0.23,0.73 0.2,0.85 0.19,0.97 0.18,1.09 0.18,1.21 0.17,1.33 0.17,1.45 0.17,1.57 0.18,1.69 0.18,1.81 0.18,1.93 0.19,2.05 0.19,2.18 0.2,2.3 0.2,2.3;-0.9,0.06 -0.79,0.12 -0.69,0.18 -0.59,0.25 -0.49,0.32 -0.4,0.41 -0.33,0.5 -0.27,0.61 -0.23,0.73 -0.2,0.85 -0.19,0.97 -0.18,1.09 -0.18,1.21 -0.17,1.33 -0.17,1.45 -0.17,1.57 -0.18,1.69 -0.18,1.81 -0.18,1.93 -0.19,2.05 -0.19,2.18 -0.2,2.3 -0.2,2.3;0.9,-0.06 0.79,-0.12 0.69,-0.18 0.59,-0.25 0.49,-0.32 0.41,-0.4 0.33,-0.5 0.27,-0.6 0.23,-0.71 0.21,-0.84 0.19,-0.95 0.18,-1.07 0.18,-1.19 0.17,-1.31 0.17,-1.44 0.17,-1.56 0.18,-1.68 0.18,-1.8 0.18,-1.93 0.19,-2.05 0.19,-2.17 0.2,-2.29 0.2,-2.3;-0.9,-0.06 -0.79,-0.12 -0.69,-0.18 -0.59,-0.25 -0.49,-0.32 -0.41,-0.4 -0.33,-0.5 -0.27,-0.6 -0.23,-0.71 -0.21,-0.84 -0.19,-0.95 -0.18,-1.07 -0.18,-1.19 -0.17,-1.31 -0.17,-1.44 -0.17,-1.56 -0.18,-1.68 -0.18,-1.8 -0.18,-1.93 -0.19,-2.05 -0.19,-2.17 -0.2,-2.29 -0.2,-2.3;0.94,-0.1 0.88,-0.21 0.82,-0.32 0.77,-0.43 0.72,-0.54 0.69,-0.65 0.66,-0.77 0.63,-0.89 0.62,-1.01 0.62,-1.13 0.62,-1.25 0.62,-1.37 0.63,-1.5 0.65,-1.62 0.66,-1.74 0.68,-1.86 0.7,-1.98 0.72,-2.1 0.74,-2.22 0.75,-2.3;-0.94,-0.1 -0.88,-0.21 -0.82,-0.32 -0.77,-0.43 -0.72,-0.54 -0.69,-0.65 -0.66,-0.77 -0.63,-0.89 -0.62,-1.01 -0.62,-1.13 -0.62,-1.25 -0.62,-1.37 -0.63,-1.5 -0.65,-1.62 -0.66,-1.74 -0.68,-1.86 -0.7,-1.98 -0.72,-2.1 -0.74,-2.22 -0.75,-2.3;1,-0.12 1,-0.24 1.01,-0.36 1.01,-0.48 1.02,-0.6 1.04,-0.72 1.06,-0.84 1.09,-0.96 1.12,-1.08 1.15,-1.2 1.19,-1.31 1.23,-1.43 1.27,-1.54 1.31,-1.66 1.36,-1.77 1.41,-1.88 1.45,-1.99 1.5,-2.11 1.55,-2.21 1.59,-2.3;-1,-0.12 -1,-0.24 -1.01,-0.36 -1.01,-0.48 -1.02,-0.6 -1.04,-0.72 -1.06,-0.84 -1.09,-0.96 -1.12,-1.08 -1.15,-1.2 -1.19,-1.31 -1.23,-1.43 -1.27,-1.54 -1.31,-1.66 -1.36,-1.77 -1.41,-1.88 -1.45,-1.99 -1.5,-2.11 -1.55,-2.21 -1.59,-2.3;1.06,-0.1 1.12,-0.21 1.19,-0.32 1.25,-0.42 1.32,-0.52 1.39,-0.62 1.46,-0.71 1.53,-0.81 1.6,-0.91 1.68,-1 1.76,-1.09 1.83,-1.18 1.92,-1.28 2,-1.37 2.08,-1.46 2.16,-1.54 2.24,-1.63 2.32,-1.72 2.41,-1.8 2.49,-1.89 2.58,-1.98 2.66,-2.06 2.75,-2.15 2.84,-2.24 2.9,-2.3;-1.06,-0.1 -1.12,-0.21 -1.19,-0.32 -1.25,-0.42 -1.32,-0.52 -1.39,-0.62 -1.46,-0.71 -1.53,-0.81 -1.6,-0.91 -1.68,-1 -1.76,-1.09 -1.83,-1.18 -1.92,-1.28 -2,-1.37 -2.08,-1.46 -2.16,-1.54 -2.24,-1.63 -2.32,-1.72 -2.41,-1.8 -2.49,-1.89 -2.58,-1.98 -2.66,-2.06 -2.75,-2.15 -2.84,-2.24 -2.9,-2.3;1.1,-0.06 1.21,-0.12 1.32,-0.18 1.43,-0.24 1.53,-0.3 1.64,-0.36 1.75,-0.41 1.86,-0.47 1.97,-0.52 2.08,-0.58 2.2,-0.63 2.31,-0.68 2.42,-0.74 2.53,-0.79 2.65,-0.84 2.76,-0.89 2.87,-0.94 2.98,-0.99 3.1,-1.04 3.21,-1.09 3.3,-1.13;-1.1,-0.06 -1.21,-0.12 -1.32,-0.18 -1.43,-0.24 -1.53,-0.3 -1.64,-0.36 -1.75,-0.41 -1.86,-0.47 -1.97,-0.52 -2.08,-0.58 -2.2,-0.63 -2.31,-0.68 -2.42,-0.74 -2.53,-0.79 -2.65,-0.84 -2.76,-0.89 -2.87,-0.94 -2.98,-0.99 -3.1,-1.04 -3.21,-1.09 -3.3,-1.13;-0.88,0 -0.08,0;0.08,0 0.88,0;2.04,0.1 2.2,0 2.04,-0.1;-2.04,-0.1 -2.2,0 -2.04,0.1;1.89,0.6 2.08,0.58 1.98,0.41;-1.98,0.41 -2.08,0.58 -1.89,0.6;1.5,0.94 1.68,1 1.66,0.81;-1.66,0.81 -1.68,1 -1.5,0.94;1,1.07 1.15,1.2 1.2,1.01;-1.2,1.01 -1.15,1.2 -1,1.07;0.52,0.97 0.62,1.13 0.72,0.97;-0.72,0.97 -0.62,1.13 -0.52,0.97;0.13,0.67 0.2,0.85 0.33,0.71;-0.33,0.71 -0.2,0.85 -0.13,0.67;0.34,-0.69 0.21,-0.84 0.13,-0.66;-0.13,-0.66 -0.21,-0.84 -0.34,-0.69;0.72,-0.97 0.62,-1.13 0.52,-0.97;-0.52,-0.97 -0.62,-1.13 -0.72,-0.97;1.2,-1.01 1.15,-1.2 1,-1.07;-1,-1.07 -1.15,-1.2 -1.2,-1.01;1.66,-0.81 1.68,-1 1.5,-0.94;-1.5,-0.94 -1.68,-1 -1.66,-0.81;1.98,-0.41 2.08,-0.58 1.89,-0.6;-1.89,-0.6 -2.08,-0.58 -1.98,-0.41;-0.56,0.1 -0.4,0 -0.56,-0.1;0.56,-0.1 0.4,0 0.56,0.1" punti="1,0,pieno,+q;-1,0,pieno,+q" xmin=-3.3 xmax=3.3 ymin=-2.3 ymax=2.3 titolo="Lignes de champ de deux charges positives égales : au milieu du champ, le champ est zéro et les lignes s’en vont toutes vers l’infini"}

:::

:::attenzione{#linee-e-traiettorie}
En général, une ligne de champ n’est *pas* la trajectoire d’une charge libérée dans le champ. La force donne l’accélération de la charge, qui est tangente à la droite, alors que la vitesse peut avoir une autre direction : un électron lancé perpendiculairement à un champ uniforme, dont les droites sont des droites droites parallèles, décrit un arc d’une parabole. La ligne de champ et la trajectoire ne coïncident que dans des cas particuliers, par exemple pour une charge qui commence à partir du repos dans un champ uniforme.
:::

## Dipôle électrique

:::definizione{#dipolo-elettrico titolo="Dipôle électrique et moment dipolaire"}
Un **dipôle électrique** est un système de deux charges ponctuelles $+q$ et $-q$, avec $q > 0$, placé à la distance $d$. Le **moment dipolaire** est le vecteur
$$
\vec{p} = q\,\vec{d} ,
$$
où $\vec{d}$ est le vecteur qui va de la charge négative à la charge positive ; sa norme est $p = q\,d$ et il est mesuré en $\mathrm{C\cdot m}$. La droite à travers les deux charges est appelée l’*axe* du dipôle. De nombreuses molécules, comme la molécule d’eau, ont les centres des charges positives et négatives séparés, et à de grandes distances, elles se comportent comme des dipôles. Deux charges de $2{,}0\,\mathrm{nC}$ à distance $4{,}0\,\mathrm{mm}$ forment un dipôle avec $p = 2{,}0 \cdot 10^{-9} \cdot 4{,}0 \cdot 10^{-3}\,\mathrm{C\cdot m} = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$.
:::

:::richiamo{titolo="Principe de superposition pour le champ électrique"}
Le champ produit par plusieurs charges ponctuelles est la somme vectorielle des champs produits par chaque charge, $\vec{E} = \displaystyle\sum_i k\,\frac{q_i}{r_i^2}\,\hat{r}_i$.
:::

::::teorema{#campo-dipolo-asse titolo="Champ du dipôle sur son axe"}
Considérer un dipôle avec les charges à $x = \pm\dfrac{d}{2}$ sur l’axe $x$, avec $\vec{p} = p\,\hat{\imath}$, et un point $P$ de l’axe à la distance $r > \dfrac{d}{2}$ du centre du dipôle. Le champ à $P$ est parallèle à $\vec{p}$, avec la même direction, et a une norme
$$
E = \frac{2 k\,p\,r}{\left( r^2 - \dfrac{d^2}{4} \right)^2} .
$$
Pour $r \gg d$ nous obtenons l’approximation
$$
\vec{E} \approx \frac{2 k\,\vec{p}}{r^3} .
$$
Le champ du dipôle à grandes distances diminue comme $\dfrac{1}{r^3}$, plus vite que le champ d’une charge, parce que les champs des deux charges opposées presque annuler ; en outre, il dépend des charges et de la distance seulement à travers le produit $p = q\,d$. Pour le dipôle avec $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$ et $d = 4{,}0\,\mathrm{mm}$, à $r = 10\,\mathrm{cm}$, la formule approximative donne $E = \dfrac{2 \cdot 8{,}99 \cdot 10^{9} \cdot 8{,}0 \cdot 10^{-12}}{0{,}10^3}\,\mathrm{N/C} \approx 1{,}4 \cdot 10^{2}\,\mathrm{N/C}$, avec un écart de $0{,}08\,\%$ par rapport à la valeur exacte.

:::dimostrazione
Considérer $P$ du côté de la charge positive, à $x = r$. La charge $+q$ est à la distance $r - \dfrac{d}{2}$ de $P$ et produit un champ extérieur, dirigé par $\hat{\imath}$ ; la charge $-q$ est à la distance $r + \dfrac{d}{2}$ et produit un champ dirigé vers lui-même, c’est-à-dire $-\hat{\imath}$. Par le **principe de superposition**
$$
\begin{aligned}
E_x &= k q \left[ \frac{1}{\left( r - \dfrac{d}{2} \right)^2} - \frac{1}{\left( r + \dfrac{d}{2} \right)^2} \right] \\[6pt]
&= k q\,\frac{\left( r + \dfrac{d}{2} \right)^2 - \left( r - \dfrac{d}{2} \right)^2}{\left( r^2 - \dfrac{d^2}{4} \right)^2} = \frac{2 k\,q\,d\,r}{\left( r^2 - \dfrac{d^2}{4} \right)^2} ,
\end{aligned}
$$
ce qui est positif ; depuis $q\,d = p$, nous obtenons la réclamation. Du côté de la charge négative, à $x = -r$, la charge $-q$ est la plus proche et produit un champ dirigé vers elle-même, c’est-à-dire $\hat{\imath}$, et elle l’emporte sur le champ de $+q$, dirigé par $-\hat{\imath}$ ; le même calcul donne la même norme et la même direction. Si $r \gg d$, le terme $\dfrac{d^2}{4}$ est négligeable par rapport à $r^2$, le dénominateur est donc d’environ $r^4$ et $E \approx \dfrac{2kp}{r^3}$.
:::
::::

::::teorema{#campo-dipolo-asse-mediano titolo="Champ du dipôle sur la médiatrice du segment joignant les charges"}
Sous les mêmes hypothèses, que $P$ soit un point du bissectrice perpendiculaire du segment joignant les charges, c’est-à-dire de la droite perpendiculaire à l’axe du dipôle à travers son centre, à la distance $r$ du centre. Le champ à $P$ est opposé à $\vec{p}$ et a une norme
$$
E = \frac{k\,p}{\left( r^2 + \dfrac{d^2}{4} \right)^{\frac{3}{2}}} ,
\qquad
\vec{E} \approx -\frac{k\,\vec{p}}{r^3} \quad \text{pour } r \gg d .
$$
À distance égale, le champ sur le bissectrice perpendiculaire est environ la moitié du champ sur l’axe du dipôle. Pour le dipôle avec $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$, à $10\,\mathrm{cm}$ du centre sur le bissectrice perpendiculaire nous avons $E \approx 72\,\mathrm{N/C}$.

:::dimostrazione
Les deux charges sont toutes les deux à la distance $s = \sqrt{r^2 + \dfrac{d^2}{4}}$ de $P$, de sorte que les deux champs ont la même norme $k\,\dfrac{q}{s^2}$. Le champ de $+q$ points vers l’extérieur de $+q$ et celui de $-q$ est dirigé vers $-q$ ; leurs composantes perpendiculaires à l’axe du dipôle sont opposés et annulés, tandis que les composantes parallèles à l’axe sont à la fois opposés à $\vec{p}$ et chacun est égal à $k\,\dfrac{q}{s^2} \cdot \dfrac{d}{2s}$, où $\dfrac{d}{2s}$ est le cosinus de l’angle entre chaque champ et l’axe. Ajout de donnes
$$
E = 2\,k\,\frac{q}{s^2} \cdot \frac{d}{2 s} = \frac{k\,q\,d}{s^3} = \frac{k\,p}{\left( r^2 + \dfrac{d^2}{4} \right)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#momento-dipolo-campo-uniforme titolo="Dipôle dans un champ uniforme"}
Considérer un dipôle rigide du moment $\vec{p}$ dans un champ électrique uniforme $\vec{E}$, et soit $\theta$ être l’angle entre $\vec{p}$ et $\vec{E}$. Le résultat des forces sur le dipôle est zéro, et le couple autour de n’importe quel point est
$$
\vec{\tau} = \vec{p} \times \vec{E} , \qquad \tau = p\,E \sin\theta .
$$
Le couple tend à tourner le dipôle jusqu’à ce que $\vec{p}$ soit aligné sur $\vec{E}$. Les positions d’équilibre sont $\theta = 0$, qui est stable, et $\theta = \pi$, qui est instable ; le couple est maximal pour $\theta = \dfrac{\pi}{2}$. Pour le dipôle avec $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$ dans un champ de $5{,}0 \cdot 10^{4}\,\mathrm{N/C}$, avec $\theta = 30^\circ$, nous avons $\tau = 8{,}0 \cdot 10^{-12} \cdot 5{,}0 \cdot 10^{4} \cdot 0{,}50\,\mathrm{N\cdot m} = 2{,}0 \cdot 10^{-7}\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 linee="-2.5,-1.75 2.5,-1.75;-1.76,-1.65 -1.6,-1.75 -1.76,-1.85;1.44,-1.65 1.6,-1.75 1.44,-1.85;-2.5,1.75 2.5,1.75;-1.76,1.85 -1.6,1.75 -1.76,1.65;1.44,1.85 1.6,1.75 1.44,1.65" punti="0.82,0.57,pieno,+q;-0.82,-0.57,pieno,−q" segmenti="0,0,1.4,0" vettori="-0.82,-0.57,0.82,0.57,p;0.82,0.57,1.92,0.57,F₊;-0.82,-0.57,-1.92,-0.57,F₋" etichette="0.5,0.08,θ;2.15,1.95,E" xmin=-2.6 xmax=2.6 ymin=-2.2 ymax=2.2 titolo="Dans un champ uniforme, les forces $\vec{F}_{+} = q\vec{E}$ et $\vec{F}_{-} = -q\vec{E}$ ont un résultat nul et un couple $\vec{p} \times \vec{E}$, qui tend à aligner $\vec{p}$ sur le champ"}

:::dimostrazione
La charge $+q$ éprouve la force $q\vec{E}$ et la charge $-q$ la force $-q\vec{E}$, donc le résultat est zéro. Soient $\vec{r}_{+}$ et $\vec{r}_{-}$ soient les positions des deux charges par rapport à un point $O$. Le couple total autour de $O$ est
$$
\vec{\tau} = \vec{r}_{+} \times q\vec{E} + \vec{r}_{-} \times \left( -q\vec{E} \right) = q\left( \vec{r}_{+} - \vec{r}_{-} \right) \times \vec{E} = q\,\vec{d} \times \vec{E} = \vec{p} \times \vec{E} ,
$$
puisque $\vec{r}_{+} - \vec{r}_{-} = \vec{d}$ est le vecteur qui va de $-q$ à $+q$. Le résultat ne dépend pas de $O$, comme cela se produit pour chaque système de forces avec zéro résultat. La norme du produit vectoriel est $p\,E\sin\theta$.
:::
::::

:::osservazione{#energia-dipolo titolo="Travail des forces exercées sur le dipôle et énergie potentielle"}
Dans le travail d’électromagnétisme est indiqué par $W$, parce que la lettre $L$ est réservée à l’inductance. Lorsque le dipôle tourne de $\theta_1$ à $\theta_2$, le couple des forces électriques, qui vaut $-p\,E\sin\theta$ avec le signe indiqué dans la direction dans laquelle $\theta$ augmente, fait le travail
$$
W = \int_{\theta_1}^{\theta_2} \left( -p\,E\sin\theta \right) d\theta = p\,E \left( \cos\theta_2 - \cos\theta_1 \right) .
$$
Le travail dépend uniquement des positions initiale et finale, de sorte que le dipôle est assigné l’énergie potentielle $U(\theta) = -p\,E\cos\theta = -\vec{p} \cdot \vec{E}$, qui est minimum à la position d’équilibre stable. Pour le dipôle de l’exemple précédent, qui s’aligne sur le champ commençant par $\theta = 30^\circ$, le champ effectue le travail $W = 4{,}0 \cdot 10^{-7} \cdot \left( 1 - \cos 30^\circ \right)\,\mathrm{J} \approx 5{,}4 \cdot 10^{-8}\,\mathrm{J}$. Pour l’énergie potentielle électrique, nous nous référons au sujet du potentiel électrique et de l’énergie électrostatique.
:::

## Distributions continues de charge

:::definizione{#densita-di-carica titolo="Densité de charge"}
Lorsque la charge est répartie sur un corps étendu, elle est décrite par une densité définie comme le rapport entre la charge $dq$ d’un petit élément et sa mesure :

- la **densité linéaire** $\lambda = \dfrac{dq}{d\ell}$, en $\mathrm{C/m}$, pour un fil ou une tige mince ;
- la **densité de surface** $\sigma = \dfrac{dq}{dA}$, en $\mathrm{C/m^2}$, pour une dalle ou une surface ;
- la *densité de volume* $\rho = \dfrac{dq}{dV}$, en $\mathrm{C/m^3}$, pour un corps tridimensionnel.

Si la distribution est uniforme, la densité est le rapport entre la charge totale et la longueur, la surface ou le volume ; une tige $20\,\mathrm{cm}$ longue avec charge uniforme $4{,}0\,\mathrm{nC}$ a $\lambda = \dfrac{4{,}0 \cdot 10^{-9}}{0{,}20}\,\mathrm{C/m} = 2{,}0 \cdot 10^{-8}\,\mathrm{C/m}$.
:::

:::richiamo{titolo="Intégrales curvilignes et intégrales doubles"}
L’intégrale d’une fonction le long d’une courbe est calculée en paramétrant la courbe et en la réduisant à une intégrale dans une variable ; l’intégrale sur une région plane est calculée comme une double intégrale, par exemple en coordonnées polaires, où l’élément de zone est $dA = s\,ds\,d\varphi$. L’intégrale d’un vecteur est calculée composante par composante. Nous nous référons aux sujets sur les courbes et les intégrales de ligne et sur les intégrales doubles et triples dans l’analyse mathématique 2.
:::

:::teorema{#campo-distribuzione-continua titolo="Champ créé par une distribution continue"}
Le champ produit à $P$ par une charge distribuée en continu est
$$
\vec{E}(P) = \int k\,\frac{dq}{r^2}\,\hat{r} ,
$$
où $r$ est la distance de l’élément $dq$ de $P$ et $\hat{r}$ le vecteur unitaire dirigé de l’élément vers $P$, et l’intégrale s’étend sur toute la distribution. D’après le **principe de superposition**, il suffit de décomposer la distribution en éléments assez petits pour être assimilés à des charges ponctuelles, puis de passer à la limite dans la somme. Le calcul suit un schéma fixe :

- choisir l’élément $dq$ et l’écrire avec la densité, $dq = \lambda\,d\ell$, $dq = \sigma\,dA$ ou $dq = \rho\,dV$ ;
- écrire la distance $r$ et le champ $d\vec{E}$ de l’élément ;
- utiliser les symétries pour déterminer quels composants de $\vec{E}$ disparaissent ;
- intégrer le seul élément restant.
:::

## Anneau et fil chargés

::::teorema{#campo-anello titolo="Champ sur l’axe d’un anneau chargé"}
Considérer un mince anneau de rayon $R$ avec charge $Q$ uniformément répartie, et soit $z$ être la coordonnée le long de l’axe de l’anneau, avec origine au centre. Au point de l’axe avec la coordonnée $z$, le champ est dirigé le long de l’axe et égale
$$
E_z = \frac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} .
$$
Au centre, le champ est zéro, car les contributions des éléments opposés annulent ; pour $|z| \gg R$, nous avons $E_z \approx \dfrac{kQ}{z^2}$, c’est-à-dire que l’anneau se comporte comme une charge ponctuelle. La norme du champ est maximale pour $|z| = \dfrac{R}{\sqrt{2}}$, où la dérivée de $E_z$ par rapport à $z$ disparaît. Pour $R = 3{,}0\,\mathrm{cm}$ et $Q = 1{,}0\,\mathrm{nC}$, le maximum est à $2{,}1\,\mathrm{cm}$ du centre et est d’environ $3{,}8 \cdot 10^{3}\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 curve="0.6*cos(t),2*sin(t),0,6.29" linee="-1.2,0 6.8,0" punti="0,0,pieno,O;4,0,pieno,P;0,2,pieno,dq;0,-2,pieno,dq′" segmenti="0,2,4,0;0,-2,4,0;0,0,0,2" vettori="4,0,5.16,-0.58;4,0,5.16,0.58" etichette="0.12,0.95,R;2,-0.45,z;5.3,-0.9,dE;5.3,0.75,dE′" legenda=0 xmin=-1.4 xmax=7 ymin=-2.6 ymax=2.6 titolo="Les éléments opposés $dq$ et $dq'$ de l’anneau produisent à des champs $P$ dont les composantes perpendiculaires à l’axe annulent"}

::grafico{f="89.9*x/(x^2+9)^1.5" punti="2.12,3.84,pieno;-2.12,-3.84,pieno" segmenti="2.12,0,2.12,3.84;-2.12,0,-2.12,-3.84" nomi="z,E" legenda="E_z" xmin=-12 xmax=12 ymin=-4.6 ymax=4.6 titolo="Champ sur l’axe d’un anneau avec $R = 3{,}0\,\mathrm{cm}$ et $Q = 1{,}0\,\mathrm{nC}$, avec $z$ en centimètres et $E_z$ en $\mathrm{kN/C}$ : la norme maximale est pour $|z| = \dfrac{R}{\sqrt{2}}$"}

:::dimostrazione
Diviser l’anneau en éléments de charge $dq$. Chaque élément est à la distance $r = \sqrt{z^2 + R^2}$ du point $P$ et produit un champ de norme $dE = k\,\dfrac{dq}{z^2 + R^2}$, qui forme avec l’axe l’angle $\alpha$ tel que $\cos\alpha = \dfrac{z}{\sqrt{z^2 + R^2}}$. L’élément diamétralement opposé produit un champ avec le même composant le long de l’axe et avec le même composant perpendiculaire opposé, de sorte que par symétrie le champ total est dirigé le long de l’axe. En ajoutant les composantes le long de l’axe, dans lequel $z$ et $R$ sont constants, nous obtenons
$$
E_z = \int k\,\frac{dq}{z^2 + R^2} \cdot \frac{z}{\sqrt{z^2 + R^2}} = \frac{k\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} \int dq = \frac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#campo-filo titolo="Champ d’un fil rectiligne"}
Considérer un fil droit de longueur $2\ell$ avec une densité linéaire uniforme $\lambda$, et un point $P$ à la distance $r$ du fil sur le bissectrice perpendiculaire du fil lui-même, qui est perpendiculaire à travers le point médian. Le champ à $P$ est perpendiculaire au fil et égal
$$
E = \frac{2 k\,\lambda\,\ell}{r\sqrt{r^2 + \ell^2}} .
$$
Pour un **fil infini**, qui se trouve dans la limite $\ell \to +\infty$, le champ est radial par rapport au fil et à chaque point à la distance $r$ égale
$$
E = \frac{2 k\,\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0\, r} .
$$
Le champ du fil infini diminue comme $\dfrac{1}{r}$, plus lentement que le champ d’une charge ponctuelle. L’approximation de fil infini est adéquate lorsque $r$ est petit par rapport à la longueur du fil et que le point est loin des extrémités. Avec $5{,}0\,\mathrm{cm}$ d’un long fil avec $\lambda = 2{,}0\,\mathrm{nC/m}$, nous avons $E = \dfrac{2 \cdot 8{,}99 \cdot 10^{9} \cdot 2{,}0 \cdot 10^{-9}}{0{,}050}\,\mathrm{N/C} \approx 7{,}2 \cdot 10^{2}\,\mathrm{N/C}$. Le même résultat est obtenu avec la loi de Gauss, pour laquelle nous nous référons au sujet du flux électrique et de la loi de Gauss.

::grafico{assi=0 uguale=1 linee="-3,0 3,0" punti="1.6,0,pieno,dq;-1.6,0,pieno,dq′;0,2.2,pieno,P" segmenti="1.6,0,0,2.2;-1.6,0,0,2.2;0,0,0,2.2" vettori="0,2.2,-0.71,3.17,dE;0,2.2,0.71,3.17,dE′" etichette="0.12,1,r;0.7,-0.45,x;-3.25,-0.45,−ℓ;2.9,-0.45,ℓ" xmin=-3.6 xmax=3.6 ymin=-0.9 ymax=3.6 titolo="Les éléments $dq$ et $dq'$, symétriques par rapport au point médian du fil, produisent à des champs $P$ avec des composants opposés parallèles au fil : seul le composant perpendiculaire reste"}

:::dimostrazione
Placez le fil sur l’axe $x$, de $-\ell$ à $\ell$, et $P = (0, r)$. L’élément de fil entre $x$ et $x + dx$ a une charge $dq = \lambda\,dx$ et est à la distance $\sqrt{x^2 + r^2}$ de $P$. Par symétrie par rapport à l’axe $y$ les composantes $x$ des champs des éléments à $x$ et à $-x$ annulent, de sorte que la composante $y$ reste, dans lequel le cosinus de l’angle avec l’axe $y$ est $\dfrac{r}{\sqrt{x^2 + r^2}}$ :
$$
E_y = \int_{-\ell}^{\ell} k\,\frac{\lambda\,dx}{x^2 + r^2} \cdot \frac{r}{\sqrt{x^2 + r^2}} = k\,\lambda\,r \int_{-\ell}^{\ell} \frac{dx}{\left( x^2 + r^2 \right)^{\frac{3}{2}}} .
$$
Une primitive de l’intégrande est $\dfrac{x}{r^2\sqrt{x^2 + r^2}}$, comme on peut le vérifier en différenciant, donc
$$
E_y = k\,\lambda\,r \left[ \frac{x}{r^2\sqrt{x^2 + r^2}} \right]_{-\ell}^{\ell} = \frac{2 k\,\lambda\,\ell}{r\sqrt{r^2 + \ell^2}} .
$$
Pour $\ell \to +\infty$, nous avons $\dfrac{\ell}{\sqrt{r^2 + \ell^2}} \to 1$, donc $E \to \dfrac{2k\lambda}{r}$ ; enfin $2k = \dfrac{1}{2\pi\varepsilon_0}$.
:::
::::

## Disque et plan infini

:::richiamo{titolo="Champ sur l’axe d’un anneau chargé"}
Un mince anneau de rayon $R$ avec charge uniforme $Q$ produit au point de l’axe avec la coordination $z$ le champ $E_z = \dfrac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}}$, dirigé le long de l’axe.
:::

::::teorema{#campo-disco titolo="Champ sur l’axe d’un disque chargé"}
Considérer un disque mince de rayon $R$ avec une densité de surface uniforme $\sigma$. Au point de l’axe à la distance $z > 0$ du centre, du côté de $z$ positif, le champ est dirigé le long de l’axe et égal
$$
E_z = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) .
$$
De l’autre côté, le champ a la même grandeur et la même direction opposée. Le champ est d’environ $\dfrac{\sigma}{2\varepsilon_0}$ près du disque, c’est-à-dire pour $z \ll R$, et diminue en s’éloignant ; pour $z \gg R$, le disque se comporte comme une charge ponctuelle. Pour $\sigma = 3{,}0 \cdot 10^{-6}\,\mathrm{C/m^2}$ et $R = 10\,\mathrm{cm}$, à $z = 5{,}0\,\mathrm{cm}$, nous avons $E_z \approx 1{,}69 \cdot 10^{5} \cdot 0{,}553\,\mathrm{N/C} \approx 9{,}4 \cdot 10^{4}\,\mathrm{N/C}$.

:::dimostrazione
Diviser le disque en anneaux concentriques de rayon $s$ et de largeur $ds$, avec $0 \leq s \leq R$. L’anneau a la surface $2\pi s\,ds$ et charge $dq = \sigma\,2\pi s\,ds$, donc par la formule pour le champ sur l’axe d’un anneau chargé, il produit le champ
$$
dE_z = \frac{k\,z\,\sigma\,2\pi s\,ds}{\left( z^2 + s^2 \right)^{\frac{3}{2}}} .
$$
Toutes les contributions sont orientées le long de l’axe, donc elles additionnent :
$$
\begin{aligned}
E_z &= 2\pi k\,\sigma\,z \int_0^R \frac{s\,ds}{\left( z^2 + s^2 \right)^{\frac{3}{2}}} = 2\pi k\,\sigma\,z \left[ -\frac{1}{\sqrt{z^2 + s^2}} \right]_0^R \\[6pt]
&= 2\pi k\,\sigma\,z \left( \frac{1}{z} - \frac{1}{\sqrt{z^2 + R^2}} \right) = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) ,
\end{aligned}
$$
où dans la dernière étape nous avons utilisé $2\pi k = \dfrac{1}{2\varepsilon_0}$.
:::
::::

::::teorema{#campo-piano-infinito titolo="Champ d’un plan infini chargé"}
Un plan infini avec une densité de surface uniforme $\sigma$ produit un champ **uniforme**, perpendiculaire au plan, de norme
$$
E = \frac{\sigma}{2\varepsilon_0} ,
$$
en direction du plan si $\sigma > 0$ et vers lui si $\sigma < 0$, des deux côtés. Le champ ne dépend pas de la distance par rapport au plan. Le modèle décrit une dalle finie chargée à des points dont la distance par rapport à la dalle est faible par rapport aux dimensions de la dalle et qui sont loin des bords. Pour $\sigma = 8{,}85\,\mathrm{nC/m^2}$, nous obtenons $E = \dfrac{8{,}85 \cdot 10^{-9}}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} = 500\,\mathrm{N/C}$.

::grafico{f="1-x/sqrt(x^2+1)+0*sqrt(x);1+0*sqrt(x)" nomi="z,E" legenda="E_{\text{disque}};E_{\text{plan}}" xmin=-0.4 xmax=4.5 ymin=-0.2 ymax=1.3 titolo="Champ sur l’axe d’un disque et champ du plan infini avec le même $\sigma$, avec $z$ en unités de $R$ et $E$ en unités de $\dfrac{\sigma}{2\varepsilon_0}$ : près du disque, les deux champs coïncident"}

:::dimostrazione
Chaque point est sur l’axe d’un disque de rayon $R$ centré à sa projection sur le plan. Par la formule pour le champ sur l’axe d’un disque chargé, à la distance $z > 0$,
$$
E_z = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) ,
$$
et pour $R \to +\infty$, la fraction $\dfrac{z}{\sqrt{z^2 + R^2}}$ tend vers $0$, donc $E_z \to \dfrac{\sigma}{2\varepsilon_0}$. La limite ne dépend ni de $z$ ni du point choisi sur le plan.
:::
::::

:::osservazione{#piani-paralleli titolo="Deux plans parallèles portant des charges opposées"}
Considérer deux plans parallèles infinis avec densités $+\sigma$ et $-\sigma$. Chaque plan produit un champ de norme $\dfrac{\sigma}{2\varepsilon_0}$ ; le champ du plan positif se situe à l’écart de celui-ci et celui du plan négatif se situe vers lui. Entre les plans, les deux champs ont la même direction, du plan positif au plan négatif, et par le principe de la superposition ils s’additionnent ; à l’extérieur ils ont des directions opposées et annulent. Donc
$$
E =
\begin{cases}
\dfrac{\sigma}{\varepsilon_0} & \text{entre les plans} \\[8pt]
0 & \text{extérieur}
\end{cases}
$$
et le champ est uniforme entre les deux plans. Avec $\sigma = 8{,}85\,\mathrm{nC/m^2}$, le champ entre les plans est $1{,}00 \cdot 10^{3}\,\mathrm{N/C}$. C’est la configuration du condensateur de plaque parallèle, pour lequel nous nous référons au sujet des conducteurs, condensateurs et diélectriques.
:::

## Mouvement d’une charge dans un champ uniforme

:::richiamo{titolo="Mouvement uniformément accéléré"}
Une particule point avec accélération constante $\vec{a}$, position initiale $\vec{r}_0$ et vitesse initiale $\vec{v}_0$ a $\vec{v}(t) = \vec{v}_0 + \vec{a}\,t$ et $\vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \dfrac{1}{2}\vec{a}\,t^2$ ; le long d’une droite parallèle à $\vec{a}$, nous avons également $v^2 = v_0^2 + 2a\,\Delta x$. Nous nous référons aux sujets sur la cinématique dans une dimension et en mouvement dans le plan.
:::

::::teorema{#moto-campo-uniforme titolo="Accélération d’une charge dans un champ uniforme"}
Considérer une particule de masse $m$ et chargez $q$ dans un champ électrique uniforme $\vec{E}$, sous réserve de la force électrique. La particule a alors une accélération constante
$$
\vec{a} = \frac{q\,\vec{E}}{m} ,
$$
et son mouvement est uniformément accéléré : rectiligne si la vitesse initiale est nulle ou parallèle au champ, parabolique dans les autres cas. Pour les électrons et les protons, le poids est négligeable ; pour un électrons dans un champ de $1{,}0 \cdot 10^{3}\,\mathrm{N/C}$, le rapport entre la force électrique et le poids est de $\dfrac{eE}{m_e g} \approx 1{,}8 \cdot 10^{13}$. Pour le même champ, l’accélération est inversement proportionnelle à la masse, donc un électron accélère environ $1800$ fois plus qu’un proton.

:::dimostrazione
Seule la force $q\vec{E}$ agit sur la particule, donc par **La deuxième loi de Newton** $m\vec{a} = q\vec{E}$. Puisque $q$, $m$ et $\vec{E}$ sont constants, l’accélération est constante, et le mouvement est celui d’un point avec accélération constante, rectiligne si $\vec{v}_0$ est zéro ou parallèle à $\vec{a}$ et parabolique autrement, comme le mouvement d’un projectile.
:::
::::

:::esempio{titolo="Électron accéléré à partir du repos"}
Un électron commence par se reposer dans un champ uniforme de norme $E = 2{,}0 \cdot 10^{3}\,\mathrm{N/C}$ et se déplace dans la direction opposée au champ, parce qu’il a une charge négative. L’accélération a une norme
$$
a = \frac{eE}{m_e} = \frac{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{3}}{9{,}11 \cdot 10^{-31}}\,\mathrm{m/s^2} \approx 3{,}5 \cdot 10^{14}\,\mathrm{m/s^2} .
$$
Après une distance $\Delta x = 1{,}0\,\mathrm{cm}$, par $v^2 = 2a\,\Delta x$, la vitesse est $v = \sqrt{2 \cdot 3{,}51 \cdot 10^{14} \cdot 0{,}010}\,\mathrm{m/s} \approx 2{,}7 \cdot 10^{6}\,\mathrm{m/s}$, atteinte dans environ $7{,}5\,\mathrm{ns}$.
:::

::::teorema{#moto-perpendicolare-al-campo titolo="Déviation d’une charge dans un champ uniforme"}
Une particule de masse $m$ et charge $q$ entre avec la vitesse $\vec{v}_0$ perpendiculaire au champ une région de longueur $\ell$, mesurée dans la direction de $\vec{v}_0$, où il y a un champ uniforme $\vec{E}$, par exemple entre deux plaques parallèles chargées. Avec l’axe $x$ le long de $\vec{v}_0$ et l’axe $y$ le long de la force, la trajectoire dans la région est l’arc de la parabole
$$
y = \frac{|q|\,E}{2 m v_0^2}\,x^2 .
$$
À la sortie, la particule est déviée par le déplacement $y_u$ et sa vitesse se forme dans la direction initiale, l’angle $\alpha$, où
$$
y_u = \frac{|q|\,E\,\ell^2}{2 m v_0^2} , \qquad \tan\alpha = \frac{|q|\,E\,\ell}{m v_0^2} .
$$
Au-delà de la région du champ, la particule continue en ligne droite. Les oscilloscopes à rayons cathodiques ont fonctionné sur ce principe, le faisceau d’électrons étant dévié par des plaques à tension variable. Un électron avec $v_0 = 2{,}0 \cdot 10^{7}\,\mathrm{m/s}$ qui traverse $\ell = 4{,}0\,\mathrm{cm}$ à travers un champ de $5{,}0 \cdot 10^{3}\,\mathrm{N/C}$ est dévié par $y_u \approx 1{,}8\,\mathrm{mm}$ et sort avec $\alpha \approx 5{,}0^\circ$.

::grafico{assi=0 uguale=1 linee="0,1 6,1;0,-1 6,-1;1.2,0.9 1.2,-0.9;2.4,0.9 2.4,-0.9;3.6,0.9 3.6,-0.9;4.8,0.9 4.8,-0.9;1.28,-0.17 1.2,-0.3 1.12,-0.17;2.48,-0.17 2.4,-0.3 2.32,-0.17;3.68,-0.17 3.6,-0.3 3.52,-0.17;4.88,-0.17 4.8,-0.3 4.72,-0.17;-0.8,0 0,0;6,0.6 8.5,1.1" curve="t,0.6*(t/6)^2,0,6" segmenti="0,0,6.4,0;6.4,0,6.4,0.6;0,-1.7,6,-1.7" vettori="-2,0,-0.8,0,v₀;3,0.15,3,0.85,F" etichette="0.3,1.2,+  +  +  +  +  +  +  +;0.3,-1.45,−  −  −  −  −  −  −  −;5.05,-0.6,E;6.55,0.15,y;2.9,-2.1,ℓ" legenda=0 xmin=-2.3 xmax=8.8 ymin=-2.4 ymax=1.7 titolo="Un électron entre les plaques avec une vitesse $\vec{v}_0$ perpendiculaire au champ : la force $\vec{F} = -e\vec{E}$ la dévie vers la plaque positive le long d’un arc de parabole, puis continue en droite droite"}

:::dimostrazione
Par le théorème précédent, l’accélération est constante, de norme $a = \dfrac{|q|\,E}{m}$, dirigée le long de $y$. Le long de $x$, il n’y a pas de force, donc le mouvement est uniforme ; le long de $y$, la vitesse initiale est nulle et le mouvement est uniformément accéléré :
$$
\begin{cases}
x = v_0\,t \\[4pt]
y = \dfrac{1}{2}\,a\,t^2
\end{cases}
$$
L’obtention de $t = \dfrac{x}{v_0}$ de la première équation et le remplacement dans la seconde donne $y = \dfrac{a}{2 v_0^2}\,x^2$, qui est la trajectoire. La particule quitte la région à l’instant $t_u = \dfrac{\ell}{v_0}$, lorsque $y_u = \dfrac{a\,\ell^2}{2 v_0^2}$ ; à cet instant les composants de la vitesse sont $v_x = v_0$ et $v_y = a\,t_u = \dfrac{a\,\ell}{v_0}$, donc $\tan\alpha = \dfrac{v_y}{v_x} = \dfrac{a\,\ell}{v_0^2}$. La substitution de $a = \dfrac{|q|\,E}{m}$ donne la revendication.
:::
::::
