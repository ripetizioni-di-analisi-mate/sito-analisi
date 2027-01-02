---
titolo: "Écoulements par les orifices et sur les déversoirs"
sommario: "Calculer le débit à travers un orifice à arête vive, repérer la section contractée et déterminer les coefficients de débit. Étendre le calcul aux orifices de grandes dimensions. Étudier l’écoulement sous une vanne, les orifices noyés, la vidange d’un réservoir à charge variable, les déversoirs en mince paroi ou à seuil épais, les buses et la puissance d’un jet."
---

## Orifices et section contractée

Le débit qui traverse une ouverture dans la paroi d’un réservoir ou d’un canal peut être déterminé à partir de la seule charge hydraulique amont.

:::definizione{#luce titolo="Orifice"}
Une **ouverture** pratiquée dans la paroi latérale ou dans le fond d’un récipient permet au liquide de s’écouler à l’air libre ou dans un autre récipient. L’ouverture se comporte comme *un orifice en charge* lorsque tout son périmètre est situé sous la surface libre amont. Elle se comporte comme *un déversoir* lorsque la surface libre la recoupe. Le liquide en écoulement possède alors une surface libre exposée à l’atmosphère. Une paroi est dite *mince* lorsque son épaisseur est inférieure à environ la moitié de la plus petite dimension de l’ouverture. Le liquide n’est alors au contact que de l’arête amont. Au-delà, la paroi est dite *épaisse* et le jet peut se recoller à la paroi. L’écoulement par un orifice est *libre* s’il débouche dans l’atmosphère et *noyé* s’il débouche dans un deuxième récipient sous sa surface libre.
:::

:::definizione{#vena-contratta titolo="Section contractée"}
Le fluide se dirige vers l’orifice depuis plusieurs directions. Les chemins ne sont pas parallèles à son axe, donc le jet continue à se contracter après qu’il quitte le mur. La section transversale où la contraction se termine et les chemins deviennent parallèles est appelée la **section contractée**. Les mesures le placent à peu près la moitié de la dimension de l’orifice plus petit en aval de la paroi. Dans cette section, les chemins sont droits et parallèles, de sorte que la distribution de la pression à travers elle est hydrostatique. Comme le milieu environnant est l’atmosphère, la pression manométrique est prise comme zéro dans le contracta de la venia. Ces deux propriétés sont utilisées pour calculer le débit.

::schema{solidi="-0.3,-0.4 5.3,-0.4 5.3,0 -0.3,0;-0.3,0 0,0 0,4.2 -0.3,4.2;5,0 5.3,0 5.3,1.15 5,1.15;5,1.65 5.3,1.65 5.3,4.2 5,4.2" acqua="0,0 5,0 5,3.8 0,3.8;5,1.15 5.6,1.24 7,1.2 7,1.5 5.6,1.56 5,1.65" pelo="0,5,3.8,surface libre" tratteggi="5.6,0.9 5.6,1.9" frecce="6.1,1.37,6.9,1.37,v_c" quote="5 1.4,5 3.8,h,-0.7" etichette="6.5,2.1,section contractée" titolo="orifice à glissières pointues sous la surface libre. Le jet se contracte à sa section la plus étroite, à peu près une moitié de dimension d’orifice en aval de la paroi, où la pression manométrique est de zéro."}
:::

:::definizione{#coefficienti-di-efflusso titolo="Coefficients de contraction, de vitesse et de débit"}
Soit $A$ indique l’aire de l’orifice, $A_c$ l’aire à la vena contracta, $v_c$ la vitesse moyenne là-bas, et $h$ la charge au centroïde de l’orifice, mesurée à partir de la surface libre en amont. Les **coefficient de contraction**, **coefficient de vitesse** et **coefficient de débit** sont définis par
$$
C_c = \frac{A_c}{A} ,
\qquad
C_v = \frac{v_c}{\sqrt{2 g h}} ,
\qquad
\mu = C_c\,C_v .
$$
La première mesure la contraction du jet, la seconde la réduction de vitesse due à la dissipation d’énergie à l’entrée, et la troisième combine les deux effets. Pour un orifice à tranchant tranchant dans une paroi mince, les trois sont tous inférieurs à $1$ et sont déterminés par des mesures en laboratoire. Les coefficients satisfont à $\mu = C_c C_v$, alors deux déterminent le troisième. Un essai mesurant le débit et le diamètre de la veine contracta détermine donc également $C_v$.
:::

## Débit à travers un petit orifice

:::richiamo{titolo="Équation de Bernoulli pour un fluide réel"}
Pour un débit constant d’un fluide incompressible entre deux sections avec des lignes de courant droites, parallèles et un facteur de correction $\alpha = 1$,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H ,
$$
où $\Delta H \geq 0$ est la perte de charge entre les sections amont et aval. Voir le chapitre sur l’équation de Bernoulli et la charge totale.
:::

::::teorema{#portata-di-una-luce titolo="Débit à travers un petit orifice en charge"}
Considérer un orifice de l’aire $A$ dans la paroi verticale mince d’un réservoir à charge constante, en se déversant dans l’atmosphère. Soit $h$ soit la charge du centroïde de l’orifice et suppose que sa dimension verticale est petite par rapport à $h$. Le débit est alors
$$
Q = \mu\,A\,\sqrt{2 g h} .
$$
Avec $\mu$ prélevé dans une table, la formule donne le débit pour un orifice donné. Inversement, un débit mesuré donne le coefficient de l’orifice en cours d’essai. Pour un orifice circulaire de diamètre $D = 50\,\mathrm{mm}$ avec $h = 1.80\,\mathrm{m}$ et $\mu = 0.61$, les résultats sont $A = 1.96 \cdot 10^{-3}\,\mathrm{m^2}$, $\sqrt{2gh} = 5.94\,\mathrm{m/s}$ et $Q = 7.12\,\mathrm{L/s}$.

:::dimostrazione
Appliquer l’équation de Bernoulli, entre la surface libre et la vena contracta, où la pression manométrique est nulle. Ensuite, utilisez les deux coefficients pour convertir la vitesse en débit.

Choisir le plan horizontal à travers le centroïde de l’orifice comme référence d’élévation. Prendre la section $1$ à la surface libre du réservoir et la section $2$ à la veine contracta. À la section $1$, $z_1 = h$. Aussi $p_1 = 0$ parce que la surface est exposée à l’atmosphère, et $v_1 = 0$ parce que le niveau est constant et que l’aire du réservoir est beaucoup plus grande que l’aire de l’orifice. La charge totale en amont est donc $H_1 = h$. A la vena contracta, la pression manométrique est nulle. Puisque l’orifice est petit, prenez $z_2 = 0$ dans cette section et utilisez la vitesse moyenne $v_c$ à chaque point. Il s’ensuit que $H_2 = \dfrac{v_c^2}{2g}$.

L’équation de Bernoulli, entre les deux sections donne
$$
h = \frac{v_c^2}{2g} + \Delta H .
$$
Écrire la perte en tant que fraction de la charge en réglant $\Delta H = \left(1 - C_v^2\right) h$ avec $0 < C_v < 1$, puisque $0 \leq \Delta H < h$. La substitution donne $\dfrac{v_c^2}{2g} = C_v^2\,h$, ou
$$
v_c = C_v\sqrt{2 g h} ,
$$
qui est la définition du coefficient de vitesse. À la veine contracta, la vitesse est uniforme et normale à la section, de sorte que le débit égale la surface de la section multipliée par la vitesse :
$$
Q = A_c\,v_c = C_c A \cdot C_v \sqrt{2 g h} = \mu\,A\,\sqrt{2 g h} .
$$
:::
::::

:::osservazione{#valori-dei-coefficienti titolo="Valeurs expérimentales des coefficients"}
Les trois coefficients sont mesurés expérimentalement. Ils dépendent de la forme de l’orifice, du rapport entre la taille de la charge et celle de l’orifice, et du nombre de Reynolds. Pour un orifice circulaire à tranchant aigu dans une paroi mince sous une charge de plusieurs diamètres, les mesures ont placé $C_c$ entre $0.61$ et $0.64$ et $C_v$ entre $0.96$ et $0.99$. Ainsi, $\mu$ se situe entre $0.59$ et $0.63$. Sauf indication contraire, utiliser $\mu = 0.61$ dans les calculs. Une entrée arrondie supprime la contraction, donnant $C_c = 1$ et $\mu = C_v \approx 0.97$. Un tube projetant dans le réservoir augmente la contraction et amène $\mu$ à environ $0.50$. Les coefficients restent essentiellement constants alors que le jet est turbulent, correspondant aux nombres de Reynolds au-dessus de $10^4$ environ au contracta de la veine.
:::

:::osservazione{#traiettoria-del-getto titolo="Trajectoire du jet et mesure du coefficient de vitesse"}
Au-delà du contracta vena, le jet n’est actionné que par gravité si la résistance de l’air est négligée, de sorte que ses particules suivent les paraboles. Placez l’origine au centre du contrat de vena, avec $x$ horizontal et $y$ pointant vers le bas. Chaque particule se déplace comme un projectile lancé horizontalement à la vitesse $v_c$ :
$$
\begin{cases}
x = v_c\,t \\[4pt]
y = \dfrac{1}{2}\,g\,t^2
\end{cases}
$$
L’élimination du temps donne $y = \dfrac{g\,x^2}{2\,v_c^2}$, donc
$$
v_c = x\,\sqrt{\frac{g}{2\,y}} .
$$
La mesure des coordonnées d’un point sur le jet donne donc $v_c$. Si la charge est connue, elle donne également le coefficient de vitesse $C_v = \dfrac{v_c}{\sqrt{2gh}}$. C’est la plus simple détermination en laboratoire de $C_v$ parce que le diamètre de la veine contracta n’a pas besoin d’être mesuré.
:::

## Orifices de grandes dimensions

Lorsque la hauteur de l’orifice est comparable à la charge, la vitesse théorique $\sqrt{2gy}$ change sensiblement entre son sommet et son fond. Le débit doit donc être intégrée sur la hauteur.

::::teorema{#luce-di-grandi-dimensioni titolo="Débit à travers un grand orifice rectangulaire"}
Considérer un orifice rectangulaire à tranchant tranchant de largeur $b$ dans une paroi verticale mince. Ses bords supérieurs et inférieurs se trouvent à des profondeurs $h_1$ et $h_2$ sous la surface libre amont. Soit $\mu$ soit son coefficient de débit. Alors
$$
Q = \frac{2}{3}\,\mu\,b\,\sqrt{2g}\,\left(h_2^{\frac{3}{2}} - h_1^{\frac{3}{2}}\right) .
$$
La formule s’applique aux vannes de fond et aux grandes ouvertures dans les barrages, pour lesquels l’approximation du petit orifice est insuffisamment précise. Pour $b = 1.00\,\mathrm{m}$, $h_1 = 0.50\,\mathrm{m}$, $h_2 = 1.50\,\mathrm{m}$ et $\mu = 0.62$, le résultat est $Q = 2.72\,\mathrm{m^3/s}$, comparé à $2.75\,\mathrm{m^3/s}$ de la formule à petit orifice.

::schema{solidi="-3.3,-0.4 0.3,-0.4 0.3,0 -3.3,0;-3.3,0 -3,0 -3,4.4 -3.3,4.4;0,0 0.3,0 0.3,1 0,1;0,3 0.3,3 0.3,4.4 0,4.4" acqua="-3,0 0,0 0,4 -3,4" pelo="-3,0,4,surface libre" frecce="0,3,0.6,3,;0,2.5,0.74,2.5,;0,2,0.85,2,;0,1.5,0.95,1.5,;0,1,1.04,1,√(2gy)" quote="0 3,0 4,h_1,-0.5;0 1,0 4,h_2,-1.4" titolo="Grand orifice. La vitesse théorique $\sqrt{2 g y}$ augmente avec la profondeur $y$, donc le débit est trouvée en ajoutant les contributions des bandes horizontales"}

:::dimostrazione
Diviser l’ouverture en bandes horizontales assez minces pour traiter comme de petits orifices, puis ajouter leurs contributions.

La bande entre les profondeurs $y$ et $y + dy$ a une surface $b\,dy$. Pour commander d’abord sa charge centroïde est $y$, donc le flux à travers elle est
$$
dQ = \mu\,b\,\sqrt{2 g y}\;dy .
$$
Utiliser le même $\mu$ pour toutes les bandes car la contraction dépend de la forme du bord plutôt que de sa profondeur. L’intégration entre les profondeurs des deux bords donne
$$
Q = \int_{h_1}^{h_2} \mu\,b\,\sqrt{2 g y}\;dy
= \mu\,b\,\sqrt{2g}\,\left[\frac{2}{3}\,y^{\frac{3}{2}}\right]_{h_1}^{h_2}
= \frac{2}{3}\,\mu\,b\,\sqrt{2g}\,\left(h_2^{\frac{3}{2}} - h_1^{\frac{3}{2}}\right) .
$$
:::
::::

:::osservazione{#errore-luce-piccola titolo="Quand peut-on considérer un orifice comme petit ?"}
Soit $a = h_2 - h_1$ soit la hauteur de l’orifice, $h_G = \dfrac{h_1 + h_2}{2}$ la charge centroïde et $\varepsilon = \dfrac{a}{2\,h_G}$. Le rapport entre le débit exacte et celle donnée par l’approximation de l’orifice de faible orifice est de
$$
\frac{Q}{\mu\,b\,a\,\sqrt{2 g h_G}}
= \frac{(1 + \varepsilon)^{\frac{3}{2}} - (1 - \varepsilon)^{\frac{3}{2}}}{3\,\varepsilon}
= 1 - \frac{\varepsilon^2}{24} - \frac{\varepsilon^4}{128} - \dots
$$
Ainsi, la formule de petit orifice surestime le débit d’environ $\dfrac{\varepsilon^2}{24}$. Si la hauteur est la moitié de la charge centroïde, $\varepsilon = 0.25$ et la différence est $0.26\%$. Si la hauteur est une fois et demie la charge, $\varepsilon = 0.75$ et la différence dépasse $2\%$. Pour les hauteurs inférieures à la charge centroïde, l’écart reste près de 1 % et la formule plus simple est utilisée.
:::

## Écoulement sous une vanne et par des orifices noyés

:::definizione{#efflusso-sotto-paratoia titolo="Écoulement sous une vanne plane"}
Une vanne plane verticale surélevée $a$ au-dessus du fond d’un canal rectangulaire de largeur $b$ laisse une ouverture de la surface $A = b\,a$. Lorsque la surface libre en aval reste sous le bord inférieur de la vanne, le débit est **libre** et est donnée par
$$
Q = \mu\,b\,a\,\sqrt{2 g h} ,
$$
où $h$ est la profondeur en amont mesurée à partir du fond du chenal. Le coefficient de débit de la vanne $\mu$ se situe entre $0.55$ et $0.60$ pour $\dfrac{a}{h}$ de moins de $\dfrac{1}{3}$. Le jet se contracte verticalement en aval de la vanne à une profondeur $a_c = C_c\,a$, avec $C_c$ environ $0.61$. À cette section, le nombre de Froude dépasse un, de sorte que le régime est torrentiel et se connecte au débit en aval par un ressaut hydraulique. Voir le chapitre sur les profils d’écoulement permanent et le ressaut hydraulique.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;2.9,0.5 3.1,0.5 3.1,2.9 2.9,2.9" acqua="0,0 2.9,0 2.9,2.2 0,2.2;2.9,0 3.1,0.5 3.5,0.33 6,0.28 6,0 3.1,0" pelo="0,2.9,2.2,;3.9,5.1,0.28," tratteggi="3.5,0 3.5,0.75" frecce="3.9,0.14,4.8,0.14,v_c" etichette="5.3,0.6,a_c" quote="3 0,3 0.5,a,-0.45;0 0,0 2.2,h,-0.5" titolo="Débit gratuite sous une vanne plane. Le jet se contracte à une profondeur $a_c = C_c\,a$"}
:::

::::teorema{#luce-rigurgitata titolo="Débit à travers un orifice noyé"}
Considérer un orifice de l’aire $A$ et un coefficient de débit $\mu$ dans la paroi séparant deux récipients. Elle est submergée des deux côtés. Soit $\Delta h$ soit la différence entre les élévations de surface libre. Alors
$$
Q = \mu\,A\,\sqrt{2 g\,\Delta h} .
$$
L’expression a la même forme que pour le débit libre, avec la différence dans les élévations de surface libre remplaçant la charge au centroïde. Elle s’applique aux ouvertures entre les réservoirs, les vannes d’écluse submergées et les passages reliant les bassins.

::schema{solidi="-0.35,-0.4 9.35,-0.4 9.35,0 -0.35,0;-0.35,0 0,0 0,3.6 -0.35,3.6;9,0 9.35,0 9.35,3.6 9,3.6;4.4,0 4.6,0 4.6,0.8 4.4,0.8;4.4,1.2 4.6,1.2 4.6,3.6 4.4,3.6" acqua="0,0 4.4,0 4.4,3 0,3;4.6,0 9,0 9,1.8 4.6,1.8;4.4,0.8 4.6,0.8 4.6,1.2 4.4,1.2" pelo="0,4.4,3,;4.6,9,1.8," tratteggi="4.6,3 7.6,3" frecce="4.1,1,5.2,1,v_c" quote="7 1.8,7 3,Δh,0.6" titolo="Le débit par un orifice submergé dépend de la différence $\Delta h$ entre les deux élévations de surface libre"}

:::dimostrazione
Appliquer l’équation Bernoulli, entre le point $1$ sur la surface libre en amont et la vena contracta $2$, juste en aval de l’ouverture. Utiliser le plan horizontal à travers le centroïde de l’orifice comme référence.

Les chemins de la veine contracta sont droits et parallèles, de sorte que la distribution de la pression à travers cette section est hydrostatique. Le jet pénètre dans le liquide en aval qui est presque au repos près de l’orifice, de sorte que la pression à la veine contracta est la pression hydrostatique en aval. Si $h_v$ est l’altitude de la surface libre en aval au-dessus du centroïde de l’orifice, alors $\dfrac{p_2}{\gamma} = h_v$ et $z_2 = 0$. Soit $h_m$ la charge de surface libre en amont. Après les mêmes étapes que pour le débit libre, l’équation de Bernoulli, donne
$$
h_m = h_v + \frac{v_c^2}{2g} + \Delta H .
$$
Définissez $\Delta h = h_m - h_v$ et écrire la perte sous $\Delta H = \left(1 - C_v^2\right)\Delta h$. Cela donne $v_c = C_v\sqrt{2 g\,\Delta h}$ et donc
$$
Q = A_c\,v_c = \mu\,A\,\sqrt{2 g\,\Delta h} .
$$
:::
::::

:::attenzione
Pour un orifice immergé, la charge de conduite est la *différence de cote* entre les deux surfaces libres. La profondeur au-dessous de la surface amont ne donne pas la charge.

Si les surfaces libres sont $4.00\,\mathrm{m}$ et $2.50\,\mathrm{m}$ au-dessus du centroïde d’un orifice de surface $A = 0.0314\,\mathrm{m^2}$ et de coefficient $\mu = 0.60$, les résultats sont $\Delta h = 1.50\,\mathrm{m}$ et $Q = 102\,\mathrm{L/s}$. L’utilisation de $4.00\,\mathrm{m}$ donnerait à $167\,\mathrm{L/s}$, le débit que le même orifice délivrerait dans l’atmosphère.
:::

## Vidange d’un réservoir à niveau variable

:::richiamo{titolo="Équations différentielles à variables séparables"}
Considérer $\dfrac{dh}{dt} = f(h)$ avec $f$ continu et non nul sur l’intervalle d’intérêt. Séparer les variables et intégrer de l’instant initial au niveau $h_0$ au temps $t$ au niveau $h$ pour obtenir
$$
t = \int_{h_0}^{h} \frac{ds}{f(s)} .
$$
Voir le chapitre sur les équations différentielles dans l’analyse mathématique 1.
:::

::::teorema{#svuotamento titolo="Temps de vidange d’un réservoir prismatique"}
Considérer un réservoir prismatique de plan constant de l’aire $\Omega$ sans écoulement. Un orifice inférieur ou latéral a une surface $A$ et un coefficient de débit $\mu$. Soit $h$ soit la charge au-dessus de son centroïde. Le temps pour la charge de tomber de $h_0$ à $h_1$, avec $0 \leq h_1 < h_0$, est
$$
t = \frac{2\,\Omega\left(\sqrt{h_0} - \sqrt{h_1}\right)}{\mu\,A\,\sqrt{2g}} .
$$
Le temps de drainage varie directement avec l’aire du plan du réservoir et inversement avec l’aire de l’orifice. Pour un égouttage complet, définissez $h_1 = 0$, qui donne $t = \dfrac{2\,\Omega\sqrt{h_0}}{\mu A \sqrt{2g}}$.

::schema{solidi="-0.3,0 0,0 0,4 -0.3,4;3,0 3.3,0 3.3,4 3,4;-0.3,-0.3 1.3,-0.3 1.3,0 -0.3,0;1.7,-0.3 3.3,-0.3 3.3,0 1.7,0" acqua="0,0 3,0 3,2.6 0,2.6;1.3,0 1.7,0 1.64,-1.4 1.36,-1.4" pelo="0,3,2.6," tratteggi="0,3.4 3,3.4" quote="3 0,3 2.6,h(t),0.6" etichette="1.5,3.6,h_0;1.5,-1.75,Q = μA√(2gh)" titolo="Au cours de la vidange, la charge sur l’orifice diminue et le débit décroît"}

:::dimostrazione
Puisque le niveau d’eau tombe lentement, traitez le débit comme stable à chaque instant et écrivez un bilan de volume pour le réservoir.

Le flux est *quasi permanent*. À tout moment, la formule de l’orifice utilise la charge instantanée $h$, de sorte que le débit est $Q = \mu A \sqrt{2 g h}$. Cette hypothèse est valable lorsque l’aire de l’orifice est beaucoup plus petite que l’aire du plan du réservoir. La vitesse de chute de la surface libre est alors négligeable par rapport à la vitesse de l’orifice, de sorte que la charge cinétique en amont reste négligeable comme dans un réservoir à charge constante.

Pendant $dt$ un volume $Q\,dt$ quitte l’orifice et le niveau tombe par $-dh$, avec $dh < 0$. Le volume de débit est égal au volume perdu du réservoir, donc
$$
\Omega\,(-dh) = \mu\,A\,\sqrt{2 g h}\;dt .
$$
Séparer les variables et intégrer entre les deux charges donne
$$
t = \frac{\Omega}{\mu A \sqrt{2g}}\int_{h_1}^{h_0} \frac{dh}{\sqrt{h}}
= \frac{\Omega}{\mu A \sqrt{2g}}\Big[\,2\sqrt{h}\,\Big]_{h_1}^{h_0}
= \frac{2\,\Omega\left(\sqrt{h_0} - \sqrt{h_1}\right)}{\mu A \sqrt{2g}} .
$$
:::
::::

:::osservazione{#portata-media-svuotamento titolo="Débit moyen de vidange d’un réservoir"}
Il s’ensuit que le débit moyen sur l’intervalle de vidange est la moyenne arithmétique des débits initiaux et finaux :
$$
Q_m = \frac{\Omega\left(h_0 - h_1\right)}{t}
= \frac{\mu A \sqrt{2g}\left(h_0 - h_1\right)}{2\left(\sqrt{h_0} - \sqrt{h_1}\right)}
= \frac{\mu A \sqrt{2g}\left(\sqrt{h_0} + \sqrt{h_1}\right)}{2}
= \frac{Q_0 + Q_1}{2} ,
$$
où $h_0 - h_1 = \left(\sqrt{h_0} - \sqrt{h_1}\right)\left(\sqrt{h_0} + \sqrt{h_1}\right)$ a été utilisé. Pour le drainage complet $Q_m = \dfrac{Q_0}{2}$, le temps est donc deux fois plus long si le débit est resté à sa valeur initiale. Cette relation vérifie un calcul du temps de vidange. Le volume libéré divisé par le temps doit correspondre à la moyenne des deux débits finales.
:::

:::esempio{titolo="Vidange d’un réservoir"}
Un réservoir prismatique de la surface plane $\Omega = 10.0\,\mathrm{m^2}$ a un orifice circulaire de fond de diamètre $D = 100\,\mathrm{mm}$ avec $\mu = 0.60$. Le niveau initial d’eau est de $h_0 = 2.50\,\mathrm{m}$ au-dessus du centroïde de l’orifice. Cela donne $A = 7.85 \cdot 10^{-3}\,\mathrm{m^2}$ et $\mu A \sqrt{2g} = 0.0209\,\mathrm{m^{5/2}/s}$, donc
$$
t = \frac{2 \cdot 10.0 \cdot \sqrt{2.50}}{0.0209}\,\mathrm{s} = 1515\,\mathrm{s} \approx 25\,\mathrm{min} .
$$
Le débit initiale est $Q_0 = 0.0209 \cdot \sqrt{2.50} = 33.0\,\mathrm{L/s}$ et le débit moyenne est $16.5\,\mathrm{L/s}$, également obtenue en divisant le volume $25.0\,\mathrm{m^3}$ par $1515\,\mathrm{s}$.
:::

:::osservazione{#travaso titolo="Transvasement entre deux réservoirs"}
Considérer deux réservoirs prismatiques des aires de plan $\Omega_1$ et $\Omega_2$ reliés par un orifice submergé de l’aire $A$ et du coefficient $\mu$. La différence $\Delta$ entre les niveaux d’eau diminue à mesure que le premier niveau diminue et que le second augmente. Sur l’intervalle $dt$,
$$
-d\Delta = \frac{Q\,dt}{\Omega_1} + \frac{Q\,dt}{\Omega_2} ,
\qquad
Q = \mu A \sqrt{2 g\,\Delta} .
$$
Séparer les variables et intégrer donne
$$
t = \frac{2\left(\sqrt{\Delta_0} - \sqrt{\Delta_1}\right)}{\mu A \sqrt{2g}\left(\dfrac{1}{\Omega_1} + \dfrac{1}{\Omega_2}\right)} ,
$$
qui se réduit à la formule du temps de vidange lorsque le deuxième réservoir est si grand que son niveau reste constant, c’est-à-dire pour $\Omega_2 \to \infty$. Le volume transféré lorsque la différence de niveau tombe de $\Delta_0$ à $\Delta_1$ est de $V = \dfrac{\Omega_1\,\Omega_2}{\Omega_1 + \Omega_2}\left(\Delta_0 - \Delta_1\right)$. Le premier niveau baisse de $\dfrac{V}{\Omega_1}$ et le second augmente de $\dfrac{V}{\Omega_2}$. Ces changements ajoutent à la réduction de l’écart de niveau.
:::

## Déversoirs en mince paroi

:::definizione{#stramazzo titolo="Déversoir"}
Un **déversoir** est une ouverture sans limite supérieure ou, de manière équivalente, un seuil au-dessus duquel le liquide s’écoule avec une surface libre exposée à l’atmosphère. Le bord supérieur du seuil s’appelle la *crête* et la lame d’eau qui le franchit constitue la *nappe déversante*. La **charge sur le déversoir**, $h$, est la hauteur de la surface libre en amont au-dessus de la crête. Elle est mesurée sur plusieurs longueurs de charge en amont, où la surface n’a pas encore été tirée par le débit. Un Déversoir est *à crête mince* si la nappe touche le seuil seulement à son bord en amont. Le débit dépend alors seulement de la charge, de sorte qu’un déversoir à l’arrêt aigu peut mesurer le débit dans les canaux et les laboratoires.
:::

::::teorema{#stramazzo-rettangolare titolo="Débit sur un déversoir rectangulaire en mince paroi"}
Considérons un déversoir rectangulaire à paroi mince, ménagé dans une plaque verticale et présentant une crête horizontale de largeur $b$. La charge vaut $h$ et la nappe est aérée, de sorte que l’air peut circuler sous la lame d’eau. Alors
$$
Q = \mu\,b\,h\,\sqrt{2 g h} ,
$$
où $\mu$ est le coefficient de débit du déversoir, de l’ordre de $0.42$. Ici **Formule de Bazin**. Il donne le débit sur une crête spécifiée et est utilisé dans les laboratoires pour mesurer le débit d’une seule lecture de charge. Pour $b = 1.00\,\mathrm{m}$, $h = 0.20\,\mathrm{m}$ et $\mu = 0.42$, il donne $Q = 0.166\,\mathrm{m^3/s}$.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;2.9,0 3.1,0 3.1,1.5 2.9,1.5" acqua="0,0 2.9,0 2.9,2.1 0,2.1;2.9,2.1 3.3,2.0 3.7,1.6 3.95,1.05 4.1,0.35 4.15,0 3.65,0 3.6,0.55 3.4,1.1 3.2,1.42 3.1,1.5" pelo="0,2.9,2.1," tratteggi="2.0,2.1 4.6,2.1;2.0,1.5 4.6,1.5" quote="3 1.5,3 2.1,h,-0.55;3 0,3 1.5,p,-1.15" etichette="5.1,1.2,nappe déversante" titolo="Déversoir rectangulaire à paroi mince. La charge $h$ au-dessus de la crête de la hauteur $p$ est mesurée en amont du prélèvement"}

:::dimostrazione
Répéter la dérivation à grand orifice, en prenant le bord supérieur à la surface libre, donc $h_1 = 0$ et $h_2 = h$.

La bande entre les profondeurs $y$ et $y + dy$ sous la surface libre contribue $dQ = \mu'\,b\,\sqrt{2 g y}\;dy$, donc
$$
Q = \mu'\,b\,\sqrt{2g}\int_0^{h} \sqrt{y}\;dy
= \frac{2}{3}\,\mu'\,b\,\sqrt{2g}\;h^{\frac{3}{2}}
= \frac{2}{3}\,\mu'\,b\,h\,\sqrt{2 g h} ,
$$
Le paramètre $\mu = \dfrac{2}{3}\,\mu'$ donne l’expression indiquée. La dérivation explique la forme de l’expression, en particulier sa dépendance à la puissance $\dfrac{3}{2}$ de la charge. On mesure $\mu$ car les lignes de courant de la nappe sont courbes et la répartition des pressions n’est pas hydrostatique.
:::
::::

:::osservazione{#coefficiente-bazin titolo="Coefficient de débit des déversoirs rectangulaires"}
Le coefficient $\mu$ est obtenu à partir de mesures en laboratoire. Bazin représentait ses mesures par
$$
\mu = 0.405 + \frac{0.003}{h} ,
$$
avec $h$ en mètres, les charges entre $0.05$ et $0.60\,\mathrm{m}$, et une crête élevée par rapport à la charge. Une deuxième correction tient compte de la hauteur de crête $p$ au-dessus du lit du canal. Pour $h = 0.20\,\mathrm{m}$, la formule donne $\mu = 0.420$. Si le déversoir est plus étroit que le canal, la nappe se contracte également sur les côtés. Utiliser Francis, largeur réduite $b - 0.2\,h$ ou un coefficient tabulé plus petit.
:::

::::teorema{#stramazzo-triangolare titolo="Débit sur un déversoir triangulaire"}
Considérons un déversoir triangulaire à paroi mince, de sommet dirigé vers le bas, d’axe vertical et d’angle d’ouverture $\theta$. La charge $h$ se mesure à partir du sommet. Alors
$$
Q = \frac{8}{15}\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\;h^{\frac{5}{2}} .
$$
Ici **Formule Thomson**. Pour $\theta = 90^\circ$, c’est-à-dire $\tan\dfrac{\theta}{2} = 1$, et $\mu = 0.60$, l’expression habituelle est $Q = 1.42\,h^{\frac{5}{2}}$ avec $Q$ en $\mathrm{m^3/s}$ et $h$ en mètres. Pour $h = 0.15\,\mathrm{m}$, cela donne $Q = 12.4\,\mathrm{L/s}$.

::schema{solidi="0,0 3,0 3,0.6 0.6,3 0,3;3,0 6,0 6,3 5.4,3 3,0.6" acqua="3,0.6 4.8,2.4 1.2,2.4" pelo="1.2,4.8,2.4," tratteggi="-0.5,0.6 3,0.6;-0.5,2.4 1.2,2.4" quote="0 0.6,0 2.4,h,-0.55" etichette="3,1.05,θ" titolo="Thomson V-notch Déversoir vu d’aval. La charge $h$ est mesurée au-dessus du sommet, et la largeur de l’ouverture augmente avec l’élévation"}

:::dimostrazione
À une profondeur $y$ sous la surface, l’ouverture a une largeur $2\,(h - y)\tan\dfrac{\theta}{2}$ car les côtés du triangle commencent au sommet à la profondeur $h$. La bande entre $y$ et $y + dy$ contribue
$$
dQ = 2\,\mu\,(h - y)\,\tan\frac{\theta}{2}\,\sqrt{2 g y}\;dy ,
$$
L’intégration entre $0$ et $h$ avec $\displaystyle\int_0^h (h - y)\sqrt{y}\;dy = \frac{2}{3}h^{\frac{5}{2}} - \frac{2}{5}h^{\frac{5}{2}} = \frac{4}{15}h^{\frac{5}{2}}$ donne
$$
Q = 2\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\cdot\frac{4}{15}h^{\frac{5}{2}}
= \frac{8}{15}\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\;h^{\frac{5}{2}} .
$$
:::
::::

## Mesure du débit à l’aide de déversoirs

:::osservazione{#sensibilita-stramazzi titolo="Choix du déversoir et sensibilité de la mesure"}
Les deux formules sont de la forme $Q = k\,h^{n}$, avec $n = \dfrac{3}{2}$ pour le déversoir rectangulaire et $n = \dfrac{5}{2}$ pour le déversoir triangulaire. La différenciation donne
$$
\frac{dQ}{Q} = n\,\frac{dh}{h} ,
$$
Ainsi, une erreur donnée $dh$ dans la lecture de la charge produit une erreur relative de débit plus petite à une charge plus grande. À la même débit, le déversoir triangulaire opère sous une charge plus grande, ce qui compense son exposant plus grand. En $Q = 85\,\mathrm{L/s}$ un Déversoir Bazin avec $b = 0.80\,\mathrm{m}$ et $\mu = 0.42$ nécessite $h = 0.148\,\mathrm{m}$, alors qu’un Déversoir Thomson avec $\theta = 90^\circ$ nécessite $h = 0.324\,\mathrm{m}$. Une erreur de lecture de $1\,\mathrm{mm}$ produit donc une erreur de débit de $1.0\%$ dans le premier cas et de $0.77\%$ dans le second. C’est pourquoi on préfère les déversoirs triangulaires pour les faibles débits.

::grafico{f="1.860368*x^1.5;0.01417423*x^2.5" xmin=0 xmax=42 ymin=0 ymax=500 nomi="h,Q" punti="30,305.7,pieno;30,69.9,pieno" titolo="Courbes de notation avec charge $h$ en centimètres et débit $Q$ en litres par seconde. La courbe en couleur correspond à un déversoir rectangulaire avec $b = 1.00\,\mathrm{m}$ et $\mu = 0.42$. La courbe en pointillé correspond à un déversoir triangulaire avec $\theta = 90^\circ$ et $\mu = 0.60$. En $h = 30\,\mathrm{cm}$, les débits sont $306\,\mathrm{L/s}$ et $69.9\,\mathrm{L/s}$"}
:::

:::attenzione
Mesurer la charge en amont à une distance de la crête d’au moins quatre fois la charge. À la crête, le flux a déjà attiré la surface vers le bas. Une lecture trop proche de la crête sous-estime donc la charge.

Pour un déversoir de Bazin avec $b = 1.00\,\mathrm{m}$ et une charge réelle $0.20\,\mathrm{m}$, le débit vaut $0.166\,\mathrm{m^3/s}$. Une lecture de $0.17\,\mathrm{m}$ donnerait $0.130\,\mathrm{m^3/s}$, une erreur de $22\%$.
:::

## Déversoirs à seuil épais et seuils

:::richiamo{titolo="Tirant d’eau critique"}
Dans un canal rectangulaire de largeur $b$ transportant le débit $Q$, l’énergie spécifique $E = h + \dfrac{Q^2}{2 g b^2 h^2}$ atteint un minimum à la profondeur critique
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} ,
$$
où le nombre de Froude est $1$, la vitesse est $\sqrt{g\,h_c}$ et $E_{\min} = \dfrac{3}{2}\,h_c$. Voir le chapitre sur le débit à canaux à surface libre et l’énergie spécifique.
:::

::::teorema{#stramazzo-parete-grossa titolo="Débit sur un déversoir à seuil épais"}
Considérer un seuil horizontal de largeur $b$ et une longueur de crête supérieure à environ trois fois la charge. La surface libre en amont est $H$ au-dessus de la crête et la vitesse d’approche est négligeable. Si les pertes sont négligeables et que le débit atteint une profondeur critique à la crête, le débit est
$$
Q = \left(\frac{2}{3}\right)^{\frac{3}{2}} b\,\sqrt{g}\;H^{\frac{3}{2}} = 0.385\,b\,H\,\sqrt{2 g H} .
$$
Le coefficient $0.385$ correspond à la valeur mesurée pour un seuil à tranchants tranchants. La forme empirique $Q = \mu\,b\,H\sqrt{2 g H}$ est donc également utilisée, avec $\mu$ entre $0.35$ et $0.40$ selon la forme du bord de la crête. Pour $b = 1.50\,\mathrm{m}$ et $H = 0.40\,\mathrm{m}$, les résultats sont $Q = 0.647\,\mathrm{m^3/s}$ et $h_c = 0.267\,\mathrm{m}$.

:::dimostrazione
La nappe se rattache à la crête, de sorte que les lignes de courant sont droits et parallèles et que le débit a une section rectangulaire de largeur $b$ et de profondeur $h$. Avec des pertes négligeables et une charge cinétique en amont, l’énergie spécifique par rapport à la crête est conservée et égale $E = H$.

Le flux passe de subcritique à supercritique, car il traverse le seuil. L’état critique, auquel l’énergie spécifique est le moins élevée, se produit donc à la sortie. De $E_{\min} = \dfrac{3}{2}h_c$ et $E = H$ il s’ensuit que $h_c = \dfrac{2}{3}H$. À la profondeur critique, la vitesse est égale à $\sqrt{g\,h_c}$, donc
$$
Q = b\,h_c\sqrt{g\,h_c} = b\,\sqrt{g}\left(\frac{2}{3}H\right)^{\frac{3}{2}} .
$$
La comparaison avec $\mu\,b\,H\sqrt{2 g H}$ donne $\mu = \dfrac{1}{\sqrt{2}}\left(\dfrac{2}{3}\right)^{\frac{3}{2}} = 0.385$.
:::
::::

:::osservazione{#soglie titolo="Seuils et barrages de faible hauteur"}
Un seuil à larges appuis couvrant la largeur complète du chenal fixe le débit du niveau en amont seul, à condition que le niveau en aval soit suffisamment bas pour que le seuil puisse s’écouler librement. Ces seuils peuvent donc servir de sections de commande dans les canaux et de débitmètres dans les installations. La forme du cimier affecte le coefficient. Les bords pointus donnent $\mu \approx 0.385$, tandis qu’une entrée arrondie réduit la dissipation et rapproche $\mu$ de $0.40$. Les profils de déversoir en forme de rivière donnent des valeurs encore plus élevées. Lorsque le niveau en aval monte au-dessus de la crête, le seuil est *noyé*. Le débit dépend aussi du niveau en aval, de sorte que le seuil cesse d’agir comme un contrôle.
:::

## Buses et puissance d’un jet

::::teorema{#potenza-del-getto titolo="Puissance d’un jet"}
Considérer un jet de débit $Q$ et une vitesse uniforme $v$ à pression nulle. Prendre le code d’altitude à travers l’axe du jet. La puissance de débit, l’énergie traversant une section par unité de temps, est
$$
P = \gamma\,Q\,\frac{v^2}{2g} = \frac{1}{2}\,\rho\,Q\,v^2 .
$$
La puissance du jet est la puissance maximale qu’une turbine à impulsions ou une autre machine hydraulique peut recevoir du jet. Il est utilisé pour dimensionner les buses et autres buses dans les installations hydrauliques.

:::dimostrazione
Dans l’intervalle $dt$ un volume $Q\,dt$ de poids $\gamma\,Q\,dt$ passe par la section. Chaque poids unitaire porte de l’énergie égale à la charge totale, qui pour ce jet est
$$
H = 0 + 0 + \frac{v^2}{2g} ,
$$
parce que le repère choisi donne une élévation nulle et que la pression manométrique disparaît dans toute la section. L’énergie traversant la section pendant $dt$ est donc $\gamma\,Q\,dt\,\dfrac{v^2}{2g}$. La division par $dt$ donne la puissance. L’égalité avec $\dfrac{1}{2}\rho\,Q\,v^2$ découle de $\gamma = \rho\,g$.
:::
::::

:::definizione{#ugello titolo="Buse"}
Un **buse** est un raccord convergent fixé à l’extrémité d’un tuyau et façonné de sorte que le jet reste en contact avec le mur jusqu’à la sortie. La contraction est supprimée, de sorte que $C_c = 1$ et le coefficient de débit sont égaux au coefficient de vitesse $\mu = C_v$, qui varie de $0.96$ à $0.98$. Si $H$ est la charge totale immédiatement en amont de la buse, mesurée par rapport à son axe de sortie, la vitesse du jet et le débit sont
$$
v = C_v\sqrt{2 g H} ,
\qquad
Q = C_v\,A\,\sqrt{2 g H} ,
$$
où $A$ est l’aire de sortie. Le rapport de puissance du jet à la puissance disponible $\gamma Q H$ est $C_v^2$. Ainsi, une buse avec $C_v = 0.97$ fournit $94\%$ de la puissance de débit. Résistance de l’air négligée, un jet ascendant monte à une hauteur $\dfrac{v^2}{2g} = C_v^2\,H$.

::schema{nodi="A,0,1.5;B,4,1.5" condotte="A-B,0.6,D" acqua="4.7,1.37 8,1.37 8,1.63 4.7,1.63" linee="4,1.8 4.7,1.63;4,1.2 4.7,1.37" energia="0,3.2 4,3.2 4.7,3.05 8,3.05" frecce="5.3,1.5,6.5,1.5,v" quote="4 1.5,4 3.2,H,-0.5" tratteggi="7.4,1.5 7.4,3.05" etichette="2,3.45,ligne d’énergie;6.0,2.45,charge cinétique" riferimento=0 titolo="Buse à l’extrémité d’une conduite. La charge $H$ totale devient la charge cinétique du jet après déduction de la perte de buse"}
:::

:::esempio{titolo="Puissance d’un jet"}
Une buse avec diamètre de sortie $d = 30\,\mathrm{mm}$ et $C_v = 0.97$ reçoit un débit avec la charge totale $H = 25.0\,\mathrm{m}$ par rapport à son axe. Cela donne
$$
v = 0.97\,\sqrt{2 \cdot 9.81 \cdot 25.0} = 21.5\,\mathrm{m/s} ,
\qquad
A = 7.07 \cdot 10^{-4}\,\mathrm{m^2} ,
\qquad
Q = 15.2\,\mathrm{L/s} ,
$$
et la puissance du jet vaut
$$
P = \gamma\,Q\,\frac{v^2}{2g} = 9810 \cdot 0.0152 \cdot 23.5\,\mathrm{W} = 3.50\,\mathrm{kW} ,
$$
par rapport à la puissance disponible $3.72\,\mathrm{kW}$ donnée par $\gamma Q H$.
:::

:::osservazione{#ugello-su-condotta titolo="Buse en aval d’une conduite avec perte de charge"}
Pour une buse à l’extrémité d’un long tuyau, la charge totale $H$ juste en amont de la buse est inférieure à la différence d’altitude $H_0$ entre le réservoir et la buse, car une partie de cette charge est perdue dans le tuyau. Soit $v_t$ soit la vitesse dans un tuyau de diamètre $D$ et de longueur $L$. Les inconnus $Q$ et $H$ satisfont
$$
\begin{cases}
H = H_0 - \lambda\,\dfrac{L}{D}\,\dfrac{v_t^2}{2g} \\[8pt]
Q = C_v\,A\,\sqrt{2 g H}
\end{cases}
$$
où $v_t = \dfrac{Q}{A_t}$ et $A_t$ sont l’aire du tuyau. Substituer la première relation à la seconde donne une équation en $Q$ seulement. Une solution explicite est possible car les deux pertes varient en tant que carré du débit. Un diamètre de buse plus petit augmente la vitesse du jet et réduit le débit. Il y a donc un diamètre auquel la puissance du jet est la plus élevée.
:::
