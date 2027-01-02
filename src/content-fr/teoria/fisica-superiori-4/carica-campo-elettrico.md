---
titolo: "Charge électrique, loi de Coulomb et champ électrique"
sommario: "Appliquer la conservation de la charge et la loi de Coulomb. Additionner les champs électriques et étudier les dipôles ainsi que le mouvement des particules chargées."
---

## Charge et structure de la matière

:::definizione{#carica titolo="Charge électrique et quantification"}
La **Charge électrique** se mesure en coulombs, de symbole $\mathrm C$. Les charges de même signe se repoussent et celles de signes opposés s’attirent. Le proton porte une charge $+e$ et l’électron une charge $-e$, avec $e\simeq1.60\cdot10^{-19}\,\mathrm C$. Lorsqu’on électrise des objets ordinaires, leur charge nette est un multiple entier de $e$. Un excès de $N$ électrons donne $q=-Ne$. Un déficit de $N$ électrons donne $q=+Ne$. Un objet neutre contient des charges positives et négatives dont la somme est nulle.

La charge totale d’un système isolé se conserve. Par exemple, si l’on frotte l’un contre l’autre deux objets initialement neutres et que l’un acquiert la charge $-2.0\,\mathrm{\mu C}$, l’autre acquiert la charge $+2.0\,\mathrm{\mu C}$. Dans les unités SI, $1\,\mathrm{\mu C}=10^{-6}\,\mathrm C$ et $1\,\mathrm{nC}=10^{-9}\,\mathrm C$.
:::

:::esempio{titolo="Signe et nombre d’électrons transférés"}
Un objet initialement neutre perd les électrons $5.0\cdot10^{12}$. Comme chaque électron enlevé enlève une charge négative, l’objet est laissé avec une charge positive de norme
$$
|q|=(5.0\cdot10^{12})(1.60\cdot10^{-19})\,\mathrm C
=8.0\cdot10^{-7}\,\mathrm C.
$$
Sa charge finale est donc $+0.80\,\mathrm{\mu C}$. Si l’objet initialement neutre obtenait le même nombre d’électrons, la norme serait la même et le signe serait négatif.
:::

:::esempio{titolo="La charge de combien d’électrons vaut-elle un coulomb en valeur absolue ?"}
Le nombre d’électrons porteurs de la charge $-1\,\mathrm C$ est obtenu en divisant la charge par celle d’un électron :
$$
N=\frac{1\,\mathrm C}{1.60\cdot10^{-19}\,\mathrm C}=6.25\cdot10^{18}.
$$
Un objet avec charge $1\,\mathrm{\mu C}$ a plutôt un excédent d’électrons $6.25\cdot10^{12}$. Avec tant de porteurs, l’ajout d’un seul électron modifie la charge d’une partie de $6.25\cdot10^{12}$, de sorte que dans la quantification des objets ordinaires, on ne peut pas voir.
:::

:::attenzione
Un objet avec des électrons $3.2\cdot10^{12}$ *Excédent* a une charge négative, $-5.12\cdot10^{-7}\,\mathrm C$, car chaque électrons supplémentaire porte $-e$. Le même nombre d’électrons *manquant* donnerait $+5.12\cdot10^{-7}\,\mathrm C$. Une charge de $4.0\cdot10^{-19}\,\mathrm C$ ne peut pas être réalisée sur un objet ordinaire, car $\dfrac{4.0\cdot10^{-19}}{1.60\cdot10^{-19}}=2.5$ n’est pas un entier.
:::

## Conducteurs, isolants et influence électrostatique

:::definizione{#conduttori titolo="Mobilité des charges"}
Dans un **conducteur**, certains transporteurs de charge peuvent se déplacer à travers le matériel. Dans les métaux, ce sont des électrons. Dans un **isolant**, les charges restent plus étroitement liées à la structure atomique. Ils peuvent encore se déplacer sur des distances microscopiques et produire une polarisation.

Approcher une baguette chargée positivement d’un conducteur neutre isolé. Les électrons se rassemblent dans la partie la plus proche de la tige, laissant un déficit d’électrons plus loin. La charge totale du conducteur reste nulle. Le côté proche est attiré et le côté éloigné est repoussé. Comme l’interaction est plus forte à de plus petites distances, le conducteur peut être attiré vers la tige.
:::

:::esempio{titolo="Électrisation par influence"}
Bien que la tige positive soit toujours à proximité, raccordez le conducteur au sol. La connexion permet aux électrons d’entrer dans le conducteur. Si la mise à la terre est retirée pendant que la tige est encore présente, la charge supplémentaire reste sur le conducteur isolé. Lorsque la tige est déplacée, les électrons excédentaires se redistribuent. Le conducteur est laissé avec une charge nette négative.

Deux sphères conductrices identiques avec charges initiales $+6.0$ et $-2.0\,\mathrm{nC}$, mises en contact puis séparées dans des conditions symétriques, divisent la charge totale de $+4.0\,\mathrm{nC}$. Chacun conserve $+2.0\,\mathrm{nC}$. Le partage égal découle de la symétrie. En général, les conducteurs en contact atteignent le même potentiel.
:::

:::esempio{titolo="Répartition de la charge induite"}
Une tige positive est maintenue près de l’extrémité gauche d’un conducteur neutre isolé. Les électrons de conduction se déplacent vers la tige, de sorte que l’extrémité gauche devient négative et l’extrémité droite, à partir de laquelle les électrons se sont éloignés, devient positive. La charge totale du conducteur reste nulle, de sorte que les deux charges induites ont la même norme : si $-0.30\,\mathrm{nC}$ s’accumule à l’extrémité gauche, $+0.30\,\mathrm{nC}$ se trouve à l’extrémité droite.

::grafico{assi=0 uguale=1 poligoni="-3.8,-0.6 -2,-0.6 -2,0.6 -3.8,0.6;-1,-0.8 3,-0.8 3,0.8 -1,0.8" etichette="-2.9,0,+ + +;-0.6,0,− − −;2.5,0,+ + +;-2.9,1.1,tige;1,1.3,conducteur" xmin=-4.3 xmax=3.6 ymin=-1.5 ymax=1.8 titolo="Barre positive sur le conducteur gauche et neutre avec les charges induites à ses deux extrémités"}
:::

## Loi de Coulomb

:::teorema{#coulomb titolo="Force entre deux charges ponctuelles"}
Soient $q_1$ et $q_2$ soient deux charges fixes en vide, et que $r>0$ soit leur séparation. Le vecteur $\hat r_{12}$ se trouve le long de la droite qui les relie et pointe de $q_1$ à $q_2$. La force exercée par la première charge sur la seconde est
$$
\vec F_{1\to2}=k_e\frac{q_1q_2}{r^2}\hat r_{12},
\qquad
k_e=8.99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
Sa **norme** est $F=k_e\dfrac{|q_1q_2|}{r^2}$. Si $q_1q_2>0$, la force sur la deuxième charge pointe le long de $\hat r_{12}$ et les charges repoussent. Si $q_1q_2<0$, la force indique l’autre voie et les charges attirent. La force sur la première charge a une ampleur égale et une direction opposée. Les forces agissent sur différents corps.

Le modèle de charge ponctuelle est approprié lorsque les dimensions des corps sont petites par rapport à la séparation. Dans un diélectrique homogène, utiliser la constante correspondant à la licéité du matériau dans les conditions d’application du modèle.
:::

:::esempio{titolo="Trouver la norme et la direction de la séparation"}
Les charges $q_1=+2.0\,\mathrm{nC}$ et $q_2=-3.0\,\mathrm{nC}$ sont séparées par $10\,\mathrm{cm}$, avec $q_1$ à gauche. Exprimer les charges et les séparations en unités SI :
$$
F=(8.99\cdot10^9)\frac{(2.0\cdot10^{-9})(3.0\cdot10^{-9})}{(0.10)^2}\,\mathrm N
\simeq5.39\cdot10^{-6}\,\mathrm N.
$$
Le produit des charges est négatif, donc la force sur les points $q_2$ gauche vers $q_1$. À $20\,\mathrm{cm}$ le même produit est divisé par un carré quatre fois plus grand, donc la norme tombe à environ $1.35\,\mathrm{\mu N}$.

::grafico{f="539.4/x^2" punti="10,5.394,pieno,A;20,1.3485,pieno,B" xmin=7 xmax=26 ymin=0 ymax=10 nomi="r,F (µN)" titolo="Force entre les deux charges. La séparation r est en centimètres"}
:::

:::esempio{titolo="Répulsion et attraction avec les mêmes charges"}
Deux charges avec des normes $1.0\,\mathrm{nC}$ et $4.0\,\mathrm{nC}$ sont séparées par $10\,\mathrm{cm}$. L’intensité de la force ne dépend pas des signes :
$$
F=(8.99\cdot10^9)\frac{(1.0\cdot10^{-9})(4.0\cdot10^{-9})}{(0.10)^2}\,\mathrm N\simeq3.60\cdot10^{-6}\,\mathrm N.
$$
Si les deux charges sont positives, les forces pointent vers l’extérieur. Si la seconde est négative, les forces pointent vers l’intérieur. Dans tous les cas, les deux forces ont la même ampleur, même si les charges sont différentes.

::grafico{assi=0 uguale=1 punti="0,1,pieno,+1 nC;4,1,pieno,+4 nC;0,-1,pieno,+1 nC;4,-1,pieno,−4 nC" vettori="0,1,-1.6,1;4,1,5.6,1;0,-1,1.6,-1;4,-1,2.4,-1" unicolore=1 xmin=-2.5 xmax=6.5 ymin=-2 ymax=2 titolo="Au sommet, les forces sont répulsives, au bas séduisant. Tous les quatre ont une norme $3.60\,\mathrm{\mu N}$."}
:::

:::esempio{titolo="Force électrique et force gravitationnelle"}
Pour un proton et un électron, les deux forces diminuent en $\dfrac{1}{r^2}$, de sorte que leur rapport ne dépend pas de la séparation :
$$
\frac{F_{\mathrm{el}}}{F_{\mathrm{gr}}}=\frac{k_ee^2}{Gm_pm_e}
=\frac{(8.99\cdot10^9)(1.60\cdot10^{-19})^2}{(6.67\cdot10^{-11})(1.67\cdot10^{-27})(9.11\cdot10^{-31})}\simeq2.27\cdot10^{39}.
$$
Au niveau atomique, la force gravitationnelle est donc négligeable. Entre les corps macroscopiques les charges positives et négatives presque annuler, de sorte que la force électrique nette est beaucoup plus petite et l’attraction gravitationnelle peut prévaloir.
:::

:::esempio{titolo="Trois charges alignées"}
Les charges $q_1=+2.0\,\mathrm{nC}$, $q_2=-3.0\,\mathrm{nC}$ et $q_3=+1.0\,\mathrm{nC}$ se situent sur l’axe $x$ aux positions $0$, $0.10\,\mathrm m$ et $0.25\,\mathrm m$. La force sur $q_2$ est la somme vectorielle des forces exercées par $q_1$ et $q_3$, chacune calculée comme si l’autre était absente. La charge $q_1$ attire $q_2$ à gauche, à la distance $0.10\,\mathrm m$. La charge $q_3$ attire $q_2$ à droite, à distance $0.15\,\mathrm m$. Avec l’axe pointant à droite,
$$
\begin{aligned}
F_x&=-k_e\frac{|q_1q_2|}{(0.10)^2}+k_e\frac{|q_3q_2|}{(0.15)^2}\\[6pt]
&=(-5.39+1.20)\cdot10^{-6}\,\mathrm N\\[6pt]
&\simeq-4.2\cdot10^{-6}\,\mathrm N.
\end{aligned}
$$
La force résultante est de gauche et a une norme $4.2\,\mathrm{\mu N}$.
:::

:::osservazione{titolo="Attraction d’un isolant neutre"}
Une tige chargée attire également de petits morceaux de papier, qui sont des isolants neutres. Dans les molécules du papier, les charges se déplacent légèrement et chaque molécule se polarise : la charge du signe opposé à celle de la tige se trouve sur le côté face à la tige. Cette charge est plus proche de la source que l’autre, donc l’attraction dépasse la répulsion. Pour une source $Q=+20\,\mathrm{nC}$, une charge induite de norme $1.0\,\mathrm{pC}$ à $5.0\,\mathrm{cm}$ et l’autre, égale et de signe opposé, $1.0\,\mathrm{mm}$ plus loin, la force attrayante est $7.19\cdot10^{-8}\,\mathrm N$ et la force répulsive $6.91\cdot10^{-8}\,\mathrm N$. La différence est une attraction nette d’environ $2.8\cdot10^{-9}\,\mathrm N$.
:::

:::osservazione{titolo="Constante de Coulomb et permittivité"}
La constante Coulomb est également écrite $k_e=\dfrac{1}{4\pi\varepsilon_0}$, où $\varepsilon_0=8.85\cdot10^{-12}\,\mathrm{C^2/(N\,m^2)}$ est la capacité électrique du vide. Le calcul numérique confirme la valeur donnée ci-dessus :
$$
\frac{1}{4\pi\cdot8.85\cdot10^{-12}}\,\mathrm{N\,m^2/C^2}\simeq8.99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
La forme avec $\varepsilon_0$ est celle qui apparaît dans le théorème de Gauss et dans la capacité des condensateurs, traités dans les sujets ultérieurs.
:::

## Champ électrique

:::definizione{#campo titolo="Force par unité de charge d’essai"}
Le **champ électrique** en un point est la force par unité de charge d’essai positive. Utiliser une charge $q_0$ assez petite pour ne pas modifier sensiblement la distribution de la source :
$$
\vec E=\frac{\vec F}{q_0}.
$$
Le champ est mesuré en $\mathrm{N/C}$ et dépend des sources et du point d’observation. Une charge $q$ placée là-bas fait l’expérience $\vec F=q\vec E$. Pour $q>0$, la force pointe le long du champ. Pour $q<0$, il indique l’inverse. Par exemple, $q=-2.0\,\mathrm{nC}$ dans un champ de $300\,\mathrm{N/C}$ pointant vers la droite éprouve une force d’intensité $6.0\cdot10^{-7}\,\mathrm N$ pointant vers la gauche.

Pour une source ponctuelle $Q$, laissez $\hat r$ pointer de la source vers le point d’observation. La force de Coulomb sur $q_0$ contient le produit $Qq_0$. La division par $q_0$ donne
$$
\vec E_Q=k_e\frac Q{r^2}\hat r.
$$
Une source positive produit un champ radialement extérieur. Une source négative produit un champ radialement intérieur. La direction du champ dépend du signe $Q$, tandis que la direction de la force sur la charge d’essai dépend également de son propre signe.

Le modèle de charge ponctuelle s’applique à $r>0$. Il est singulier à la position source, donc exclure ce point lorsque vous recherchez des endroits où le champ total disparaît.
:::

:::esempio{titolo="Le champ s’inverse à travers la source"}
Si $Q=-4\,\mathrm{nC}$ est à l’origine, le champ sur les points à droite et le champ sur les points à gauche à droite. Deux points également éloignés de $Q$ ont des champs de même grandeur et direction opposée.

::grafico{assi=0 uguale=1 punti="0,0,pieno,−4 nC" vettori="2,0,0.6,0;-2,0,-0.6,0;0,2,0,0.6;0,-2,0,-0.6;1.5,1.5,0.5,0.5;-1.5,1.5,-0.5,0.5" unicolore=1 xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 titolo="Les flèches indiquent la direction du champ autour d’une source négative"}
:::

:::esempio{titolo="Comment le champ diminue avec la distance"}
Pour $Q=+2.0\,\mathrm{nC}$, la norme du champ est $E=\dfrac{k_eQ}{r^2}=\dfrac{17.98}{r^2}\,\mathrm{N/C}$, avec $r$ en mètres. Nous obtenons $71.9\,\mathrm{N/C}$ à $0.50\,\mathrm m$, $18.0\,\mathrm{N/C}$ à $1.0\,\mathrm m$, et $4.5\,\mathrm{N/C}$ à $2.0\,\mathrm m$. Chaque fois que la distance double, le champ devient un quart.

::grafico{f="17.98/x^2" punti="0.5,71.92,pieno,A;1,17.98,pieno,B;2,4.495,pieno,C" xmin=0 xmax=3 ymin=0 ymax=100 nomi="r,E (N/C)" titolo="Ampleur du champ d’une source $2.0\,\mathrm{nC}$ point. La distance $r$ est en mètres."}
:::

:::attenzione
Le champ à un moment donné ne dépend pas de la charge d’essai. Lorsque $E=300\,\mathrm{N/C}$, une charge $q_0=1.0\,\mathrm{nC}$ fait l’expérience de $0.30\,\mathrm{\mu N}$ et une charge $q_0=2.0\,\mathrm{nC}$ fait l’expérience de $0.60\,\mathrm{\mu N}$, mais dans les deux cas $\dfrac{F}{q_0}=300\,\mathrm{N/C}$. De plus, une charge plus importante n’a pas une force plus grande : avec $q_1=1.0\,\mathrm{nC}$ et $q_2=4.0\,\mathrm{nC}$ à $10\,\mathrm{cm}$, la force a une norme $3.60\,\mathrm{\mu N}$ sur les deux. Le champ de $q_2$ à la position de $q_1$ est $3596\,\mathrm{N/C}$, celui de $q_1$ à la position de $q_2$ est $899\,\mathrm{N/C}$, et les deux produits $q_1\cdot3596$ et $q_2\cdot899$ coïncident.
:::

## Superposition des champs électriques

:::teorema{#sovrapposizione titolo="Addition vectorielle"}
Le champ produit par plusieurs sources est la somme vectorielle des champs que chacun produirait seul au point :
$$
\vec E_{\mathrm{tot}}=\vec E_1+\vec E_2+\cdots.
$$
Sur une droite, choisissez une direction positive et ajoutez les composants signés. Dans un plan, ajouter séparément les éléments horizontaux et verticaux. Si $E_x$ et $E_y$ sont les composantes de la somme, sa norme est $\sqrt{E_x^2+E_y^2}$. Les signes des composantes déterminent le quadrant du vecteur.

Au milieu de deux sources positives égales, les deux flèches pointent dans des directions opposées et les champs s’annulent. Au milieu d’une paire avec des signes opposés, les deux contributions pointent de la source positive vers la négative. Ils ajoutent donc même lorsque les grandeurs de la source sont égales.
:::

:::esempio{titolo="Deux contributions perpendiculaires"}
Une charge $Q_1=+3.0\,\mathrm{nC}$ est $30\,\mathrm{cm}$ à gauche de $P$. Une charge $Q_2=-4.0\,\mathrm{nC}$ est $30\,\mathrm{cm}$ au-dessus de $P$. Choisir des axes vers la droite et vers le haut et environ $k_e$ comme $9.0\cdot10^9\,\mathrm{N\,m^2/C^2}$. À $P$, le premier champ pointe *loin* de $Q_1$, à droite. Le deuxième point vers $Q_2$, vers le haut. Ainsi
$$
\begin{aligned}
E_x&=\frac{9.0\cdot10^9\cdot3.0\cdot10^{-9}}{0.30^2}\,\mathrm{N/C}=300\,\mathrm{N/C},\\
E_y&=\frac{9.0\cdot10^9\cdot4.0\cdot10^{-9}}{0.30^2}\,\mathrm{N/C}=400\,\mathrm{N/C},\\
E_{\mathrm{tot}}&=\sqrt{300^2+400^2}\,\mathrm{N/C}=500\,\mathrm{N/C}.
\end{aligned}
$$
Le champ est dans le premier quadrant et fait un angle $\arctan(\dfrac{400}{300})\simeq53^\circ$ avec l’axe horizontal.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,+3 nC;0,3,pieno,−4 nC;0,0,pieno" etichette="-0.48,-0.20,P" vettori="0,0,1.2,0,E1;0,0,0,1.6,E2;0,0,1.2,1.6,E" segmenti="1.2,0,1.2,1.6;0,1.6,1.2,1.6" xmin=-4.5 xmax=3.5 ymin=-1 ymax=4.0 titolo="Les deux contributions perpendiculaires et leurs résultats à P"}
:::

::::teorema{#asse-coppia titolo="Champ sur l’axe d’une paire de charges égales"}
Deux charges égales $Q$ sont aux points $(-a,0)$ et $(a,0)$. Au point $(0,y)$ avec $y>0$, le champ total est parallèle à l’axe $y$, les points vers le haut si $Q>0$ et vers le bas si $Q<0$, et a une norme
$$
E=\frac{2k_e|Q|\,y}{\left(y^2+a^2\right)^{\frac{3}{2}}}.
$$
Pour $y\gg a$, la norme tend vers $\dfrac{2k_e|Q|}{y^2}$, c’est-à-dire au champ d’une charge unique $2Q$ placée à l’origine. La formule donne le champ à chaque point de l’axe en un seul calcul, sans résoudre les deux contributions à chaque fois.

:::dimostrazione
Le point $P=(0,y)$ est à la distance $r=\sqrt{y^2+a^2}$ de chaque charge, de sorte que les deux contributions ont la même norme $E_1=\dfrac{k_e|Q|}{r^2}$. Pour la somme vectorielle, nous ajoutons les composantes. Le champ de chaque charge fait avec l’axe $y$ un angle $\alpha$ tel que $\sin\alpha=\dfrac{a}{r}$ et $\cos\alpha=\dfrac{y}{r}$. Les composantes horizontales, de norme $E_1\sin\alpha$, ont des directions opposées et s’annulent. Les composantes verticaux, de norme $E_1\cos\alpha$, ont la même direction et s’ajoutent. Le champ total est donc
$$
E=2E_1\cos\alpha=2\frac{k_e|Q|}{r^2}\cdot\frac{y}{r}=\frac{2k_e|Q|\,y}{r^3},
$$
qui avec $r=\left(y^2+a^2\right)^{\frac{1}{2}}$ est la formule indiquée. Pour $y\gg a$ nous avons $r\simeq y$, donc $E\simeq\dfrac{2k_e|Q|}{y^2}$.
:::
::::

:::esempio{titolo="Champ sur l’axe à deux distances"}
Avec $Q=2.0\,\mathrm{nC}$ et $a=0.20\,\mathrm m$, au point $y=0.15\,\mathrm m$, la distance par rapport aux charges est $r=\sqrt{0.15^2+0.20^2}\,\mathrm m=0.25\,\mathrm m$ et
$$
E=\frac{2(8.99\cdot10^9)(2.0\cdot10^{-9})(0.15)}{(0.25)^3}\,\mathrm{N/C}\simeq345\,\mathrm{N/C}.
$$
À $y=3.0\,\mathrm m$ la formule exacte donne $3.97\,\mathrm{N/C}$ et l’approximativement $\dfrac{2k_eQ}{y^2}$ donne $4.00\,\mathrm{N/C}$, une différence d’environ $0.7\%$.

::grafico{assi=0 uguale=1 punti="-2,0,pieno,+Q;2,0,pieno,+Q;0,1.5,pieno" etichette="-0.35,1.15,P;-1.25,0.45,r;-0.3,0.6,y;-1,-0.4,a" segmenti="-2,0,0,1.5;2,0,0,1.5;0,0,0,1.5" vettori="0,1.5,1.2,2.4,E1;0,1.5,-1.2,2.4,E2;0,1.5,0,3.3,E" xmin=-3.2 xmax=3.2 ymin=-1 ymax=3.8 titolo="Avec $a=0.20\,\mathrm m$ et $y=0.15\,\mathrm m$, les composantes horizontaux de $\vec E_1$ et $\vec E_2$ s’annulent et les composantes verticales restent."}
:::

## Lignes de champ et dipôles électriques

:::definizione{#linee titolo="Représentation du champ et moment dipolaire"}
Les **lignes de champ** sont tangentes en tout point au vecteur champ électrique et orientées dans le sens de la force exercée sur une charge positive. En électrostatique, elles partent des charges positives ou de l’infini et aboutissent aux charges négatives ou à l’infini. Elles ne peuvent pas se croiser en un point où le champ est défini et non nul, car il n’y possède qu’une direction.

Un **dipôle électrique** est composé de charges $+q$ et $-q$ séparées par la distance $d$. Le moment dipolaire $\vec p$ pointe de la charge négative à la charge positive et a une norme $p=qd$. Dans un champ extérieur uniforme, les forces $+q\vec E$ et $-q\vec E$ sont nulles. Ils agissent à différents points et peuvent produire une rotation. Si $\theta$ est l’angle entre $\vec p$ et $\vec E$, la norme du couple est $M=pE\sin\theta$.

Pour $q=1.0\,\mathrm{nC}$, $d=2.0\,\mathrm{cm}$ et $E=1000\,\mathrm{N/C}$, le couple maximal est $2.0\cdot10^{-8}\,\mathrm{N\,m}$. Il est atteint à $90^\circ$, lorsque le bras moment du couple de force est $d$. En parallèle et en antiparallèle, les droites d’action coïncident et le couple est nul. L’orientation parallèle est stable car une petite rotation produit un couple opposé à la rotation.
:::

:::esempio{titolo="Lignes de champ de deux charges opposées"}
Les droites laissent la charge positive et se terminent sur la négative. Sur le segment qui rejoint les charges, la droite est droite, les autres courbes. Le champ est plus fort là où les droites sont plus proches, c’est-à-dire près des charges. Aux points équidistants des deux charges, le champ est parallèle au segment qui les rejoint et aux points de la charge positive à la charge négative, car les composants perpendiculaires au segment ont des directions opposées et s’annulent, tandis que les composants parallèles ont la même direction.

::grafico{assi=0 uguale=1 linee="-0.91,0.05 -0.74,0.15 -0.56,0.24 -0.38,0.32 -0.18,0.37 0.01,0.39 0.21,0.36 0.40,0.31 0.59,0.23 0.77,0.13 0.94,0.04 0.94,0.04;-0.95,0.09 -0.85,0.26 -0.74,0.42 -0.61,0.58 -0.46,0.71 -0.29,0.82 -0.10,0.88 0.10,0.88 0.29,0.82 0.46,0.72 0.61,0.58 0.73,0.43 0.85,0.26 0.95,0.09 0.97,0.06;-1.00,0.10 -1.00,0.30 -0.99,0.50 -0.96,0.70 -0.92,0.89 -0.85,1.08 -0.76,1.26 -0.64,1.42 -0.50,1.56 -0.33,1.66 -0.14,1.72 0.06,1.73 0.26,1.69 0.44,1.60 0.59,1.48 0.72,1.33 0.82,1.15 0.89,0.97 0.95,0.78 0.98,0.58 0.99,0.38 1.00,0.18 1.00,0.10;-1.05,0.09 -1.15,0.26 -1.24,0.44 -1.33,0.62 -1.40,0.80 -1.47,0.99 -1.53,1.18 -1.57,1.38 -1.60,1.58 -1.62,1.78 -1.62,1.98 -1.61,2.18 -1.58,2.37 -1.53,2.57 -1.47,2.76 -1.41,2.90;-1.09,0.05 -1.26,0.15 -1.43,0.25 -1.60,0.36 -1.77,0.47 -1.93,0.58 -2.09,0.70 -2.25,0.82 -2.41,0.95 -2.56,1.08 -2.71,1.21 -2.86,1.34 -3.00,1.48 -3.15,1.62 -3.28,1.77 -3.42,1.92 -3.55,2.07 -3.68,2.22 -3.80,2.38 -3.92,2.54 -4.04,2.70 -4.15,2.86 -4.20,2.93;-1.10,0.01 -1.30,0.04 -1.49,0.07 -1.69,0.10 -1.89,0.13 -2.09,0.16 -2.29,0.20 -2.48,0.23 -2.68,0.27 -2.88,0.30 -3.07,0.34 -3.27,0.38 -3.46,0.42 -3.66,0.46 -3.86,0.50 -4.05,0.54 -4.21,0.58;-0.91,-0.05 -0.74,-0.15 -0.56,-0.24 -0.38,-0.32 -0.18,-0.37 0.01,-0.39 0.21,-0.36 0.40,-0.31 0.59,-0.23 0.77,-0.13 0.94,-0.04 0.94,-0.04;-0.95,-0.09 -0.85,-0.26 -0.74,-0.42 -0.61,-0.58 -0.46,-0.71 -0.29,-0.82 -0.10,-0.88 0.10,-0.88 0.29,-0.82 0.46,-0.72 0.61,-0.58 0.73,-0.43 0.85,-0.26 0.95,-0.09 0.97,-0.06;-1.00,-0.10 -1.00,-0.30 -0.99,-0.50 -0.96,-0.70 -0.92,-0.89 -0.85,-1.08 -0.76,-1.26 -0.64,-1.42 -0.50,-1.56 -0.33,-1.66 -0.14,-1.72 0.06,-1.73 0.26,-1.69 0.44,-1.60 0.59,-1.48 0.72,-1.33 0.82,-1.15 0.89,-0.97 0.95,-0.78 0.98,-0.58 0.99,-0.38 1.00,-0.18 1.00,-0.10;-1.05,-0.09 -1.15,-0.26 -1.24,-0.44 -1.33,-0.62 -1.40,-0.80 -1.47,-0.99 -1.53,-1.18 -1.57,-1.38 -1.60,-1.58 -1.62,-1.78 -1.62,-1.98 -1.61,-2.18 -1.58,-2.37 -1.53,-2.57 -1.47,-2.76 -1.41,-2.90;-1.09,-0.05 -1.26,-0.15 -1.43,-0.25 -1.60,-0.36 -1.77,-0.47 -1.93,-0.58 -2.09,-0.70 -2.25,-0.82 -2.41,-0.95 -2.56,-1.08 -2.71,-1.21 -2.86,-1.34 -3.00,-1.48 -3.15,-1.62 -3.28,-1.77 -3.42,-1.92 -3.55,-2.07 -3.68,-2.22 -3.80,-2.38 -3.92,-2.54 -4.04,-2.70 -4.15,-2.86 -4.20,-2.93;-1.10,-0.01 -1.30,-0.04 -1.49,-0.07 -1.69,-0.10 -1.89,-0.13 -2.09,-0.16 -2.29,-0.20 -2.48,-0.23 -2.68,-0.27 -2.88,-0.30 -3.07,-0.34 -3.27,-0.38 -3.46,-0.42 -3.66,-0.46 -3.86,-0.50 -4.05,-0.54 -4.21,-0.58;-0.9,0 0.9,0" vettori="-0.14,0.39,0.16,0.38;-0.13,0.89,0.17,0.88;-0.13,1.74,0.17,1.73;-1.56,1.31,-1.61,1.61;-2.72,1.21,-2.94,1.42;-2.53,0.24,-2.83,0.29;-0.14,-0.39,0.16,-0.38;-0.13,-0.89,0.17,-0.88;-0.13,-1.74,0.17,-1.73;-1.56,-1.31,-1.61,-1.61;-2.72,-1.21,-2.94,-1.42;-2.53,-0.24,-2.83,-0.29;-0.15,0,0.15,0" unicolore=1 punti="-1,0,pieno,+q;1,0,pieno,−q" xmin=-4.4 xmax=2.6 ymin=-3 ymax=3 titolo="Quelques lignes de champ d’une paire de charges égales et opposées. La direction est celle de la force sur une charge d’essai positive."}
:::

:::richiamo{titolo="Force exercée sur une charge dans un champ électrique"}
À un moment où le champ est $\vec E$, une charge $q$ subit la force $\vec F=q\vec E$.
:::

:::richiamo{titolo="Moment d’une force"}
Une force de norme $F$ dont la ligne d’action est à la distance $b$ d’un point $O$ a, en ce qui concerne $O$, un moment de norme $Fb$.
:::

::::teorema{#momento-dipolo titolo="Moment des forces exercées sur un dipôle"}
Un dipôle de moment $\vec p$ est dans un champ électrique uniforme $\vec E$ et $\theta$ est l’angle entre $\vec p$ et $\vec E$. La force totale sur le dipôle est zéro et la norme du moment des forces autour du centre du dipôle est
$$
M=pE\sin\theta.
$$
Le couple tend à tourner le dipôle jusqu’à ce qu’il soit aligné sur $\vec E$. La formule donne la valeur du couple dans chaque orientation et identifie les positions d’équilibre, $\theta=0$ et $\theta=180^\circ$, où $M=0$.

:::dimostrazione
La force $q\vec E$ agit sur les charges $+q$ et $-q\vec E$ agit sur les charges $-q$. Leur somme est zéro. Comme la force totale est zéro, le moment total est le même à n’importe quel point, et il est calculé à propos du centre $O$ du dipôle. Les deux charges sont à la distance $\dfrac{d}{2}$ de $O$ et la ligne d’action de chaque force est parallèle à $\vec E$, donc elle fait avec le segment reliant $O$ à la charge un angle $\theta$ ou $180^\circ-\theta$. Le bras moment de chaque force est donc $b=\dfrac{d}{2}\sin\theta$. Chacune des deux forces a une norme $qE$, donc chaque moment a une norme $qE\cdot\dfrac{d}{2}\sin\theta$. Les deux moments ont le même sens de rotation, car les forces sont opposées et appliquées aux points opposés par rapport à $O$. Le moment total a donc une ampleur
$$
M=2\cdot qE\frac{d}{2}\sin\theta=qd\,E\sin\theta=pE\sin\theta.
$$
:::
::::

:::esempio{titolo="Dipôle moléculaire dans un champ"}
Une molécule polaire a un moment dipolaire $p=6.2\cdot10^{-30}\,\mathrm{C\,m}$ et est dans un champ uniforme $E=1.0\cdot10^5\,\mathrm{N/C}$. Le moment maximum, à $90^\circ$, est $pE=6.2\cdot10^{-25}\,\mathrm{N\,m}$. Au $\theta=30^\circ$ le moment est la moitié, parce que $\sin30^\circ=\dfrac{1}{2}$, c’est-à-dire $3.1\cdot10^{-25}\,\mathrm{N\,m}$. Pour $\theta=0$ et pour $\theta=180^\circ$, le moment est zéro.

::grafico{assi=0 uguale=1 linee="-0.964,-1.149 0.964,1.149" segmenti="0,0,0,1.149;0,0,2,0" punti="0.964,1.149,pieno,+q;-0.964,-1.149,pieno,−q;0,0,pieno" vettori="0.964,1.149,2.8,1.149,qE;-0.964,-1.149,-2.8,-1.149,−qE;-3,2.5,-1.5,2.5,E" etichette="0.2,0.55,b;1.0,0.3,θ" xmin=-3.4 xmax=3.4 ymin=-1.9 ymax=3 titolo="Les droites d’action des deux forces sont à la distance $b=\dfrac{d}{2}\sin\theta$ du centre $O$ du dipôle."}
:::

## Mouvement dans un champ uniforme

:::teorema{#moto-campo titolo="Accélération dans un champ électrique"}
Si le champ est uniforme et que d’autres forces sont négligeables, la force électrique est constante. Une particule de masse $m$ et charge $q$ a donc une accélération
$$
\vec a=\frac qm\vec E.
$$
Le signe de la charge détermine si l’accélération pointe le long du champ ou en face. Une particule libérée du repos commence à se déplacer dans le sens de l’accélération. Sa vitesse initiale peut être opposée à ce vecteur, auquel cas la particule ralentit jusqu’à un arrêt avant de revenir, si elle reste dans le champ assez longtemps.
:::

:::esempio{titolo="Entrée perpendiculaire au champ"}
Prendre $x$ horizontalement et $y$ le long du champ. Une particule commence à l’origine avec une vitesse horizontale $v_0>0$. Comme $a_x=0$, le mouvement le long de $x$ est uniforme. Comme $a_y=qE/m$ et $v_y(0)=0$, le mouvement le long de $y$ est constamment accéléré :
$$
x=v_0t,
\qquad y=\frac{qE}{2m}t^2
=\frac{qE}{2mv_0^2}x^2.
$$
Le chemin est parabolique. Pour une charge négative, $y<0$ à $t>0$. Le résultat s’applique alors que la particule se trouve dans la région du champ uniforme et que ses vitesses restent faibles par rapport à la vitesse de la lumière.
:::

:::esempio{titolo="Proton au repos dans un champ uniforme"}
Un proton commence par se reposer dans un champ uniforme $E=1.0\cdot10^3\,\mathrm{N/C}$. L’accélération pointe le long du champ et égale
$$
a=\frac{eE}{m_p}=\frac{(1.60\cdot10^{-19})(1.0\cdot10^3)}{1.67\cdot10^{-27}}\,\mathrm{m/s^2}\simeq9.58\cdot10^{10}\,\mathrm{m/s^2}.
$$
Après $t=1.0\,\mathrm{\mu s}$, le mouvement avec accélération constante donne $v=at\simeq9.58\cdot10^4\,\mathrm{m/s}$ et $s=\dfrac{1}{2}at^2\simeq4.79\cdot10^{-2}\,\mathrm m$. Un électron dans le même champ a une accélération environ $1.8\cdot10^3$ fois plus grande, parce que sa masse est plus petite par ce rapport, et dans la direction opposée.
:::

:::esempio{titolo="Quand le poids peut être négligé"}
Sur un électron de $E=100\,\mathrm{N/C}$, la force électrique est $eE=1.6\cdot10^{-17}\,\mathrm N$ et le poids est $m_eg=8.9\cdot10^{-30}\,\mathrm N$, avec $g=9.8\,\mathrm{m/s^2}$. Le rapport est d’environ $1.8\cdot10^{12}$, donc le poids est négligeable. Pour une petite boule de masse $1.0\,\mathrm g$ avec charge $10\,\mathrm{nC}$ en $E=500\,\mathrm{N/C}$, nous avons $qE=5.0\cdot10^{-6}\,\mathrm N$ contre un poids de $9.8\cdot10^{-3}\,\mathrm N$. Dans ce cas, le poids prévaut et ne peut être négligé.
:::

:::attenzione
Les lignes de champ ne sont pas des trajectoires. La force sur une charge est tangente à la ligne de champ, mais la vitesse en général ne l’est pas. Un électron lancé horizontalement dans un champ vertical uniforme suit une parabole, alors que les lignes de champ sont des lignes droites verticales.
:::

::::teorema{#deflessione titolo="Déviation dans un champ uniforme"}
Une particule de charge $q$ et une masse $m$ entrent avec la vitesse $v_0$ perpendiculairement à un champ uniforme $E$ dans une région de longueur $L$, mesurée le long de la direction de $v_0$. Si d’autres forces sont négligeables, à la sortie, le déplacement transversal est de $y_L=\dfrac{qEL^2}{2mv_0^2}$ et l’angle $\theta$ entre les vitesses finales et initiales satisfait à $\tan\theta=\dfrac{qEL}{mv_0^2}$. Après la sortie, la particule se déplace en ligne droite, et l’extension arrière de cette droite correspond à la direction initiale au point médian de la région, à la distance $\dfrac{L}{2}$ de l’entrée. Si $v_0$ est connu, la mesure de $y_L$ donne le rapport $\dfrac{q}{m}$ de la particule.

:::dimostrazione
La force est perpendiculaire à $\vec v_0$, de sorte que la composante de la vitesse le long de la direction initiale reste $v_0$ et que le temps de croisement est $t_L=\dfrac{L}{v_0}$. Dans la direction du champ, l’accélération est $a=\dfrac{qE}{m}$ et la vitesse initiale est nulle. Par conséquent
$$
y_L=\frac{1}{2}at_L^2=\frac{qEL^2}{2mv_0^2},
\qquad
v_y=at_L=\frac{qEL}{mv_0}.
$$
L’angle de sortie satisfait $\tan\theta=\dfrac{v_y}{v_0}=\dfrac{qEL}{mv_0^2}$. La comparaison des deux formules donne $\tan\theta=\dfrac{2y_L}{L}$. En dehors de la région, la force est nulle, de sorte que la vitesse reste constante et que le mouvement est rectiligne avec la pente $\tan\theta$. En suivant la droite en arrière du point de sortie, la hauteur $y_L$ disparaît après une distance horizontale $\dfrac{y_L}{\tan\theta}=\dfrac{L}{2}$.
:::
::::

:::esempio{titolo="Déviation d’un électron"}
Un électron avec $v_0=3.0\cdot10^6\,\mathrm{m/s}$ croise une région de longueur $L=2.0\,\mathrm{cm}$ avec un champ uniforme $E=2.0\cdot10^3\,\mathrm{N/C}$ perpendiculairement à $\vec v_0$. Le déplacement transversal à la sortie est
$$
y_L=\frac{(1.60\cdot10^{-19})(2.0\cdot10^3)(0.020)^2}{2(9.11\cdot10^{-31})(3.0\cdot10^6)^2}\,\mathrm m\simeq7.8\cdot10^{-3}\,\mathrm m
$$
et $\tan\theta=\dfrac{2y_L}{L}\simeq0.78$, c’est-à-dire $\theta\simeq38^\circ$. Si le champ pointe vers le bas, la force sur les points de l’électron vers le haut et l’électron se détourne vers le haut. L’extension arrière de la trajectoire droite correspond à la direction initiale à $1.0\,\mathrm{cm}$ depuis l’entrée.

::grafico{f="x<=20?0.019515*x^2:7.806+0.7806*(x-20)" linee="0,14 20,14;0,-6 20,-6" segmenti="10,0,20,7.806" etichette="9,15.5,plaque +;9,-8,Plaque −" xmin=0 xmax=35 ymin=-10 ymax=20 nomi="x,y (mm)" titolo="Trajectoire de l’électron : parabole entre les plaques et droite droite après la sortie. La droite en tirets étend la droite droite à l’axe $x$, à $x=10\,\mathrm{mm}$."}
:::

## Équilibre et choix du point

:::osservazione{#equilibrio titolo="Champ nul et force nulle"}
Une charge d’essai non nulle subit une force électrique nulle lorsque le champ total disparaît. Pour que deux sources ponctuelles s’annulent, leurs contributions doivent être dans la même direction et dans des sens opposés. Loin de la ligne à travers les sources, les deux vecteurs radiaux ne sont pas collinéaires. Sur cette droite, trouvez les régions où les champs sont opposés et n’assimilez les normes que dans ces régions.

Pour les charges positives $Q$ et $4Q$ séparées par $d$, le point d’annulation se situe entre les sources. Si $x$ est la distance de $Q$ avec $0<x<d$, alors
$$
\frac{k_eQ}{x^2}=\frac{4k_eQ}{(d-x)^2}
\quad\Longrightarrow\quad d-x=2x
\quad\Longrightarrow\quad x=\frac d3.
$$
Prendre la racine carrée positive parce que $x$ et $d-x$ sont des distances positives. Le point est plus proche de $Q$, qui nécessite une distance plus courte pour correspondre à la contribution de la source plus forte.
:::

:::esempio{titolo="Annulation du champ à l’extérieur du segment reliant deux charges de signes opposés"}
Placez $+Q$ à l’origine et $-4Q$ à la coordonnée $d>0$. Entre les sources, les deux champs pointent vers la droite. À droite de la deuxième source, la contribution de $-4Q$ est plus importante parce que cette source a une plus grande ampleur et est plus proche. Cela laisse la région à gauche de $+Q$. Soit $s>0$ soit la distance de $+Q$. La contribution de $+Q$ points à gauche et la contribution de $-4Q$ points à droite. L’équation des normes donne
$$
\frac{Q}{s^2}=\frac{4Q}{(d+s)^2}
\quad\Longrightarrow\quad d+s=2s
\quad\Longrightarrow\quad s=d.
$$
Le point a la coordination $-d$. Si les deux sources avaient des signes identiques et opposés, les contributions extérieures ne pouvaient correspondre qu’à des distances égales des sources. Sur la droite qui se produit seulement au point médian, où les deux champs pointent dans la même direction. Dans ce cas, il n’y a pas de point d’annulation à une distance finie.
:::

::::teorema{#annullamento-generale titolo="Point où le champ de deux charges s’annule"}
Soient $Q_1$ et $Q_2$ soient deux charges point séparées par $d$. Le champ total ne disparaît pas de la droite qui les rejoint. Sur la droite :
- Si $Q_1$ et $Q_2$ ont le même signe, le champ disparaît en un seul point, à l’intérieur du segment, à la distance $x=\dfrac{d\sqrt{|Q_1|}}{\sqrt{|Q_1|}+\sqrt{|Q_2|}}$ de $Q_1$ ;
- s’ils ont des signes opposés et $|Q_1|<|Q_2|$, le champ disparaît en un seul point, à l’extérieur du segment du côté de $Q_1$, à la distance $s=\dfrac{d\sqrt{|Q_1|}}{\sqrt{|Q_2|}-\sqrt{|Q_1|}}$ de $Q_1$ ;
- s’ils ont des signes opposés et $|Q_1|=|Q_2|$, le champ disparaît à aucun point à distance finie.

La formule donne la position directement, sans établir l’égalité des normes à chaque fois.

:::dimostrazione
Hors droite, les deux champs ne sont pas parallèles, donc leur somme n’est pas zéro. En droite, nous distinguons les cas.

Des charges du même signe. En dehors du segment, les deux champs ont la même direction et ne s’annulent pas. À l’intérieur, ils ont des directions opposées, et si $x$ est la distance de $Q_1$, l’annulation nécessite des grandeurs égales
$$
\frac{k_e|Q_1|}{x^2}=\frac{k_e|Q_2|}{(d-x)^2}.
$$
Les distances $x$ et $d-x$ sont positives, donc prendre la racine carrée donne $\dfrac{\sqrt{|Q_1|}}{x}=\dfrac{\sqrt{|Q_2|}}{d-x}$. D’où $\sqrt{|Q_1|}\,(d-x)=\sqrt{|Q_2|}\,x$ et
$$
x=\frac{d\sqrt{|Q_1|}}{\sqrt{|Q_1|}+\sqrt{|Q_2|}}.
$$
L’équation a une solution unique, donc le point est unique.

Des charges de signe opposé. Entre les charges, les deux champs ont la même direction et ne s’annulent pas. Du côté de la charge de plus grande norme $Q_2$, chaque point est plus proche de $Q_2$ que de $Q_1$, donc le champ de $Q_2$ prévaut. Le côté de $Q_1$ reste. Si $s$ est la distance de $Q_1$, la distance de $Q_2$ est $s+d$ et l’équation des grandeurs donne $\dfrac{\sqrt{|Q_1|}}{s}=\dfrac{\sqrt{|Q_2|}}{s+d}$. D’où $\sqrt{|Q_1|}\,(s+d)=\sqrt{|Q_2|}\,s$ et
$$
s=\frac{d\sqrt{|Q_1|}}{\sqrt{|Q_2|}-\sqrt{|Q_1|}}.
$$
Le résultat est positif si et seulement si $|Q_2|>|Q_1|$. Pour $|Q_1|=|Q_2|$, l’équation devient $d=0$, ce qui est impossible.
:::
::::

:::esempio{titolo="Position du point où le champ s’annule"}
Pour $Q_1=+2.0\,\mathrm{nC}$ et $Q_2=+18\,\mathrm{nC}$ à $d=0.40\,\mathrm m$, nous avons $\sqrt{|Q_1|}:\sqrt{|Q_2|}=1:3$, donc $x=\dfrac{d}{1+3}=0.10\,\mathrm m$. À ce moment $\dfrac{2.0}{(0.10)^2}=\dfrac{18}{(0.30)^2}=200\,\mathrm{nC/m^2}$, les deux champs ont la même norme $1.8\cdot10^3\,\mathrm{N/C}$. Avec $Q_2=-18\,\mathrm{nC}$ le point est à l’extérieur, sur le côté de $Q_1$, à $s=\dfrac{d}{3-1}=0.20\,\mathrm m$ de $Q_1$ et $0.60\,\mathrm m$ de $Q_2$. Ici aussi $\dfrac{2.0}{(0.20)^2}=\dfrac{18}{(0.60)^2}=50\,\mathrm{nC/m^2}$.

::grafico{f="1/x^2-9/(1-x)^2" punti="0.25,0,pieno,P" xmin=0 xmax=1 ymin=-30 ymax=30 nomi="x/d,E" titolo="Composante $E_x$ entre deux charges positives avec $Q_2=9Q_1$, en unités de $\dfrac{k_eQ_1}{d^2}$, avec $x$ mesuré à partir de $Q_1$. Il disparaît à $x=\dfrac{d}{4}$."}
:::

:::attenzione
Une charge d’essai au point où le champ est zéro est en équilibre, mais pas toujours stable. Pour deux charges positives égales $Q=1.0\,\mathrm{nC}$ à $0.20\,\mathrm m$ séparées et une charge d’essai $q_0=+1.0\,\mathrm{nC}$ au point médian, un déplacement de $y=1.0\,\mathrm{cm}$ perpendiculaire à la droite des sources produit la force $\dfrac{2k_eQq_0y}{\left(y^2+a^2\right)^{\frac{3}{2}}}\simeq1.8\cdot10^{-7}\,\mathrm N$, avec $a=0.10\,\mathrm m$, pointant vers l’extérieur. La charge d’essai s’éloigne du point médian. Pour un déplacement le long de la droite des sources, la force pointe plutôt vers le point médian.
:::
