---
titolo: "Atome de Bohr, ondes de matière et principe d’incertitude"
sommario: "Relier les spectres de raies et l’expérience de Rutherford au modèle de Bohr. Calculer les rayons orbitaux et les niveaux d’énergie de l’hydrogène, étudier les ondes de matière proposées par Louis de Broglie et le principe d’incertitude de Heisenberg, puis déterminer les niveaux d’énergie d’une particule dans une boîte."
---

## Spectres atomiques et formule de Rydberg

:::definizione{#spettro-emissione-assorbimento titolo="Spectres d’émission et d’absorption"}
Un prisme ou un réseau de diffraction permet de décomposer en ses différentes longueurs d’onde la lumière émise par un gaz peu dense excité par une décharge électrique ou par chauffage. On obtient ainsi un **spectre de raies d’émission**, ensemble de raies lumineuses distinctes dont chacune correspond à une longueur d’onde précise. Si de la lumière blanche, contenant toutes les longueurs d’onde, traverse au contraire le même gaz froid, des raies sombres apparaissent dans le spectre continu. C’est le **spectre d’absorption**. Ses raies sombres apparaissent aux mêmes longueurs d’onde que les raies d’émission.

Chaque élément chimique possède son propre ensemble de raies. Le spectre permet donc d’identifier les éléments présents dans un gaz, même dans une étoile lointaine. Par exemple, l’hydrogène émet quatre raies visibles de longueurs d’onde $656\,\mathrm{nm}$ (rouge), $486\,\mathrm{nm}$ (bleu), $434\,\mathrm{nm}$ et $410\,\mathrm{nm}$ (violet).

::grafico{assi=0 uguale=1 poligoni="3.4,0 7.2,0 7.2,1 3.4,1" linee="6.563,0 6.563,1;4.861,0 4.861,1;4.341,0 4.341,1;4.102,0 4.102,1;4,0 4,-0.12;5,0 5,-0.12;6,0 6,-0.12;7,0 7,-0.12" segmenti="3.646,0,3.646,1" etichette="6.45,1.2,Hα;4.75,1.2,Hβ;4.25,1.2,Hγ;3.95,1.45,Hδ;3.45,1.2,limite;3.7,-0.42,400 nm;4.7,-0.42,500 nm;5.7,-0.42,600 nm;6.7,-0.42,700 nm" xmin=3.2 xmax=7.4 ymin=-0.7 ymax=1.7 titolo="Raies de la série de Balmer de l’hydrogène aux longueurs d’onde $656.3\,\mathrm{nm}$, $486.1\,\mathrm{nm}$, $434.1\,\mathrm{nm}$ et $410.2\,\mathrm{nm}$. Les raies se rapprochent au voisinage de la limite de la série, située à $364.6\,\mathrm{nm}$ (trait pointillé)"}

:::

:::teorema{#formula-di-rydberg titolo="Formule de Rydberg"}
Les longueurs d’onde $\lambda$ des raies du spectre de l’hydrogène vérifient la relation
$$
\frac{1}{\lambda} = R_H \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) ,
$$
où $n_f$ et $n_i$ sont des entiers positifs tels que $n_i > n_f \geq 1$, et où $R_H = 1.097 \cdot 10^{7}\,\mathrm{m^{-1}}$ est la **constante de Rydberg**. Cette loi empirique a été trouvée en recherchant un modèle dans les valeurs mesurées. Il peut être dérivé du modèle Bohr.

Les droites visibles sont obtenues avec $n_f = 2$ et appartiennent à la **Série Balmer**. Par exemple, avec $n_i = 3$ nous obtenons
$$
\frac{1}{\lambda} = 1.097 \cdot 10^{7} \left( \frac{1}{4} - \frac{1}{9} \right) \mathrm{m^{-1}} = 1.524 \cdot 10^{6}\,\mathrm{m^{-1}} ,
\qquad
\lambda = 656.3\,\mathrm{nm} ,
$$
qui est la droite rouge $\mathrm{H}_\alpha$.
:::

:::osservazione{#serie-spettrali titolo="Séries spectrales de l’hydrogène"}
Droites avec la même valeur de $n_f$ forment une **série**.

- Pour $n_f = 1$, nous obtenons la série Lyman dans l’ultraviolet. Sa première droite, avec $n_i = 2$, a $\lambda = 121.5\,\mathrm{nm}$.
- Pour $n_f = 2$, nous obtenons la série Balmer dans les régions visibles et proches des ultraviolets.
- Pour $n_f = 3$, nous obtenons la série Paschen dans l’infrarouge. Sa première droite, avec $n_i = 4$, a $\lambda = 1875\,\mathrm{nm}$.

Avec l’augmentation de $n_i$, le terme $\dfrac{1}{n_i^2}$ approche $0$, de sorte que les droites d’une série approchent une longueur d’onde limite $\lambda_\infty = \dfrac{n_f^2}{R_H}$. Pour la série Balmer, la limite est $\lambda_\infty = \dfrac{4}{1.097 \cdot 10^{7}}\,\mathrm{m} = 364.6\,\mathrm{nm}$.
:::

## Du modèle de Thomson au noyau de Rutherford

:::osservazione{#modello-di-thomson titolo="Modèle atomique de Thomson"}
Après la découverte de l’électron, Thomson propose que l’atome soit une sphère de charge positive uniformément répartie, avec un rayon d’environ $10^{-10}\,\mathrm{m}$ et des électrons intégrés à l’intérieur. L’atome est neutre, donc la charge positive totale est égale à la masse de la charge des électrons. Dans ce modèle, la charge positive est répartie dans le volume de l’atome. Le champ électrique intérieur est donc faible, et une particule chargée rapide passerait par très peu de déviation.
:::

:::osservazione{#esperimento-di-rutherford titolo="L’expérience de Rutherford"}
Dans l’expérience de Geiger, Marsden et Rutherford, un faisceau de particules $\alpha$, qui sont des noyaux d’hélium avec charge $+2e$ et des énergies cinétiques de quelques $\mathrm{MeV}$, frappe une feuille d’or très fine. Un écran fluorescent enregistre la direction dans laquelle les particules émergent. Les mesures montrent que presque toutes les particules passent directement par, mais certaines sont déviées par de grands angles et une petite fraction retourne vers la source.

Thomsons modèle ne peut pas expliquer les grandes déviations parce que son champ électrique est trop faible. Rutherford a conclu que la charge positive et presque toute la masse d’un atome sont concentrés dans une très petite région centrale, le **noyau**. Les électrons occupent l’espace presque vide autour. Une particule $\alpha$ passant près du noyau subit une forte répulsion électrique et est déviée le long d’une branche d’une hyperbole.

::grafico{assi=0 uguale=1 linee="-7.5,0.25 -4.84,0.25 -2.62,0.26 -1.65,0.28 -1.25,0.30 -0.95,0.36 -0.82,0.47 -0.85,0.68 -1.01,0.98 -1.36,1.54 -1.77,2.18 -2.22,2.86 -2.69,3.56 -3.17,4.28;-7.5,0.8 -4.84,0.81 -2.61,0.84 -1.62,0.89 -1.19,0.95 -0.81,1.06 -0.5,1.25 -0.22,1.53 0.05,1.88 0.45,2.5 0.86,3.18 1.28,3.9 1.56,4.4;-7.5,2 -4.84,2.01 -2.85,2.06 -1.77,2.13 -1.0,2.22 -0.26,2.38 0.47,2.61 1.21,2.89 1.97,3.21 2.74,3.56 3.53,3.92 4.32,4.29 4.86,4.54;-7.5,-2 -4.84,-2.01 -2.85,-2.06 -1.77,-2.13 -1.0,-2.22 -0.26,-2.38 0.47,-2.61 1.21,-2.89 1.97,-3.21 2.74,-3.56 3.53,-3.92 4.32,-4.29 4.86,-4.54" vettori="-7.5,-3.6,-5.5,-3.6,α" punti="0,0,pieno,noyau" xmin=-8 xmax=6 ymin=-4.8 ymax=4.8 titolo="Les chemins des particules $\alpha$ repoussées par un noyau. Plus la particule est proche du noyau, plus l’angle de déviation est grand."}

:::

:::richiamo{titolo="Énergie potentielle électrique de deux charges ponctuelles"}
Deux points charge $q_1$ et $q_2$ une distance $r$ séparée dans un vide ont l’énergie potentielle électrique $U = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q_1 q_2}{r}$, avec $\dfrac{1}{4\pi\varepsilon_0} = 8.99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2}$. Ils s’attirent ou se repoussent avec une force d’intensité $F = \dfrac{1}{4\pi\varepsilon_0} \dfrac{|q_1 q_2|}{r^2}$ (loi Coulomb).
:::

:::esempio{titolo="Estimation de la taille du noyau"}
Une particule $\alpha$ à énergie cinétique $K = 5.0\,\mathrm{MeV}$ se déplace directement vers un noyau d’or de charge $Ze$ avec $Z = 79$. Le noyau est beaucoup plus lourd que la particule et est traité comme stationnaire. La particule ralentit, s’arrête à sa distance la plus proche $d$, et se retourne. Par la conservation de l’énergie, l’énergie cinétique initiale est égale à l’énergie potentielle électrique au point de tournant, donc
$$
K = \frac{1}{4\pi\varepsilon_0} \frac{2e \cdot Ze}{d}
\qquad \Longrightarrow \qquad
d = \frac{1}{4\pi\varepsilon_0} \frac{2 Z e^2}{K} = 8.99 \cdot 10^{9} \cdot \frac{2 \cdot 79 \cdot \left( 1.60 \cdot 10^{-19} \right)^2}{5.0 \cdot 1.60 \cdot 10^{-13}}\,\mathrm{m} \approx 4.5 \cdot 10^{-14}\,\mathrm{m} ,
$$
où $1\,\mathrm{MeV} = 1.60 \cdot 10^{-13}\,\mathrm{J}$. La particule est contenue dans $4.5 \cdot 10^{-14}\,\mathrm{m}$ sans toucher le noyau. Le noyau d’or doit donc avoir un rayon plus petit que cette distance, qui est déjà environ un deux-milliers du rayon atomique.
:::

:::osservazione{#instabilita-modello-planetario titolo="Instabilité du modèle planétaire"}
Dans le modèle Rutherford, les électrons orbitent le noyau sous la force de Coulomb, tout comme les planètes orbitent le Soleil. Un électron en mouvement circulaire a une accélération centripète, et l’électromagnétisme classique prédit qu’une charge accélérée émet des ondes électromagnétiques, comme discuté dans le chapitre sur Maxwell équations. L’électron devrait donc perdre de l’énergie en continu, s’enrouler vers l’intérieur et tomber dans le noyau en un temps d’ordre $10^{-11}\,\mathrm{s}$, émettant un spectre continu à mesure qu’il tombe. Les atomes sont stables et émettent des spectres linéaires, de sorte que le modèle planétaire classique se heurte à l’expérience.
:::

## Modèle de Bohr de l’atome d’hydrogène

:::teorema{#postulati-di-bohr titolo="Postulats de Bohr"}
En 1913, Bohr décrit l’atome d’hydrogène, composé d’un proton et d’un électron, en utilisant trois postulats.

1. L’électron se déplace en orbite circulaire autour du noyau sous la force de Coulomb. Seules certaines orbites, appelées **États stationnaires**, sont autorisées. Dans ces états, l’électron ne rayonne *pas* et son énergie reste constante.
2. Les orbites autorisées sont celles pour lesquelles le produit de la masse, de la vitesse et du rayon est un multiple entier de $\dfrac{h}{2\pi}$, c’est-à-dire $m_e v r = n \dfrac{h}{2\pi}$ avec $n = 1, 2, 3, \ldots$. Le nombre entier positif $n$ est appelé le **numéro quantique principal**.
3. L’atome émet ou absorbe le rayonnement seulement lorsque l’électron se déplace d’une orbite permise à une autre. Si l’électron passe d’un niveau d’énergie $E_i$ à un niveau inférieur $E_f$, l’atome émet un photon de la fréquence $f$ de telle sorte que $h f = E_i - E_f$.

Bohr a choisi ces postulats pour expliquer la stabilité des atomes et leurs spectres linéaires. Leurs prédictions peuvent être testées en fonction de mesures. Le second postulat fixe les rayons et les énergies des orbites. La troisième est liée à la fréquence des droites spectrales. Par exemple, un électron qui tombe entre deux niveaux différents par $1.89\,\mathrm{eV}$ émet un photon de la fréquence $f = \dfrac{1.89 \cdot 1.60 \cdot 10^{-19}}{6.63 \cdot 10^{-34}}\,\mathrm{Hz} \approx 4.56 \cdot 10^{14}\,\mathrm{Hz}$.
:::

:::richiamo{titolo="Mouvement circulaire uniforme"}
Un objet de masse $m$ se déplaçant sur un cercle de rayon $r$ à vitesse constante $v$ a une accélération centripète $a = \dfrac{v^2}{r}$, dirigée vers le centre. Par la deuxième loi de Newton, la force nette sur l’objet pointe vers le centre et a norme $F = \dfrac{m v^2}{r}$.
:::

::::teorema{#raggi-orbite-bohr titolo="Rayons et vitesses des orbites de Bohr"}
Dans le modèle Bohr, le rayon et la vitesse d’une orbite du nombre quantique $n$ sont
$$
r_n = n^2 r_1 ,
\qquad
r_1 = \frac{\varepsilon_0 h^2}{\pi m_e e^2} \approx 5.3 \cdot 10^{-11}\,\mathrm{m} ,
\qquad
v_n = \frac{e^2}{2 \varepsilon_0 h\, n} = \frac{v_1}{n} ,
\qquad
v_1 \approx 2.2 \cdot 10^{6}\,\mathrm{m/s} .
$$
Le rayon $r_1$ de la plus petite orbite est appelé **Rayon de Bohr**. Sa valeur est en accord avec les dimensions atomiques obtenues par d’autres méthodes. Les rayons augmentent comme les carrés des entiers positifs, donc $r_2 = 4 r_1 \approx 2.1 \cdot 10^{-10}\,\mathrm{m}$ et $r_3 = 9 r_1 \approx 4.8 \cdot 10^{-10}\,\mathrm{m}$. La vitesse $v_1$ est environ $\dfrac{1}{137}$ de la vitesse de la lumière, donc $v \ll c$ et l’utilisation de la mécanique classique est justifiée.

::grafico{assi=0 uguale=1 curve="0.5*cos(t),0.5*sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29;4.5*cos(t),4.5*sin(t),0,6.29" vettori="0,4.5,0,2.1,hf" punti="0,0,pieno" etichette="0.35,0.55,n = 1;1.5,1.75,n = 2;3.3,3.35,n = 3" xmin=-5 xmax=5 ymin=-5 ymax=5 legenda=0 titolo="Les trois premières orbites de Bohr ont des rayons $r_1$, $4 r_1$ et $9 r_1$. La flèche indique une transition de l’orbite $n = 3$ à l’orbite $n = 2$ dans laquelle un photon est émis"}

:::dimostrazione
Combiner l’équation du mouvement circulaire, avec la force de Coulomb qui fournit la force centripète, et la condition imposée par le second postulat. La force exercée par le proton sur l’électron a une norme $\dfrac{1}{4\pi\varepsilon_0} \dfrac{e^2}{r^2}$ et se dirige vers le proton, donc
$$
\begin{cases}
\dfrac{1}{4\pi\varepsilon_0} \dfrac{e^2}{r^2} = \dfrac{m_e v^2}{r} \\[12pt]
m_e v r = n \dfrac{h}{2\pi}
\end{cases}
$$
La multiplication de la première équation par $r$ donne $m_e v^2 = \dfrac{e^2}{4\pi\varepsilon_0 r}$. La deuxième équation donne $v = \dfrac{n h}{2\pi m_e r}$ et les rendements de substitution
$$
m_e \cdot \frac{n^2 h^2}{4\pi^2 m_e^2 r^2} = \frac{e^2}{4\pi\varepsilon_0 r}
\qquad \Longrightarrow \qquad
\frac{n^2 h^2}{\pi m_e r} = \frac{e^2}{\varepsilon_0} ,
$$
où les deux côtés ont été multipliés par $4\pi r$. Le fait de se isoler $r$ donne
$$
r_n = \frac{\varepsilon_0 h^2}{\pi m_e e^2}\, n^2 .
$$
Enfin, $v_n = \dfrac{n h}{2\pi m_e r_n} = \dfrac{n h}{2\pi m_e} \cdot \dfrac{\pi m_e e^2}{\varepsilon_0 h^2 n^2} = \dfrac{e^2}{2 \varepsilon_0 h\, n}$. Substituer les valeurs des constantes donne
$$
r_1 = \frac{8.85 \cdot 10^{-12} \cdot \left( 6.63 \cdot 10^{-34} \right)^2}{\pi \cdot 9.11 \cdot 10^{-31} \cdot \left( 1.60 \cdot 10^{-19} \right)^2}\,\mathrm{m} \approx 5.3 \cdot 10^{-11}\,\mathrm{m} ,
\qquad
v_1 = \frac{\left( 1.60 \cdot 10^{-19} \right)^2}{2 \cdot 8.85 \cdot 10^{-12} \cdot 6.63 \cdot 10^{-34}}\,\mathrm{m/s} \approx 2.2 \cdot 10^{6}\,\mathrm{m/s} .
$$
:::
::::

::::teorema{#livelli-energia-idrogeno titolo="Niveaux d’énergie de l’atome d’hydrogène"}
Dans le modèle Bohr, l’énergie totale d’un électron dans une orbite avec le nombre quantique $n$ est
$$
E_n = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2} \cdot \frac{1}{n^2} = -\frac{13.6\,\mathrm{eV}}{n^2} .
$$
L’énergie ne peut prendre que ces valeurs, appelées **Niveaux d’énergie**, donc l’énergie est dite **quantifié**. Le niveau le plus bas, $E_1 = -13.6\,\mathrm{eV}$, est l’**État du sol**. Les autres sont excités. L’énergie est négative parce que l’électron est lié au proton. Zéro correspond à un électron au repos infiniment loin. Par exemple, $E_2 = -\dfrac{13.6}{4}\,\mathrm{eV} = -3.40\,\mathrm{eV}$ et $E_3 = -\dfrac{13.6}{9}\,\mathrm{eV} \approx -1.51\,\mathrm{eV}$. La dérivation donne également $K_n = -E_n$ et $U_n = 2 E_n$ pour les énergies cinétiques et potentielles. Dans l’état du sol, $K_1 = 13.6\,\mathrm{eV}$ et $U_1 = -27.2\,\mathrm{eV}$.

:::dimostrazione
L’énergie totale est la somme de l’énergie cinétique de l’électron et de l’énergie potentielle électrique du système proton-électron, dont les charges sont $+e$ et $-e$ :
$$
E = \frac{1}{2} m_e v^2 - \frac{1}{4\pi\varepsilon_0} \frac{e^2}{r} .
$$
L’équation du mouvement circulaire utilisée pour dériver les rayons orbitaux donne $m_e v^2 = \dfrac{e^2}{4\pi\varepsilon_0 r}$. L’énergie cinétique est donc de $K = \dfrac{1}{2} \cdot \dfrac{e^2}{4\pi\varepsilon_0 r}$, la moitié de l’énergie potentielle. Donc
$$
E = \frac{e^2}{8\pi\varepsilon_0 r} - \frac{e^2}{4\pi\varepsilon_0 r} = -\frac{e^2}{8\pi\varepsilon_0 r} .
$$
Il s’ensuit que $K = -E$ et $U = 2E$. Substituer le rayon $r_n = \dfrac{\varepsilon_0 h^2 n^2}{\pi m_e e^2}$ donne
$$
E_n = -\frac{e^2}{8\pi\varepsilon_0} \cdot \frac{\pi m_e e^2}{\varepsilon_0 h^2 n^2} = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2 n^2} .
$$
Substituer les valeurs des constantes donne $\dfrac{m_e e^4}{8 \varepsilon_0^2 h^2} \approx 2.17 \cdot 10^{-18}\,\mathrm{J}$, ou environ $13.5\,\mathrm{eV}$. L’utilisation de plus de chiffres pour les constantes donne $13.6\,\mathrm{eV}$, qui est aussi la valeur mesurée. La petite différence résulte donc entièrement de l’arrondi des constantes à trois chiffres significatifs. Nous utilisons $13.6\,\mathrm{eV}$ dans les calculs.
:::
::::

## Transitions, raies spectrales et ionisation

:::teorema{#transizioni-righe-spettrali titolo="Émission et absorption de photons lors d’une transition"}
Lorsque l’électron se déplace d’un niveau d’énergie à un autre, il subit un **transition**. Par le troisième postulat de Bohr et l’expression des niveaux d’énergie d’hydrogène, l’atome émet un photon lorsque l’électron tombe du niveau $n_i$ au niveau $n_f < n_i$. Le photon a de l’énergie
$$
E_{\text{photon}} = h f = \frac{h c}{\lambda} = E_{n_i} - E_{n_f} = 13.6\,\mathrm{eV} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) .
$$
Inversement, l’atome absorbe un photon seulement si son énergie est égale à la différence entre deux niveaux, auquel cas l’électron se déplace vers le niveau supérieur. C’est pourquoi les droites d’absorption coïncident avec les droites d’émission.

Dans la transition de $n_i = 3$ à $n_f = 2$, le photon émis a de l’énergie $13.6 \left( \dfrac{1}{4} - \dfrac{1}{9} \right) \mathrm{eV} \approx 1.89\,\mathrm{eV}$ et de la longueur d’onde
$$
\lambda = \frac{h c}{E_{\text{photon}}} = \frac{6.63 \cdot 10^{-34} \cdot 3.00 \cdot 10^{8}}{1.89 \cdot 1.60 \cdot 10^{-19}}\,\mathrm{m} \approx 658\,\mathrm{nm} ,
$$
qui convient à l’intérieur de $0.3\%$ avec la longueur d’onde mesurée de la droite $\mathrm{H}_\alpha$, $656.3\,\mathrm{nm}$.

::grafico{assi=0 linee="1,-13.6 9,-13.6;1,-3.4 9,-3.4;1,-1.51 9,-1.51;1,-0.85 9,-0.85;1,-0.544 9,-0.544;1,0 9,0" unicolore=1 vettori="2,-3.4,2,-13.6;3,-1.51,3,-13.6;4,-0.85,4,-13.6;6,-1.51,6,-3.4;7,-0.85,7,-3.4;8,-0.544,8,-3.4" etichette="4.4,-8.5,Lyman;6.1,-4.6,Balmer;9.2,-13.8,n = 1   −13.6 eV;9.2,-3.6,n = 2   −3.40 eV;9.2,-1.75,n = 3   −1.51 eV;9.2,-0.95,n = 4;9.2,0.25,E = 0" xmin=0 xmax=12.5 ymin=-14.5 ymax=1 titolo="Niveaux d’énergie de l’atome d’hydrogène. Les transitions se terminant à $n = 1$ forment la série Lyman, et celles se terminant à $n = 2$ forment la série Balmer"}

:::

:::definizione{#energia-di-ionizzazione titolo="Énergie d’ionisation"}
L’**énergie d’ionisation** d’un atome est l’énergie minimale à fournir à l’électron pour l’éloigner à l’infini, c’est-à-dire pour le faire passer de son niveau actuel à l’énergie $E = 0$. Pour un atome d’hydrogène à l’état de sol, cette énergie est
$$
E_{\text{ion}} = 0 - E_1 = 13.6\,\mathrm{eV} ,
$$
en accord avec la valeur mesurée. De niveau $n$, l’énergie d’ionisation est $\dfrac{13.6\,\mathrm{eV}}{n^2}$. Du niveau $n = 2$, il est $3.40\,\mathrm{eV}$, ce qui correspond à un photon de longueur d’onde $\lambda = \dfrac{h c}{3.40\,\mathrm{eV}} \approx 366\,\mathrm{nm}$, proche de la limite de la série Balmer. Si l’énergie fournie dépasse l’énergie d’ionisation, la différence devient l’énergie cinétique de l’électron libéré.
:::

::::teorema{#formula-rydberg-ricavata titolo="Établir la formule de Rydberg à partir du modèle de Bohr"}
Le modèle Bohr donne la formule Rydberg, avec la constante
$$
R_H = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} .
$$
L’utilisation de valeurs arrondies pour les constantes donne $R_H \approx 1.09 \cdot 10^{7}\,\mathrm{m^{-1}}$, en accord avec la valeur mesurée $1.097 \cdot 10^{7}\,\mathrm{m^{-1}}$. Comme pour les niveaux d’énergie, la différence est due à l’arrondi des constantes, et la valeur mesurée est utilisée dans les calculs. Cet accord, obtenu à partir de $m_e$, $e$, $\varepsilon_0$, $h$ et $c$ seulement, a été la principale confirmation expérimentale du modèle. Le modèle explique également les nombres $n_i$ et $n_f$ comme les nombres quantiques des niveaux initial et final.

:::dimostrazione
Dans une transition de $n_i$ à $n_f < n_i$, le photon émis a de l’énergie $\dfrac{h c}{\lambda} = E_{n_i} - E_{n_f}$. L’expression des niveaux d’énergie donne
$$
\frac{h c}{\lambda} = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2 n_i^2} + \frac{m_e e^4}{8 \varepsilon_0^2 h^2 n_f^2} = \frac{m_e e^4}{8 \varepsilon_0^2 h^2} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) .
$$
Diviser les deux côtés par $h c$ donne
$$
\frac{1}{\lambda} = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) ,
$$
qui est la formule de Rydberg avec la constante donnée ci-dessus.
:::
::::

:::osservazione{#esperimento-franck-hertz titolo="Expérience de Franck et Hertz"}
En 1914, Franck et Hertz accélèrent les électrons à travers un tube contenant de la vapeur de mercure et mesurent le courant atteignant l’électrode de collecte, car ils varient la tension d’accélération. Le courant augmente avec la tension mais baisse brusquement chaque fois que la tension augmente d’environ $4.9\,\mathrm{V}$. Un électron avec de l’énergie cinétique en dessous de $4.9\,\mathrm{eV}$ se heurte à des atomes de mercure sans perdre d’énergie. Quand son énergie atteint $4.9\,\mathrm{eV}$, elle transfère cette énergie à un atome, l’élevant à son premier état excité. En même temps, la vapeur émet un rayonnement ultraviolet de longueur d’onde
$$
\lambda = \frac{h c}{4.9\,\mathrm{eV}} = \frac{6.63 \cdot 10^{-34} \cdot 3.00 \cdot 10^{8}}{4.9 \cdot 1.60 \cdot 10^{-19}}\,\mathrm{m} \approx 254\,\mathrm{nm} ,
$$
émis par les atomes revenant à l’état du sol. Sans utiliser la lumière pour exciter les atomes, l’expérience confirme qu’ils absorbent l’énergie uniquement en quantités discrètes.
:::

## Onde de matière

:::richiamo{titolo="Énergie et quantité de mouvement d’un photon"}
Un photon de fréquence $f$ et de longueur d’onde $\lambda$ possède une énergie $E = h f$ et une quantité de mouvement de norme $p = \dfrac{h}{\lambda}$. Voir le chapitre sur les radiations du corps noir, l’effet photoélectrique et l’effet Compton.
:::

:::teorema{#ipotesi-di-de-broglie titolo="Hypothèse de Louis de Broglie"}
En 1924, de Broglie propose que la dualité onde-particules s’applique également aux particules matérielles. À une particule dont la quantité de mouvement a pour norme $p$, on associe une onde, appelée **onde de matière**, de longueur d’onde
$$
\lambda = \frac{h}{p} .
$$
L’expérience Davisson-Germer a confirmé cette hypothèse. À des vitesses beaucoup plus faibles que $c$, $p = m v$. La longueur d’onde de Broglie détermine si les effets des ondes sont observables. De tels effets apparaissent lorsque la particule interagit avec des objets dont les dimensions sont comparables à $\lambda$. Pour un électron se déplaçant à la vitesse $v = 1.0 \cdot 10^{6}\,\mathrm{m/s}$, nous obtenons
$$
\lambda = \frac{h}{m_e v} = \frac{6.63 \cdot 10^{-34}}{9.11 \cdot 10^{-31} \cdot 1.0 \cdot 10^{6}}\,\mathrm{m} \approx 7.3 \cdot 10^{-10}\,\mathrm{m} ,
$$
qui est de l’ordre de la distance entre les atomes dans un cristal.
:::

:::esempio{titolo="Électrons accélérés et objets macroscopiques"}
Un électron au repos est accéléré au départ par une différence de potentiel $V = 100\,\mathrm{V}$. Elle acquiert une énergie cinétique $K = eV$. Comme $K = \dfrac{p^2}{2 m_e}$, sa quantité de mouvement vaut $p = \sqrt{2 m_e e V}$. Ainsi
$$
\lambda = \frac{h}{\sqrt{2 m_e e V}} = \frac{6.63 \cdot 10^{-34}}{\sqrt{2 \cdot 9.11 \cdot 10^{-31} \cdot 1.60 \cdot 10^{-19} \cdot 100}}\,\mathrm{m} \approx 1.23 \cdot 10^{-10}\,\mathrm{m} = 0.123\,\mathrm{nm} .
$$
Pour une balle de tennis de masse $0.15\,\mathrm{kg}$ voyageant à $30\,\mathrm{m/s}$, cependant,
$$
\lambda = \frac{6.63 \cdot 10^{-34}}{0.15 \cdot 30}\,\mathrm{m} \approx 1.5 \cdot 10^{-34}\,\mathrm{m} ,
$$
une valeur bien inférieure aux dimensions de tout objet avec lequel la boule peut interagir. C’est pourquoi les effets des ondes ne sont pas observés pour les objets macroscopiques.
:::

::::teorema{#onde-stazionarie-bohr titolo="Orbites de Bohr et ondes stationnaires"}
La condition dans le deuxième postulat de Bohr, $m_e v r = n \dfrac{h}{2\pi}$, est équivalente à celle qui exige que la circonférence de l’orbite contienne un nombre entier de longueurs d’onde de Broglie de l’électron :
$$
2\pi r_n = n \lambda_n .
$$
L’onde associée à l’électron s’accorde avec elle-même après un tour complet sans interférence destructive. Il forme une **onde stationnaire**, comme ça sur une corde vibrante fermée en anneau. Les orbites autorisées sont donc celles sur lesquelles l’onde électronique est une onde stationnaire. Par exemple, sur l’orbite $n = 1$, nous avons $\lambda_1 = 2\pi r_1 \approx 2\pi \cdot 5.3 \cdot 10^{-11}\,\mathrm{m} \approx 3.3 \cdot 10^{-10}\,\mathrm{m}$.

::grafico{assi=0 uguale=1 curve="(3+0.45*sin(4*t))*cos(t),(3+0.45*sin(4*t))*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-4 ymax=4 legenda="\text{onde de de Broglie};\text{orbite } r_4" titolo="Onde stationnaire sur orbite $n = 4$. La circonférence contient exactement quatre longueurs d’onde de Broglie"}

:::dimostrazione
Par l’hypothèse de Broglie, un électron de vitesse $v_n$ a une longueur d’onde $\lambda_n = \dfrac{h}{m_e v_n}$ parce que $v_n \ll c$. La condition $2\pi r_n = n \lambda_n$ devient donc
$$
2\pi r_n = n \frac{h}{m_e v_n} .
$$
Multiplier les deux côtés par $\dfrac{m_e v_n}{2\pi}$ donne $m_e v_n r_n = n \dfrac{h}{2\pi}$, la condition dans le deuxième postulat. Les mêmes mesures peuvent être prises en sens inverse, de sorte que les deux conditions sont équivalentes.
:::
::::

:::richiamo{titolo="Réseau de diffraction"}
Si une onde plane de longueur d’onde $\lambda$ est normalement incidente sur une rangée de fentes ou de centres de diffusion également espacés, avec un espacement $d$ entre voisins, les ondes dispersées interfèrent de façon constructive dans les directions faisant un angle $\theta$ avec la normale de telle sorte que
$$
d \sin\theta = k \lambda , \qquad k = 1, 2, \ldots
$$
:::

:::osservazione{#esperimento-davisson-germer titolo="Expérience de Davisson et Germer"}
En 1927, Davisson et Germer ont dirigé un faisceau d’électrons accéléré par une tension de $54\,\mathrm{V}$ normalement sur la surface d’un cristal de nickel et ont mesuré combien d’électrons étaient dispersés dans différentes directions. Ils ont observé un maximum aigu à un angle $\theta = 50^\circ$ à la surface normale. Les atomes de surface forment des rangées avec espacement $d = 0.215\,\mathrm{nm}$ et agissent comme un réseau de diffraction. Le premier maximum correspond donc à
$$
\lambda = d \sin\theta = 0.215 \cdot \sin 50^\circ\,\mathrm{nm} \approx 0.165\,\mathrm{nm} .
$$
La longueur d’onde de Broglie des électrons accélérés par $54\,\mathrm{eV}$ est
$$
\lambda = \frac{h}{\sqrt{2 m_e e V}} = \frac{6.63 \cdot 10^{-34}}{\sqrt{2 \cdot 9.11 \cdot 10^{-31} \cdot 1.60 \cdot 10^{-19} \cdot 54}}\,\mathrm{m} \approx 0.167\,\mathrm{nm} ,
$$
en accord avec la valeur mesurée. Les électrons produisent donc un motif de diffraction, comme les ondes le font. Ceci a confirmé l’hypothèse de Broglie de manière expérimentale. La diffraction électronique sous-tend le microscope électronique, qui résout des détails beaucoup plus petits qu’on ne le voit avec la lumière parce qu’il utilise des longueurs d’onde beaucoup plus courtes.

::grafico{assi=0 uguale=1 unicolore=1 linee="-1,0 7,0" vettori="2,4,2,0.15;4,4,4,0.15;2,0,4.45,2.06;4,0,6.45,2.06" segmenti="2,0.15,2,3.2;4,0,3.17,0.985" punti="0,0,pieno;2,0,pieno;4,0,pieno;6,0,pieno" etichette="2.2,2.7,θ;2.9,-0.45,d;2.55,0.12,d sin θ;1.2,3.5,e⁻" xmin=-1.5 xmax=7.5 ymin=-1.2 ymax=4.4 titolo="Les électrons sont normalement présents sur une rangée d’atomes espacés de $d$. Les ondes dispersées par les atomes voisins à l’angle $\theta$ ont une différence de chemin $d \sin\theta$"}

:::

## Principe d’incertitude

:::teorema{#indeterminazione-posizione titolo="Relation d’incertitude entre position et quantité de mouvement"}
On ne peut pas mesurer simultanément avec une précision arbitraire la position $x$ d’une particule et la composante $p_x$ de sa quantité de mouvement suivant la même direction. Si $\Delta x$ et $\Delta p_x$ sont les incertitudes de ces deux quantités, alors
$$
\Delta x \cdot \Delta p_x \geq \frac{h}{4\pi} .
$$
Il s’agit de **Le principe d’incertitude de Heisenberg** (1927), un principe de la mécanique quantique compatible avec tous les essais expérimentaux. L’incertitude est une propriété de la nature liée au caractère ondulatoire des particules et persiste même avec des instruments idéaux. La limite s’applique au produit des deux incertitudes, de sorte que la plus petite $\Delta x$ devient, la plus grande $\Delta p_x$ doit être.

Un électron dans un atome est confiné à une région à peu près $\Delta x = 1.0 \cdot 10^{-10}\,\mathrm{m}$ à travers. Alors
$$
\Delta p_x \geq \frac{6.63 \cdot 10^{-34}}{4\pi \cdot 1.0 \cdot 10^{-10}}\,\mathrm{kg\cdot m/s} \approx 5.3 \cdot 10^{-25}\,\mathrm{kg\cdot m/s} ,
\qquad
\Delta v_x = \frac{\Delta p_x}{m_e} \geq 5.8 \cdot 10^{5}\,\mathrm{m/s} .
$$
L’incertitude minimale dans cette composante de la vitesse est d’environ un quart de la vitesse $v_1 \approx 2.2 \cdot 10^{6}\,\mathrm{m/s}$ dans l’orbite de Bohr. Ainsi, un électron dans un atome ne suit pas une trajectoire précise, et la mécanique quantique remplace les orbites de Bohr par une description probabiliste.
:::

:::esempio{titolo="Le principe d’incertitude pour un objet macroscopique"}
Un grain de masse $m = 1.0 \cdot 10^{-3}\,\mathrm{kg}$ a une position connue avec l’incertitude $\Delta x = 1.0\,\mu\mathrm{m}$. L’incertitude minimale dans sa vitesse est
$$
\Delta v_x = \frac{h}{4\pi\, m\, \Delta x} = \frac{6.63 \cdot 10^{-34}}{4\pi \cdot 1.0 \cdot 10^{-3} \cdot 1.0 \cdot 10^{-6}}\,\mathrm{m/s} \approx 5.3 \cdot 10^{-26}\,\mathrm{m/s} ,
$$
Bien en dessous de la précision de toute mesure. Pour les objets macroscopiques, le principe d’incertitude a des effets négligeables, et la mécanique classique décrit leur mouvement à une excellente approximation.
:::

:::teorema{#indeterminazione-energia-tempo titolo="Relation d’incertitude entre énergie et temps"}
Si un système reste dans un état pendant un intervalle de temps $\Delta t$, son énergie dans cet état a une incertitude $\Delta E$ satisfaisant
$$
\Delta E \cdot \Delta t \geq \frac{h}{4\pi} .
$$
Cette relation quantique-mécanique est également confirmée par l’expérience. Un atome excité reste dans cet état pendant un temps moyen fini avant que l’électron ne tombe à un niveau inférieur. Son énergie a donc une incertitude, et ses droites spectrales ont une petite largeur de fréquence. En revanche, l’état du sol dure indéfiniment et a une énergie définie.

Un état excité avec une durée de vie moyenne $\Delta t = 1.0 \cdot 10^{-8}\,\mathrm{s}$ a une incertitude énergétique
$$
\Delta E \geq \frac{6.63 \cdot 10^{-34}}{4\pi \cdot 1.0 \cdot 10^{-8}}\,\mathrm{J} \approx 5.3 \cdot 10^{-27}\,\mathrm{J} \approx 3.3 \cdot 10^{-8}\,\mathrm{eV} ,
$$
très faible par rapport aux différences entre les niveaux, qui sont quelques $\mathrm{eV}$. Les droites d’hydrogène semblent donc étroites.
:::

## Fonction d’onde et interprétation probabiliste

:::definizione{#funzione-d-onda titolo="Fonction d’onde"}
En mécanique quantique, l’état d’une particule se déplaçant le long d’une droite est décrit par une fonction $\psi(x)$ appelée **fonction d’onde**. Le carré de sa valeur absolue est lié à la probabilité de trouver la particule. La probabilité qu’une mesure de position trouve la particule dans un petit intervalle de largeur $\Delta x$ autour du point $x$ est
$$
P = |\psi(x)|^2 \, \Delta x .
$$
C’est l’**interprétation de probabilité** proposé par Born en 1926. La particule est certaine d’être quelque part, de sorte que les probabilités sur l’axe entier se ajoutent jusqu’à $1$. La particule n’est jamais trouvée où $\psi = 0$, et elle est le plus souvent trouvée où $|\psi|^2$ est le plus grand. La mécanique quantique prédit la fréquence des résultats différents lorsque la mesure est répétée plusieurs fois. Le résultat d’une seule mesure est aléatoire. Par exemple, si un intervalle de largeur $\Delta x = 0.010\,\mathrm{nm}$ autour d’un point a $|\psi|^2 = 2.0\,\mathrm{nm^{-1}}$, la probabilité de trouver la particule est $2.0 \cdot 0.010 = 0.020$ ou $2\%$.
:::

:::osservazione{#doppia-fenditura-elettroni titolo="Électrons passant par une double fente"}
Lorsqu’un faisceau d’électrons très faible traverse deux fentes voisines, chaque électron laisse une seule tache sur l’écran, comme une particule le ferait. Après l’arrivée de nombreux électrons, les taches forment des franges claires et sombres, comme dans un motif d’interférence optique. La densité des taches suit $|\psi|^2$, où $\psi$ est la somme des ondes provenant des deux fentes. La position d’arrivée d’un électron individuel est aléatoire, alors que la distribution de nombreux électrons peut être prédite précisément.
:::

## Particule dans une boîte et effet tunnel

:::richiamo{titolo="Onde stationnaire sur une corde fixée à ses deux extrémités"}
Sur une corde de longueur $L$ avec des extrémités fixes, les ondes stationnaires ont des nœuds aux deux extrémités. Les longueurs d’onde autorisées sont celles pour lesquelles la corde contient un nombre entier de demi-longueurs d’onde : $L = n \dfrac{\lambda}{2}$, avec $n = 1, 2, 3, \ldots$
:::

::::teorema{#particella-in-una-scatola titolo="Niveaux d’énergie d’une particule dans une boîte"}
Une particule de masse $m$ se déplace le long d’une droite entre deux parois impénétrables séparées par $L$. La longueur $L$ est appelée la largeur de la boîte. À l’intérieur, l’énergie potentielle est nulle et la vitesse est beaucoup plus faible que $c$. L’énergie de particules peut alors prendre seulement les valeurs
$$
E_n = \frac{n^2 h^2}{8 m L^2} , \qquad n = 1, 2, 3, \ldots
$$
et la fonction d’onde au niveau $n$ est $\psi_n(x) = A \sin\left( \dfrac{n \pi x}{L} \right)$ pour $0 \leq x \leq L$, avec la constante $A$. Ici aussi, l’énergie est **quantifié**, car la particule est confinée à une région finie. L’énergie la plus basse, $E_1 = \dfrac{h^2}{8 m L^2}$, est non nulle, de sorte que la particule ne peut pas être au repos dans la boîte. Cela est d’accord avec le principe d’incertitude : avec $\Delta x \leq L$, la quantité de mouvement ne peut être connu exactement.

Pour un électron dans une boîte de largeur $L = 0.50\,\mathrm{nm}$, comparable en taille à un atome, nous avons
$$
E_1 = \frac{\left( 6.63 \cdot 10^{-34} \right)^2}{8 \cdot 9.11 \cdot 10^{-31} \cdot \left( 0.50 \cdot 10^{-9} \right)^2}\,\mathrm{J} \approx 2.4 \cdot 10^{-19}\,\mathrm{J} \approx 1.5\,\mathrm{eV} ,
$$
suivie de $E_2 = 4 E_1 \approx 6.0\,\mathrm{eV}$ et $E_3 = 9 E_1 \approx 13.6\,\mathrm{eV}$, valeurs du même ordre de grandeur que les énergies atomiques.

::grafico{f="x<0||x>4?NaN:sin(pi*x/4);x<0||x>4?NaN:sin(pi*x/2)" linee="0,-1.4 0,1.4;4,-1.4 4,1.4" xmin=-1 xmax=5 ymin=-1.5 ymax=1.5 nomi="x,ψ" legenda="\psi_1;\psi_2" titolo="Fonctions de onde des niveaux $n = 1$ et $n = 2$ dans une boîte de largeur $L$ (ici unités $L = 4$). La boîte contient respectivement une et deux demi-longueur d’onde"}

:::dimostrazione
La particule ne peut pas être trouvée en dehors de la boîte, donc la fonction d’onde est zéro là. La fonction d’onde varie continuellement, de sorte qu’elle disparaît aussi aux murs, à $x = 0$ et $x = L$. La particule, l’onde de Broglie est donc une onde stationnaire avec des nœuds aux extrémités, comme une onde sur une corde fixe, et la boîte contient un nombre entier de demi-longueurs d’onde :
$$
L = n \frac{\lambda_n}{2}
\qquad \Longrightarrow \qquad
\lambda_n = \frac{2L}{n} .
$$
La valeur $n = 0$ est exclue car elle donnerait une fonction d’onde nulle partout, ce qui implique qu’il n’y a pas de particule. Par l’hypothèse de Broglie, la norme de la quantité de mouvement est $p_n = \dfrac{h}{\lambda_n} = \dfrac{n h}{2L}$. L’énergie potentielle est zéro, donc toute l’énergie est cinétique et, puisque $v \ll c$,
$$
E_n = \frac{p_n^2}{2m} = \frac{n^2 h^2}{4 L^2} \cdot \frac{1}{2m} = \frac{n^2 h^2}{8 m L^2} .
$$
La fonction $A \sin\left( \dfrac{n\pi x}{L} \right)$ disparaît à $x = 0$ et $x = L$ parce que $\sin(n\pi) = 0$, et a une longueur d’onde $\dfrac{2\pi}{\frac{n\pi}{L}} = \dfrac{2L}{n} = \lambda_n$.
:::
::::

:::esempio{titolo="Où peut-on trouver la particule dans la boîte ?"}
Au niveau $n = 2$, la densité de probabilité pour trouver la particule est proportionnelle à $|\psi_2(x)|^2 = A^2 \sin^2\left( \dfrac{2\pi x}{L} \right)$. Cette fonction est plus grande à $x = \dfrac{L}{4}$ et $x = \dfrac{3L}{4}$ et disparaît au centre de la boîte, à $x = \dfrac{L}{2}$. Une particule classique rebondissant entre les parois à vitesse constante serait plutôt également susceptible d’être trouvée à n’importe quelle position. Lorsque $n$ est très grand, les maxima de $|\psi_n|^2$ sont très espacés, et la probabilité moyenne sur un petit intervalle microscopique mais non devient uniforme, comme dans le cas classique.

::grafico{f="x<0||x>4?NaN:sin(pi*x/2)^2;x<0||x>4?NaN:sin(pi*x/4)^2" linee="0,0 0,1.4;4,0 4,1.4" xmin=-1 xmax=5 ymin=-0.5 ymax=1.5 nomi="x,P" legenda="|\psi_2|^2;|\psi_1|^2" titolo="Densité probable $|\psi|^2$ en niveaux $n = 2$ et $n = 1$ d’une boîte de largeur $L = 4$ unités. Au niveau $n = 2$, la particule n’est jamais trouvée au centre"}

:::

:::osservazione{#effetto-tunnel titolo="Effet tunnel"}
Considérer une particule qui rencontre une barrière, une région où l’énergie potentielle $U$ est supérieure à son énergie totale $E$. En mécanique classique, la particule ne peut pas entrer dans la barrière parce que son énergie cinétique $E - U$ serait négative, donc elle est toujours réfléchie. En mécanique quantique, la fonction d’onde à l’intérieur de la barrière est non nulle et diminue exponentiellement. Si la barrière est suffisamment mince, la fonction d’onde est toujours non nulle de l’autre côté. Il y a donc une petite probabilité, mais non nulle, que la particule passe par la barrière. Ce phénomène s’appelle **tunnel quantique**.

La probabilité de transmission diminue très rapidement à mesure que la barrière s’épaissit, que la différence $U - E$ augmente, ou que la masse des particules augmente. Le tunnelage n’est donc significatif que pour les particules microscopiques et les barrières d’épaisseur atomique. Il explique la désintégration des noyaux par $\alpha$, dans laquelle la particule $\alpha$ s’échappe du noyau malgré une énergie moindre que la barrière de potentiel électrique, et pour la fonctionnement du microscope à balayage tunnel, qui mesure le courant des électrons traversant la petite orifice de vide entre une pointe et une surface.

::grafico{f="x<0?cos(4*x+0.3588):(x<=1?0.9363*exp(-1.5*x):0.2231*cos(4*(x-1)+0.3588))" poligoni="0,0 1,0 1,1.2 0,1.2" xmin=-3 xmax=4 ymin=-1.5 ymax=1.5 nomi="x,ψ" legenda="\psi" titolo="Forme qualitative de la fonction ondulatoire d’une particule rencontrant une barrière (boîte ombragée). La fonction onde se désintègre exponentiellement dans la barrière, et une onde de plus petite amplitude reste au-delà de elle"}

:::
