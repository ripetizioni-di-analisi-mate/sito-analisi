---
titolo: "Son, résonance et effet Doppler"
sommario: "Étudier les ondes de pression, les niveaux sonores en décibels, les échos et les battements. Expliquer les résonances d’une colonne d’air et l’effet Doppler dans un milieu matériel."
---

## Propagation du son

:::definizione{#suono titolo="Onde sonore"}
Dans l’air, le **son** est une onde mécanique longitudinale. Lorsque la membrane d’un haut-parleur avance, elle comprime l’air qui l’entoure. Lorsqu’elle recule, la pression locale diminue. La succession de compressions et de raréfactions se propage dans le milieu, tandis que chaque particule d’air oscille autour de sa position d’équilibre.

La **période** $T$ est la durée qui sépare deux maximums de pression successifs mesurés par un même microphone. La fréquence $f$ est le nombre de cycles par seconde, donc $f=\dfrac{1}{T}$. La **longueur d’onde** $\lambda$ est la distance entre deux maxima consécutifs observés au même instant. En une période, la perturbation parcourt une longueur d’onde, d’où
$$
u=\frac{\lambda}{T}=\lambda f.
$$

Le son nécessite un support matériel. Sa vitesse $u$ dépend du milieu et de son état. Dans les problèmes, $340\,\mathrm{m/s}$ est souvent utilisé pour l’air. Une tonalité de fréquence $680\,\mathrm{Hz}$ dans ce milieu a $\lambda=\dfrac{340}{680}\,\mathrm m=0.50\,\mathrm m$.
:::

:::esempio{titolo="Lecture d’un profil de pression"}
Le graphique montre la variation de pression dans une direction à un seul instant. Les maxima marqués sont à $x=0.125\,\mathrm m$ et $x=0.625\,\mathrm m$, donc $\lambda=0.50\,\mathrm m$. C’est un graphique spatial parce que la coordonnée horizontale est $x$. Pour trouver la période, il faut aussi connaître $u$ ou enregistrer la pression en fonction du temps à un point fixe.

::grafico{f="sin(4*pi*x)" xmin=0 xmax=1 ymin=-1.3 ymax=1.4 nomi="x,Δp (Pa)" punti="0.125,1,pieno;0.625,1,pieno" segmenti="0.125,0,0.125,1;0.625,0,0.625,1" legenda="\Delta p(x)" titolo="Profil instantané. Deux maxima consécutifs sont séparés par $0.50\,\mathrm m$."}
:::

:::osservazione
À une interface fixe, les oscillations dans les deux médias ont la même fréquence que celle définie par la source. La relation $\lambda=\dfrac{u}{f}$ signifie que la longueur d’onde change dans le même rapport que $u$. Si $u_2=3u_1$, alors $\lambda_2=3\lambda_1$. La fréquence commune assure qu’à la limite, le cycle de compression du second milieu se répète avec la période du premier.
:::

:::esempio{titolo="Gamme de fréquences sonores"}
L’oreille humaine perçoit des sons d’environ $20\,\mathrm{Hz}$ à environ $20\,000\,\mathrm{Hz}$. Dans l’air, avec $u=340\,\mathrm{m/s}$, les longueurs d’onde correspondantes sont
$$
\lambda_{\max}=\frac{340}{20}\,\mathrm m=17\,\mathrm m,\qquad
\lambda_{\min}=\frac{340}{20\,000}\,\mathrm m=0.017\,\mathrm m.
$$
Les longueurs d’onde des Audible varient donc de $1.7\,\mathrm{cm}$ à $17\,\mathrm m$, car à une vitesse fixe, $\lambda$ est inversement proportionnel à $f$.
:::

:::attenzione
Un graphique de $\Delta p$ contre $x$ donne des longueurs, pas des durées. Si deux maxima sont séparés par $0.50\,\mathrm m$, ce nombre est une longueur d’onde et est lu en mètres. La période est obtenue à partir de $T=\dfrac{\lambda}{u}=\dfrac{0.50}{340}\,\mathrm s\simeq1.47\,\mathrm{ms}$.
:::

## Hauteur, timbre et amplitude

:::definizione{#caratteri-suono titolo="Caractéristiques du son"}
L’**hauteur** d’un son périodique est lié à sa fréquence fondamentale $f_1$. Une fréquence plus élevée correspond à une hauteur plus élevée. **Timbre** dépend en partie du contenu harmonique et de la façon dont la vibration commence et se désintègre.

Une tonalité pure contient une seule fréquence. Un son périodique complexe peut contenir des composants aux fréquences $f_1$, $2f_1$, $3f_1$ et ainsi de suite. Avec $f_1=200\,\mathrm{Hz}$, les deuxième et troisième harmoniques se produisent aux $400\,\mathrm{Hz}$ et $600\,\mathrm{Hz}$.
:::

:::esempio{titolo="Même note, différents spectres"}
Deux instruments ont une fréquence fondamentale de $200\,\mathrm{Hz}$. Le fondamental domine dans le premier instrument. Dans le second, le composant $400\,\mathrm{Hz}$ a une amplitude comparable. Les sons ont le même contenu harmonique fondamental et différent, de sorte que leurs timbres peuvent les distinguer. L’augmentation de la note par une octave double le fondamental à $400\,\mathrm{Hz}$ et écaille les fréquences harmoniques par le même facteur.
:::

:::esempio{titolo="Forme d’onde avec une deuxième harmonique"}
Une tonalité $200\,\mathrm{Hz}$ et une tonalité $400\,\mathrm{Hz}$ avec la moitié de l’amplitude sont ajoutées. La période de la somme est $5\,\mathrm{ms}$, la même que celle du fondamental. Après $5\,\mathrm{ms}$, le premier composant a terminé un cycle et le second deux, donc le signal se répète. Le tangage reste celui de $200\,\mathrm{Hz}$ et la forme du signal change, c’est-à-dire le timbre.

::grafico{f="sin(2*pi*x/5);sin(2*pi*x/5)+0.5*sin(4*pi*x/5)" xmin=0 xmax=10 ymin=-1.9 ymax=1.9 nomi="t,Δp" legenda="f_1;f_1+f_2" titolo="Pression en fonction de $t$ (en ms). Le $200\,\mathrm{Hz}$ fondamental seul et avec le $400\,\mathrm{Hz}$ deuxième harmonique : la période est $5\,\mathrm{ms}$ dans les deux cas."}
:::

:::osservazione
L’amplitude de pression est une quantité physique mesurée en pascals. La sonorité perçue dépend également de la fréquence et de la réponse de l’oreille. Un niveau en décibels mesure un rapport d’intensité par rapport à une référence fixe.
:::

## Intensité et sources ponctuelles

:::definizione{#intensita titolo="Puissance par unité de surface"}
**Intensité sonore** $I$ est la puissance moyenne passant par une surface perpendiculaire à la direction de propagation divisée par sa surface. Il est mesuré en $\mathrm{W/m^2}$. Pour une source isotrope de point dans un champ libre sans absorption, la même puissance $P$ passe par chaque sphère centrée sur la source. Comme une sphère de rayon $r$ a la surface $4\pi r^2$,
$$
I=\frac{P}{4\pi r^2}.
$$

L’intensité est uniforme sur la sphère parce que la source est isotrope. Le doublement de la distance quadruple la zone, donc la même puissance est répartie sur quatre fois la zone. L’intensité tombe donc à un quart. Dans une pièce, les réflexions des murs peuvent modifier cette dépendance à la distance.
:::

:::esempio{titolo="Intensité à deux distances"}
Pour $P=1.0\,\mathrm W$ et $r=2.0\,\mathrm m$,
$$
I_2=\frac{1.0}{4\pi\cdot 2.0^2}\,\mathrm{W/m^2}
\simeq 1.99\cdot 10^{-2}\,\mathrm{W/m^2}.
$$
A $4.0\,\mathrm m$, l’intensité est $\dfrac{I_2}{4}\simeq 4.97\cdot10^{-3}\,\mathrm{W/m^2}$. La courbe montre le rapport à la valeur à $1\,\mathrm m$, de sorte que les valeurs marquées sont sans dimension.

::grafico{f="1/x^2" xmin=0.85 xmax=5 ymin=0 ymax=1.3 nomi="r,I/I₁" punti="1,1,pieno;2,0.25,pieno;4,0.0625,pieno" legenda="I(r)/I_1" titolo="Dans un champ libre, $I_1$ est l’intensité à $1\,\mathrm m$. Aux $2\,\mathrm m$ et $4\,\mathrm m$, il s’agit de $\dfrac{I_1}{4}$ et $\dfrac{I_1}{16}$, respectivement."}
:::

:::osservazione
Pour une onde harmonique itinérante dans le même milieu, $I$ est proportionnelle au carré de l’amplitude de pression. Le doublement de l’amplitude quadruple donc l’intensité. Cette relation compare deux amplitudes. La loi $\dfrac{P}{4\pi r^2}$ décrit comment l’intensité change avec la distance à puissance fixe.
:::

:::osservazione{titolo="Une même puissance à travers des sphères différentes"}
Entre deux sphères concentriques, aucune énergie n’est absorbée, de sorte que la puissance $P$ qui traverse la sphère de rayon $r$ traverse également la sphère de rayon $2r$. Les zones sont $4\pi r^2$ et $16\pi r^2$, donc $I_1=\dfrac{P}{4\pi r^2}$ et $I_2=\dfrac{P}{16\pi r^2}=\dfrac{I_1}{4}$.

::grafico{curve="cos(t),sin(t),0,6.2832;2*cos(t),2*sin(t),0,6.2832" assi=0 uguale=1 xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.4 punti="0,0,pieno,S" vettori="0,0,0.71,0.71,r;0,0,-1.41,1.41,2r" unicolore=1 titolo="Les sphères de rayon $r$ et $2r$ sont traversées par la même puissance $P$. Leurs zones sont $4\pi r^2$ et $16\pi r^2$."}
:::

:::esempio{titolo="Puissance d’une source à partir d’une mesure"}
En $10\,\mathrm m$ d’une source isotrope, dans un champ libre, un microphone mesure $I=2.0\cdot10^{-6}\,\mathrm{W/m^2}$. La sphère du rayon $10\,\mathrm m$ a la surface $4\pi\cdot10^2\,\mathrm{m^2}$, donc
$$
P=I\cdot4\pi r^2=2.0\cdot10^{-6}\cdot4\pi\cdot10^2\,\mathrm W\simeq2.5\cdot10^{-3}\,\mathrm W.
$$
La source émet environ $2.5\,\mathrm{mW}$.
:::

## Niveau d’intensité sonore en décibels

:::definizione{#decibel titolo="Échelle d’intensité logarithmique"}
Le **niveau d’intensité sonore** $\beta$ compare l’intensité mesurée $I$ à l’intensité de référence $I_0=10^{-12}\,\mathrm{W/m^2}$.
$$
\beta=10\log_{10}\!\left(\frac{I}{I_0}\right)\,\mathrm{dB}.
$$
Le rapport à l’intérieur du logarithme est sans dimension. Pour $I=10^{-6}\,\mathrm{W/m^2}$, $\dfrac{I}{I_0}=10^6$, donc $\beta=60\,\mathrm{dB}$. Pour récupérer l’intensité, divisez d’abord la valeur numérique du niveau en décibels par $10$, puis augmentez $10$ à cette puissance.
$$
I=I_0\,10^{\frac{\beta}{10\,\mathrm{dB}}}.
$$
:::

::::teorema{#confronto-livelli titolo="Différence entre les niveaux"}
Lorsque l’on soustrait deux niveaux mesurés par rapport au même $I_0$, la référence s’annule.
$$
\beta_2-\beta_1=10\log_{10}\!\left(\frac{I_2}{I_1}\right)\,\mathrm{dB}.
$$
Un facteur d’intensité $10$ ajoute $10\,\mathrm{dB}$. Un facteur de $2$ ajoute environ $3.01\,\mathrm{dB}$. Pour une source ponctuelle idéale, doubler la distance donne $\dfrac{I_2}{I_1}=\dfrac14$, donc le niveau tombe d’environ $6.02\,\mathrm{dB}$.

:::dimostrazione
La différence des deux logarithmes est le logarithme de leur quotient. Comme $\dfrac{\frac{I_2}{I_0}}{\frac{I_1}{I_0}}=\dfrac{I_2}{I_1}$, le résultat dépend uniquement du rapport d’intensité.
:::
::::

:::esempio{titolo="Niveaux extrêmes de l’échelle"}
Si $I=I_0$ le rapport est $1$ et $\beta=10\log_{10}1=0\,\mathrm{dB}$, le niveau zéro correspond donc à l’intensité de référence. Si $I=1\,\mathrm{W/m^2}$ le rapport est $\dfrac{1}{10^{-12}}=10^{12}$ et $\beta=10\cdot12\,\mathrm{dB}=120\,\mathrm{dB}$. Une plage de douze ordres de grandeur en intensité occupe donc des unités $120$ sur l’échelle de décibels.
:::

:::esempio{titolo="Deux sources indépendantes"}
Un microphone mesure $50\,\mathrm{dB}$ avec la première source et $60\,\mathrm{dB}$ avec la seconde. Pour les sources indépendantes, les intensités moyennes s’ajoutent. La différence $10\,\mathrm{dB}$ donne $I_1=\dfrac{I_2}{10}$, donc $I_{\mathrm{tot}}=1.1I_2$. Ajouter la contribution du facteur $1.1$ au niveau supérieur pour obtenir le niveau total.
$$
\beta_{\mathrm{tot}}=60\,\mathrm{dB}+10\log_{10}(1.1)\,\mathrm{dB}\simeq60.4\,\mathrm{dB}.
$$
La source la plus faible ne contribue que peu parce que son intensité au microphone est d’un dixième de l’autre.
:::

:::attenzione
Pour les sources cohérentes avec une relation de phase fixe, les perturbations doivent être ajoutées avant le calcul de l’intensité. Deux ondes d’amplitude égale arrivant en phase opposée peuvent donner une intensité nulle en un point. L’intensité double pour deux contributions indépendantes d’intensité moyenne égale.
:::

:::attenzione
Les niveaux décibels ne s’ajoutent pas. Deux sources indépendantes qui produisent $60\,\mathrm{dB}$ ont une intensité totale $2I$, donc le niveau est $60\,\mathrm{dB}+10\log_{10}2\,\mathrm{dB}\simeq63.0\,\mathrm{dB}$, et non $120\,\mathrm{dB}$.
:::

:::richiamo{titolo="Logarithme d’un produit"}
Pour $a>0$ et $b>0$, nous avons $\log_{10}(ab)=\log_{10}a+\log_{10}b$.
:::

::::teorema{#sorgenti-uguali titolo="Niveau sonore de N sources identiques"}
Qu’il y ait des sources indépendantes de $N$, chacune d’elles produisant le niveau $\beta_1$ au point considéré. Le niveau global est de
$$
\beta_N=\beta_1+10\log_{10}N\,\mathrm{dB}.
$$
Avec $N=10$ le niveau augmente de $10\,\mathrm{dB}$, avec $N=100$ de $20\,\mathrm{dB}$. Dix personnes parlant chacune à $60\,\mathrm{dB}$ produisent donc $70\,\mathrm{dB}$.

:::dimostrazione
Les sources sont indépendantes, donc les intensités moyennes s’ajoutent et $I_N=N I_1$. Le niveau global est alors $\beta_N=10\log_{10}\dfrac{N I_1}{I_0}$. En appliquant le logarithme d’un produit avec $a=N$ et $b=\dfrac{I_1}{I_0}$, les deux positifs, nous obtenons
$$
\beta_N=10\log_{10}N+10\log_{10}\frac{I_1}{I_0}=\beta_1+10\log_{10}N.
$$
:::
::::

::::teorema{#livello-distanza titolo="Niveau à une distance différente de la source"}
Pour une source de point isotrope dans un champ libre, si le niveau à la distance $r_1$ est $\beta_1$, le niveau à la distance $r_2$ est
$$
\beta_2=\beta_1-20\log_{10}\frac{r_2}{r_1}\,\mathrm{dB}.
$$
Chaque doublement de la distance réduit le niveau de $20\log_{10}2\simeq6.02\,\mathrm{dB}$. La formule nous permet de prédire le niveau à n’importe quelle distance quand il est connu à une distance donnée.

:::dimostrazione
De la formule d’intensité, $\dfrac{I_2}{I_1}=\dfrac{\frac{P}{4\pi r_2^2}}{\frac{P}{4\pi r_1^2}}=\left(\dfrac{r_1}{r_2}\right)^2$. La différence entre les niveaux est donc de $\beta_2-\beta_1=10\log_{10}\left(\dfrac{r_1}{r_2}\right)^2\,\mathrm{dB}$. Le logarithme d’une puissance est l’exposant fois le logarithme de la base, donc $\beta_2-\beta_1=20\log_{10}\dfrac{r_1}{r_2}\,\mathrm{dB}$. Comme $\log_{10}\dfrac{r_1}{r_2}=-\log_{10}\dfrac{r_2}{r_1}$, nous obtenons la formule.
:::
::::

:::esempio{titolo="Niveau à des distances croissantes"}
Un microphone $1\,\mathrm m$ d’une source ponctuelle mesure $90\,\mathrm{dB}$. Au niveau $8\,\mathrm m$, le niveau est
$$
\beta_8=90\,\mathrm{dB}-20\log_{10}8\,\mathrm{dB}\simeq(90-18.06)\,\mathrm{dB}\simeq71.9\,\mathrm{dB}.
$$
Le même calcul donne $83.98\,\mathrm{dB}$ à $2\,\mathrm m$ et $77.96\,\mathrm{dB}$ à $4\,\mathrm m$.

::grafico{f="90-20*log(x)/log(10)" xmin=0.8 xmax=9 ymin=65 ymax=95 nomi="r,β" punti="1,90,pieno;2,83.98,pieno;4,77.96,pieno;8,71.94,pieno" legenda="\beta(r)" titolo="Niveau $\beta$ (en dB) à la distance $r$ (en m) d’une source ponctuelle qui donne $90\,\mathrm{dB}$ à $1\,\mathrm m$. Chaque doublement de la distance supprime environ $6\,\mathrm{dB}$."}
:::

## Échos et battements

:::teorema{#eco titolo="Temps de trajet aller-retour"}
Dans une mesure d’écho avec la source et le récepteur au même point, l’impulsion voyage la distance $d$ vers la paroi deux fois. Si la vitesse sonore est constante,
$$
\Delta t=\frac{2d}{u},\qquad d=\frac{u\Delta t}{2}.
$$
Avec $\Delta t=0.40\,\mathrm s$ et $u=340\,\mathrm{m/s}$ le chemin entier est $136\,\mathrm m$, donc le mur est à l’écart de $68\,\mathrm m$. Si deux microphones du même rayon de la source enregistrent le même front d’onde direct, leur différence d’arrivée correspond à un aller simple.
:::

:::osservazione{titolo="Quand un écho est distinct"}
L’oreille humaine perçoit deux sons courts comme séparés s’ils arrivent au moins à l’écart de $0.1\,\mathrm s$. Avec $u=340\,\mathrm{m/s}$, l’écho est donc distinct du son direct si $\Delta t=\dfrac{2d}{u}\ge0.1\,\mathrm s$, c’est-à-dire si $d\ge\dfrac{340\cdot0.1}{2}\,\mathrm m=17\,\mathrm m$. Pour un mur plus étroit, le son réfléchi ajoute au son direct et est perçu comme une prolongation.
:::

:::esempio{titolo="Position de l’impulsion dans le temps"}
Une paroi est à l’écart de $68\,\mathrm m$ et l’impulsion quitte $x=0$ au temps $t=0$. Jusqu’au mur, la position augmente avec la vitesse $340\,\mathrm{m/s}$, de sorte qu’elle atteint le mur après $\dfrac{68}{340}\,\mathrm s=0.20\,\mathrm s$. Après la réflexion, la position diminue au même taux et retourne à $x=0$ après un autre $0.20\,\mathrm s$, c’est-à-dire à $\Delta t=0.40\,\mathrm s$.

::grafico{f="68-abs(68-340*x)" xmin=0 xmax=0.4 ymin=-10 ymax=90 nomi="t,x" asintoti="y=68" punti="0.2,68,pieno,P;0.4,0,pieno" segmenti="0.2,0,0.2,68" legenda="x(t)" titolo="Position $x$ (en m) de l’impulsion au temps $t$ (en s). La paroi $P$ est à $68\,\mathrm m$ et l’impulsion revient à $x=0$ à $t=0.40\,\mathrm s$."}
:::

:::definizione{#battimenti titolo="Fréquences proches"}
Les **battements** sont des variations périodiques de l’amplitude résultant de la superposition de deux sons de fréquences voisines et d’amplitudes comparables. Si les fréquences sont $f_1$ et $f_2$, la vitesse de la maxima d’intensité est de
$$
f_b=|f_1-f_2|.
$$
Les deux oscillations se renforcent mutuellement lorsqu’elles sont en phase. Puisque chaque cycle s’accumule $f_i$ par seconde, la différence entre les nombres de cycles change de $|f_1-f_2|$ par seconde. Chaque fois que cette différence change d’un cycle complet, les oscillations sont de nouveau en phase et un maximum se répète.

Avec $f_1=440\,\mathrm{Hz}$ et $f_2=444\,\mathrm{Hz}$ il y a quatre maxima par seconde. Deux maxima consécutifs sont séparés par $\dfrac14\,\mathrm s$. La hauteur perçue est proche de la fréquence moyenne, $442\,\mathrm{Hz}$.
:::

:::esempio{titolo="Maxima de l’enveloppe"}
Le graphique ajoute deux oscillations aux $9\,\mathrm{Hz}$ et $10\,\mathrm{Hz}$. L’amplitude est la plus élevée aux $t=0$, $1\,\mathrm s$ et $2\,\mathrm s$. Les oscillations rapides entre maxima correspondent au ton, tandis que l’intervalle $1\,\mathrm s$ entre maxima est la période de battement.

::grafico{f="cos(18*pi*x)+cos(20*pi*x);2*abs(cos(pi*x));-2*abs(cos(pi*x))" xmin=0 xmax=2 ymin=-2.3 ymax=2.5 nomi="t,Δp (Pa)" legenda="\Delta p(t);+2\lvert\cos(\pi t)\rvert;-2\lvert\cos(\pi t)\rvert" titolo="Les maxima d’enveloppe successifs sont séparés par $1\,\mathrm s$."}
:::

:::richiamo{titolo="Formule de somme à produit pour le cosinus"}
Pour chaque paire d’angles $\alpha$ et $\beta$ nous avons $\cos\alpha+\cos\beta=2\cos\dfrac{\alpha-\beta}{2}\cos\dfrac{\alpha+\beta}{2}$.
:::

::::teorema{#inviluppo-battimenti titolo="Enveloppe de deux sons de fréquences voisines"}
Deux tonalités d’amplitude égale $A$ et les fréquences $f_1$ et $f_2$ donnent, en un point fixe, la pression
$$
\Delta p(t)=A\cos(2\pi f_1t)+A\cos(2\pi f_2t)=2A\cos\bigl(\pi(f_1-f_2)t\bigr)\cos\bigl(\pi(f_1+f_2)t\bigr).
$$
Le second oscille à la fréquence moyenne $\dfrac{f_1+f_2}{2}$ et le facteur $2A\left|\cos\bigl(\pi(f_1-f_2)t\bigr)\right|$ est son amplitude, qui a $|f_1-f_2|$ maxima par seconde. Avec $f_1=440\,\mathrm{Hz}$ et $f_2=444\,\mathrm{Hz}$, l’amplitude est de $2A|\cos(4\pi t)|$, zéro à $t=\dfrac18\,\mathrm s$ et maximum à chaque $\dfrac14\,\mathrm s$.

:::dimostrazione
La formule de somme à produit est appliquée avec $\alpha=2\pi f_1t$ et $\beta=2\pi f_2t$, ce qui donne l’égalité déclarée. Comme $|f_1-f_2|$ est petit par rapport à $\dfrac{f_1+f_2}{2}$, le premier facteur varie lentement par rapport au second et détermine son amplitude. L’argument $\pi|f_1-f_2|t$ augmente de $\pi$ lorsque $t$ augmente de $\dfrac{1}{|f_1-f_2|}$, et la valeur absolue du cosinus a la période $\pi$ dans son argument. L’amplitude se répète donc avec la période $\dfrac{1}{|f_1-f_2|}$, c’est-à-dire que la vitesse de la maxima est $|f_1-f_2|$.
:::
::::

## Résonance dans les tuyaux sonores

:::teorema{#tubi titolo="Tuyaux ouverts aux deux extrémités et tuyaux fermés à une extrémité"}
La résonance se produit lorsque la fréquence de conduite est proche de l’une des fréquences naturelles du tuyau. Les réflexions aux deux extrémités produisent une onde stationnaire. Les points qui restent toujours sont **nœuds de déplacement** et les points d’amplitude maximale sont **ventres de déplacement**.

Dans un tuyau uniforme idéal, les conditions d’extrémité sont les suivantes.

- À une extrémité fermée, la paroi empêche le mouvement longitudinal de l’air, il y a donc un noeud de déplacement et un ventre de pression.
- À l’extrémité ouverte, la pression reste proche de la pression extérieure, il y a donc un nœud de pression et un ventre de déplacement.

Pour un tuyau de longueur $L$ ouvert aux deux extrémités, la distance minimale entre deux ventres est $\dfrac{\lambda}{2}$. Les modes successifs ajoutent d’autres demi-longueurs d’onde, donc $L=\dfrac{n\lambda_n}{2}$ et les fréquences sont
$$
f_n=\frac{nu}{2L},\qquad n=1,2,3,\ldots
$$
Pour un tuyau fermé à une extrémité et ouvert à l’autre, le premier mode contient un quart de longueur d’onde du nœud à l’antidode. Chaque mode subséquent ajoute une demi-longueur d’onde. Il s’ensuit que $L=\dfrac{(2n-1)\lambda_n}{4}$, ainsi
$$
f_n=\frac{(2n-1)u}{4L},\qquad n=1,2,3,\ldots
$$
Ici $n$ compte les modes autorisés dans l’ordre croissant. Le second mode est le troisième harmonique car sa fréquence est trois fois plus fondamentale. Les corrections et les pertes finales sont négligées.
:::

:::esempio{titolo="Modes d’un tuyau de 0,85 m"}
Avec $L=0.85\,\mathrm m$ et $u=340\,\mathrm{m/s}$, le tuyau ouvert aux deux extrémités a une fréquence fondamentale de $200\,\mathrm{Hz}$. La fermeture d’une extrémité impose une condition de déplacement nul. La longueur d’onde fondamentale passe de $\lambda=2L$ à $\lambda=4L$ et la fréquence passe de $200\,\mathrm{Hz}$ à $100\,\mathrm{Hz}$. Le mode suivant contient les trois quarts d’une longueur d’onde, sa fréquence est donc $300\,\mathrm{Hz}$.

::grafico{curve="t,cos(pi*t/0.85),0,0.85;t,sin(pi*t/1.7),0,0.85;t,sin(3*pi*t/1.7),0,0.85" xmin=-0.03 xmax=0.92 ymin=-1.35 ymax=1.35 nomi="x,s/sₘₐₓ" segmenti="0.85,-1.13,0.85,1.13" legenda="\text{Ouvert, mode 1};\text{Fermé, mode 1};\text{Fermé, mode 2}" titolo="Profils de déplacement entre $x=0$ et $x=0.85\,\mathrm m$. Le tuyau fermé a un noeud à $x=0$ et un ventre à l’extrémité ouverte."}
:::

:::esempio{titolo="Longueur du tuyau pour une note donnée"}
Un tuyau ouvert aux deux extrémités doit avoir la fréquence fondamentale $440\,\mathrm{Hz}$. La formule avec $n=1$ donne $L=\dfrac{u}{2f_1}=\dfrac{340}{2\cdot440}\,\mathrm m\simeq0.386\,\mathrm m$. Avec une extrémité fermée, au lieu de, $L=\dfrac{u}{4f_1}=\dfrac{340}{4\cdot440}\,\mathrm m\simeq0.193\,\mathrm m$, c’est-à-dire la moitié de la surface.
:::

:::attenzione
Dans un tuyau fermé, la fréquence $2f_1$ n’est pas une fréquence naturelle. Avec $f_1=100\,\mathrm{Hz}$, les résonances sont $100\,\mathrm{Hz}$, $300\,\mathrm{Hz}$, $500\,\mathrm{Hz}$, et un ton à $200\,\mathrm{Hz}$ tombe entre les deux premières sans satisfaire à l’état $L=\dfrac{(2n-1)\lambda}{4}$.
:::

## Effet Doppler

::::teorema{#doppler titolo="Source et observateur se déplaçant par rapport au milieu"}
L’**Effet Doppler** est calculé en comparant l’espacement des fronts d’ondes émis successifs avec la vitesse à laquelle ils atteignent l’observateur. Soit $f$ la fréquence émise, $u$ la vitesse du son et $f'$ la fréquence reçue. Pour un mouvement le long de la droite reliant la source et l’observateur, dans l’air calme et à des vitesses subsoniques,
$$
f'=f\frac{u+v_o}{u-v_s}.
$$
Prendre $v_o>0$ si l’observateur se dirige vers la source et $v_s>0$ si la source se dirige vers l’observateur. Les vitesses sont mesurées par rapport à l’air. La composante correspondante est négative lorsque l’un ou l’autre s’éloigne.

:::dimostrazione
Pendant une période d’émission $T=\dfrac1f$, le premier front d’onde déplace $uT$ tandis que la source déplace $v_sT$ vers l’observateur. Le prochain front d’onde est émis plus loin vers l’avant, donc l’espacement est $\lambda'=(u-v_s)T$. Si l’observateur se dirige vers les fronts d’ondes, sa vitesse de rencontre est $u+v_o$. Le nombre de fronts reçus par seconde est $\dfrac{u+v_o}{\lambda'}$, ce qui donne la formule.
:::
::::

:::osservazione{titolo="Fronts d’onde devant et derrière la source"}
Dans une période $T$ chaque front d’onde avance $uT$ et la source avance $v_sT$. Avec $v_s=\dfrac{u}{4}$, l’espacement entre les fronts consécutifs est de $\left(u-\dfrac{u}{4}\right)T=\dfrac{3}{4}uT$ devant la source et de $\left(u+\dfrac{u}{4}\right)T=\dfrac{5}{4}uT$ derrière elle. Un observateur stationnaire devant reçoit les fronts plus espacés, donc à une fréquence supérieure à $f$. Derrière la source, l’observateur les reçoit plus largement espacés, donc à une fréquence inférieure.

::grafico{curve="3.6*cos(t),3.6*sin(t),0,3.1416;0.3+2.4*cos(t),2.4*sin(t),0,3.1416;0.6+1.2*cos(t),1.2*sin(t),0,3.1416" assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-0.8 ymax=3.8 punti="0.9,0,pieno" vettori="0.9,0,1.7,0" etichette="0.72,-0.5,S;0.2,0.4,v = u/4" unicolore=1 titolo="Les fronts d’ondes émis à intervalles $T$ par une source $S$ se déplaçant vers la droite avec $v_s=\dfrac{u}{4}$ (demi-plan supérieur). En avant les fronts sont $\dfrac{3}{4}uT$ séparés, derrière $\dfrac{5}{4}uT$."}
:::

:::esempio{titolo="Même vitesse d’approche"}
Avec $f=600\,\mathrm{Hz}$ et $u=340\,\mathrm{m/s}$, une source se déplaçant à $20\,\mathrm{m/s}$ vers un observateur stationnaire donne
$$
f'=600\frac{340}{340-20}\,\mathrm{Hz}=637.5\,\mathrm{Hz}.
$$
Si la source est stationnaire et que l’observateur a la même vitesse d’approche, l’espacement de l’avant des ondes reste à la longueur d’onde émise. L’observateur rencontre les fronts plus rapidement, donc
$$
f'=600\frac{340+20}{340}\,\mathrm{Hz}\simeq635.3\,\mathrm{Hz}.
$$
Dans les deux cas, la fréquence reçue est supérieure à la fréquence émise. Les résultats diffèrent parce que le mouvement de source modifie l’espacement de la face de l’onde, tandis que le mouvement d’observateur change à quel point l’observateur les traverse rapidement.
:::

:::esempio{titolo="Trouver la vitesse et la direction"}
Une source émet à $500\,\mathrm{Hz}$ et un observateur fixe reçoit $450\,\mathrm{Hz}$ dans l’air avec $u=340\,\mathrm{m/s}$. Poser $v_o=0$ et résolution pour $v_s$ donne
$$
v_s=u\left(1-\frac{f}{f'}\right)
=340\left(1-\frac{500}{450}\right)\,\mathrm{m/s}
\simeq-37.8\,\mathrm{m/s}.
$$
Le signe négatif signifie que la source s’éloigne. Comme un contrôle, $u-v_s>u$, donc la formule doit donner $f'<f$.
:::

:::esempio{titolo="L’observateur s’éloigne"}
Une source fixe émet $1000\,\mathrm{Hz}$ et un observateur s’éloigne à $15\,\mathrm{m/s}$, donc $v_o=-15\,\mathrm{m/s}$ et $v_s=0$. La longueur d’onde est $\lambda=\dfrac{340}{1000}\,\mathrm m=0.34\,\mathrm m$ et les fronts d’onde atteignent l’observateur avec une vitesse relative $340-15=325\,\mathrm{m/s}$. L’observateur reçoit $\dfrac{325}{0.34}\simeq956$ par seconde, une valeur qui coïncide avec
$$
f'=1000\,\frac{340-15}{340}\,\mathrm{Hz}\simeq955.9\,\mathrm{Hz}.
$$
:::

:::attenzione
Le mouvement de la source change la longueur d’onde reçue, tandis que la vitesse des fronts d’onde dans l’air reste $u$. Avec $f=600\,\mathrm{Hz}$ et $v_s=\dfrac{u}{4}$, nous avons $\lambda=0.567\,\mathrm m$ et $\lambda'=\dfrac{3}{4}\lambda=0.425\,\mathrm m$, donc $f'=\dfrac{u}{\lambda'}=800\,\mathrm{Hz}$. Le produit $f'\lambda'=340\,\mathrm{m/s}$ est toujours $u$.
:::

## Comparaison des mesures

:::osservazione{#misure titolo="Que mesurer"}
Pour un écho, comparez les temps où une impulsion est émise et reçue. Pour les beats, mesurez l’intervalle entre deux maxima d’enveloppe. Pour la résonance, varier la fréquence de conduite et trouver les fréquences auxquelles le tuyau réagit avec une plus grande amplitude. Pour l’effet Doppler, comparez les fréquences émises et reçues alors qu’au moins un objet se déplace par rapport à l’air.
:::

:::esempio{titolo="Distance du microphone et mouvement du microphone"}
Une tonalité $500\,\mathrm{Hz}$ fixe dans l’air avec $u=340\,\mathrm{m/s}$ a une longueur d’onde de $0.68\,\mathrm m$. Avec deux microphones fixes à des distances différentes de l’enceinte isotrope, le microphone plus loin reçoit le signal plus tard et mesure une intensité inférieure, mais enregistre la même fréquence. Un microphone qui se dirige vers l’enceinte traverse plus de fronts par seconde qu’un microphone stationnaire et mesure une fréquence plus élevée.
:::
