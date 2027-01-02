---
titolo: "Interférences et diffraction de la lumière"
sommario: "Relier les différences de phase aux franges d’interférence de Young, aux minima de diffraction et aux ordres observés avec un réseau."
---

## Nature ondulatoire de la lumière

:::definizione{#luce-onda titolo="Fréquence et longueur d’onde"}
La **longueur d’onde** est la distance entre deux points consécutifs de même phase dans la direction de propagation. La fréquence $f$ est le nombre d’oscillations par seconde. Dans un milieu où la lumière a la vitesse de phase $u$, nous avons $u=f\lambda$. Dans le vide, $u=c$ et l’on note la longueur d’onde $\lambda_0$.
$$
c=f\lambda_0,\qquad c=3.00\cdot10^8\,\mathrm{m/s}.
$$
La lumière avec $\lambda_0=600\,\mathrm{nm}=6.00\cdot10^{-7}\,\mathrm m$ a $f=5.00\cdot10^{14}\,\mathrm{Hz}$. À une interface fixe, la fréquence reste la même. Dans un milieu d’indice $n$, $u=\dfrac cn$, donc $\lambda=\dfrac{\lambda_0}{n}$. À $n=1.50$, la lumière dans cet exemple est $\lambda=400\,\mathrm{nm}$.
:::

:::esempio{titolo="Fréquences de la lumière visible"}
Dans le vide, la plage visible va d’environ $380\,\mathrm{nm}$ (violet) à environ $750\,\mathrm{nm}$ (rouge). Pour $\lambda_0=750\,\mathrm{nm}$, nous avons $f=\dfrac{3.00\cdot10^8}{7.50\cdot10^{-7}}\,\mathrm{Hz}=4.00\cdot10^{14}\,\mathrm{Hz}$, et pour $\lambda_0=380\,\mathrm{nm}$, nous avons $f=7.89\cdot10^{14}\,\mathrm{Hz}$. La fréquence de la violette est donc presque deux fois plus élevée que celle du rouge.
:::

:::attenzione
La couleur de la lumière est associée à sa fréquence, qui ne change pas à l’interface. La lumière rouge avec $\lambda_0=700\,\mathrm{nm}$ en verre avec $n=1.50$ a $\lambda=\dfrac{700}{1.50}\,\mathrm{nm}=467\,\mathrm{nm}$, une valeur qui correspond au bleu dans le vide. La lumière dans le verre reste rouge, car sa fréquence $f=4.29\cdot10^{14}\,\mathrm{Hz}$ est la même.
:::

:::osservazione
Dans le modèle géométrique, une ouverture produit une région éclairée déterminée par les chemins de rayons. La lumière peut également atteindre en dehors de cette région. La largeur de l’ouverture par rapport à $\lambda$ détermine la visibilité de cette propagation. Trouver la distribution d’intensité nécessite une superposition et une phase des ondes.
:::

## Superposition et cohérence

:::definizione{#coerenza titolo="Sources cohérentes"}
Deux ondes sont **cohérente** si elles maintiennent une différence de phase stable pendant l’observation. Deux lampes indépendantes de même couleur nominale ont généralement des phases qui varient indépendamment. Dans l’expérience de Young, une source illumine les deux fentes, de sorte qu’une relation de phase stable peut être obtenue.

Dans le régime linéaire, les champs électriques ajoutent. Pour les ondes de même fréquence et de polarisation, l’intensité moyenne est proportionnelle au carré de l’amplitude de champ résultante. Avec les intensités individuelles $I_1$ et $I_2$ et la différence de phase $\Delta\varphi$, cela donne
$$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.
$$
Le terme croisé vient de la taille de la somme des champs. Si la phase varie rapidement et au hasard, le cosinus moyenne est nulle, laissant $I_1+I_2$.
:::

::::teorema{#intensita-sovrapposizione titolo="Intensité résultant de la superposition de deux ondes"}
Deux ondes de la même pulsation $\omega$ et la même polarisation arrivent à un point, avec les champs $E_1=E_{01}\cos\omega t$ et $E_2=E_{02}\cos(\omega t+\Delta\varphi)$. L’intensité moyenne est proportionnelle à la moyenne temporelle de $(E_1+E_2)^2$. Avec $I_1=k\dfrac{E_{01}^2}{2}$ et $I_2=k\dfrac{E_{02}^2}{2}$, les intensités individuelles, où $k$ est une constante de proportionnalité, nous obtenons
$$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.
$$
Avec $I_1=I_2$, l’intensité varie entre $0$ et $4I_1$, car en phase l’amplitude double et l’intensité, proportionnelle à son carré, devient quatre fois plus grande.

:::dimostrazione
Élargir le carré de la somme :
$$
(E_1+E_2)^2=E_{01}^2\cos^2\omega t+E_{02}^2\cos^2(\omega t+\Delta\varphi)+2E_{01}E_{02}\cos\omega t\cos(\omega t+\Delta\varphi).
$$
Sur une période, la moyenne de chaque $\cos^2$ est de $\dfrac12$. Pour le troisième terme, nous utilisons $\cos\alpha\cos\beta=\dfrac12\left[\cos(\alpha-\beta)+\cos(\alpha+\beta)\right]$, donc
$$
\cos\omega t\cos(\omega t+\Delta\varphi)=\frac12\left[\cos\Delta\varphi+\cos(2\omega t+\Delta\varphi)\right].
$$
Le terme $\cos(2\omega t+\Delta\varphi)$ a une moyenne zéro sur une période, d’où la moyenne du produit est $\dfrac12\cos\Delta\varphi$. La moyenne du carré est de
$$
\left\langle(E_1+E_2)^2\right\rangle=\frac{E_{01}^2}{2}+\frac{E_{02}^2}{2}+E_{01}E_{02}\cos\Delta\varphi.
$$
Multiplier par $k$, les deux premiers termes deviennent $I_1$ et $I_2$. À partir des définitions de $I_1$ et $I_2$, nous avons $E_{01}E_{02}=\dfrac{2}{k}\sqrt{I_1I_2}$, donc le troisième terme multiplié par $k$ équivaut à $2\sqrt{I_1I_2}\cos\Delta\varphi$.
:::
::::

:::esempio{titolo="Franges sombres avec intensités de faisceau inégales"}
Avec $I_1=I_2=I_s$, les contributions en phase ont deux fois l’amplitude et l’intensité $4I_s$. En antiphase, les champs s’annulent. Avec $I_1=9\,\mathrm{W/m^2}$ et $I_2=4\,\mathrm{W/m^2}$, les amplitudes diffèrent. Le maximum est $(3+2)^2\,\mathrm{W/m^2}=25\,\mathrm{W/m^2}$ et le minimum est $(3-2)^2\,\mathrm{W/m^2}=1\,\mathrm{W/m^2}$. Le minimum est encore plus sombre, mais il a une intensité positive. L’interférence redistribue l’intensité entre les régions claires et sombres.
:::

:::osservazione
Avec $I_1=I_2=I_s$, nous avons $I=2I_s(1+\cos\Delta\varphi)=4I_s\cos^2\dfrac{\Delta\varphi}{2}$. Sur un intervalle de $\Delta\varphi$ égal à $2\pi$, la moyenne de $\cos\Delta\varphi$ est nulle, de sorte que l’intensité moyenne est $2I_s$, c’est-à-dire $I_1+I_2$. Les maxima sont deux fois l’intensité moyenne et les minima sont zéro, de sorte que l’énergie est redistribuée entre les régions lumineuses et sombres et le total est conservé.
:::

## Différence de marche et déphasage

:::teorema{#cammino-fase titolo="Conditions d’interférence"}
Si les sources commencent en phase et que les ondes traversent le même milieu, un chemin plus long par $\lambda$ ajoute un cycle entier. Une différence de chemin $\delta$ correspond donc à
$$
\Delta\varphi=\frac{2\pi\delta}{\lambda}.
$$
Un maximum se produit lorsque $\delta=m\lambda$, avec $m$ entier. Un minimum se produit lorsque $\delta=\left(m+\dfrac12\right)\lambda$. Pour que l’intensité minimale soit nulle, les amplitudes de champ doivent également correspondre. Avec $\lambda=600\,\mathrm{nm}$ et $\delta=1.20\,\mathrm{\mu m}=1200\,\mathrm{nm}$, la différence de phase est $4\pi$ et les ondes sont en phase. À $\delta=300\,\mathrm{nm}$, la différence de phase est $\Delta\varphi=\pi$ et les ondes sont en antiphase.

::grafico{f="cos(x);cos(x+pi)" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 nomi="φ,E" legenda="E=\cos\varphi;E=\cos(\varphi+\pi)" titolo="Pour les ondes en antiphase, chaque valeur d’une onde correspond à la valeur opposée de l’autre."}
:::

:::esempio{titolo="Ordre d’un point à l’écran"}
Deux ondes cohérentes en phase avec $\lambda=500\,\mathrm{nm}$ arrivent à un point le long de chemins qui diffèrent par $\delta=1.50\,\mathrm{\mu m}$. Comme $\dfrac{\delta}{\lambda}=\dfrac{1500}{500}=3$, le point est un maximum de l’ordre $m=3$. Avec $\lambda=600\,\mathrm{nm}$ nous avons $\dfrac{\delta}{\lambda}=2.5$, donc le même point est un minimum. Le type de point dépend du rapport $\dfrac{\delta}{\lambda}$ et donc de la couleur de la lumière.
:::

:::osservazione{#cammino-ottico titolo="Chemin optique"}
Le long des segments de longueur $\ell_j$ et de l’indice $n_j$, le nombre total de cycles est la somme de $\dfrac{n_j\ell_j}{\lambda_0}$. La **longueur du chemin optique** est la somme des produits $n_j\ell_j$. Comparer les deux longueurs de chemin optique et convertissez la différence en phase en utilisant la longueur d’onde sous vide $\lambda_0$. S’il y a une différence de phase initiale, ajoutez-la à la différence de phase de propagation.

Une plaque croisée à l’incidence normale, de l’indice $1.50$ et de l’épaisseur $600\,\mathrm{nm}$, remplace la même épaisseur d’air. Le chemin optique augmente de $(1.50-1)\cdot600\,\mathrm{nm}=300\,\mathrm{nm}$. Pour la lumière avec $\lambda_0=600\,\mathrm{nm}$, cela correspond à un déplacement de phase de $\pi$.
:::

:::esempio{titolo="Plaque devant une fente"}
Dans la configuration Young avec $\lambda=500\,\mathrm{nm}$, $L=2.0\,\mathrm m$ et $d=0.25\,\mathrm{mm}$, une fente est couverte par une plaque d’indice $1.50$ et d’épaisseur $2.0\,\mathrm{\mu m}$. Le chemin optique de cette branche augmente de $(1.50-1)\cdot2.0\,\mathrm{\mu m}=1.0\,\mathrm{\mu m}$, c’est-à-dire de longueurs d’onde de $\dfrac{1.0\,\mathrm{\mu m}}{0.50\,\mathrm{\mu m}}=2$. Le maximum central est maintenant où la différence de trajectoire géométrique compense cette augmentation, c’est-à-dire où $d\dfrac{y}{L}=1.0\,\mathrm{\mu m}$. Nous obtenons
$$
y=\frac{1.0\cdot10^{-6}\cdot2.0}{0.25\cdot10^{-3}}\,\mathrm m=8.0\,\mathrm{mm},
$$
sur le côté de la fente couverte. L’espacement des franges est de $\dfrac{\lambda L}{d}=4.0\,\mathrm{mm}$, donc le motif a changé par deux franges.
:::

## Double fente de Young

::::teorema{#young titolo="Positions des maxima et interfrange"}
Deux fentes étroites séparées par $d$ sont éclairées en phase. Dans le champ lointain, les maxima d’interférence satisfont $d\sin\theta_m=m\lambda$. L’angle $\theta_m$ est mesuré du plan normal au plan de fente. L’écran est parallèle au plan de fente à la distance $L$, et la coordonnée $y$ est mesurée à partir du point où la normale à travers le centre frappe l’écran. La géométrie de l’écran donne $y=L\tan\theta$. Pour les petits $\theta$, $\tan\theta\simeq\sin\theta$. Cela donne la position de l’ordre-$m$ maximum et de la **espacement des franges** $\Delta y$ entre maxima consécutifs.
$$
y_m\simeq\frac{m\lambda L}{d},\qquad
\Delta y\simeq\frac{\lambda L}{d}.
$$
Les minima pour deux fentes d’amplitude égale satisfont à $d\sin\theta=\left(m+\dfrac{1}{2}\right)\lambda$. Le premier minimum positif est donc à mi-chemin entre le centre et le premier maximum hors centre dans le modèle de petit angle.

:::dimostrazione
Soient $r_-$ et $r_+$ soient les distances entre le point d’écran et les fentes aux coordonnées verticales $-\dfrac d2$ et $+\dfrac d2$. Par le théorème de Pythagore, $r_-^2=L^2+\left(y+\dfrac d2\right)^2$ et $r_+^2=L^2+\left(y-\dfrac d2\right)^2$. Soustraire les carrés donne
$$
r_- - r_+=\frac{r_-^2-r_+^2}{r_-+r_+}=\frac{2dy}{r_-+r_+}.
$$
Dans le champ lointain, les deux distances sont proches de $\sqrt{L^2+y^2}$. Ainsi, $r_--r_+\simeq\dfrac{dy}{\sqrt{L^2+y^2}}=d\sin\theta$. Définit $r_--r_+=m\lambda$. Pour les petits angles, cela donne $y_m\simeq\dfrac{m\lambda L}{d}$, et la différence entre les ordres consécutifs donne $\Delta y$.
:::
::::

:::esempio{titolo="Franges sur l’écran"}
::grafico{assi=0 linee="0,-2.7 0,-1.45;0,-1.2 0,1.2;0,1.45 0,2.7;6,-2.7 6,3.25" segmenti="-0.6,0,6.2,0;0,0,6,2.25" vettori="0,1.325,6,2.25;0,-1.325,6,2.25" punti="6,0,pieno,O;6,2.25,pieno,P" etichette="-0.9,1.47,S₊;-0.9,-1.18,S₋;2.85,-0.48,L;6.2,0.9,y;4.45,2.95,écran" xmin=-1.15 xmax=7.35 ymin=-3 ymax=3.5 titolo="Les chemins des deux fentes à P ont des longueurs différentes. Le diagramme exagère la séparation des fentes."}

Avec $\lambda=600\,\mathrm{nm}$, $L=2.0\,\mathrm m$ et $d=0.30\,\mathrm{mm}$, nous obtenons $\Delta y=4.0\,\mathrm{mm}$. Les premières maxima hors centre sont à $y=\pm4.0\,\mathrm{mm}$ et les premières minima à $y\simeq\pm2.0\,\mathrm{mm}$. Le rapport $\dfrac{|y|}{L}$ est de l’ordre de $10^{-3}$, donc l’approximation du petit angle est d’accord avec le résultat.

::grafico{f="cos(pi*x)^2" xmin=-3 xmax=3 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="I/I_{\max}=\cos^2\left(\pi\dfrac{y}{\Delta y}\right)" punti="-1.5,0;-0.5,0;0.5,0;1.5,0" titolo="$u=\dfrac{y}{\Delta y}$ est la coordonnée d’écran en unités d’espacement des franges. Dans le modèle avec deux fentes étroites, les maxima sont séparés d’une frange. Les premiers points sombres se trouvent à mi-chemin entre la maxima."}
:::

:::esempio{titolo="Lumière blanche"}
Avec $d=0.30\,\mathrm{mm}$ et $L=2.0\,\mathrm m$, la première chute maximale hors centre à $y=\dfrac{\lambda L}{d}$. Pour le violet ($400\,\mathrm{nm}$), nous avons $y=2.7\,\mathrm{mm}$ et pour le rouge ($700\,\mathrm{nm}$) $y=4.7\,\mathrm{mm}$. Le maximum central a $\delta=0$ pour chaque couleur, donc au centre la lumière est blanche, tandis que sur les côtés les maxima des différentes couleurs sont à des positions différentes.

::grafico{f="cos(pi*x/2.667)^2;cos(pi*x/4.667)^2" xmin=-6 xmax=6 ymin=0 ymax=1.25 nomi="y,I/Imax" legenda="\lambda_0=400\,\mathrm{nm};\lambda_0=700\,\mathrm{nm}" titolo="La coordonnée $y$ est en millimètres. Les deux courbes partagent le maximum à l’origine et ont des périodes différentes $\dfrac{\lambda L}{d}$."}
:::

:::attenzione
La relation $y_m\simeq\dfrac{m\lambda L}{d}$ tient pour la petite $\theta$. Avec $d=2.0\,\mathrm{\mu m}$ et $\lambda=500\,\mathrm{nm}$, la troisième commande a $\sin\theta_3=0.75$, donc $\theta_3=48.6^\circ$ et $y_3=L\tan\theta_3=1.13\,L$, alors que la formule donnerait $y_3=0.75\,L$.
:::

:::esempio{titolo="Mesure d’une longueur d’onde"}
Avec $d=0.30\,\mathrm{mm}$ et $L=1.50\,\mathrm m$, dix espacements consécutifs des franges occupent $24\,\mathrm{mm}$ à l’écran. Donc $\Delta y=2.4\,\mathrm{mm}$ et de $\Delta y=\dfrac{\lambda L}{d}$ nous obtenons
$$
\lambda=\frac{\Delta y\,d}{L}=\frac{2.4\cdot10^{-3}\cdot0.30\cdot10^{-3}}{1.50}\,\mathrm m=4.8\cdot10^{-7}\,\mathrm m=480\,\mathrm{nm}.
$$
Une erreur de lecture de $1\,\mathrm{mm}$ dans la longueur mesurée affecte la portée de dix espacements de franges par environ $4\%$ et un espacement de franges par environ $42\%$.
:::

## Diffraction par une fente unique

:::teorema{#diffrazione titolo="Positions des minima"}
Une fente de largeur $a$ est uniformément éclairée à l’incidence normale. Dans le champ lointain, les minima de diffraction satisfont
$$
a\sin\theta_m=m\lambda,\qquad m=\pm1,\pm2,\ldots
$$
Au centre toutes les contributions arrivent en phase, donnant le maximum principal. Pour voir pourquoi le premier minimum se produit, diviser la fente en deux moitiés. Jumeler chaque point dans la première moitié avec un point dans la seconde à une distance de $\dfrac a2$. Dans la direction $\theta_1$, les ondes diffèrent par le chemin $\dfrac a2\sin\theta_1=\dfrac{\lambda}{2}$ et annulent. Pour un ordre positif, les intervalles adjacents $m$ peuvent être appariés entre les intervalles égaux $2m$ à travers la fente. Leur séparation est $\dfrac{a}{2m}$, donnant une différence de chemin de $\dfrac{\lambda}{2}$.

::grafico{assi=0 uguale=1 linee="0,-3 0,-2;0,2 0,3" segmenti="0,-2,0,2;0,1,0.8,-0.6;-0.82,-2,-0.82,2" vettori="0,-1,4.6,1.3;0,1,4.6,3.3" punti="0,-1,pieno,A;0,1,pieno,B;0.8,-0.6,pieno,H" etichette="-1.18,0,a;1.2,-0.65,Δs;2.35,3.45,premier minimum" xmin=-1.55 xmax=5.35 ymin=-3.15 ymax=3.8 titolo="Les ondes émises par A et B, séparées par $\dfrac a2$, se déplacent presque parallèlement. La projection AH représente la différence de chemin $\Delta s=\dfrac a2\sin\theta_1$."}
:::

:::esempio{titolo="Minimum de deuxième ordre"}
Une fente de largeur $a=0.10\,\mathrm{mm}$ est éclairée par $\lambda=500\,\mathrm{nm}$. Pour $m=2$, nous avons
$$
\sin\theta_2=\frac{2\lambda}{a}=\frac{2\cdot5.0\cdot10^{-7}}{1.0\cdot10^{-4}}=0.010.
$$
L’angle est petit, donc sur un écran à $L=2.0\,\mathrm m$ le minimum est à $y_2\simeq L\sin\theta_2=20\,\mathrm{mm}$ du centre, deux fois $y_1=10\,\mathrm{mm}$.
:::

:::teorema{#massimo-centrale titolo="Largeur du maximum central"}
Dans le champ lointain à de petits angles, le premier minimum positif est à $y_1\simeq\dfrac{\lambda L}{a}$. Le maximum central passe de $-y_1$ à $+y_1$. Sa largeur est donc
$$
w\simeq\frac{2\lambda L}{a}.
$$
Avec $a=0.20\,\mathrm{mm}$, $\lambda=600\,\mathrm{nm}$ et $L=2.0\,\mathrm m$, nous obtenons $y_1=6.0\,\mathrm{mm}$ et $w=12\,\mathrm{mm}$. Avec la distance et la longueur d’onde fixes, la moitié de l’ouverture double la largeur du motif central. À des angles plus grands, lorsque le premier minimum est à distance finie, utilisez $y_1=L\tan\left(\arcsin\left(\dfrac{\lambda}{a}\right)\right)$. Si $\dfrac{\lambda}{a}\geq1$, le premier minimum est à l’incidence du pâturage ou absent, de sorte qu’un écran plan devant la fente ne le montre pas.

::grafico{f="(sin(pi*x)/(pi*x))^2" punti="-1,0,pieno;0,1,pieno;1,0,pieno" xmin=-3 xmax=3 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="I/I_{\max}" titolo="$u=\dfrac{y}{y_1}$ est la coordonnée en unités de la distance jusqu’au premier minimum. Le maximum central s’étend du premier minimum négatif au premier minimum positif. Le point à $y=0$ est la limite de l’expression."}
:::

:::osservazione
Entre deux minima consécutifs, il y a un côté maximum de largeur $\dfrac{\lambda L}{a}$, c’est-à-dire la moitié du maximum central. L’intensité des maxima latéraux est beaucoup plus faible : le premier est d’environ $4.7\%$ du maximum central et le second d’environ $1.6\%$. Environ $90\%$ de la lumière passant par la fente atteint le maximum central.
:::

:::attenzione
La valeur $y_1=\dfrac{\lambda L}{a}$ est la distance minimale du centre. Pour $a=0.20\,\mathrm{mm}$, $\lambda=600\,\mathrm{nm}$ et $L=2.0\,\mathrm m$, nous avons $y_1=6.0\,\mathrm{mm}$, alors que la largeur du maximum central est $w=12\,\mathrm{mm}$. Si la largeur $w$ mesurée sur l’écran est utilisée à la place de $y_1$, la largeur calculée $a$ sort de moitié.
:::

:::esempio{titolo="Premier minimum à un grand angle"}
Avec $a=1.0\,\mathrm{\mu m}$ et $\lambda=500\,\mathrm{nm}$ nous avons $\sin\theta_1=\dfrac{\lambda}{a}=0.50$, donc $\theta_1=30^\circ$. Sur un écran à $L=2.0\,\mathrm m$ le premier minimum est à $y_1=L\tan30^\circ=1.15\,\mathrm m$, alors que la formule à petit angle donnerait $\dfrac{\lambda L}{a}=1.00\,\mathrm m$. Le second minimum nécessiterait $\sin\theta_2=1$, donc il n’apparaît pas sur un écran de plan.
:::

## Réseau de diffraction

:::teorema{#reticolo titolo="Maxima d’intensité d’un réseau"}
Un réseau a de nombreuses fentes parallèles avec espacement $d$. L’espacement est la distance entre les fentes adjacentes. À l’incidence normale, un maximum principal survient lorsque les ondes provenant de fentes adjacentes arrivent à un nombre entier de cycles séparés. Ainsi
$$
d\sin\theta_m=m\lambda.
$$

::grafico{assi=0 uguale=1 segmenti="0,0,4,0;0,1,0.433,0.25" vettori="0,0,3.6,2.078;0,1,3.6,3.078;0,2,3.6,4.078" punti="0,0,pieno,F₁;0,1,pieno,F₂;0,2,pieno,F₃;0.433,0.25,pieno,H" etichette="-0.45,0.5,d;1.7,0.15,θ;0.75,0.75,Δs" xmin=-1 xmax=4.2 ymin=-0.5 ymax=4.5 titolo="Les ondes laissant deux fentes adjacentes dans la direction $\theta$ ont la différence de chemin $\Delta s=d\sin\theta$, égale à la longueur de $F_1H$."}

L’augmentation du nombre de fentes éclairées à espacement fixe fait augmenter les contributions en phase au maximum. Juste loin de cette direction, la phase accumulée entre les fentes lointaines réduit la somme. Les maxima principaux sont plus étroits que pour deux fentes.

Un réseau avec des droites $500$ par millimètre a $d=\dfrac{1}{500}\,\mathrm{mm}=2.0\,\mathrm{\mu m}$. Avec $\lambda=500\,\mathrm{nm}=0.50\,\mathrm{\mu m}$, $\sin\theta_1=0.25$, donc $\theta_1\simeq14.5^\circ$. L’ordre $m=4$ est le pâturage parce que $4\lambda=d$. Seulement $m=0,\pm1,\pm2,\pm3$ atteignent un écran plan devant le réseau. Pour $|m|\lambda>d$, le sinus requis serait de plus d’un degré.

::grafico{f="cos(pi*x)^2;pow(sin(6*pi*(x+0.0000001))/(6*sin(pi*(x+0.0000001))),2)" xmin=-2 xmax=2 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="N=2;N=6" titolo="$u=\dfrac{d\sin\theta}{\lambda}$. Les maxima principaux sont à l’entier pour chaque $N$. Avec $N=6$, ils sont plus étroits et cinq minima apparaissent entre deux maxima consécutifs."}
:::

:::attenzione
Les angles des maxima principaux dépendent de $d$ et $\lambda$ et restent les mêmes si plus de droites sont éclairées. Avec $d=2.0\,\mathrm{\mu m}$ et $\lambda=500\,\mathrm{nm}$, le premier maximum est à $14.5^\circ$ avec des droites illuminées $N=100$ et $N=10\,000$. Avec plus de $N$ la maxima devient plus étroite.
:::

:::esempio{titolo="Recouvrement des ordres"}
Sur la même réseau, deux couleurs peuvent avoir un maximum à la même angle si leurs produits $m\lambda$ correspondent. La troisième commande pour $\lambda=400\,\mathrm{nm}$ et la deuxième commande pour $\lambda=600\,\mathrm{nm}$ donnent tous deux $m\lambda=1200\,\mathrm{nm}$. Avec $d=2.0\,\mathrm{\mu m}$, ils donnent $\sin\theta=0.60$ et atteignent les mêmes points sur le plan d’observation.
:::

:::esempio{titolo="Lumière blanche à travers un réseau"}
Avec $d=2.0\,\mathrm{\mu m}$ et la lumière de $400\,\mathrm{nm}$ à $700\,\mathrm{nm}$, dans la première commande $\sin\theta$ fonctionne de $0.20$ à $0.35$, c’est-à-dire de $11.5^\circ$ à $20.5^\circ$. Dans le second ordre, il s’agit de $0.40$ à $0.70$, c’est-à-dire de $23.6^\circ$ à $44.4^\circ$. Les premier et deuxième ordres ne se chevauchent pas, car $20.5^\circ<23.6^\circ$. Le troisième ordre commence à $\sin\theta=0.60$, c’est-à-dire à $36.9^\circ$, où la lumière $600\,\mathrm{nm}$ du second ordre tombe également, puisque $3\cdot400\,\mathrm{nm}=2\cdot600\,\mathrm{nm}$.
:::

::::teorema{#larghezza-massimi-reticolo titolo="Largeur des maxima d’un réseau"}
Un réseau de droites identiques $N$, avec $N$ pair et espacement $d$, est éclairée à l’incidence normale avec $\lambda$. Près du maximum de l’ordre $m$, en direction $\theta_m$ avec $\cos\theta_m\neq0$, le premier minimum se trouve à la distance angulaire
$$
\Delta\theta\simeq\frac{\lambda}{Nd\cos\theta_m}.
$$
Avec les droites illuminées $d=2.0\,\mathrm{\mu m}$ et $N=10\,000$, c’est-à-dire $2.0\,\mathrm{cm}$ de réseau, dans la première commande pour $\lambda=500\,\mathrm{nm}$, nous avons $\theta_1=14.5^\circ$ et $\Delta\theta=\dfrac{5.0\cdot10^{-7}}{10^4\cdot2.0\cdot10^{-6}\cdot0.968}\,\mathrm{rad}=2.6\cdot10^{-5}\,\mathrm{rad}$.

:::dimostrazione
Les amplitudes des ondes sont égales. Dans une direction $\theta$ proche de $\theta_m$, la différence de phase entre deux droites adjacentes est
$$
\frac{2\pi d\sin\theta}{\lambda}=2\pi m+\varepsilon,
$$
avec $\varepsilon$ petit. Le terme $2\pi m$ ne change pas la phase, donc seulement $\varepsilon$ compte. Diviser le réseau en deux moitiés de droites $\dfrac{N}{2}$. La droite $j$ de la première moitié et la droite $j+\dfrac{N}{2}$ de la seconde moitié présentent une différence de phase $\dfrac{N}{2}\varepsilon$. Si $\dfrac{N}{2}\varepsilon=\pi$, les ondes de chaque paire sont en antiphase et la somme est zéro. Pour les $\varepsilon$ plus petits, les paires ne sont pas encore en phase anti, donc le premier minimum se produit pour $\varepsilon=\dfrac{2\pi}{N}$. Selon la définition de $\varepsilon$,
$$
\frac{2\pi d}{\lambda}\left(\sin\theta-\sin\theta_m\right)=\frac{2\pi}{N},
\qquad
\sin\theta-\sin\theta_m=\frac{\lambda}{Nd}.
$$
Pour le petit $\Delta\theta=\theta-\theta_m$ nous avons $\sin\theta-\sin\theta_m\simeq\Delta\theta\cos\theta_m$. Donc $\Delta\theta\simeq\dfrac{\lambda}{Nd\cos\theta_m}$.
:::
::::

:::richiamo{titolo="Largeur des maxima d’un réseau"}
Un réseau de droites $N$ avec espacement $d$, illuminé à l’incidence normale avec la lumière de la longueur d’onde $\lambda$, a autour du maximum de l’ordre $m$ le premier minimum à la distance angulaire $\Delta\theta\simeq\dfrac{\lambda}{Nd\cos\theta_m}$.
:::

::::teorema{#potere-risolutivo titolo="Pouvoir de résolution d’un réseau"}
Deux droites spectrales de longueurs d’onde $\lambda$ et $\lambda+\Delta\lambda$ peuvent être distinguées dans l’ordre $m$ d’un réseau avec des droites illuminées $N$, selon le critère de Rayleigh, si
$$
mN\ge\frac{\lambda}{\Delta\lambda}.
$$
Le doublet de sodium ($589.0\,\mathrm{nm}$ et $589.6\,\mathrm{nm}$) est $\dfrac{\lambda}{\Delta\lambda}=\dfrac{589.0}{0.6}\simeq982$. Dans le premier ordre, il faut au moins des droites éclairées $982$, dans le second $491$ suffit.

:::dimostrazione
Les maxima d’ordre-$m$ des deux longueurs d’onde sont donnés par $d\sin\theta_m=m\lambda$ et $d\sin\theta_m'=m(\lambda+\Delta\lambda)$. La soustraction donne $d\left(\sin\theta_m'-\sin\theta_m\right)=m\Delta\lambda$. Avec la même approximation que dans la preuve précédente, la séparation angulaire $\delta\theta=\theta_m'-\theta_m$ satisfait $\sin\theta_m'-\sin\theta_m\simeq\delta\theta\cos\theta_m$, donc $\delta\theta=\dfrac{m\Delta\lambda}{d\cos\theta_m}$. Selon le critère de Rayleigh, les deux maxima sont distinguables lorsque le maximum d’une droite tombe au moins au premier minimum de l’autre, c’est-à-dire si $\delta\theta\ge\Delta\theta$, avec $\Delta\theta$ indiqué dans la case ci-dessus. Alors
$$
\frac{m\Delta\lambda}{d\cos\theta_m}\ge\frac{\lambda}{Nd\cos\theta_m},
$$
donc $mN\Delta\lambda\ge\lambda$ et donc $mN\ge\dfrac{\lambda}{\Delta\lambda}$.
:::
::::

## Comparaison des figures et pouvoir de résolution<span id="modèles-et-résolution"></span>

:::osservazione{titolo="Écartement des fentes et largeur de chaque fente"}
La séparation $d$ d’une double fente permet de définir l’espacement des franges d’interférence. La largeur $a$ de chaque fente détermine l’enveloppe de diffraction. L’augmentation de $d$ seulement rapproche les franges et laisse l’enveloppe inchangée. L’augmentation de $a$ seulement réduit l’enveloppe et laisse la formule de spacage des franges inchangée.

Pour $d=3a$, le maximum d’interférence prévu à $m=3$ coïncide avec le minimum de la première diffraction, car $\dfrac{3\lambda}{d}=\dfrac{\lambda}{a}$. Ça donne un ordre manquant. Dans le graphique, la courbe en tirets indique l’intensité maximale autorisée par l’enveloppe.

::grafico{f="(sin(pi*x/3)/(pi*x/3))^2*cos(pi*x)^2;(sin(pi*x/3)/(pi*x/3))^2" punti="-3,0;0,1;3,0" xmin=-4 xmax=4 ymin=0 ymax=1.15 nomi="u,I/Imax" legenda="I/I_{\max};\text{enveloppe}" titolo="$u=\dfrac{y}{\Delta y}$ est la coordonnée d’écran en unités d’espacement des franges. À $d=3a$, les maxima prédits à l’ordre $m=\pm3$ disparaissent au premier minimum de l’enveloppe."}
:::

:::osservazione{#risoluzione titolo="Critère de Rayleigh"}
Une ouverture circulaire de diamètre $D$ forme un motif de diffraction même pour une source ponctuelle. Pour deux sources incohérentes avec des images comparables, le critère de Rayleigh établit une séparation limitative où le maximum d’un motif tombe au premier minimum de l’autre. Pour une ouverture circulaire idéale, en radians, utiliser
$$
\theta_{\min}\simeq1.22\frac{\lambda}{D}.
$$
Avec $\lambda=500\,\mathrm{nm}$ et $D=50\,\mathrm{mm}$, la valeur est d’environ $1.22\cdot10^{-5}\,\mathrm{rad}$. Le doublement du diamètre réduit de moitié la séparation limite prévue lorsque la diffraction est l’effet dominant. La formule utilise le diamètre de l’ouverture circulaire et le facteur $1.22$. La condition $a\sin\theta=\lambda$ concerne plutôt le premier minimum d’une fente droite.
:::

:::esempio{titolo="Séparation minimale pour l’œil nu"}
Avec $D=4.0\,\mathrm{mm}$ et $\lambda=550\,\mathrm{nm}$ nous avons
$$
\theta_{\min}=1.22\,\frac{550\cdot10^{-9}}{4.0\cdot10^{-3}}\,\mathrm{rad}=1.7\cdot10^{-4}\,\mathrm{rad}.
$$
Si la diffraction est la seula limite, deux points lumineux à $10\,\mathrm m$ peuvent être distingués lorsqu’ils sont séparés d’au moins $10\,\mathrm m\cdot1.7\cdot10^{-4}=1.7\,\mathrm{mm}$.

::grafico{f="pow(sin(pi*(x+0.0000001))/(pi*(x+0.0000001)),2);pow(sin(pi*(x-1+0.0000001))/(pi*(x-1+0.0000001)),2)" xmin=-3 xmax=4 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="\text{Source 1};\text{Source 2}" titolo="Deux schémas de diffraction identiques avec le maximum de la seconde au premier minimum du premier, comme dans le critère de Rayleigh. Le profil est celui de la fente droite, utilisé comme illustration."}
:::
