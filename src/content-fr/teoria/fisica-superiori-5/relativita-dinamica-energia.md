---
titolo: "Dynamique et énergie en relativité restreinte"
sommario: "Exprimer l’énergie et la quantité de mouvement relativistes et interpréter l’équivalence entre masse et énergie. Appliquer les lois de conservation aux collisions, aux désintégrations et à la création de paires. Évaluer l’énergie libérée par fission ou fusion nucléaire et découvrir le principe d’équivalence de la relativité générale."
---

## Quantité de mouvement relativiste

:::richiamo{titolo="Facteur de Lorentz"}
Pour une vitesse $v$ avec $0 \leq v < c$, définir $\beta = \dfrac{v}{c}$ et $\gamma = \dfrac{1}{\sqrt{1 - \frac{v^2}{c^2}}} = \dfrac{1}{\sqrt{1 - \beta^2}}$. Le nombre $\gamma$ vaut $1$ lorsque $v = 0$, est supérieur à $1$ lorsque $v > 0$ et tend vers $+\infty$ lorsque $v \to c$. Voir le chapitre sur l’espace et le temps en relativité restreinte.
:::

:::definizione{#quantita-di-moto-relativistica titolo="Quantité de mouvement relativiste"}
Dans tout ce chapitre, $m$ désigne la **masse** d’une particule mesurée lorsqu’elle est au repos, aussi appelée masse au repos. La masse est une propriété de la particule. Elle a la même valeur dans tous les référentiels. Une particule de masse $m$ se déplaçant à la vitesse $\vec{v}$ possède une **quantité de mouvement relativiste**
$$
\vec{p} = \gamma\, m\, \vec{v} ,
\qquad
p = \gamma\, m\, v = \frac{m v}{\sqrt{1 - \dfrac{v^2}{c^2}}} .
$$
Pour des vitesses faibles devant $c$, on a $\gamma \approx 1$ et l’on retrouve l’expression classique de la quantité de mouvement $m v$. Pour des vitesses proches de $c$, la quantité de mouvement relativiste est bien supérieure à $m v$. Par exemple, pour un électron avec $v = 0.80\,c = 2.40 \cdot 10^{8}\,\mathrm{m/s}$, nous avons $\gamma = \dfrac{5}{3} \approx 1.67$, donc
$$
p = \frac{5}{3} \cdot 9.11 \cdot 10^{-31} \cdot 2.40 \cdot 10^{8}\,\mathrm{kg\cdot m/s} \approx 3.64 \cdot 10^{-22}\,\mathrm{kg\cdot m/s} ,
$$
considérant que $m v \approx 2.19 \cdot 10^{-22}\,\mathrm{kg\cdot m/s}$.

::grafico{f="x/sqrt(1-x^2);x" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=6 nomi="β,p" legenda="\gamma\beta;\beta" titolo="Quantité de mouvement en unités de $mc$ en fonction de $\beta$. La quantité de mouvement relativiste $\gamma m v$ coïncide avec $m v$ pour les petites valeurs de $\beta$ et tend vers $+\infty$ lorsque $\beta \to 1$"}

:::

:::osservazione{#perche-gamma-mv titolo="Pourquoi l’expression de la quantité de mouvement change-t-elle ?"}
En mécanique classique, la quantité de mouvement totale d’un système isolé se conserve dans tout référentiel inertiel. Si l’on calcule les vitesses à l’aide de la loi relativiste de composition des vitesses, la somme des grandeurs $m v$ peut être la même avant et après un choc dans un référentiel et varier dans un autre. La grandeur $\gamma m v$ se conserve dans tous les référentiels inertiels, comme l’exige le premier postulat d’Einstein. C’est donc cette expression de la quantité de mouvement que l’on utilise en relativité restreinte.
:::

:::attenzione
Certains livres appellent le produit $\gamma m$ « masse relativiste » et disent que la masse augmente avec la vitesse. Ici, la masse $m$ est toujours la masse de repos, qui est indépendante de la vitesse. Un électron a une masse $9.11 \cdot 10^{-31}\,\mathrm{kg}$ à la fois au repos et à $0.80\,c$. C’est le facteur $\gamma$ qui augmente avec la vitesse dans les expressions de la quantité de mouvement et de l’énergie.
:::

:::osservazione{#secondo-principio-relativistico titolo="La deuxième loi de Newton en relativité"}
La deuxième loi de Newton reste valable lorsqu’on l’exprime à l’aide de la quantité de mouvement relativiste. Dans cette forme, la force moyenne sur une particule pendant l’intervalle $\Delta t$ est de
$$
\vec{F} = \frac{\Delta \vec{p}}{\Delta t} .
$$
La forme $\vec{F} = m \vec{a}$ s’applique uniquement lorsque $v \ll c$. Par exemple, si un électron initialement au repos subit pendant $10\,\mathrm{ns}$ une force constante de $1.6 \cdot 10^{-13}\,\mathrm{N}$, sa quantité de mouvement finale vaut $p = F\,\Delta t = 1.6 \cdot 10^{-21}\,\mathrm{kg\cdot m/s}$, comme en mécanique classique. La vitesse correspondante se déduit de la relation entre l’énergie et la quantité de mouvement.
:::

## Énergie totale et énergie de repos

:::definizione{#energia-totale titolo="Énergie totale et énergie de repos"}
L’**énergie totale** d’une particule de masse $m$ se déplaçant à la vitesse $v$ est
$$
E = \gamma\, m c^2 .
$$
En $v = 0$, nous avons $\gamma = 1$, et l’énergie totale diminue à **énergie de repos**
$$
E_0 = m c^2 ,
$$
que la particule a même quand elle est au repos. Comme $\gamma > 1$ pour $v > 0$, l’énergie totale d’une particule mobile est supérieure à son énergie de repos. Par exemple, un proton a de l’énergie de repos
$$
E_0 = 1.67 \cdot 10^{-27} \cdot \left( 3.00 \cdot 10^{8} \right)^2\,\mathrm{J} \approx 1.50 \cdot 10^{-10}\,\mathrm{J} ,
$$
et à $v = 0.60\,c$, où $\gamma = 1.25$, il a l’énergie totale $E = 1.25 \cdot 1.50 \cdot 10^{-10}\,\mathrm{J} \approx 1.88 \cdot 10^{-10}\,\mathrm{J}$.
:::

:::teorema{#equivalenza-massa-energia titolo="Équivalence masse-énergie"}
Chaque masse $m$ correspond à une énergie de repos $E_0 = m c^2$, et vice versa. Si un système au repos transfère l’énergie $\Delta E$ à son environnement, par exemple comme rayonnement ou chaleur, sa masse diminue de
$$
\Delta m = \frac{\Delta E}{c^2} .
$$
Ce résultat d’Einstein est accepté ici sans preuve et est confirmé par des mesures en physique nucléaire et des particules. Le facteur $c^2 = 9.00 \cdot 10^{16}\,\mathrm{m^2/s^2}$ est très grand, donc même une petite masse correspond à une quantité énorme d’énergie. Par exemple, $1\,\mathrm{g}$ de matière correspond à une énergie de $10^{-3} \cdot 9.00 \cdot 10^{16}\,\mathrm{J} = 9.0 \cdot 10^{13}\,\mathrm{J}$, l’énergie qu’une centrale électrique $1\,\mathrm{GW}$ génère en $9.0 \cdot 10^{4}\,\mathrm{s}$, ou environ $25$ heures. En revanche, dans les procédés chimiques et thermiques, la variation de masse est trop faible pour être mesurée.
:::

## Énergie cinétique relativiste

:::definizione{#energia-cinetica-relativistica titolo="Énergie cinétique relativiste"}
L’**énergie cinétique** $K$ d’une particule est la différence entre son énergie totale et son énergie de repos :
$$
K = E - E_0 = (\gamma - 1)\, m c^2 .
$$
Soit $W$ indique le travail effectué par la force nette sur la particule. Le théorème travail-énergie $W = \Delta K$ reste valide avec cette expression pour $K$. Si une particule de charge $q$ commence au repos et passe par une différence de potentiel $\Delta V$, la force électrique fonctionne $|q|\,\Delta V$, donc $K = |q|\,\Delta V$ et $\gamma = 1 + \dfrac{K}{m c^2}$. Pour un proton à $v = 0.60\,c$, nous avons $K = 0.25 \cdot 1.50 \cdot 10^{-10}\,\mathrm{J} \approx 3.8 \cdot 10^{-11}\,\mathrm{J}$, alors que la formule classique donne $\dfrac{1}{2} m v^2 = \dfrac{1}{2} \cdot 0.36\, m c^2 \approx 2.7 \cdot 10^{-11}\,\mathrm{J}$, qui est $28\%$ moins.
:::

:::richiamo{titolo="Approximation linéaire à l’aide de la différentielle"}
Si $f$ est différentiable à $x_0$, alors pour le petit $h$, nous avons $f(x_0 + h) \approx f(x_0) + f'(x_0)\,h$. L’erreur divisée par $h$ approche $0$ comme $h \to 0$. Voir le chapitre sur les dérivées en mathématiques de cinquième année du secondaire.
:::

::::teorema{#limite-classico-energia-cinetica titolo="Limite classique de l’énergie cinétique"}
Pour $v \ll c$, l’énergie cinétique relativiste est approximative par l’énergie cinétique classique :
$$
K = (\gamma - 1)\, m c^2 \approx \frac{1}{2} m v^2 .
$$
La mécanique classique est donc le cas limite de relativité pour les vitesses petites par rapport à $c$. Ses formules peuvent être utilisées aussi longtemps que $\beta$ est petit. Pour un électron avec $v = 0.10\,c$, la formule relativiste donne $K \approx 2.574\,\mathrm{keV}$ et la formule classique donne $2.555\,\mathrm{keV}$, une différence de moins de $1\%$.

:::dimostrazione
Nous avons environ $\gamma$ en utilisant le différentiel. Définir $x = \dfrac{v^2}{c^2}$, qui est petit parce que $v \ll c$, de sorte que $\gamma = (1 - x)^{-\frac{1}{2}}$. Considérer la fonction $f(x) = (1 - x)^{-\frac{1}{2}}$. Par la règle de la chaîne, sa dérivée est
$$
f'(x) = -\frac{1}{2}\,(1 - x)^{-\frac{3}{2}} \cdot (-1) = \frac{1}{2}\,(1 - x)^{-\frac{3}{2}} ,
$$
donc $f(0) = 1$ et $f'(0) = \dfrac{1}{2}$. Utiliser l’**approximation linéaire** à $x_0 = 0$ donne, pour le petit $x$,
$$
(1 - x)^{-\frac{1}{2}} \approx 1 + \frac{x}{2} .
$$
Substituer $x = \dfrac{v^2}{c^2}$ donne $\gamma \approx 1 + \dfrac{v^2}{2 c^2}$, donc $\gamma - 1 \approx \dfrac{v^2}{2 c^2}$ et
$$
K = (\gamma - 1)\, m c^2 \approx \frac{v^2}{2 c^2}\, m c^2 = \frac{1}{2} m v^2 .
$$
:::
::::

::grafico{f="1/sqrt(1-x^2)-1;x^2/2" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=4 nomi="β,K" legenda="\gamma - 1;\dfrac{\beta^2}{2}" titolo="Énergie cinétique en unités de $mc^2$. L’expression relativiste $(\gamma - 1)\,mc^2$ et l’expression classique $\dfrac{1}{2} m v^2$ coïncident presque pour $\beta < 0.3$ et divergent les uns des autres à des vitesses plus élevées"}

## Unités de physique des particules

:::definizione{#elettronvolt-mev titolo="L’électronvolt, le MeV et les unités dérivées"}
Le **électronique** est l’énergie cinétique acquise par une particule avec charge $e$ lorsqu’elle se déplace à travers une différence de potentiel de $1\,\mathrm{V}$ :
$$
1\,\mathrm{eV} = 1.60 \cdot 10^{-19}\,\mathrm{J} ,
\qquad
1\,\mathrm{keV} = 10^{3}\,\mathrm{eV} ,
\qquad
1\,\mathrm{MeV} = 10^{6}\,\mathrm{eV} = 1.60 \cdot 10^{-13}\,\mathrm{J} .
$$
L’énergie divisée par $c^2$ a des unités de masse, comme le montre la relation $E_0 = m c^2$. Une énergie divisée par $c$ a les dimensions d’une quantité de mouvement, car $\mathrm{J}/(\mathrm{m/s}) = \mathrm{kg\cdot m/s}$. On obtient ainsi les unités de masse et de quantité de mouvement suivantes.
$$
1\,\mathrm{MeV}/c^2 = \frac{1.60 \cdot 10^{-13}}{\left( 3.00 \cdot 10^{8} \right)^2}\,\mathrm{kg} \approx 1.78 \cdot 10^{-30}\,\mathrm{kg} ,
\qquad
1\,\mathrm{MeV}/c = \frac{1.60 \cdot 10^{-13}}{3.00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 5.33 \cdot 10^{-22}\,\mathrm{kg\cdot m/s} .
$$
Ces unités permettent d’utiliser les formules sans convertir l’énergie en joules. Par exemple, une particule de masse $938\,\mathrm{MeV}/c^2$ a une énergie de repos $938\,\mathrm{MeV}$. L’utilisation de valeurs plus précises des constantes donne $m_e c^2 = 0.511\,\mathrm{MeV}$ pour l’électron et $m_p c^2 = 938\,\mathrm{MeV}$ pour le proton. Avec les valeurs arrondies $m_e = 9.11 \cdot 10^{-31}\,\mathrm{kg}$ et $c = 3.00 \cdot 10^{8}\,\mathrm{m/s}$, nous obtenons $0.512\,\mathrm{MeV}$.
:::

:::esempio{titolo="Énergie d’un proton en MeV"}
Un proton voyage à $v = 0.60\,c$, donc $\gamma = 1.25$. Avec $m_p c^2 = 938\,\mathrm{MeV}$ nous obtenons
$$
E = 1.25 \cdot 938\,\mathrm{MeV} \approx 1.17 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K = 0.25 \cdot 938\,\mathrm{MeV} \approx 235\,\mathrm{MeV} ,
$$
et la quantité de mouvement est $p = \gamma\, m\, v = \gamma \beta\, m c = 1.25 \cdot 0.60 \cdot 938\,\mathrm{MeV}/c \approx 704\,\mathrm{MeV}/c$. La division des valeurs en joules de la définition de l’énergie totale par $1.60 \cdot 10^{-13}\,\mathrm{J/MeV}$ donne à peu près les mêmes valeurs en $\mathrm{MeV}$.
:::

## Énergie et quantité de mouvement

::::teorema{#relazione-energia-quantita-di-moto titolo="Relation entre énergie et quantité de mouvement"}
Pour une particule de masse $m$, énergie totale $E$ et norme de la quantité de mouvement $p$, nous avons
$$
E^2 = p^2 c^2 + m^2 c^4 .
$$
Cette relation relie $E$ et $p$ sans nécessiter la vitesse. Les trois quantités $E$, $pc$ et $m c^2$ sont toutes mesurées en $\mathrm{MeV}$ et forment un triangle droit avec l’hypoténue $E$. Par exemple, un proton avec $K = 500\,\mathrm{MeV}$ a $E = 938 + 500 = 1438\,\mathrm{MeV}$, donc
$$
p c = \sqrt{E^2 - m^2 c^4} = \sqrt{1438^2 - 938^2}\,\mathrm{MeV} \approx 1.09 \cdot 10^{3}\,\mathrm{MeV} ,
$$
c’est-à-dire, $p \approx 1.09 \cdot 10^{3}\,\mathrm{MeV}/c$.

::grafico{assi=0 uguale=1 linee="0,0 3.127,0 3.127,3.633 0,0;2.927,0 2.927,0.2 3.127,0.2" etichette="1.3,-0.4,mc² = 938 MeV;3.3,1.75,pc ≈ 1090 MeV;0.55,2.15,E = 1438 MeV" xmin=-0.5 xmax=5.5 ymin=-0.8 ymax=4 legenda=0 titolo="Les quantités $mc^2$, $pc$ et $E$ pour un proton avec $K = 500\,\mathrm{MeV}$ forment un triangle droit parce que $E^2 = p^2 c^2 + m^2 c^4$"}

:::dimostrazione
Calculer $E^2 - p^2 c^2$ en utilisant les définitions $E = \gamma m c^2$ et $p = \gamma m v$ :
$$
\begin{aligned}
E^2 - p^2 c^2 &= \gamma^2 m^2 c^4 - \gamma^2 m^2 v^2 c^2 \\[6pt]
&= \gamma^2 m^2 c^4 \left( 1 - \frac{v^2}{c^2} \right) .
\end{aligned}
$$
D’après la définition du facteur Lorentz, $\gamma^2 = \dfrac{1}{1 - \frac{v^2}{c^2}}$, donc $\gamma^2 \left( 1 - \dfrac{v^2}{c^2} \right) = 1$. Ainsi, $E^2 - p^2 c^2 = m^2 c^4$. Le déplacement de $p^2 c^2$ à droite donne la relation indiquée.
:::
::::

:::osservazione{#velocita-da-energia titolo="Déterminer la vitesse à partir de l’énergie et de la quantité de mouvement"}
La division $p = \gamma m v$ par $E = \gamma m c^2$ annule le facteur $\gamma m$ et donne
$$
\frac{p}{E} = \frac{v}{c^2} ,
\qquad \text{c’est-à-dire} \qquad
\beta = \frac{v}{c} = \frac{p c}{E} .
$$
La formule donne la vitesse lorsque $E$ et $pc$ sont connus. Pour le proton avec $K = 500\,\mathrm{MeV}$, nous avons $\beta = \dfrac{1090}{1438} \approx 0.758$. Pour l’électron soumis à la force constante dans l’exemple de la deuxième loi de Newton en relativité, $p = 1.6 \cdot 10^{-21}\,\mathrm{kg\cdot m/s}$ et $m c = 2.73 \cdot 10^{-22}\,\mathrm{kg\cdot m/s}$, donc $\dfrac{p}{mc} \approx 5.85$ et
$$
\beta = \frac{p c}{\sqrt{p^2 c^2 + m^2 c^4}} = \frac{5.85}{\sqrt{5.85^2 + 1}} \approx 0.986 .
$$
La formule classique $v = \dfrac{p}{m}$ donnerait $1.76 \cdot 10^{9}\,\mathrm{m/s}$, une valeur supérieure à $c$.
:::

::::teorema{#particelle-massa-nulla titolo="Particules sans masse"}
L’énergie et la quantité de mouvement d’une particule sans masse sont liés par
$$
E = p c ,
$$
et il se déplace à la vitesse $c$ dans chaque référentiel inertiel. La particule la plus connue est la **photon**, un quantum d’énergie électromagnétique, discutée dans le chapitre sur le rayonnement du corps noir, l’effet photoélectrique et l’effet Compton. Par exemple, un photon de lumière visible d’énergie $E = 2.0\,\mathrm{eV}$ possède une quantité de mouvement
$$
p = \frac{E}{c} = \frac{2.0 \cdot 1.60 \cdot 10^{-19}}{3.00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 1.1 \cdot 10^{-27}\,\mathrm{kg\cdot m/s} .
$$

:::dimostrazione
En posant $m = 0$ dans la relation entre l’énergie et la quantité de mouvement, on obtient $E^2 = p^2 c^2$. Puisque $E$ et $p$ sont positifs, $E = pc$. L’expression de la vitesse en fonction de l’énergie et de la quantité de mouvement donne alors $\beta = \dfrac{p c}{E} = 1$, soit $v = c$.
:::
::::

## La vitesse de la lumière comme vitesse limite

::::teorema{#velocita-limite titolo="La vitesse de la lumière comme vitesse limite"}
Une particule de masse $m > 0$ a une vitesse inférieure à $c$ mais elle reçoit beaucoup d’énergie. Pour le rapprocher de $c$, il faut de l’énergie cinétique qui augmente sans lien parce que
$$
\lim_{v \to c^-} (\gamma - 1)\, m c^2 = +\infty .
$$
Par exemple, pour accélérer un proton du repos à $0.90\,c$, $0.99\,c$ et $0.999\,c$ nécessite les énergies cinétiques respectives
$$
K \approx 1.21 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K \approx 5.71 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K \approx 2.00 \cdot 10^{4}\,\mathrm{MeV} ,
$$
avec $\gamma \approx 2.29$, $7.09$ et $22.4$. Chaque chiffre supplémentaire $9$ de la vitesse nécessite plus de trois fois plus d’énergie.

:::dimostrazione
Comme $v \to c^-$, le radicande $1 - \dfrac{v^2}{c^2}$ approche $0$ d’en haut, donc $\sqrt{1 - \dfrac{v^2}{c^2}} \to 0^+$ et $\gamma \to +\infty$. Comme $m c^2$ est une constante positive, $K = (\gamma - 1)\, m c^2$ tend aussi à $+\infty$. Une particule qui reçoit une énergie finie $K$ a donc un $\gamma = 1 + \dfrac{K}{m c^2}$ fini et donc $v < c$.
:::
::::

:::osservazione{#acceleratori titolo="Vitesse et énergie dans les accélérateurs"}
Dans les accélérateurs de particules, les protons et les électrons acquièrent des énergies cinétiques beaucoup plus grandes que leur énergie de repos, mais leur vitesse reste inférieure à $c$. Un électron avec $K = 4.50\,\mathrm{MeV}$ a $\gamma = 1 + \dfrac{4.50}{0.511} \approx 9.81$ et $\beta = \sqrt{1 - \dfrac{1}{\gamma^2}} \approx 0.995$. Le doublement de son énergie augmente sa vitesse de moins de $0.5\%$. Ainsi, à haute énergie, une augmentation de l’énergie augmente principalement $\gamma$ et donc la quantité de mouvement, tandis que la vitesse reste très proche de $c$.
:::

## Conservation de l’énergie et de la quantité de mouvement

:::teorema{#conservazione-energia-quantita-di-moto titolo="Conservation de l’énergie totale et de la quantité de mouvement"}
Dans un système isolé de particules, l’énergie totale $\sum E = \sum \gamma m c^2$ et la quantité de mouvement totale $\sum \vec{p} = \sum \gamma m \vec{v}$ se conservent dans tout référentiel inertiel. C’est une loi expérimentale qui maintient dans toutes les collisions et les pourritures observées, même lorsque les particules changent en différentes particules. Pour résoudre un problème, il faut assimiler l’énergie totale avant et après le processus et faire de même pour chaque composante de la quantité de mouvement. Les énergies totales incluent les énergies de repos, de sorte que la conservation explique la conversion de l’énergie cinétique en masse et vice versa.
:::

:::attenzione
En relativité, la somme des masses de particules individuelles n’est pas conservée. Supposons qu’un noyau initialement au repos ait une masse $M$ et se divise en deux fragments de masses $m_1$ et $m_2$ qui se séparent. Les économies d’énergie donnent $M c^2 = \gamma_1 m_1 c^2 + \gamma_2 m_2 c^2$. Comme $\gamma_1 > 1$ et $\gamma_2 > 1$, il s’ensuit que $m_1 + m_2 < M$. La différence de masse explique l’énergie cinétique des fragments.
:::

:::esempio{#urto-anelastico-relativistico titolo="Choc parfaitement inélastique"}
Deux corps identiques de masse $m$ se déplacent l’un vers l’autre le long d’une droite avec des vitesses $0.60\,c$ et $-0.60\,c$ et se collent après la collision. La quantité de mouvement totale est nulle. Le corps obtenu est donc au repos et son énergie totale est égale à son énergie de repos $M c^2$. Avec $\gamma = 1.25$, la conservation de l’énergie donne
$$
M c^2 = 2 \gamma m c^2
\qquad \Longrightarrow \qquad
M = 2 \cdot 1.25\, m = 2.5\, m .
$$
La masse finale est supérieure à $2m$. L’énergie cinétique initiale $2 (\gamma - 1)\, m c^2 = 0.50\, m c^2$ est égale à l’augmentation de l’énergie de repos, $(M - 2m)\, c^2 = 0.50\, m c^2$.
:::

::::teorema{#decadimento-due-corpi titolo="Désintégration d’une particule au repos en deux particules"}
Une particule de masse $M$ se désintègre initialement au repos en deux particules de masse $m_1$ et $m_2$, avec $M > m_1 + m_2$. Les deux particules se déplacent alors en sens opposés avec des quantités de mouvement de même norme $p$. L’énergie totale de la première vaut
$$
E_1 = \frac{M^2 + m_1^2 - m_2^2}{2M}\, c^2 ,
$$
alors que l’expression pour la seconde est obtenue par l’interchangeant $m_1$ et $m_2$. Les énergies des deux particules sont donc déterminées par les seules masses. Par exemple, un pion initialement au repos, avec l’énergie de repos $139.6\,\mathrm{MeV}$, se désintègre en muon avec $105.7\,\mathrm{MeV}$ et un neutrino de masse négligeable. Le muon a de l’énergie
$$
E_1 = \frac{139.6^2 + 105.7^2}{2 \cdot 139.6}\,\mathrm{MeV} \approx 109.8\,\mathrm{MeV} ,
$$
correspondant à une énergie cinétique de $109.8 - 105.7 = 4.1\,\mathrm{MeV}$.

::grafico{assi=0 uguale=1 vettori="0,0,2.6,0,p₁;0,0,-2.6,0,p₂" punti="0,0,pieno" etichette="-0.25,0.35,M;2.75,0.3,m₁;-3.1,0.3,m₂" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=1 legenda=0 titolo="La particule de masse $M$, initialement au repos, se désintègre en deux particules de quantités de mouvement opposées, $\vec{p}_1 = -\vec{p}_2$"}

:::dimostrazione
La quantité de mouvement avant la désintégration est zéro, donc après la désintégration $\vec{p}_1 + \vec{p}_2 = \vec{0}$. Les deux quantités de mouvement sont donc de sens opposés et de même norme $p$. L’énergie totale avant la désintégration est $M c^2$, donc
$$
E_1 + E_2 = M c^2 .
$$
Écrire la **relation entre l’énergie et la quantité de mouvement** pour les deux particules, $E_1^2 = p^2 c^2 + m_1^2 c^4$ et $E_2^2 = p^2 c^2 + m_2^2 c^4$, et soustraire la deuxième équation de la première. Le terme $p^2 c^2$ annule, donnant
$$
E_1^2 - E_2^2 = \left( m_1^2 - m_2^2 \right) c^4 .
$$
Le côté gauche est une différence de carrés égale à $(E_1 - E_2)(E_1 + E_2) = (E_1 - E_2)\, M c^2$. La division par $M c^2$ donne $E_1 - E_2 = \dfrac{m_1^2 - m_2^2}{M}\, c^2$. Ajout de cette équation à $E_1 + E_2 = M c^2$ donne
$$
2 E_1 = M c^2 + \frac{m_1^2 - m_2^2}{M}\, c^2 = \frac{M^2 + m_1^2 - m_2^2}{M}\, c^2 ,
$$
et la division par $2$ donne le résultat indiqué. La condition $M > m_1 + m_2$ est nécessaire parce que l’énergie totale de chaque particule est au moins son énergie de repos, donc $M c^2 = E_1 + E_2 \geq (m_1 + m_2)\, c^2$.
:::
::::

## Production et annihilation de paires

:::definizione{#antiparticella titolo="Antiparticules"}
Chaque particule a un **antiparticules** de la même masse et une charge électrique opposée. L’antiparticule de l’électron est le **positrons**, avec la masse $m_e$ et charge $+e$. Une particule et son antiparticules peuvent être créés ensemble à partir de l’énergie dans la production de paires, ou ils peuvent anéantir et produire des photons. Dans les deux processus, la charge totale est conservée parce que la paire, comme les photons, a une charge nette nulle. Par exemple, l’énergie restante d’une paire d’électrons-positrons est $2\, m_e c^2 = 1.022\,\mathrm{MeV}$.
:::

:::esempio{#annichilazione titolo="Anéhilation d’un électron et d’un positron au repos"}
Un électron et un positron, tous deux au repos, annihilent. La quantité de mouvement initiale est nulle et l’énergie initiale vaut $2\, m_e c^2 = 1.022\,\mathrm{MeV}$. Un photon unique aurait un moment de vol $p = \dfrac{E}{c}$ non nul, donc la quantité de mouvement ne serait pas conservé. Il se forme donc deux photons de quantités de mouvement opposées. Leurs énergies sont égales parce que $E = pc$ :
$$
E_\gamma = m_e c^2 = 0.511\,\mathrm{MeV} .
$$
La tomographie par émission de positrons (PET), une technique d’imagerie médicale, repose sur la détection de ces deux photons émis dans des directions opposées.
:::

:::osservazione{#creazione-di-coppie titolo="Création d’une paire par un photon"}
Un photon d’énergie suffisante peut produire une paire d’électrons-positrons en passant près d’un noyau. Un photon isolé dans un vide ne peut pas le faire. Chaque particule de la paire satisfait $E_i = \sqrt{p_i^2 c^2 + m_e^2 c^4} > p_i c$, de sorte que l’énergie totale de la paire est supérieure à $(p_1 + p_2)\, c$, qui à son tour est au moins aussi grande que l’amplitude de la quantité de mouvement totale multipliée par $c$. L’énergie du photon vaut exactement $pc$. L’énergie et la quantité de mouvement ne peuvent donc pas se conserver simultanément. Un noyau voisin absorbe une partie de la quantité de mouvement et, en raison de sa grande masse, acquiert une énergie cinétique négligeable. L’énergie photonique minimale dans cette approximation est donc l’énergie de repos de la paire, $1.022\,\mathrm{MeV}$. Un photon d’énergie $3.00\,\mathrm{MeV}$ produit une paire avec l’énergie cinétique totale $3.00 - 1.022 \approx 1.98\,\mathrm{MeV}$.

::grafico{assi=0 uguale=1 curve="t,0.15*sin(6*t),-4,-0.35" vettori="0,0,2.6,1.3,e⁻;0,0,2.6,-1.1,e⁺" punti="0,0,pieno" etichette="-0.6,-0.5,noyau;-3.6,0.45,photon" xmin=-4.3 xmax=3.6 ymin=-1.6 ymax=1.8 legenda=0 titolo="Un photon passant près d’un noyau produit un électron et un positron. Le noyau prend une partie de la quantité de mouvement"}

:::

## Énergie de liaison nucléaire

:::definizione{#unita-di-massa-atomica titolo="Unité de masse atomique"}
Les masses nucléaires et atomiques sont mesurées en **unités de masse atomique**, chacune étant égale à un douzième de la masse d’un atome de carbone-12:
$$
1\,\mathrm{u} = 1.6605 \cdot 10^{-27}\,\mathrm{kg} .
$$
En utilisant des valeurs plus précises des constantes, l’énergie de repos correspondante est $1\,\mathrm{u} \cdot c^2 = 931.5\,\mathrm{MeV}$, de sorte qu’une différence de masse de $0.001\,\mathrm{u}$ est équivalente à $0.9315\,\mathrm{MeV}$. Un proton a une masse $m_p = 1.007276\,\mathrm{u}$ et un neutron a une masse $m_n = 1.008665\,\mathrm{u}$. Un noyau avec des protons $Z$ et des neutrons $N$ a **Numéro de masse** $A = Z + N$. Les protons et les neutrons sont collectivement appelés **nucléons**.
:::

:::definizione{#difetto-di-massa titolo="Défaut de masse et énergie de liaison"}
Le **défaut de masse** d’un noyau avec des protons $Z$, des neutrons $N$ et des $m_{\text{noyau}}$ est
$$
\Delta m = Z\, m_p + N\, m_n - m_{\text{noyau}} .
$$
Un noyau a moins de masse que la somme des masses de ses nucléons séparés, donc $\Delta m > 0$. L’**énergie liante** $B = \Delta m\, c^2$ est l’énergie qui doit être fournie pour séparer le noyau en ses nucléons individuels. C’est aussi l’énergie libérée lorsque le noyau se forme à partir des nucléons. Pour un noyau d’hélium-4 avec des protons $2$, des neutrons $2$ et des $4.001506\,\mathrm{u}$, nous avons
$$
\begin{aligned}
\Delta m &= (2 \cdot 1.007276 + 2 \cdot 1.008665 - 4.001506)\,\mathrm{u} = 0.030376\,\mathrm{u} , \\[6pt]
B &= 0.030376 \cdot 931.5\,\mathrm{MeV} \approx 28.3\,\mathrm{MeV} .
\end{aligned}
$$
:::

:::osservazione{#masse-atomiche titolo="Calculs utilisant des masses atomiques"}
Les tableaux donnent habituellement les masses d’atomes neutres, y compris leurs électrons. Pour calculer l’énergie de liaison de ces masses, utilisez la masse d’un atome d’hydrogène, $m_{\text{H}} = 1.007825\,\mathrm{u}$, à la place de la masse de protons. Les électrons $Z$ sont ensuite comptés une fois en $Z\, m_{\text{H}}$ et une fois dans la masse atomique, donc leurs masses s’annulent. La même annulation se produit dans les réactions nucléaires lorsque les atomes ont le même nombre total d’électrons avant et après. Les énergies de liaison des électrons, quelques $\mathrm{eV}$ ou $\mathrm{keV}$, sont négligeables par rapport aux énergies nucléaires.
:::

:::definizione{#energia-di-legame-per-nucleone titolo="Énergie de liaison par nucléon"}
L’**énergie de liaison par nucléon** est le rapport $\dfrac{B}{A}$ de l’énergie de liaison au nombre de masse. Plus le rapport est grand, plus le noyau est stable. Pour l’hélium-4, $\dfrac{B}{A} = \dfrac{28.3}{4}\,\mathrm{MeV} \approx 7.07\,\mathrm{MeV}$. Avec l’augmentation de $A$, ce rapport augmente rapidement pour les noyaux légers, atteint un maximum d’environ $8.8\,\mathrm{MeV}$ près de fer-56, puis diminue lentement pour les noyaux lourds à environ $7.6\,\mathrm{MeV}$ pour l’uranium-235. L’énergie est donc libérée à la fois lorsque deux noyaux légers se combinent en **fusion** et lorsqu’un noyau lourd se divise en deux noyaux de masse moyenne dans **fission**, car dans les deux cas, les nucléons finissent par se retrouver dans des noyaux ayant une plus grande énergie de liaison par nucléon.

::grafico{linee="2,1.11 4,7.07 6,5.33 12,7.68 16,7.98 20,8.03 28,8.45 40,8.55 56,8.79 62,8.79 84,8.72 120,8.51 138,8.39 208,7.87 235,7.59" punti="4,7.07,pieno;56,8.79,pieno;235,7.59,pieno" etichette="15,6.2,⁴He;50,9.3,⁵⁶Fe;220,8.15,²³⁵U" vettori="20,4,70,4,fusion;230,4,150,4,fission" xmin=0 xmax=250 ymin=0 ymax=10 nomi="A,MeV" legenda=0 titolo="Énergie de liaison par nucléon $\dfrac{B}{A}$, dans MeV, pour les noyaux sélectionnés en fonction du nombre de masse $A$. Fusion des noyaux légers et fission des noyaux lourds se déplacent tous deux vers le maximum près du fer"}

:::

:::esempio{#fissione-fusione titolo="Énergie libérée dans la fission et la fusion"}
Dans la réaction de fission $\,^{235}\mathrm{U} + n \to {}^{141}\mathrm{Ba} + {}^{92}\mathrm{Kr} + 3n$, les masses atomiques sont $m(^{235}\mathrm{U}) = 235.043930\,\mathrm{u}$, $m(^{141}\mathrm{Ba}) = 140.914411\,\mathrm{u}$ et $m(^{92}\mathrm{Kr}) = 91.926156\,\mathrm{u}$. La masse totale des atomes et des neutrons est de $236.052595\,\mathrm{u}$ avant la réaction et de $235.866562\,\mathrm{u}$ après. La masse diminue de $0.186033\,\mathrm{u}$, donc l’énergie libérée est
$$
Q = 0.186033 \cdot 931.5\,\mathrm{MeV} \approx 173\,\mathrm{MeV} ,
$$
environ $0.73\,\mathrm{MeV}$ pour chacun des nucléons initiaux de $236$. Pour la réaction de fusion $\,^{2}\mathrm{H} + {}^{3}\mathrm{H} \to {}^{4}\mathrm{He} + n$, utilisant des masses atomiques $m(^{2}\mathrm{H}) = 2.014102\,\mathrm{u}$, $m(^{3}\mathrm{H}) = 3.016049\,\mathrm{u}$ et $m(^{4}\mathrm{He}) = 4.002603\,\mathrm{u}$, la masse diminue de $0.018883\,\mathrm{u}$ et l’énergie libérée est de $17.6\,\mathrm{MeV}$, ou environ $3.5\,\mathrm{MeV}$ par nucléon. L’énergie libérée apparaît comme énergie cinétique des produits. Une seule fission libère plus d’énergie, tandis que la fusion libère plus d’énergie par unité de masse de combustible.
:::

## Une brève introduction à la relativité générale

:::teorema{#principio-di-equivalenza titolo="Principe d’équivalence"}
Dans une région suffisamment petite de l’espace et sur un temps suffisamment court, les effets d’un champ gravitationnel uniforme sont indistincts de ceux d’un référentiel à accélération constante. Einstein a utilisé ce postulat comme point de départ pour **relativité générale**, la théorie de la gravité qui étend la relativité spéciale aux référentiels accélérés. Par exemple, dans une cabine fermée loin de toute masse et accélérant vers le haut à $a = 9.81\,\mathrm{m/s^2}$, un objet libéré se déplace vers le sol comme il le ferait sur Terre. Dans une cabine en chute libre dans le champ gravitationnel de la Terre, les objets flottent comme ils le feraient loin de toute masse.
:::

:::osservazione{#deflessione-della-luce titolo="Déviation de la lumière"}
Dans une cabine qui s’accélère vers le haut, un rayon lumineux qui entre horizontalement par un mur heurte le mur opposé à un point inférieur parce que la cabine s’est levée entre-temps. Pour un observateur à l’intérieur de la cabine, le rayon suit un sentier courbé. Par le principe d’équivalence, la lumière doit aussi se plier dans un champ gravitationnel. La relativité générale prédit que la lumière des étoiles qui passe juste au-dessus de la surface du Soleil est déviée par les secondes d’arc $1.75$. Pendant l’éclipse totale de 1919, les positions des étoiles près du bord du Soleil éclipsé ont été mesurées et comparées aux positions des mêmes étoiles photographiées la nuit, loin du Soleil dans le ciel. Le déplacement mesuré est en accord avec la prédiction de la relativité générale.

::grafico{assi=0 uguale=1 poligoni="0.800,0.000 0.773,0.207 0.693,0.400 0.566,0.566 0.400,0.693 0.207,0.773 0.000,0.800 -0.207,0.773 -0.400,0.693 -0.566,0.566 -0.693,0.400 -0.773,0.207 -0.800,0.000 -0.773,-0.207 -0.693,-0.400 -0.566,-0.566 -0.400,-0.693 -0.207,-0.773 0.000,-0.800 0.207,-0.773 0.400,-0.693 0.566,-0.566 0.693,-0.400 0.773,-0.207" curve="t,1.2-0.1*(t+sqrt(t^2+1)),-6,6" segmenti="6,-0.01,-6,2.38" punti="-6,1.19,pieno;-6,2.38,vuoto;6,-0.01,pieno" etichette="-6.1,0.75,étoile;-6.4,2.75,position apparente;5.6,-0.45,Terre;-0.3,-0.15,Soleil" xmin=-7 xmax=7 ymin=-1.2 ymax=3.2 legenda=0 titolo="La lumière d’une étoile se penche alors qu’elle passe près du Soleil. De la Terre, l’étoile apparaît dans la direction du rayon d’arrivée, déplacé de sa position réelle (angle fortement exagéré)"}

:::

:::osservazione{#dilatazione-gravitazionale titolo="Dilatation gravitationnelle du temps et GPS"}
La relativité générale prédit qu’une horloge inférieure dans un champ gravitationnel court plus lentement qu’une horloge identique plus haut. Près de la surface de la Terre, pour une différence de hauteur $h$ petite par rapport au rayon de la Terre, l’horloge plus élevée court plus rapidement par la fraction $\dfrac{g h}{c^2}$. Pour $h = 1000\,\mathrm{m}$ cette fraction est $\dfrac{9.81 \cdot 1000}{9.00 \cdot 10^{16}} \approx 1.1 \cdot 10^{-13}$. Les horloges sur les satellites GPS, à une altitude d’environ $20\,200\,\mathrm{km}$, gagnent environ $45\,\mu\mathrm{s}$ par jour par rapport aux horloges au sol en raison de la gravité. La dilatation du temps relativiste en raison de la vitesse des satellites d’environ $3.9\,\mathrm{km/s}$ fait perdre à leurs horloges environ $7\,\mu\mathrm{s}$ par jour. L’effet net est un gain d’environ $38\,\mu\mathrm{s}$ par jour, que le système corrige. Sans la correction, la lumière voyagerait $3.00 \cdot 10^{8} \cdot 38 \cdot 10^{-6}\,\mathrm{m} \approx 11\,\mathrm{km}$ pendant cette différence de temps, de sorte que l’erreur dans les positions calculées augmenterait d’environ $11\,\mathrm{km}$ par jour.
:::
