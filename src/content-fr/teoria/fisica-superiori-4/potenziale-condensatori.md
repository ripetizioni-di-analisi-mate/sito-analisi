---
titolo: "Potentiel électrique et condensateurs"
sommario: "Relier le travail de la force électrique à l’énergie potentielle et à la tension. Repérer les surfaces équipotentielles, calculer une capacité et établir le bilan énergétique d’un condensateur."
---

## Énergie potentielle et travail

:::definizione{#energia-potenziale titolo="Énergie potentielle électrique de deux charges"}
La force électrostatique est conservative. Son travail entre deux points dépend donc uniquement des positions initiale et finale. Pour deux charges ponctuelles $Q$ et $q$ dans le vide, si l’on choisit une énergie nulle à distance infinie, l’énergie potentielle vaut
$$
U=k_e\frac{Qq}{r}.
$$
Ici $r$ est la séparation et $k_e\simeq8.99\cdot10^9\,\mathrm{N\,m^2/C^2}$. Le produit $Qq$ comprend les deux signes. Ainsi, les charges similaires ont $U>0$, tandis que les charges opposées ont $U<0$. Avec $Q=+2.0\,\mathrm{nC}$, $q=-1.0\,\mathrm{nC}$ et $r=0.10\,\mathrm{m}$, le résultat est $U\simeq-1.80\cdot10^{-7}\,\mathrm{J}$.

Le **Travaux effectués par la force électrique** est $W_{A\to B}=U_A-U_B=-\Delta U$. Si seule la force électrique agit, l’énergie mécanique $K+U$ est conservée, donc toute diminution de $U$ accompagne une augmentation égale de $K$. Si un agent externe déplace la charge lentement, avec un changement négligeable de l’énergie cinétique, le travail externe est $W_{\mathrm{est}}=\Delta U$. La séparation des deux charges dans l’exemple nécessite de porter $U$ d’une valeur négative à zéro, de sorte que l’agent externe doit fournir de l’énergie.
:::

:::esempio{titolo="Énergie de trois charges"}
Trois charges $+2.0\,\mathrm{nC}$, $-2.0\,\mathrm{nC}$ et $+2.0\,\mathrm{nC}$ occupent les sommets d’un triangle équilatéral de côté $0.10\,\mathrm m$. L’énergie du système est la somme des énergies des trois paires, toutes à distance $r=0.10\,\mathrm m$ :
$$
U=k_e\frac{q^2}{r}\,(-1+1-1)\simeq-3.60\cdot10^{-7}\,\mathrm J.
$$
Cette valeur est le travail d’un agent externe pour amener les trois charges lentement de l’infini aux sommets. Il est négatif parce que les deux paires de signe opposé pèsent plus que la paire de signe similaire.
:::

:::esempio{titolo="Énergie en fonction de la distance"}
Avec $k_e\simeq9\cdot10^9\,\mathrm{N\,m^2/C^2}$, deux charges de norme $4\,\mathrm{nC}$ et $2\,\mathrm{nC}$ ont $|U|=\dfrac{k_e|Qq|}{r}=\dfrac{72\,\mathrm{nJ\,m}}{r}$, c’est-à-dire $720\,\mathrm{nJ}$ à $10\,\mathrm{cm}$. Pour $Qq>0$ (charges similaires), $U$ est positif et diminue vers zéro à mesure que $r$ grandit. Pour $Qq<0$ (charges opposées), $U$ est négatif et augmente vers zéro.

::grafico{f="7200/x;-7200/x" xmin=0 xmax=60 ymin=-1000 ymax=1000 punti="10,720,pieno,A;10,-720,pieno,B" nomi="r,U" legenda="Qq>0;Qq<0" titolo="Distance en centimètres et énergie en nanojoules. Les points A et B sont à $r=10\,\mathrm{cm}$."}
:::

:::attenzione
Le signe de $U$ ne coïncide pas avec le signe de l’ouvrage électrique. Deux charges $+4\,\mathrm{nC}$ et $-2\,\mathrm{nC}$ s’approchent entre $0.20\,\mathrm m$ et $0.10\,\mathrm m$. L’énergie va de $-360\,\mathrm{nJ}$ à $-720\,\mathrm{nJ}$ et reste négative, tandis que le travail électrique $W=U_i-U_f=+360\,\mathrm{nJ}$ est positif, car la force attrayante a la même direction que le déplacement.
:::

## Potentiel et différence de potentiel

:::definizione{#potenziale titolo="Énergie potentielle par unité de charge"}
La **puissance électrique** $V$ en un point est l’énergie potentielle électrique par unité de charge d’essai, $V=\dfrac{U}{q}$, avec $q\ne0$. Pour une source ponctuelle $Q$ et un potentiel zéro à l’infini,
$$
V=k_e\frac{Q}{r}.
$$
Le potentiel dépend de la source et de la position. Lorsqu’une charge d’essai est introduite, son énergie potentielle est $U=qV$ et dépend également de son signal. À $0.10\,\mathrm{m}$ de $Q=+1.0\,\mathrm{nC}$, le potentiel est $89.9\,\mathrm{V}$. Au même moment, deux charges d’essai $+2.0\,\mathrm{nC}$ et $-2.0\,\mathrm{nC}$ ont des énergies opposées. Le potentiel est mesuré en volts, avec $1\,\mathrm{V}=1\,\mathrm{J/C}$, alors que $U$ est mesuré en joules.

Entre deux points définir $\Delta V=V_B-V_A$. Par conséquent
$$
\Delta U=q(V_B-V_A),\qquad W_{A\to B}=-q(V_B-V_A).
$$
Déplacement de la référence zéro ajoute le même nombre à $V_A$ et $V_B$. Ce nombre annule la différence, donc le travail est indépendant de la référence.
:::

:::esempio{titolo="Potentiel nul avec un champ non nul"}
Les potentiels dus à plusieurs sources **ajouter algébrique**, tandis que les champs ajoutent comme vecteurs. Les charges sont $+2.0\,\mathrm{nC}$ et $-2.0\,\mathrm{nC}$ à une distance de $0.20\,\mathrm m$. Le point médian $P$ est $0.10\,\mathrm m$ de chaque. Chaque charge donne un champ de norme $k_e\dfrac{Q}{r^2}\simeq1.80\cdot10^3\,\mathrm{N/C}$ et les deux champs ont la même direction, donc $E_P\simeq3.60\cdot10^3\,\mathrm{N/C}$. Le potentiel est $k_e\dfrac{Q}{r}-k_e\dfrac{Q}{r}=0$, même si le champ n’est pas zéro. Une charge d’essai $+1.0\,\mathrm{nC}$ à $P$ a une force de $3.6\,\mathrm{\mu N}$ et n’a aucune énergie potentielle.

::grafico{assi=0 uguale=1 segmenti="1,2,5,2" vettori="3,2,4.4,2,E" punti="1,2,pieno,+Q;5,2,pieno,−Q;3,2,pieno,P" xmin=0 xmax=6 ymin=0.5 ymax=3.5 titolo="Au point médian $P$, le champ pointe vers la charge négative et le potentiel est nul."}
:::

:::esempio{titolo="Potentiel d’une seule source"}
Les courbes représentent deux cas distincts, avec la source $+1.0\,\mathrm{nC}$ ou $-1.0\,\mathrm{nC}$. À plus grandes distances, la norme du potentiel diminue à mesure que $\dfrac1r$ et le potentiel approche zéro des côtés opposés.

::grafico{f="899/x;-899/x" xmin=0 xmax=60 ymin=-130 ymax=130 punti="10,89.9,pieno,A;10,-89.9,pieno,B" nomi="r,V" legenda="Q=+1\,\mathrm{nC};Q=-1\,\mathrm{nC}" titolo="Distance en centimètres et potentiel en volts. Les points A et B sont à $r=10\,\mathrm{cm}$."}
:::

## Champ uniforme et équipotentielles

::::teorema{#campo-potenziale titolo="Différence de potentiel dans un champ uniforme"}
Soit $\vec E$ soit un champ uniforme de norme $E$. Si le déplacement de $A$ à $B$ fait un angle $\theta$ avec le champ, alors
$$
V_B-V_A=-E\,d\cos\theta,
$$
où $d$ est la norme du déplacement. Le potentiel diminue dans la direction du champ et reste constant lorsque le déplacement est perpendiculaire au champ.

:::dimostrazione
La force sur la charge d’essai est $q\vec E$. Son travail le long du déplacement $\vec d$ est $q\vec E\cdot\vec d=qEd\cos\theta$. L’équation à $-q(V_B-V_A)$ et la division par $q\ne0$ donne la formule. La projection du déplacement sur le champ est suffisante parce que la composante perpendiculaire donne un produit scalaire zéro.
:::
::::

:::osservazione{titolo="Déterminer le champ à partir des variations de potentiel"}
Pour un déplacement le long du champ, la formule donne $E=\dfrac{|\Delta V|}{d}$, de sorte que le champ est également mesuré en $\mathrm{V/m}$ et $1\,\mathrm{V/m}=1\,\mathrm{N/C}$, puisque $\dfrac{\mathrm V}{\mathrm m}=\dfrac{\mathrm J}{\mathrm C\,\mathrm m}=\dfrac{\mathrm N}{\mathrm C}$. Dans un champ uniforme, le potentiel est une fonction linéaire de la position le long du champ, avec la pente $-E$.
:::

:::esempio{titolo="Potentiel entre deux plaques en fonction de la position"}
Deux plaques sont séparées par $5.0\,\mathrm{cm}$ et ont des potentiels $100\,\mathrm V$ et $0\,\mathrm V$. Le champ est $E=\dfrac{100\,\mathrm V}{0.050\,\mathrm m}=2000\,\mathrm{V/m}$. A la distance $x$ de la première plaque, le potentiel est $V(x)=100\,\mathrm V-\left(20\,\mathrm{V/cm}\right)x$. En $x=3.0\,\mathrm{cm}$ nous avons $V=40\,\mathrm V$.

::grafico{f="100-20*x" xmin=0 xmax=5 ymin=0 ymax=120 punti="3,40,pieno,P" nomi="x,V" titolo="Distance de la première plaque en centimètres et potentiel en volts. La pente est $-20\,\mathrm{V/cm}=-2000\,\mathrm{V/m}$."}
:::

:::attenzione
Dans ce théorème, c’est la projection du déplacement sur la direction du champ qui intervient, et non la distance entre les points. Dans un champ de $600\,\mathrm{V/m}$, un déplacement de $3.0\,\mathrm{cm}$ le long du champ et $4.0\,\mathrm{cm}$ perpendiculairement à celui-ci laisse les deux points $5.0\,\mathrm{cm}$ séparés. La différence de potentiel est de $-600\cdot0.030\,\mathrm V=-18\,\mathrm V$. Utiliser le $5.0\,\mathrm{cm}$ donnerait $-30\,\mathrm V$.
:::

:::definizione{#equipotenziali titolo="Surfaces à potentiel constant"}
Une **surface équipotentielle** contient des points au même potentiel. Entre deux points de ce genre, la différence de potentiel est zéro, donc le travail électrique est zéro sur n’importe quel chemin. Lorsque le champ est non nul, il est perpendiculaire à la surface. Si elle avait une composante tangente, ella fonctionnerait même pendant un petit déplacement le long de la surface.

Pour une source ponctuelle, les équipotentielles sont des sphères concentriques. Entre deux plaques parallèles idéales, ils sont des plans parallèles aux plaques. Un conducteur en équilibre électrostatique est équipotentiel dans tout son matériau et sur sa surface parce que le champ intérieur du conducteur est nul. Le potentiel du conducteur peut avoir n’importe quelle valeur par rapport à la référence choisie.
:::

:::esempio{titolo="Équipotentielles d’une charge ponctuelle"}
Soit $Q=+1.0\,\mathrm{nC}$, avec $k_e\simeq9\cdot10^9\,\mathrm{N\,m^2/C^2}$. Les surfaces des $90$, $60$ et $30\,\mathrm V$ sont des sphères de rayon $10$, $15$ et $30\,\mathrm{cm}$, parce que $r=\dfrac{k_eQ}{V}$. Entre les surfaces successives, la différence de potentiel est la même, $30\,\mathrm V$, alors que les distances sont $5.0\,\mathrm{cm}$ et $15\,\mathrm{cm}$. Le champ moyen dans les deux couches est donc $\dfrac{30\,\mathrm V}{0.050\,\mathrm m}=600\,\mathrm{V/m}$ et $\dfrac{30\,\mathrm V}{0.15\,\mathrm m}=200\,\mathrm{V/m}$. Le champ est donc plus intense là où les équipotentielles sont les plus rapprochées.

::grafico{assi=0 uguale=1 curve="10*cos(t),10*sin(t),0,6.29;15*cos(t),15*sin(t),0,6.29;30*cos(t),30*sin(t),0,6.29" vettori="10,0,30,0,E" punti="0,0,pieno,+Q" etichette="0,11.5,90 V;0,16.5,60 V;0,31.5,30 V" xmin=-34 xmax=34 ymin=-34 ymax=34 titolo="Coupe des équipotentielles de $+1.0\,\mathrm{nC}$. Les longueurs sont en centimètres et le champ est radial, pointant vers l’extérieur."}
:::

:::esempio{titolo="Déplacement oblique entre les plaques"}
Deux plaques sont séparées par $4.0\,\mathrm{cm}$ et leurs potentiels sont $120\,\mathrm{V}$ et $0\,\mathrm{V}$. Loin des bords, $E=\dfrac{120\,\mathrm{V}}{0.040\,\mathrm{m}}=3000\,\mathrm{V/m}$. Un point situé à mi-chemin entre les plaques a $V=60\,\mathrm{V}$. Tous les points du même plan parallèles aux plaques ont ce potentiel. De $A$ à $B$ seulement le déplacement perpendiculaire aux plaques est important, égal à la moitié de la distance entre les plaques, donc $V_B-V_A=-60\,\mathrm V$ quel que soit le déplacement parallèle aux plaques.

::grafico{linee="1,1 1,5;3,1 3,5;5,1 5,5" vettori="1.25,2,2.75,2,E;3.25,2,4.75,2,E" punti="1,3.15,pieno,A;3,4.1,pieno,B" segmenti="1,3.15,3,4.1" etichette="1,5.35,120 V;3,5.35,60 V;5,5.35,0 V" xmin=0 xmax=6 ymin=0 ymax=6 assi=0 titolo="Le champ pointe vers la plaque à un potentiel inférieur. La droite en tirets indique le déplacement de A à B."}
:::

## Accélération par une tension

:::teorema{#accelerazione-tensione titolo="Énergie cinétique acquise"}
Si seule la force électrique agit, $K_f-K_i=q(V_i-V_f)$. Si la particule commence au repos,
$$
K_f=q(V_i-V_f)=\frac12mv^2.
$$
Pour gagner de l’énergie cinétique, une charge positive se déplace vers un potentiel plus faible. Un électron, qui a $q=-e$, augmente son énergie cinétique lorsqu’il se déplace vers un potentiel plus élevé. La formule de vitesse est classique et s’applique lorsque $v$ est beaucoup moins rapide que la lumière.

Le **électronique** est l’énergie acquise par une particule ayant une charge norme $e$ lorsqu’elle est accélérée par une différence de potentiel de norme $1\,\mathrm V$. Il est égal à $1\,\mathrm{eV}\simeq1.60\cdot10^{-19}\,\mathrm{J}$. Un électron accéléré par $100\,\mathrm{V}$ gagne $100\,\mathrm{eV}$, ou $1.60\cdot10^{-17}\,\mathrm{J}$. Avec $m_e=9.11\cdot10^{-31}\,\mathrm{kg}$, sa vitesse classique est $\sqrt{\dfrac{2K_f}{m_e}}\simeq5.93\cdot10^6\,\mathrm{m/s}$.
:::

:::esempio{titolo="Proton accéléré sous une tension de 2,0 kV"}
Un proton part du repos et traverse une différence de potentiel de $2.0\,\mathrm{kV}$ dans la direction dans laquelle la force électrique fait un travail positif. Son énergie cinétique est $2000\,\mathrm{eV}=3.20\cdot10^{-16}\,\mathrm J$. Avec $m_p=1.67\cdot10^{-27}\,\mathrm{kg}$, la vitesse est
$$
v=\sqrt{\frac{2K_f}{m_p}}\simeq6.19\cdot10^5\,\mathrm{m/s}.
$$
Avec la même tension, un électron atteindrait une vitesse environ $43$ fois plus élevée, car à l’énergie égale, la vitesse est inversement proportionnelle à la racine carrée de la masse.
:::

:::esempio{titolo="Électron entre deux plaques"}
Un électron commence à partir de la plaque à $0\,\mathrm V$ et atteint celle à $100\,\mathrm V$. Le champ indique le potentiel inférieur, c’est-à-dire à gauche de la figure. L’électron a une charge négative, donc la force $\vec F=-e\vec E$ pointe vers la droite et son travail est positif. L’énergie cinétique finale est $100\,\mathrm{eV}$.

::grafico{assi=0 uguale=1 linee="1,0.8 1,4.2;5,0.8 5,4.2" vettori="4.6,3.5,1.4,3.5,E;2.2,2.2,3.8,2.2,F" punti="2.2,2.2,pieno,e⁻" etichette="1,4.6,0 V;5,4.6,100 V" xmin=0 xmax=6 ymin=0 ymax=5.2 titolo="Le champ $\vec E$ pointe vers le potentiel inférieur, la force $\vec F$ sur l’électron dans la direction opposée."}
:::

:::attenzione
La formule classique nécessite $v\ll c$. Un électron accéléré par $100\,\mathrm{kV}$ a $K_f=1.60\cdot10^{-14}\,\mathrm J$ et la formule donnerait $v\simeq1.87\cdot10^8\,\mathrm{m/s}$, c’est-à-dire $62\%$ de la vitesse de la lumière. A cette vitesse, l’hypothèse n’est pas satisfaite et le résultat classique n’est pas fiable.
:::

## Capacité

:::definizione{#capacita titolo="Condensateur et capacité"}
Un **condensateur** est composé de deux conducteurs séparés par un isolant, avec des charges opposées $+Q$ et $-Q$. Ici $Q>0$ est la norme de la charge sur une plaque et $\Delta V=V_+-V_->0$ est la tension entre les plaques. La capacité est
$$
C=\frac{Q}{\Delta V},
$$
et est mesurée en farads, avec $1\,\mathrm{F}=1\,\mathrm{C/V}$. Un condensateur $2.0\,\mathrm{\mu F}$ à $12\,\mathrm{V}$ a des charges $+24\,\mathrm{\mu C}$ et $-24\,\mathrm{\mu C}$. La charge nette des deux plaques est nulle, tandis que la définition utilise la norme de la charge sur une seule plaque.
:::

:::osservazione{titolo="La capacité dépend de la géométrie"}
La capacité est une propriété du condensateur. Cela dépend de la forme, de la taille, de la séparation et du diélectrique, et non de la charge. Un condensateur $2.0\,\mathrm{\mu F}$ avec $Q=24\,\mathrm{\mu C}$ a $\Delta V=12\,\mathrm V$. Avec $Q=48\,\mathrm{\mu C}$, il a $\Delta V=24\,\mathrm V$ et le rapport $\dfrac{Q}{\Delta V}$ est toujours $2.0\,\mathrm{\mu F}$.
:::

:::richiamo{titolo="Champ entre les plaques opposées"}
Hypothèse : deux plans parallèles infinis en vide ont des densités de charge de surface $+\sigma_q$ et $-\sigma_q$. Thèse : dans l’écart, le champ est uniforme, dirigé du plan positif au plan négatif, et sa norme est $E=\dfrac{\sigma_q}{\varepsilon_0}$.
:::

::::teorema{#capacita-piano titolo="Capacité du condensateur de plaque parallèle sous vide"}
Un condensateur de plaque parallèle idéal a des plaques de la zone $A$ à distance $d$, beaucoup plus petites que leurs dimensions, avec vide entre elles. Alors
$$
C=\varepsilon_0\frac{A}{d}.
$$
Avec un diélectrique linéaire homogène de la permittivité $\varepsilon=\varepsilon_r\varepsilon_0$ au lieu du vide, $\varepsilon_0$ devient $\varepsilon$. Avec $A=0.010\,\mathrm{m^2}$ et $d=1.0\,\mathrm{mm}$ sous vide, la capacité est $88.5\,\mathrm{pF}$. Le résultat permet de concevoir une capacité assignée. Pour $C=1.0\,\mathrm F$ avec $d=1.0\,\mathrm{mm}$, nous aurions besoin de $A=\dfrac{Cd}{\varepsilon_0}\simeq1.13\cdot10^8\,\mathrm{m^2}$, un carré d’environ $10.6\,\mathrm{km}$ sur un côté. C’est pourquoi les condensateurs ordinaires ont des capacités de microfarades, nanofarades ou picofarades.

::grafico{assi=0 uguale=1 poligoni="1,3.5 5,3.5 5,3.8 1,3.8;1,0.2 5,0.2 5,0.5 1,0.5" vettori="2,3.4,2,0.6,E;3,3.4,3,0.6,E;4,3.4,4,0.6,E" segmenti="5.4,0.5,5.9,0.5;5.4,3.5,5.9,3.5;5.65,0.5,5.65,3.5" etichette="0.3,3.65,+Q;0.3,0.35,−Q;3,4.3,A;6.2,2,d" unicolore=1 xmin=0 xmax=6.8 ymin=0 ymax=4.8 titolo="Plaques de la zone $A$ à la distance $d$. Entre eux, le champ est uniforme et va de la plaque positive à la plaque négative."}

:::dimostrazione
Sur une plaque de charge $Q$ et sur la surface $A$, la densité de surface est $\sigma_q=\dfrac{Q}{A}$. Pour le champ entre les plaques opposées, $E=\dfrac{\sigma_q}{\varepsilon_0}=\dfrac{Q}{\varepsilon_0A}$. Le champ est uniforme et parallèle au déplacement de la plaque positive à la plaque négative, de sorte que la différence de potentiel dans un champ uniforme donne $\Delta V=Ed=\dfrac{Qd}{\varepsilon_0A}$. La division $Q$ par $\Delta V$ donne $C=\dfrac{Q}{\Delta V}=\varepsilon_0\dfrac{A}{d}$, et le facteur $Q$ annule.
:::
::::

## Condensateurs en parallèle et en série

::::teorema{#associazioni titolo="Capacité équivalente"}
Deux condensateurs connectés aux mêmes nœuds sont en **parallèle**. Ils ont la même tension et les charges sur les plaques connectées à un nœud ajouter. Deux condensateurs connectés en **série** partagent un nœud intermédiaire. Si ce nœud est isolé des autres branches et initialement neutre, ses deux plaques portent des charges égales en valeur absolue et opposées en signe. Ainsi, les tensions s’ajoutent en série et les charges s’ajoutent en parallèle. Pour deux condensateurs ceci donne
$$
C_{\mathrm{eq,par}}=C_1+C_2,\qquad
\frac1{C_{\mathrm{eq,ser}}}=\frac1{C_1}+\frac1{C_2}.
$$

:::dimostrazione
En parallèle, $Q_{\mathrm{tot}}=C_1\Delta V+C_2\Delta V$, de sorte que le rapport à la tension commune est $C_1+C_2$. En série, $Q$ est la masse de charge courante et $\Delta V_{\mathrm{tot}}=\dfrac Q{C_1}+\dfrac Q{C_2}$. La division par $Q$ donne la réciproque de $C_{\mathrm{eq,ser}}$.
:::
::::

:::esempio{titolo="Comment se répartit une différence de potentiel de 10 volts ?"}
Deux condensateurs de $2$ et $3\,\mathrm{\mu F}$ connectés en série ont une capacité équivalente de $1.2\,\mathrm{\mu F}$. À $10\,\mathrm V$, la charge de série est $12\,\mathrm{\mu C}$, et les tensions sont $\dfrac{12}{2}\,\mathrm V=6\,\mathrm V$ et $\dfrac{12}{3}\,\mathrm V=4\,\mathrm V$. Pour la même charge, la chute est plus grande dans la plus petite capacité. Si les mêmes condensateurs sont connectés en parallèle, chacun a la tension de la source et leurs charges sont respectivement $20$ et $30\,\mathrm{\mu C}$. La capacité équivalente est alors $5\,\mathrm{\mu F}$.

::schema{riferimento=0 linee="0,1.48 0,3 2.65,3;3.05,3 4.3,3;4.7,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.65,2.5 2.65,3.5;3.05,2.5 3.05,3.5;4.3,2.5 4.3,3.5;4.7,2.5 4.7,3.5" etichette="0.9,1.32,10 V;2.85,3.9,2 μF;4.5,3.9,3 μF" titolo="Les deux condensateurs en série sont connectés à une source $10\,\mathrm V$"}
:::

:::attenzione
En série, la tension ne se divise pas en parties égales. Deux condensateurs de $2\,\mathrm{\mu F}$ et $8\,\mathrm{\mu F}$ connectés à $10\,\mathrm V$ ont $C_{\mathrm{eq}}=1.6\,\mathrm{\mu F}$ et $Q=16\,\mathrm{\mu C}$. Les tensions sont $\dfrac{16}{2}\,\mathrm V=8\,\mathrm V$ et $\dfrac{16}{8}\,\mathrm V=2\,\mathrm V$, pas $5\,\mathrm V$ chacune. En général, $\Delta V_1=\Delta V\,\dfrac{C_2}{C_1+C_2}$.
:::

## Énergie stockée

:::teorema{#energia-condensatore titolo="Énergie du champ électrique"}
Comme un condensateur idéal est chargé, la tension augmente comme $\Delta V=\dfrac QC$. Pour une petite charge supplémentaire $\Delta Q$, transférée quasi statiquement, le travail de charge est $\Delta V\,\Delta Q$. L’énergie finale est la surface du triangle sous la droite dans le graphique de charge de tension et égale
$$
U_C=\frac12Q\Delta V=\frac12C(\Delta V)^2=\frac{Q^2}{2C}.
$$

::grafico{f="0.5*x" area="0.5*x;0;0;24" punti="24,12,pieno,A" xmin=0 xmax=30 ymin=0 ymax=16 nomi="Q,ΔV" legenda="C=2\,\mathrm{\mu F}" titolo="Charge en microcoulombs et tension en volts. La zone du triangle est $144\,\mathrm{\mu J}$."}

Le facteur $\dfrac12$ apparaît parce que la tension commence à zéro pendant la charge et monte à sa valeur finale. Pour un condensateur à plaques parallèles sous vide, remplacer $C=\dfrac{\varepsilon_0 A}{d}$ et $\Delta V=Ed$ donne $U_C=\dfrac12\varepsilon_0E^2Ad$. La division par le volume $Ad$ donne la densité d’énergie $u_E=\dfrac12\varepsilon_0E^2$ dans la région entre les plaques, où le champ est uniforme.
:::

:::esempio{titolo="Flash d’un appareil photo"}
Un condensateur $100\,\mathrm{\mu F}$ est chargé sur $300\,\mathrm V$. L’énergie stockée est
$$
U_C=\frac12\cdot100\cdot10^{-6}\cdot300^2\,\mathrm J=4.5\,\mathrm J.
$$
Si elle se décharge en $1.0\,\mathrm{ms}$, la puissance moyenne est de $\dfrac{4.5\,\mathrm J}{1.0\cdot10^{-3}\,\mathrm s}=4.5\,\mathrm{kW}$. Le condensateur accumule l’énergie lentement et la libère en peu de temps, et c’est pourquoi la puissance est beaucoup plus grande que celle de la source qui la charge.
:::

:::osservazione{titolo="Densité d’énergie pour deux valeurs du champ"}
Avec $\varepsilon_0=8.85\cdot10^{-12}\,\mathrm{F/m}$, un champ de $3.0\cdot10^3\,\mathrm{V/m}$ a $u_E=\dfrac12\varepsilon_0E^2\simeq4.0\cdot10^{-5}\,\mathrm{J/m^3}$. Dans l’air, une décharge commence vers $3\cdot10^6\,\mathrm{V/m}$, et à ce champ $u_E\simeq40\,\mathrm{J/m^3}$. Le champ est mille fois plus grand et la densité énergétique un million de fois plus grand, parce que $u_E$ dépend du carré de $E$.
:::

## Insérer un diélectrique

:::osservazione{#dielettrico titolo="Condensateur ou condensateur isolé relié à une source"}
Si l’écart contient initialement un vide et que la géométrie reste fixe, le remplir d’un diélectrique linéaire homogène multiplie la capacité par $\varepsilon_r$. Si le condensateur est **isolé**, sa charge reste constante, de sorte que la tension et l’énergie diminuent comme $\dfrac1C$. Si elle reste connectée à une **source de tension idéale**, la tension reste constante, donc charge et stock d’énergie augmentent en proportion de $C$.
:::

:::osservazione{titolo="Pourquoi le diélectrique réduit le champ"}
Entre les plaques, le champ polarise les molécules du diélectrique. Sur la face près de la plaque positive apparaît une charge de polarisation négative, et sur la face près de la plaque négative une charge positive. Ces charges génèrent un champ opposé à celui des plaques. À charge constante $Q$ le champ interne devient $E=\dfrac{E_0}{\varepsilon_r}$, où $E_0$ est le champ sous vide. Avec $d$ fixe, $\Delta V=Ed$ est également divisé par $\varepsilon_r$, en accord avec $C'=\varepsilon_rC$. Pour $\varepsilon_r=3$, la tension va de $12\,\mathrm V$ à $4\,\mathrm V$.

::grafico{assi=0 uguale=1 poligoni="1,0.5 5,0.5 5,3.5 1,3.5" linee="0.5,3.5 5.5,3.5;0.5,0.5 5.5,0.5" etichette="0.2,4,+Q;0.2,0,−Q;1.6,3.1,− − − −;1.6,0.75,+ + + +;3,2,E = E₀/εᵣ" xmin=0 xmax=6 ymin=-0.5 ymax=4.5 titolo="Le diélectrique entre les plaques porte des charges de polarisation sur ses faces. Le champ diminue d’un facteur $\varepsilon_r$."}
:::

:::esempio{titolo="Le même diélectrique en deux circuits"}
Un condensateur $2\,\mathrm{\mu F}$ est initialement à $12\,\mathrm V$, donc il a $Q=24\,\mathrm{\mu C}$ et $U_C=144\,\mathrm{\mu J}$. Un diélectrique avec $\varepsilon_r=3$ augmente la capacité à $6\,\mathrm{\mu F}$.

- Si le condensateur est déconnecté avant l’insertion, $Q=24\,\mathrm{\mu C}$. La tension tombe à $4\,\mathrm V$ et l’énergie tombe à $\dfrac12\cdot24\cdot4\,\mathrm{\mu J}=48\,\mathrm{\mu J}$. La différence de $96\,\mathrm{\mu J}$ peut fournir un travail mécanique ou être dissipée.
- Si la source reste connectée, $\Delta V=12\,\mathrm V$. La charge augmente à $72\,\mathrm{\mu C}$ et l’énergie augmente à $432\,\mathrm{\mu J}$. La source déplace $48\,\mathrm{\mu C}$ de charge par $12\,\mathrm V$, fournissant $576\,\mathrm{\mu J}$. De ce fait, $288\,\mathrm{\mu J}$ augmente l’énergie du condensateur. Le $288\,\mathrm{\mu J}$ restant peut être transféré comme travail mécanique ou dissipé, selon la façon dont le diélectrique est inséré.
:::

## Conducteurs sphériques

:::richiamo{titolo="Champ d’une sphère conductrice chargée"}
Hypothèse : une sphère de rayon $R$ est en équilibre électrostatique et porte la charge totale $Q$ sur sa surface. Thèse : le champ est zéro pour $r<R$ et équivaut à $E=k_e\dfrac{Q}{r^2}$ pour $r>R$, comme pour une charge ponctuelle $Q$ au centre.
:::

::::teorema{#sfera-conduttrice titolo="Potentiel et capacité d’une sphère conductrice"}
Pour une sphère conductrice isolée de rayon $R$ et charge $Q$, avec un potentiel zéro à l’infini,
$$
V=\begin{cases}k_e\dfrac{Q}{r} & r\ge R,\\[8pt] k_e\dfrac{Q}{R} & r\le R.\end{cases}
$$
La sphère a donc la capacité $C=\dfrac{Q}{V}=4\pi\varepsilon_0R$. La capacité d’un conducteur isolé est mesurée par rapport à la référence à l’infini.

::grafico{f="x<10?899:8990/x" xmin=0 xmax=60 ymin=0 ymax=1000 punti="10,899,pieno,R" nomi="r,V" titolo="Distance du centre en centimètres et potentiel en volts pour $R=10\,\mathrm{cm}$ et $Q=10\,\mathrm{nC}$. À l’intérieur, le potentiel est constant."}

:::dimostrazione
En dehors de la sphère, le champ est le même que celui d’une charge point $Q$ au centre. Par conséquent, les différences de potentiel entre deux points externes sont les mêmes et, avec zéro à l’infini, le potentiel est $k_e\dfrac{Q}{r}$. Sur la surface, il est égal à $k_e\dfrac{Q}{R}$. Dans la sphère, le champ est zéro, donc la différence de potentiel entre deux points intérieurs est zéro et le potentiel est constant, égal à la valeur sur la surface. Enfin, puisque $k_e=\dfrac{1}{4\pi\varepsilon_0}$, nous obtenons $C=\dfrac{Q}{k_eQ/R}=4\pi\varepsilon_0R$.
:::
::::

:::esempio{titolo="La Terre comme conducteur sphérique"}
Avec $R=6.37\cdot10^6\,\mathrm m$, la capacité est $C=\dfrac{R}{k_e}\simeq7.09\cdot10^{-4}\,\mathrm F=709\,\mathrm{\mu F}$. Une sphère de rayon $10\,\mathrm{cm}$ avec $Q=10\,\mathrm{nC}$ a $V=\dfrac{8.99\cdot10^9\cdot10\cdot10^{-9}}{0.10}\,\mathrm V=899\,\mathrm V$, et sa capacité est $11.1\,\mathrm{pF}$.
:::

::::teorema{#sfere-collegate titolo="Sphères conductrices reliées entre elles"}
Deux sphères de conduite de rayons $R_1$ et $R_2$, très loin l’une de l’autre, sont reliées par un fil conducteur mince. Ils ont le même potentiel, les charges sont dans le rapport $\dfrac{Q_1}{Q_2}=\dfrac{R_1}{R_2}$ et les densités de surface sont dans le rapport $\dfrac{\sigma_1}{\sigma_2}=\dfrac{R_2}{R_1}$.

:::dimostrazione
Le fil et les deux sphères forment un seul conducteur en équilibre, de sorte que les potentiels sont égaux, $k_e\dfrac{Q_1}{R_1}=k_e\dfrac{Q_2}{R_2}$. Il s’ensuit que $\dfrac{Q_1}{Q_2}=\dfrac{R_1}{R_2}$. Comme $\sigma=\dfrac{Q}{4\pi R^2}$, le rapport de densité est
$$
\frac{\sigma_1}{\sigma_2}=\frac{Q_1}{Q_2}\cdot\frac{R_2^2}{R_1^2}=\frac{R_1}{R_2}\cdot\frac{R_2^2}{R_1^2}=\frac{R_2}{R_1}.
$$
:::
::::

:::esempio{titolo="Pouvoir des pointes"}
Deux sphères de rayon $10\,\mathrm{cm}$ et $2.0\,\mathrm{cm}$ sont reliées et transportent ensemble $12\,\mathrm{nC}$. Les charges sont dans le rapport $5$, donc $Q_1=10\,\mathrm{nC}$ et $Q_2=2.0\,\mathrm{nC}$, et le potentiel commun est $899\,\mathrm V$. Les champs juste en dehors des surfaces, $E=k_e\dfrac{Q}{R^2}$, sont $8.99\cdot10^3\,\mathrm{V/m}$ et $4.5\cdot10^4\,\mathrm{V/m}$. Lorsque le rayon de courbure est plus petit, la densité de charge et le champ sont plus grands, et pour cette raison, une décharge commence plus facilement à partir d’un point.
:::

::::teorema{#condensatore-sferico titolo="Condensateur sphérique"}
Une sphère conductrice du rayon $R_1$ avec charge $+Q$ est entourée d’une coque sphérique conductrice concentrique du rayon $R_2>R_1$, avec charge totale $-Q$. La tension et la capacité sont
$$
\Delta V=k_eQ\left(\frac{1}{R_1}-\frac{1}{R_2}\right),\qquad
C=4\pi\varepsilon_0\frac{R_1R_2}{R_2-R_1}.
$$

:::dimostrazione
Pour $R_1\le r\le R_2$, le potentiel est la somme de deux contributions. La sphère intérieure donne $k_e\dfrac{Q}{r}$. La coque, avec la charge $-Q$ répartie sur une surface sphérique de rayon $R_2$, donne un potentiel constant à l’intérieur de lui-même, égal à la valeur sur la surface, c’est-à-dire $-k_e\dfrac{Q}{R_2}$. Par conséquent, $V(r)=k_eQ\left(\dfrac{1}{r}-\dfrac{1}{R_2}\right)$. Sur la plaque extérieure $V(R_2)=0$ et sur la plaque intérieure $V(R_1)=k_eQ\left(\dfrac{1}{R_1}-\dfrac{1}{R_2}\right)$, qui est la tension $\Delta V$. Diviser $Q$ par $\Delta V$ et rappeler $k_e=\dfrac{1}{4\pi\varepsilon_0}$ nous trouvons $C=\dfrac{R_1R_2}{k_e(R_2-R_1)}$.
:::
::::

:::osservazione{titolo="Comparaison avec un condensateur plan"}
Avec $R_1=5.0\,\mathrm{cm}$ et $R_2=6.0\,\mathrm{cm}$, nous avons $C\simeq33.4\,\mathrm{pF}$. Si l’espace entre les plaques est réduit à $d=1.0\,\mathrm{mm}$, avec $R_1=5.0\,\mathrm{cm}$ et $R_2=5.1\,\mathrm{cm}$, la formule donne $283.6\,\mathrm{pF}$. Le condensateur de plaque parallèle avec $A=4\pi R_1^2$ et la même distance donne $\varepsilon_0\dfrac{A}{d}\simeq278.0\,\mathrm{pF}$, une différence de $2.0\%$. Lorsque $d\ll R_1$ les deux formules coïncident, parce que $R_1R_2\simeq R_1^2$.
:::

## Connexion des condensateurs chargés

::::teorema{#condensatori-collegati titolo="Tension finale et perte d’énergie"}
Deux condensateurs de capacité $C_1$ et $C_2$, avec des tensions initiales $V_1$ et $V_2$, sont déconnectés de leurs sources et reliés les uns aux autres, les plaques positives étant réunies et les plaques négatives réunies. La tension finale commune est
$$
V=\frac{C_1V_1+C_2V_2}{C_1+C_2},
$$
et l’énergie stockée diminue de
$$
\Delta U=\frac{1}{2}\,\frac{C_1C_2}{C_1+C_2}\,(V_1-V_2)^2\ge0.
$$

:::dimostrazione
Les plaques positives forment un système isolé, leur charge totale est donc conservée et égale $Q_1+Q_2=C_1V_1+C_2V_2$. Après la connexion, les condensateurs sont en parallèle avec la tension commune $V$, de sorte que la charge totale est également $(C_1+C_2)V$. L’équation donne la formule pour $V$. L’énergie finale est $U_f=\dfrac{1}{2}(C_1+C_2)V^2=\dfrac{(C_1V_1+C_2V_2)^2}{2(C_1+C_2)}$ et la première est $U_i=\dfrac{1}{2}C_1V_1^2+\dfrac{1}{2}C_2V_2^2$. La différence est de
$$
\begin{aligned}
U_i-U_f&=\frac{(C_1+C_2)(C_1V_1^2+C_2V_2^2)-(C_1V_1+C_2V_2)^2}{2(C_1+C_2)} \\[6pt]
&=\frac{C_1C_2V_1^2+C_1C_2V_2^2-2C_1C_2V_1V_2}{2(C_1+C_2)} \\[6pt]
&=\frac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}.
\end{aligned}
$$
Le numérateur est un carré, donc $U_i-U_f\ge0$.
:::
::::

:::esempio{titolo="Un condensateur chargé connecté à un condensateur non chargé"}
Un condensateur $4.0\,\mathrm{\mu F}$ à $12\,\mathrm V$ est connecté à un $2.0\,\mathrm{\mu F}$ non chargé. La charge initiale est $48\,\mathrm{\mu C}$, donc $V=\dfrac{48}{6}\,\mathrm V=8.0\,\mathrm V$. L’énergie va de $288\,\mathrm{\mu J}$ à $\dfrac{1}{2}\cdot6\cdot8^2\,\mathrm{\mu J}=192\,\mathrm{\mu J}$. Une perte de $96\,\mathrm{\mu J}$ se produit, égale à $\dfrac{1}{2}\cdot\dfrac{8}{6}\cdot12^2\,\mathrm{\mu J}$. L’énergie manquante est transformée en chaleur dans les fils, en une étincelle possible, et en radiation.
:::

:::attenzione
Si les plaques sont reliées à une polarité opposée, la tension du deuxième condensateur entre avec un signe négatif. Avec $4.0\,\mathrm{\mu F}$ à $12\,\mathrm V$ et $2.0\,\mathrm{\mu F}$ à $6.0\,\mathrm V$ connecté positif à négatif, nous définissons $V_2=-6.0\,\mathrm V$ et trouvons $V=\dfrac{48-12}{6}\,\mathrm V=6.0\,\mathrm V$. Utiliser $+6.0\,\mathrm V$ ajouterait les charges $48$ et $12\,\mathrm{\mu C}$ et donnerait $10\,\mathrm V$. Dans ce cas, l’énergie passe de $324\,\mathrm{\mu J}$ à $108\,\mathrm{\mu J}$.
:::
