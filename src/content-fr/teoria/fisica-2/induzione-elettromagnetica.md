---
titolo: "Induction électromagnétique"
sommario: "Une variation du flux magnétique à travers un circuit y induit une force électromotrice. Calcul de cette force pour une tige mobile et une spire en rotation, puis étude de l’inductance, du circuit RL et de l’énergie stockée dans le champ magnétique."
---

## Flux magnétique à travers un circuit et loi de Faraday-Neumann-Lenz

Dans ce chapitre, les circuits sont dans le vide ou dans l’air. Les courants varient assez lentement pour qu’on puisse appliquer à chaque instant les lois des circuits en courant continu. C’est le régime quasi stationnaire.

:::richiamo{titolo="Flux d’un champ de vecteurs"}
Le flux d’un champ $\vec{F}$ à travers une surface orientée $S$ de normale unitaire $\hat{n}$ vaut $\displaystyle\iint_S \vec{F} \cdot \hat{n}\,dS$. Si le champ est uniforme et la surface plane d’aire $A$, le flux vaut $F A\cos\theta$, où $\theta$ est l’angle entre $\vec{F}$ et $\hat{n}$. Voir le chapitre d’Analyse II sur les surfaces, les flux et les théorèmes de Gauss et de Stokes.
:::

:::definizione{#flusso-concatenato titolo="Flux magnétique lié au circuit"}
Soient $\gamma$ un circuit fermé orienté et $S$ une surface de bord $\gamma$. Le sens de la normale $\hat{n}$ est lié à l’orientation de $\gamma$ par la règle de la main droite. Le **flux magnétique lié** au circuit $\gamma$ est
$$
\Phi_B = \iint_S \vec{B} \cdot \hat{n}\,dS .
$$
Le flux de $\vec{B}$ à travers une surface fermée est zéro, selon la loi de Gauss pour le magnétisme (voir le sujet sur les sources du champ magnétique) ; donc $\Phi_B$ est le même pour toutes les surfaces dont la limite est $\gamma$ et dépend uniquement du circuit. L’unité de mesure est le **weber**, $1\,\mathrm{Wb} = 1\,\mathrm{T \cdot m^2}$. Pour une bobine de tours identiques $N$ la liaison de flux est $N$ fois le flux à travers un tour ; dans un champ uniforme, avec des tours plats de la surface $A$, il est égal à $\Phi_B = N B A\cos\theta$.

::grafico{assi=0 vettori="-0.5,1.2,-0.5,3.2,B;3,2,2.3,3.21" linee="0.6,0 0.6,4.2;1.5,0 1.5,4.2;2.4,0 2.4,4.2;3.6,0 3.6,4.2;4.5,0 4.5,4.2;5.4,0 5.4,4.2;1.79,1.3 4.21,2.7" segmenti="3,2,3,3.4" punti="3,2,pieno" etichette="2.84,2.72,θ;1.95,3.3,n̂" xmin=-1.0 xmax=6.2 ymin=-0.3 ymax=4.5 uguale=1 titolo="Boucle plate vue bord-on dans un champ uniforme $\vec{B}$ : la liaison de flux est $B A\cos\theta$, où $\theta$ est l’angle entre $\vec{B}$ et la normale $\hat{n}$"}

:::

:::teorema{#legge-faraday titolo="Loi de Faraday-Neumann-Lenz"}
C’est une loi expérimentale. Lorsque le flux magnétique lié à un circuit varie dans le temps, une **force électromotrice induite** est généré dans le circuit,
$$
\mathcal{E} = -\frac{d\Phi_B}{dt} ,
$$
où $\mathcal{E}$ est positif s’il agit dans la direction du circuit associé à la $\hat{n}$ normale par la règle de droite. Le f.é.m. est déterminé par la vitesse à laquelle le flux change, quelle que soit la valeur du flux ; le signe moins exprime la loi de Lenz sur la direction du courant induit. Si le flux varie uniformément pendant l’intervalle $\Delta t$, la valeur f.é.m. est $-\dfrac{\Delta\Phi_B}{\Delta t}$ ; en général, ce rapport est **moyenne**.

Par exemple, si le champ perpendiculaire à une bobine de tours $100$ avec la surface $20\,\mathrm{cm^2}$ augmente uniformément de $0$ à $0{,}60\,\mathrm{T}$ dans $0{,}15\,\mathrm{s}$, la liaison de flux augmente de $100 \cdot 20 \cdot 10^{-4} \cdot 0{,}60\,\mathrm{Wb} = 0{,}12\,\mathrm{Wb}$ et l’amplitude de l’f.é.m. est de $\dfrac{0{,}12}{0{,}15}\,\mathrm{V} = 0{,}80\,\mathrm{V}$.
:::

:::osservazione{#modi-di-variare-il-flusso titolo="Comment faire varier le flux magnétique"}
Pour une boucle plate dans un champ uniforme, nous avons $\Phi_B = B A\cos\theta$, donc le flux varie si au moins un des trois facteurs change.

- La norme du champ varie, par exemple parce que le courant qui le génère varie ou parce qu’un aimant s’approche ; la boucle est au repos.
- La zone de la boucle varie, comme quand une tige glisse sur deux rails de conduite ; l’un parle alors de *mouvemental* f.é.m..
- L’angle $\theta$ varie, comme dans une boucle tournant dans le champ ; c’est le principe de l’alternateur.

La loi Faraday-Neumann-Lenz décrit les trois cas avec la même formule. Dans le premier cas, l’f.é.m. est dû à un champ électrique induit ; dans les deux autres, il est dû à la force de Lorentz sur les charges du conducteur en mouvement.
:::

## Courant induit et loi de Lenz

:::definizione{#corrente-indotta titolo="Courant induit"}
Si le circuit dans lequel l’f.é.m. $\mathcal{E}$ induit est généré est fermé et possède une résistance totale $R$, et si l’auto-induction du circuit est négligeable, le **courant induit** dans ce circuit est
$$
i = \frac{\mathcal{E}}{R} = -\frac{1}{R}\,\frac{d\Phi_B}{dt} .
$$
Le courant induit n’existe que si le flux varie. Si le circuit est ouvert, une différence de potentiel égale à $\mathcal{E}$ est mesurée à travers l’écart, alors que le courant est nul.
:::

::::teorema{#carica-indotta titolo="Charge induite et loi de Felici"}
Considérer un circuit de résistance $R$, avec une auto-induction négligeable, dont le lien de flux passe de la valeur $\Phi_1$ au temps $t_1$ à la valeur $\Phi_2$ au temps $t_2$. La charge qui traverse une section transversale du circuit pendant l’intervalle $[t_1, t_2]$ est
$$
q = \int_{t_1}^{t_2} i\,dt = -\frac{\Phi_2 - \Phi_1}{R} .
$$
La charge dépend uniquement du changement de flux, quelle que soit la vitesse à laquelle elle se produit, et pour cette raison une mesure de charge permet de mesurer un champ magnétique. Si une boucle circulaire de rayon $5{,}0\,\mathrm{cm}$ et de résistance $0{,}20\,\mathrm{\Omega}$ est retirée d’un champ perpendiculaire de $0{,}40\,\mathrm{T}$, la charge qui passe à travers elle a norme $\dfrac{0{,}40 \cdot \pi \cdot 0{,}050^2}{0{,}20}\,\mathrm{C} \approx 16\,\mathrm{mC}$, que l’extraction soit lente ou rapide.

:::dimostrazione
Par la définition du courant induit $i = -\dfrac{1}{R}\,\dfrac{d\Phi_B}{dt}$, et $R$ est constante. Intégration entre $t_1$ et $t_2$, par le théorème fondamental du calcul que nous obtenons
$$
q = -\frac{1}{R} \int_{t_1}^{t_2} \frac{d\Phi_B}{dt}\,dt = -\frac{\Phi_2 - \Phi_1}{R} .
$$
:::
::::

:::osservazione{#legge-di-lenz titolo="Sens du courant induit et loi de Lenz"}
En raison du signe moins dans la loi Faraday-Neumann-Lenz, le courant induit coule dans la direction dans laquelle le champ magnétique qu’il génère s’oppose au **changement** dans le flux qui l’a produit. En pratique, on procède en trois étapes : déterminer si le flux à travers le circuit augmente ou diminue ; déduire la direction du champ induit à l’intérieur du circuit, en face du champ externe si le flux augmente et dans la même direction s’il diminue ; obtenir la direction du courant avec la règle de droite.

La loi de Lenz est une conséquence de la conservation de l’énergie. Si le courant induit amplifiait la variation de flux, celle-ci s’accentuerait spontanément et le circuit produirait de l’énergie électrique sans recevoir de travail de l’extérieur.

::grafico{assi=0 curve="2*cos(t),2*sin(t),0,6.29" vettori="-0.7,2,0.7,2,i;0.7,-2,-0.7,-2" etichette="-1.1,1.0,⊙;1.1,1.0,⊙;-1.1,-1.0,⊙;1.1,-1.0,⊙;-2.9,1.6,⊙;2.9,1.6,⊙;-2.9,-1.6,⊙;2.9,-1.6,⊙;0,-0.05,⊗ B′;2.75,0.3,B ⊙" xmin=-3.4 xmax=3.4 ymin=-2.6 ymax=2.6 uguale=1 titolo="Le champ externe $\vec{B}$, pointant de la page, augmente : le courant induit circule dans le sens horaire et génère à l’intérieur de la boucle le champ $\vec{B}\,'$ pointant dans la page, qui s’oppose à l’augmentation du flux"}

:::

:::attenzione{#lenz-variazione}
Le champ induit est opposé au *changement* dans le flux, et donc il est dans la même direction que le champ externe lorsque ce dernier diminue. Si le champ extérieur de la figure diminuait, le flux extérieur diminuerait ; le courant induit se répandrait dans le sens antihoraire et générerait un champ extérieur, dans la même direction que $\vec{B}$, ce qui compense en partie la diminution.
:::

## Force électromotrice de mouvement

:::richiamo{titolo="Force de Lorentz"}
Une charge $q$ se déplaçant avec la vitesse $\vec{v}$ dans un champ magnétique $\vec{B}$ est soumise à la force $\vec{F} = q\,\vec{v} \times \vec{B}$ ; un fil droit de longueur $\ell$ portant le courant $I$ dans un champ uniforme est soumis à la force $\vec{F} = I\,\vec{\ell} \times \vec{B}$, avec $\vec{\ell}$ orienté comme le courant. Voir le sujet sur le champ magnétique et la force de Lorentz.
:::

::::teorema{#fem-mozionale titolo="Force électromotrice d’une tige mobile"}
Une tige de conduite droite de longueur $\ell$ se translaté à vitesse constante $\vec{v}$ dans un champ magnétique uniforme $\vec{B}$, avec $\vec{v}$, $\vec{B}$ et la tige mutuellement perpendiculaire. Ensuite, la force électromotrice générée entre les extrémités de la tige est
$$
\mathcal{E} = B \ell v .
$$
Si la tige ferme un circuit en glissant sur deux rails conducteurs, le même f.é.m. est obtenu de la loi Faraday-Neumann-Lenz, parce que la zone du circuit change. Une tige $20\,\mathrm{cm}$ se déplaçant de longue date à $3{,}0\,\mathrm{m/s}$ dans un champ de $0{,}50\,\mathrm{T}$ a à travers ses extrémités le f.é.m. $0{,}50 \cdot 0{,}20 \cdot 3{,}0\,\mathrm{V} = 0{,}30\,\mathrm{V}$.

::grafico{assi=0 linee="0,2 7,2;0,0 7,0;0,2 0,1.6 0.3,1.5 -0.3,1.3 0.3,1.1 -0.3,0.9 0.3,0.7 -0.3,0.5 0,0.4 0,0" poligoni="4.42,-0.3 4.58,-0.3 4.58,2.3 4.42,2.3" vettori="4.7,1.3,5.9,1.3,v;4.3,0.7,3.1,0.7,F;3.0,2.3,1.8,2.3,i" etichette="-0.75,1.0,R;1.4,1.4,⊗;2.6,1.4,⊗;1.4,0.6,⊗;2.6,0.6,⊗;5.6,0.5,⊗;6.6,1.5,⊗;6.6,0.5,⊗;4.85,-0.35,ℓ;6.8,2.4,B ⊗" xmin=-1.2 xmax=7.2 ymin=-0.7 ymax=2.8 uguale=1 titolo="Rode sur deux rails dans un champ $\vec{B}$ pointant vers la page : la tige se déplace vers la droite, le courant induit se déplace dans le sens antihoraire et la force magnétique $\vec{F}$ sur la tige s’oppose au mouvement"}

:::dimostrazione
Les charges libres de la tige, entraînées dans son mouvement, sont soumises à la **Force de Lorentz** $q\,\vec{v} \times \vec{B}$. Puisque $\vec{v}$ et $\vec{B}$ sont perpendiculaires, la force est de norme $q v B$ et est dirigée le long de la tige. Le f.é.m. est le travail par charge unitaire effectué par cette force le long de la tige, donc
$$
\mathcal{E} = \frac{q v B\,\ell}{q} = B \ell v .
$$
Dans le circuit fermé par les rails, $x$ est la distance de la tige par rapport au côté fixe ; la zone du circuit est $\ell x$, et avec la normale parallèle à $\vec{B}$, le flux est $\Phi_B = B \ell x$. Par la **Loi de Faraday-Neumann-Lenz**, la norme de la masse est $\left| \dfrac{d\Phi_B}{dt} \right| = B \ell \dfrac{dx}{dt} = B \ell v$, en accord avec le calcul précédent.
:::
::::

:::osservazione{#fem-mozionale-generale titolo="Expression générale de la force électromotrice de mouvement"}
Si un circuit, ou une partie de celui-ci, se déplace dans un champ magnétique statique, l’f.é.m. est la ligne fermée intégrale de la force de Lorentz par charge unitaire :
$$
\mathcal{E} = \oint_\gamma \left( \vec{v} \times \vec{B} \right) \cdot d\vec{\ell} ,
$$
où $\vec{v}$ est la vitesse de l’élément $d\vec{\ell}$. Seules les pièces mobiles contribuent. Pour une barre de longueur $\ell$ tournant avec une vitesse angulaire $\omega$ environ une extrémité, dans un plan perpendiculaire à un champ uniforme, l’élément à la distance $s$ de l’axe a donc la vitesse $\omega s$,
$$
\mathcal{E} = \int_0^\ell B\,\omega s\,ds = \frac{1}{2} B \omega \ell^2 .
$$
Pour $B = 0{,}40\,\mathrm{T}$, $\ell = 0{,}50\,\mathrm{m}$ et $\omega = 20\,\mathrm{rad/s}$, nous obtenons $\mathcal{E} = 1{,}0\,\mathrm{V}$. Le même résultat est obtenu pour le disque Faraday, un disque conducteur de rayon $\ell$ tournant autour de son propre axe, entre le centre et la jante.
:::

## Tige sur rails, forces et bilan énergétique

:::richiamo{titolo="Équations différentielles linéaires du premier ordre"}
L’équation $y' + a\,y = b$, avec les constantes $a \neq 0$ et $b$, avec l’état initial $y(0) = y_0$, a la solution unique
$$
y(t) = \frac{b}{a} + \left( y_0 - \frac{b}{a} \right) e^{-a t} .
$$
Si $a > 0$, la solution tend à la valeur $\dfrac{b}{a}$ comme $t \to +\infty$. Voir le sujet de l’analyse mathématique 1 sur les équations différentielles.
:::

::::teorema{#sbarretta-su-binari titolo="Tige lancée sur des rails"}
Deux rails parallèles de conduite horizontaux, séparés par une distance $\ell$, sont fermés par une résistance $R$ et immergés dans un champ uniforme $\vec{B}$ perpendiculairement à leur plan. Une tige de conduite de masse $m$ glisse sans frottement sur les rails, perpendiculairement à eux, et à l’époque $t = 0$ a une vitesse $v_0$. Les résistances des rails et de la tige et de l’auto-induction sont négligeables. Ensuite, la tige est soumise à la force de freinage magnétique de norme
$$
F = \frac{B^2 \ell^2 v}{R} ,
$$
et la vitesse diminue selon la loi
$$
v(t) = v_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{m R}{B^2 \ell^2} .
$$
La tige s’arrête seulement asymptotiquement, après avoir couvert la distance $v_0 \tau$. Avec $m = 0{,}10\,\mathrm{kg}$, $R = 0{,}50\,\mathrm{\Omega}$, $B = 0{,}50\,\mathrm{T}$, $\ell = 0{,}40\,\mathrm{m}$ et $v_0 = 2{,}0\,\mathrm{m/s}$, nous avons $\tau = 1{,}25\,\mathrm{s}$, et la distance parcourue est $2{,}5\,\mathrm{m}$.

::grafico{f="exp(-x)+0*sqrt(x)" segmenti="0,1,1,0" punti="0,1,pieno;1,0.368,pieno" xmin=-0.3 xmax=4.6 ymin=-0.2 ymax=1.3 nomi="t,v" legenda="v(t) = v_0\,e^{-\frac{t}{\tau}}" titolo="Vitesse de la tige, en unités de $v_0$, avec le temps en unités de $\tau$ : la tangente à l’origine rencontre l’axe temporel à $t = \tau$, où $v = \dfrac{v_0}{e} \approx 0{,}37\,v_0$"}

:::dimostrazione
Par le théorème sur l’f.é.m. d’une tige en mouvement, l’f.é.m. $B \ell v$ agit dans le circuit, donc le courant $I = \dfrac{B \ell v}{R}$ coule. La tige transportant le courant est soumise à la force $I\,\vec{\ell} \times \vec{B}$, de norme $I \ell B = \dfrac{B^2 \ell^2 v}{R}$ ; par la loi de Lenz, la force s’oppose au mouvement, car le courant induit s’oppose à l’augmentation de la zone du circuit. Le poids et la force normale des rails sont perpendiculaires au mouvement, donc **La deuxième loi de Newton** le long des rails donne
$$
m\,\frac{dv}{dt} = -\frac{B^2 \ell^2}{R}\,v
\quad\Longrightarrow\quad
\frac{dv}{dt} + \frac{1}{\tau}\,v = 0 .
$$
Il s’agit d’une équation linéaire de premier ordre avec $a = \dfrac{1}{\tau}$ et $b = 0$, donc avec $v(0) = v_0$ la solution est $v(t) = v_0\,e^{-\frac{t}{\tau}}$. La distance parcourue est $\displaystyle\int_0^{+\infty} v_0\,e^{-\frac{t}{\tau}}\,dt = v_0 \tau$.
:::
::::

:::osservazione{#bilancio-energetico-sbarretta titolo="Bilan énergétique"}
La puissance de la force de freinage magnétique est $-F v = -\dfrac{B^2 \ell^2 v^2}{R}$ et la puissance dissipée dans la résistance par le chauffage Joule est $R I^2 = \dfrac{B^2 \ell^2 v^2}{R}$. Les deux puissances sont égales en valeur absolue, de sorte que l’énergie cinétique perdue par la tige est entièrement convertie en chaleur dans la résistance ; pour la tige lancée, la chaleur totale est $\dfrac{1}{2} m v_0^2$. Si au contraire une force externe maintient la tige à vitesse constante, elle doit équilibrer la force de freinage, et sa puissance $F v$ est égale à la puissance électrique $\mathcal{E} I$ fournie au circuit.

Sur les rails verticaux, avec la tige tombante, le poids $mg$ est constant et la force de freinage augmente avec la vitesse ; la tige atteint la **vitesse terminale** auquel les deux forces équilibrent, $v_{\text{lim}} = \dfrac{m g R}{B^2 \ell^2}$.
:::

## Spire en rotation et alternateur

::::teorema{#spira-rotante titolo="Force électromotrice dans une spire en rotation"}
Une bobine de $N$ tours plats de la surface $A$ tourne avec une vitesse angulaire constante $\omega$ autour d’un axe perpendiculaire à un champ magnétique uniforme $\vec{B}$, et à l’époque $t = 0$ la normale aux tours est parallèle à $\vec{B}$. La force électromotrice induite dans la bobine est donc
$$
\mathcal{E}(t) = N B A \omega \sin(\omega t) .
$$
La valeur de l’f.é.m. est **alternance**, avec une valeur maximale $\mathcal{E}_{\max} = N B A \omega$ et une fréquence égale à la fréquence de rotation $f = \dfrac{\omega}{2\pi}$. La valeur maximale est atteinte lorsque le plan des spires est parallèle à $\vec{B}$. Le flux est alors nul et sa vitesse de variation est maximale. Pour une bobine de tours $100$ de la surface $0{,}010\,\mathrm{m^2}$ tournant à des tours $50$ par seconde dans un champ de $0{,}20\,\mathrm{T}$, nous avons $\omega = 2\pi \cdot 50\,\mathrm{rad/s}$ et $\mathcal{E}_{\max} \approx 63\,\mathrm{V}$.

::grafico{f="cos(x);sin(x)" xmin=-0.4 xmax=13.2 ymin=-1.5 ymax=1.7 nomi="ωt,y" legenda="\dfrac{\Phi_B}{NBA};\dfrac{\mathcal{E}}{NBA\omega}" titolo="L’f.é.m. est un flux de masse de la boucle tournante, divisé par leurs valeurs maximales respectives : l’f.é.m. est de norme maximale lorsque le flux disparaît"}

:::dimostrazione
Au temps $t$, l’angle entre la normale et le champ est $\theta = \omega t$, de sorte que la liaison de flux est $\Phi_B(t) = N B A\cos(\omega t)$. Par la **Loi de Faraday-Neumann-Lenz**
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} = N B A \omega \sin(\omega t) .
$$
:::
::::

:::osservazione{#alternatore titolo="Alternateur"}
Un **alternateur** est un ensemble de bobines tournant dans un champ magnétique par une turbine ou un moteur, dont les extrémités sont reliées au circuit externe par des contacts coulissants. Si le circuit externe est une résistance $R$ et que la résistance de la bobine est négligeable, la puissance instantanée est $\dfrac{\mathcal{E}^2}{R} = \dfrac{\mathcal{E}_{\max}^2}{R}\sin^2(\omega t)$ ; puisque la valeur moyenne de $\sin^2(\omega t)$ sur une période est $\dfrac{1}{2}$, la puissance moyenne est
$$
P_m = \frac{\mathcal{E}_{\max}^2}{2 R} .
$$
Par la loi de Lenz, les forces magnétiques sur la bobine transportant du courant s’opposent à la rotation ; le moteur doit donc fournir un couple, et la puissance mécanique qu’il dépense est égale à la puissance électrique fournie. Pour les valeurs de rms et les circuits à courant alternatif, voir le sujet sur les oscillations électriques et les circuits à courant alternatif.
:::

## Champ électrique induit

:::richiamo{titolo="Circulation et théorème de Stokes"}
La circulation d’un champ $\vec{F}$ le long d’une courbe fermée $\gamma$ est la ligne intégrale $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell}$. Par théorème de Stokes, si $S$ est une surface avec la limite $\gamma$ et l’orientation cohérente, $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n}\,dS$. Voir l’analyse mathématique 2 sujets sur les courbes et les intégrales de ligne et sur les surfaces, les flux, et les théorèmes de Gauss et Stokes.
:::

:::teorema{#faraday-forma-integrale titolo="Forme intégrale de la loi de Faraday"}
C’est un postulat de l’électromagnétisme, qui étend la loi Faraday-Neumann-Lenz à toute courbe fermée, même en l’absence de conducteurs. Pour chaque courbe fermée orientée stationnaire $\gamma$, limite d’une surface $S$,
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = -\frac{d}{dt} \iint_S \vec{B} \cdot \hat{n}\,dS .
$$
Un champ magnétique variable dans le temps génère donc un **champ électrique induit**, qui existe même s’il n’y a pas de charge ou de conducteur ; un conducteur placé le long de $\gamma$ révèle sa présence par un courant. Par le théorème de Stokes la loi est équivalente à la forme locale $\nabla \times \vec{E} = -\dfrac{\partial \vec{B}}{\partial t}$, qui est une des équations de Maxwell ; voir le sujet sur les équations de Maxwell et les ondes électromagnétiques.
:::

:::attenzione{#campo-indotto-non-conservativo}
Le champ électrique induit n’est *pas* conservateur, et le potentiel électrique n’est pas défini pour lui. Le long du cercle de rayon $r$ coaxial avec un solénoïde dans lequel le champ varie, la circulation de $\vec{E}$ est non nulle ; par conséquent, le travail effectué par le champ sur une charge passant d’un point $P$ à un point $Q$ du cercle dépend de l’arc parcouru, et il n’y a pas de fonction $V$ avec $\vec{E} = -\nabla V$. Le champ électrostatique produit par les charges fixes a plutôt une circulation nulle, comme le montre le sujet sur le potentiel électrique.
:::

::::teorema{#campo-indotto-solenoide titolo="Champ électrique induit par un solénoïde"}
Un solénoïde droit infini du rayon $a$ contient un champ magnétique uniforme $B(t)$, parallèle à l’axe, qui varie dans le temps ; à l’extérieur, le champ magnétique est zéro. Ensuite, les lignes de champ du champ électrique induit sont des cercles coaxiaux avec le solénoïde et, à la distance $r$ de l’axe, la norme du champ est
$$
E(r) =
\begin{cases}
\dfrac{r}{2} \left| \dfrac{dB}{dt} \right| & \text{si } r \leq a \\[10pt]
\dfrac{a^2}{2 r} \left| \dfrac{dB}{dt} \right| & \text{si } r \geq a
\end{cases}
$$
Le champ se développe linéairement à l’intérieur, est maximum à la surface du solénoïde et diminue comme $\dfrac{1}{r}$ à l’extérieur, où le champ magnétique est zéro. Avec $a = 2{,}0\,\mathrm{cm}$ et $\left| \dfrac{dB}{dt} \right| = 0{,}50\,\mathrm{T/s}$, le champ est égal à $2{,}5\,\mathrm{mV/m}$ à la fois à $1{,}0\,\mathrm{cm}$ et à $4{,}0\,\mathrm{cm}$ de l’axe, et à $5{,}0\,\mathrm{mV/m}$ à la surface.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" xmin=-0.3 xmax=4.6 ymin=-0.2 ymax=1.3 nomi="r,E" legenda=0 titolo="Norme du champ électrique induit en fonction de la distance $r$ à l’axe, avec $r$ en unités du rayon $a$ et $E$ en unités de $\dfrac{a}{2} \left| \dfrac{dB}{dt} \right|$"}

:::dimostrazione
Le système est invariant sous rotations autour de l’axe et des translations le long de l’axe, de sorte que les lignes de champ du champ induit sont des cercles coaxiaux et la norme $E$ dépend seulement de $r$. Nous appliquons **Forme intégrale de la loi de Faraday** au cercle de rayon $r$, orienté de sorte que la normale sur le disque soit dans la même direction que $\vec{B}$. Le champ $\vec{E}$ est tangent et a une norme constante le long du cercle, donc la circulation est égale à $2\pi r\,E$, jusqu’à la signature. Le flux magnétique est $\pi r^2 B$ si $r \leq a$, et $\pi a^2 B$ si $r \geq a$, puisque le champ est zéro à l’extérieur du solénoïde. L’équation des grandeurs que nous obtenons
$$
2\pi r\,E = \pi r^2 \left| \frac{dB}{dt} \right|
\quad \text{ou} \quad
2\pi r\,E = \pi a^2 \left| \frac{dB}{dt} \right| ,
$$
D’où les deux expressions de $E(r)$ suivent.
:::
::::

:::osservazione{#correnti-parassite titolo="Courants de Foucault"}
Dans un bloc conducteur qui se déplace dans un champ magnétique, ou qui est situé dans un champ variable, le champ électrique induit entraîne des courants fermés à l’intérieur du matériau, appelés courants **courants de eddy** ou Foucault. Par la loi de Lenz, ils s’opposent à la cause qui les génère, ils ralentissent le conducteur, et ils dissipent l’énergie par le chauffage Joule. Le premier effet est exploité dans les freins électromagnétiques, le second dans les plaques de cuisson à induction. Dans les noyaux de transformateurs, les courants de tourbillon sont un défaut, et ils sont réduits en construisant le noyau des laminations isolées les uns des autres.
:::

## Auto-induction et inductance

:::definizione{#induttanza titolo="Inductance"}
Un circuit transportant le courant $i$ génère un champ magnétique qui, par la loi Biot-Savart, est proportionnel à $i$ à chaque point ; par conséquent, le flux de son propre champ lié au circuit est également proportionnel à $i$. Le coefficient **Inductance** (ou auto-inductance) du circuit est la constante
$$
L = \frac{\Phi_B}{i} ,
$$
où $\Phi_B$ est le flux auto-lié. Dans le vide $L$ dépend uniquement de la forme et de la taille du circuit. L’unité de mesure est le **herbe**, $1\,\mathrm{H} = 1\,\mathrm{Wb/A} = 1\,\mathrm{V \cdot s/A}$. Un composant conçu pour avoir une inductance importante, habituellement une bobine, est appelé un inducteur.
:::

::::teorema{#fem-autoindotta titolo="Force électromotrice d’auto-induction"}
Si le courant dans un circuit rigide d’inductance $L$ varie dans le temps, l’f.é.m. auto-induit généré dans le circuit est
$$
\mathcal{E}_L = -L\,\frac{di}{dt} .
$$
Par la loi de Lenz l’f.é.m. auto-induit s’oppose au changement du courant ; l’inductance est donc l’analogue électrique de masse, qui s’oppose au changement de vitesse. Si le courant dans une bobine avec $L = 0{,}20\,\mathrm{H}$ augmente de $50\,\mathrm{A}$ par seconde, un f.é.m. de norme $0{,}20 \cdot 50\,\mathrm{V} = 10\,\mathrm{V}$ est généré à travers lui, dirigé en face du courant.

:::dimostrazione
Le flux auto-lié est $\Phi_B = L i$ et $L$ est constant parce que le circuit est rigide. Par la **Loi de Faraday-Neumann-Lenz**
$$
\mathcal{E}_L = -\frac{d\Phi_B}{dt} = -\frac{d(L i)}{dt} = -L\,\frac{di}{dt} .
$$
:::
::::

:::richiamo{titolo="Champ magnétique d’un solénoïde"}
À l’intérieur d’un solénoïde droit infini avec des tours $n$ par unité de longueur, portant le courant $i$, le champ magnétique est uniforme, parallèle à l’axe et de norme $B = \mu_0 n i$ ; à l’extérieur, il est nul. Voir le sujet sur les sources du champ magnétique.
:::

::::teorema{#induttanza-solenoide titolo="Inductance d’un solénoïde"}
Un solénoïde de longueur $\ell$, avec des tours $N$ de la surface $A$, long par rapport au rayon des tours de sorte que les effets de bord sont négligeables, a inductance
$$
L = \frac{\mu_0 N^2 A}{\ell} = \mu_0 n^2 A \ell , \qquad n = \frac{N}{\ell} .
$$
L’inductance augmente avec le carré du nombre de tours, parce que le doublement de $N$ double à la fois le champ et le nombre de tours croisés par le flux. Un solénoïde avec $N = 400$, $\ell = 20\,\mathrm{cm}$ et des tours de rayon $1{,}0\,\mathrm{cm}$ a $L = \dfrac{4\pi \cdot 10^{-7} \cdot 400^2 \cdot \pi \cdot 0{,}010^2}{0{,}20}\,\mathrm{H} \approx 0{,}32\,\mathrm{mH}$.

:::dimostrazione
Avec $n = \dfrac{N}{\ell}$ et un courant $i$, le champ intérieur est uniforme et vaut $B = \mu_0 \dfrac{N}{\ell}\,i$. Le flux à travers un tour est $B A$, donc le flux lié aux tours $N$ est
$$
\Phi_B = N B A = \frac{\mu_0 N^2 A}{\ell}\,i .
$$
Par la définition de l’inductance $L = \dfrac{\Phi_B}{i} = \dfrac{\mu_0 N^2 A}{\ell}$.
:::
::::

## Circuit RL

:::osservazione{#maglia-con-induttore titolo="Loi des mailles en présence d’une bobine"}
Dans un circuit avec un inducteur idéal, sans résistance, la règle de boucle est appliquée en traitant l’f.é.m. auto-induit comme une source, c’est-à-dire en réglant la somme des f.é.m. autour de la boucle égale à la somme de la tension qui tombe $R i$. Pour une boucle avec une source idéale $\mathcal{E}$, une résistance $R$ et un inducteur $L$ en série, nous avons donc
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i .
$$
La différence de potentiel entre les inducteurs est de $L\,\dfrac{di}{dt}$ et une bobine réelle est représentée comme un inducteur idéal en série avec sa résistance. Pour les lois de Kirchhoff, voir le sujet sur le courant électrique et les circuits à courant continu.

::grafico{assi=0 curve="4+0.35*abs(sin(t)),2.2-0.35*t/pi,0,12.566" linee="0,0 0,1.4;-0.22,1.4 0.22,1.4;-0.45,1.6 0.45,1.6;0,1.6 0,3 1.2,3;1.2,3 1.9,3.4;2.0,3 2.4,3 2.5,3.2 2.7,2.8 2.9,3.2 3.1,2.8 3.3,3.2 3.5,2.8 3.6,3 4,3 4,2.2;4,0.8 4,0 0,0" punti="1.2,3,pieno;2.0,3,pieno" vettori="2.6,-0.3,1.4,-0.3,i" etichette="0.65,1.45,ℰ;-0.75,1.75,+;-0.75,1.2,−;3.0,3.55,R;4.85,1.5,L;1.55,3.7,T" xmin=-1.2 xmax=5.4 ymin=-0.7 ymax=4 uguale=1 titolo="Circuit RL : lorsque le commutateur $T$ est fermé, le courant augmente progressivement jusqu’à la valeur $\dfrac{\mathcal{E}}{R}$"}

:::

::::teorema{#circuito-rl-chiusura titolo="Fermeture d’un circuit RL"}
Dans un circuit composé d’une source idéale de constante f.é.m. $\mathcal{E}$, d’une résistance $R$ et d’un inducteur $L$ en série, l’interrupteur est fermé au temps $t = 0$, lorsque le courant est nul. Puis pour $t \geq 0$
$$
i(t) = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) , \qquad \tau = \frac{L}{R} .
$$
La quantité $\tau$ est la **constante de temps** du circuit. À l’instant, le commutateur ferme le courant est zéro et sa dérivée est égale à $\dfrac{\mathcal{E}}{L}$, parce que l’f.é.m. entier de la source est équilibré par l’f.é.m. auto-induit ; comme $t \to +\infty$, le courant tend vers $\dfrac{\mathcal{E}}{R}$, comme dans un circuit sans inducteur. Avec $\mathcal{E} = 6{,}0\,\mathrm{V}$, $R = 3{,}0\,\mathrm{\Omega}$ et $L = 0{,}12\,\mathrm{H}$, nous avons $\tau = 40\,\mathrm{ms}$, le courant à l’état d’équilibre est $2{,}0\,\mathrm{A}$ et après un temps $\tau$, le courant est égal à $2{,}0 \cdot (1 - e^{-1})\,\mathrm{A} \approx 1{,}3\,\mathrm{A}$.

::grafico{f="1-exp(-x)+0*sqrt(x);exp(-x)+0*sqrt(x)" asintoti="y=1" segmenti="1,0,1,0.632;0,0.632,1,0.632" punti="1,0.632,pieno;1,0.368,pieno" xmin=-0.3 xmax=5.2 ymin=-0.2 ymax=1.35 nomi="t,i" legenda="\text{fermeture : } 1 - e^{-\frac{t}{\tau}};\text{ouverture : } e^{-\frac{t}{\tau}}" titolo="Courant dans le circuit RL, en unités de la valeur à l’état stationnaire, avec le temps en unités de $\tau$ : après un temps $\tau$ le courant a atteint $63\,\%$ de la valeur finale à la fermeture et a chuté à $37\,\%$ à l’ouverture"}

:::dimostrazione
D’après la loi des mailles appliquée au circuit avec bobine,
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{R}{L}\,i = \frac{\mathcal{E}}{L} .
$$
C’est une équation linéaire de premier ordre avec $a = \dfrac{R}{L}$ et $b = \dfrac{\mathcal{E}}{L}$, donc $\dfrac{b}{a} = \dfrac{\mathcal{E}}{R}$. Avec l’état initial $i(0) = 0$, la solution est
$$
i(t) = \frac{\mathcal{E}}{R} + \left( 0 - \frac{\mathcal{E}}{R} \right) e^{-\frac{R}{L} t} = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) .
$$
:::
::::

::::teorema{#circuito-rl-apertura titolo="Ouverture d’un circuit RL"}
Dans un circuit RL transportant le courant en état d’équilibre $I_0$, à l’époque $t = 0$, la source est déconnectée par un commutateur de basculement, tandis que l’inducteur reste dans un circuit fermé avec la résistance $R$. Puis pour $t \geq 0$
$$
i(t) = I_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{L}{R} .
$$
Le courant diminue progressivement, car l’inducteur s’oppose au changement du courant ; le temps où les moitiés actuelles sont $\tau \ln 2$. Avec $L = 0{,}12\,\mathrm{H}$ et $R = 3{,}0\,\mathrm{\Omega}$, l’intensité du courant diminue de moitié en $40 \cdot 0{,}693\,\mathrm{ms} \approx 28\,\mathrm{ms}$.

:::dimostrazione
Dans la boucle formée par l’inducteur et la résistance, le seul f.é.m. est celui qui s’est induit, donc
$$
-L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{1}{\tau}\,i = 0 .
$$
Par la formule de solution pour les équations linéaires de premier ordre, avec $b = 0$ et $i(0) = I_0$, la solution est $i(t) = I_0\,e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#costante-di-tempo-rl titolo="Signification de la constante de temps"}
La constante de temps $\tau = \dfrac{L}{R}$ est mesurée en secondes, puisque $1\,\mathrm{H/\Omega} = 1\,\mathrm{V \cdot s/A} \cdot 1\,\mathrm{A/V} = 1\,\mathrm{s}$. Après un temps $\tau$ le courant après la fermeture de l’interrupteur a atteint $63\,\%$ de la valeur en état d’équilibre, puisque $1 - e^{-1} \approx 0{,}632$, et après $5\tau$ il a atteint plus de $99\,\%$ de lui ; pour cette raison, après quelques constantes de temps, le circuit est considéré comme étant en état d’équilibre. Si un circuit avec un inducteur est ouvert brusquement sans offrir au courant un chemin alternatif, le courant baisse en très peu de temps et l’f.é.m. $-L\,\dfrac{di}{dt}$ auto-induit devient très grand ; ce phénomène est l’origine de l’étincelle observée aux contacts d’un interrupteur.
:::

## Énergie du champ magnétique

::::teorema{#energia-induttore titolo="Énergie stockée dans une bobine"}
Un inducteur d’inductance $L$ transportant le courant $I$ stocke l’énergie
$$
U = \frac{1}{2} L I^2 .
$$
L’énergie est le travail, indiqué par $W$ parce que $L$ est l’inductance, que la source fait contre l’f.é.m. auto-induit pour amener le courant de $0$ à $I$ ; lorsque le courant va à zéro, l’inducteur retourne la même énergie, qui, à l’ouverture du circuit RL est dissipée dans la résistance. Avec $L = 0{,}12\,\mathrm{H}$ et $I = 2{,}0\,\mathrm{A}$, nous avons $U = \dfrac{1}{2} \cdot 0{,}12 \cdot 2{,}0^2\,\mathrm{J} = 0{,}24\,\mathrm{J}$.

:::dimostrazione
Le multipliage par $i$ aux deux membres de l’équation de boucle de circuit RL, $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, donne
$$
\mathcal{E}\,i = R\,i^2 + L\,i\,\frac{di}{dt} = R\,i^2 + \frac{d}{dt} \left( \frac{1}{2} L i^2 \right) .
$$
La puissance $\mathcal{E}\,i$ fournie par la source est donc la somme de la puissance dissipée par le chauffage Joule et la vitesse à laquelle la quantité $\dfrac{1}{2} L i^2$ croît. Le travail effectué contre l’f.é.m. auto-induit alors que le courant va de $0$ à $I$ est
$$
W = \int L\,i\,\frac{di}{dt}\,dt = \int_0^I L\,i\,di = \frac{1}{2} L I^2 ,
$$
et ce travail est l’énergie stockée dans l’inducteur.
:::
::::

::::teorema{#densita-energia-magnetica titolo="Densité d’énergie du champ magnétique"}
Dans une région où le champ magnétique a une norme $B$, dans le vide, l’énergie magnétique par unité de volume est
$$
u_B = \frac{B^2}{2 \mu_0} .
$$
L’énergie de l’inducteur réside donc dans le champ magnétique, distribué dans l’espace avec la densité $u_B$ ; la formule, dérivée pour le solénoïde, tient pour tout champ magnétique, et l’énergie contenue dans un volume est obtenue par intégration $u_B$. Un champ de $1{,}0\,\mathrm{T}$ a une densité énergétique $\dfrac{1}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} \approx 4{,}0 \cdot 10^5\,\mathrm{J/m^3}$. La formule analogue pour le champ électrique, $u_E = \dfrac{1}{2} \varepsilon_0 E^2$, se trouve dans le sujet sur les conducteurs, condensateurs et diélectriques.

:::dimostrazione
Considérer un solénoïde de longueur $\ell$, avec des tours $N$ de la surface $A$, portant le courant $I$. Par le théorème sur l’**inductance d’un solénoïde**, l’énergie égale
$$
U = \frac{1}{2} \frac{\mu_0 N^2 A}{\ell}\,I^2 = \frac{1}{2 \mu_0} \left( \mu_0 \frac{N}{\ell}\,I \right)^2 A \ell = \frac{B^2}{2 \mu_0}\,A \ell ,
$$
où nous avons utilisé $B = \mu_0 \dfrac{N}{\ell}\,I$. Le champ est uniforme à l’intérieur, dans le volume $A \ell$, et zéro à l’extérieur, donc l’énergie par unité de volume est $\dfrac{U}{A \ell} = \dfrac{B^2}{2 \mu_0}$.
:::
::::

## Induction mutuelle

:::definizione{#mutua-induttanza titolo="Inductance mutuelle"}
Considérer deux circuits rigides au repos. Le flux $\Phi_{21}$ du champ généré par le courant $i_1$ du premier circuit, lié au second, est proportionnel à $i_1$, et la constante de proportionnalité $M$ est l’**Inductance mutuelle** des deux circuits :
$$
\Phi_{21} = M\,i_1 , \qquad \mathcal{E}_2 = -M\,\frac{di_1}{dt} .
$$
La deuxième formule découle de la loi Faraday-Neumann-Lenz et affirme qu’un courant variable dans un circuit induit un f.é.m. dans l’autre. La propriété de réciprocité est tenue, qui est assumée ici sans preuve : le flux lié au premier circuit dû au courant $i_2$ de la seconde est $M\,i_2$, avec la *même* constante $M$. L’inductance mutuelle est mesurée dans les henries et dépend de la forme des circuits et de leur position relative. Le transformateur travaille sur ce principe ; voir le sujet sur les oscillations électriques et les circuits à courant alternatif.
:::

::::teorema{#mutua-induttanza-solenoidi titolo="Inductance mutuelle de deux solénoïdes coaxiaux"}
Un long solénoïde, avec des tours $n_1$ par unité de longueur, contient à l’intérieur, loin des extrémités, une bobine coaxiale de tours $N_2$ de la surface $A_2$. L’inductance mutuelle est
$$
M = \mu_0\,n_1 N_2 A_2 .
$$
Avec $n_1 = 2000$ tours par mètre, $N_2 = 50$ et les tours intérieurs du rayon $1{,}0\,\mathrm{cm}$, nous avons $M = 4\pi \cdot 10^{-7} \cdot 2000 \cdot 50 \cdot \pi \cdot 0{,}010^2\,\mathrm{H} \approx 3{,}9 \cdot 10^{-5}\,\mathrm{H}$ ; si le courant dans le solénoïde externe varie de $100\,\mathrm{A}$ par seconde, un empf d’environ $3{,}9\,\mathrm{mV}$ est induit dans la bobine interne.

:::dimostrazione
Le courant $i_1$ génère à l’intérieur du solénoïde externe le champ uniforme $B_1 = \mu_0 n_1 i_1$, parallèle à l’axe. Le flux à travers chaque tour de la bobine intérieure est $B_1 A_2$, donc le flux lié à la bobine est
$$
\Phi_{21} = N_2 B_1 A_2 = \mu_0 n_1 N_2 A_2\,i_1 ,
$$
et par la définition de l’inductance mutuelle $M = \mu_0 n_1 N_2 A_2$.
:::
::::
