---
titolo: "Induction électromagnétique"
sommario: "Expliquer comment une variation de flux magnétique engendre une force électromotrice et, en circuit fermé, un courant. Utiliser les lois de Faraday et de Lenz pour calculer la force électromotrice moyenne ou instantanée et prévoir le sens du courant. Étudier le bilan énergétique d’une tige en mouvement, les courants de Foucault et le champ électrique induit."
---

## Expériences de Faraday

:::osservazione{#esperienza-magnete-bobina titolo="Un aimant et une bobine"}
Une bobine comportant plusieurs spires est reliée à un galvanomètre, instrument qui détecte des courants très faibles et en indique le sens. Il n’y a pas de source d’énergie dans le circuit. Faraday a fait les observations suivantes.

- Quand on approche un aimant droit de la bobine, l’aiguille du galvanomètre dévie. Un courant circule donc dans le circuit.
- Lorsque l’aimant est au repos, même à l’intérieur de la bobine, le courant est nul.
- Lorsque l’aimant s’éloigne, le courant se déplace dans la direction opposée.
- Plus l’aimant bouge vite, plus le courant est fort.

La même chose se produit si l’aimant reste au repos et que la bobine se déplace. Ainsi, le mouvement *relatif* de l’aimant et de la bobine détermine si le champ de la bobine change avec le temps.

::grafico{assi=0 uguale=1 poligoni="0.4,-0.35 1.6,-0.35 1.6,0.35 0.4,0.35;1.6,-0.35 2.8,-0.35 2.8,0.35 1.6,0.35" linee="4.140,0.000 4.137,0.195 4.129,0.383 4.116,0.556 4.099,0.707 4.078,0.831 4.054,0.924 4.027,0.981 4.000,1.000 3.973,0.981 3.946,0.924 3.922,0.831 3.901,0.707 3.884,0.556 3.871,0.383 3.863,0.195 3.860,0.000 3.863,-0.195 3.871,-0.383 3.884,-0.556 3.901,-0.707 3.922,-0.831 3.946,-0.924 3.973,-0.981 4.000,-1.000 4.027,-0.981 4.054,-0.924 4.078,-0.831 4.099,-0.707 4.116,-0.556 4.129,-0.383 4.137,-0.195 4.140,-0.000;4.440,0.000 4.437,0.195 4.429,0.383 4.416,0.556 4.399,0.707 4.378,0.831 4.354,0.924 4.327,0.981 4.300,1.000 4.273,0.981 4.246,0.924 4.222,0.831 4.201,0.707 4.184,0.556 4.171,0.383 4.163,0.195 4.160,0.000 4.163,-0.195 4.171,-0.383 4.184,-0.556 4.201,-0.707 4.222,-0.831 4.246,-0.924 4.273,-0.981 4.300,-1.000 4.327,-0.981 4.354,-0.924 4.378,-0.831 4.399,-0.707 4.416,-0.556 4.429,-0.383 4.437,-0.195 4.440,-0.000;4.740,0.000 4.737,0.195 4.729,0.383 4.716,0.556 4.699,0.707 4.678,0.831 4.654,0.924 4.627,0.981 4.600,1.000 4.573,0.981 4.546,0.924 4.522,0.831 4.501,0.707 4.484,0.556 4.471,0.383 4.463,0.195 4.460,0.000 4.463,-0.195 4.471,-0.383 4.484,-0.556 4.501,-0.707 4.522,-0.831 4.546,-0.924 4.573,-0.981 4.600,-1.000 4.627,-0.981 4.654,-0.924 4.678,-0.831 4.699,-0.707 4.716,-0.556 4.729,-0.383 4.737,-0.195 4.740,-0.000;5.040,0.000 5.037,0.195 5.029,0.383 5.016,0.556 4.999,0.707 4.978,0.831 4.954,0.924 4.927,0.981 4.900,1.000 4.873,0.981 4.846,0.924 4.822,0.831 4.801,0.707 4.784,0.556 4.771,0.383 4.763,0.195 4.760,0.000 4.763,-0.195 4.771,-0.383 4.784,-0.556 4.801,-0.707 4.822,-0.831 4.846,-0.924 4.873,-0.981 4.900,-1.000 4.927,-0.981 4.954,-0.924 4.978,-0.831 4.999,-0.707 5.016,-0.556 5.029,-0.383 5.037,-0.195 5.040,-0.000;4.000,-1.000 4.000,-2.200 4.100,-2.200;4.800,-2.200 4.900,-2.200 4.900,-1.000;4.800,-2.200 4.793,-2.132 4.773,-2.066 4.741,-2.006 4.697,-1.953 4.644,-1.909 4.584,-1.877 4.518,-1.857 4.450,-1.850 4.382,-1.857 4.316,-1.877 4.256,-1.909 4.203,-1.953 4.159,-2.006 4.127,-2.066 4.107,-2.132 4.100,-2.200 4.107,-2.268 4.127,-2.334 4.159,-2.394 4.203,-2.447 4.256,-2.491 4.316,-2.523 4.382,-2.543 4.450,-2.550 4.518,-2.543 4.584,-2.523 4.644,-2.491 4.697,-2.447 4.741,-2.394 4.773,-2.334 4.793,-2.268 4.800,-2.200" vettori="1.6,0.8,3.0,0.8,v;4.45,-2.2,4.65,-2.0" etichette="0.85,-0.12,S;2.05,-0.12,N;4.33,-2.95,G;4.2,1.35,bobine" xmin=0 xmax=5.6 ymin=-3.2 ymax=1.7 titolo="L’aimant approche de la bobine avec la vitesse $\vec{v}$. Tant que l’aimant se déplace, le galvanomètre $G$ connecté à la bobine détecte un courant"}

:::

:::osservazione{#esperienza-due-circuiti titolo="Deux circuits couplés"}
Faraday a blessé deux bobines autour de la même bague de fer. La première bobine, appelée **circuit primaire**, était reliée à une batterie par un interrupteur. Le second, appelé le **circuit secondaire**, n’était relié qu’à un galvanomètre. Les deux circuits sont isolés électriquement les uns des autres.

- Lorsque l’interrupteur se ferme, le galvanomètre du circuit secondaire enregistre un courant court, qui tombe ensuite à zéro.
- Tant qu’un courant constant circule dans le circuit primaire, le courant dans le circuit secondaire est nul.
- Lorsque l’interrupteur s’ouvre, le galvanomètre enregistre à nouveau un courant court, cette fois dans la direction opposée.

Le courant dans le circuit primaire produit un champ magnétique qui passe également par le circuit secondaire. Un courant ne circule dans le circuit secondaire que pendant que le courant primaire, et donc son champ, change. Ainsi, un courant est généré dans un circuit chaque fois que le champ magnétique passant à travers lui change, qu’un aimant bouge ou qu’un courant voisin change.
:::

:::definizione{#corrente-indotta titolo="Courant induit et force électromotrice induite"}
Le phénomène Faraday observé est appelé **Induction électromagnétique**. Le courant qui circule dans le circuit sans source d’énergie est appelé un **courant induit**. La force électromotrice qui la produit est appelée **force électromotrice induite** (induite par f.é.m.), représentée par $\mathcal{E}$. Si le circuit a une résistance totale $R$, la loi Ohm, donne le courant induit comme
$$
i = \frac{\mathcal{E}}{R} .
$$
Si le circuit est ouvert, le courant est nul, mais la différence de potentiel mesurée sur l’écart est égale à l’f.é.m. induit. Par exemple, un empf induit de $0.60\,\mathrm{V}$ dans un circuit avec résistance $3.0\,\mathrm{\Omega}$ produit un courant de $\dfrac{0.60}{3.0}\,\mathrm{A} = 0.20\,\mathrm{A}$.
:::

## Flux magnétique lié au circuit

:::richiamo{titolo="Flux magnétique à travers une surface plane"}
Supposons qu’une surface plane de la zone $S$ soit dans un champ magnétique uniforme $\vec{B}$, et $\theta$ soit l’angle entre $\vec{B}$ et le vecteur $\hat{n}$ de l’unité normal à la surface. Le flux magnétique est alors $\Phi(\vec{B}) = B S \cos\theta$. Son unité est le weber, avec $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$. Voir le chapitre sur les sources de champs magnétiques.
:::

:::definizione{#flusso-concatenato titolo="Flux magnétique à travers une spire et flux total lié à une bobine"}
La **liaison des flux** d’une seule boucle est le flux magnétique à travers la surface délimitée par la boucle. Il est indiqué par $\Phi_B$. Pour une boucle plate de la surface $S$ dans un champ uniforme,
$$
\Phi_B = B S \cos\theta .
$$
Un **bobine** est composé de tours identiques $N$, chacun fileté par le même champ. Le lien de flux de la bobine est la somme des flux à travers les tours individuels, donc c’est $N$ fois le flux à travers un tour :
$$
\Phi_B = N B S \cos\theta .
$$
L’f.é.m. induit dépend du lien de flux. Pour une boucle carrée de côté $10\,\mathrm{cm}$ dans un champ de $0.40\,\mathrm{T}$, avec $\theta = 60^\circ$, le flux est $\Phi_B = 0.40 \cdot 0.010 \cdot \cos 60^\circ\,\mathrm{Wb} = 2.0 \cdot 10^{-3}\,\mathrm{Wb}$. Pour une bobine de tour circulaire $250$ de rayon $2.0\,\mathrm{cm}$ perpendiculaire à un champ de $0.12\,\mathrm{T}$, l’angle est $\theta = 0^\circ$ et
$$
\Phi_B = 250 \cdot 0.12 \cdot \pi \cdot 0.020^2\,\mathrm{Wb} \approx 3.8 \cdot 10^{-2}\,\mathrm{Wb} .
$$

::grafico{assi=0 uguale=1 unicolore=1 poligoni="1.849,2.207 4.101,0.907 4.151,0.993 1.899,2.293" vettori="-0.4,0.4,1.2,0.4;-0.4,1.4,1.2,1.4,B;-0.4,2.4,1.2,2.4;-0.4,3.4,1.2,3.4;3.0,1.6,3.7,2.812,n̂" segmenti="3.0,1.6,4.6,1.6" punti="3.0,1.6,pieno" etichette="3.75,1.75,θ;1.55,2.6,spire" xmin=-0.7 xmax=5 ymin=0 ymax=3.8 titolo="Une boucle vue bord-on dans un champ uniforme $\vec{B}$. Son lien de flux est $B S \cos\theta$, où $\theta$ est l’angle entre $\vec{B}$ et la normale $\hat{n}$. Ici $\theta = 60^\circ$"}

:::

:::attenzione{#angolo-normale}
L’angle $\theta$ dans la formule est l’angle entre le champ et la *normale* jusqu’à la boucle, et non l’angle entre le champ et le plan de la boucle. Si le plan d’une boucle fait un angle de $30^\circ$ avec un champ de $0.50\,\mathrm{T}$, sa normale fait un angle de $60^\circ$ avec le champ. Avec la zone $0.020\,\mathrm{m^2}$, le flux est donc $0.50 \cdot 0.020 \cdot \cos 60^\circ\,\mathrm{Wb} = 5.0 \cdot 10^{-3}\,\mathrm{Wb}$. Utiliser $\cos 30^\circ$ par erreur donnerait $8.7 \cdot 10^{-3}\,\mathrm{Wb}$.
:::

:::osservazione{#modi-variare-flusso titolo="Comment faire varier le flux magnétique"}
L’expression $\Phi_B = N B S \cos\theta$ contient trois quantités qui peuvent changer au fil du temps. Chacun correspond à une façon de produire un courant induit.

- La norme du champ $B$ change lorsqu’un aimant se rapproche ou s’éloigne, ou lorsque le courant d’un circuit voisin change.
- La zone de circuit $S$ change quand un côté du circuit se déplace, comme lorsqu’une tige glisse le long de deux rails.
- L’angle $\theta$ varie lorsque la spire tourne dans le champ, comme dans l’alternateur étudié au chapitre sur le courant alternatif.

Chacune des expériences de Faraday, se situe dans l’une de ces catégories, et la loi de Faraday, les décrit tous avec une seule formule.
:::

## Loi de Faraday sur l’induction

:::teorema{#legge-faraday-neumann titolo="Loi de Faraday sur l’induction"}
C’est une loi expérimentale. Si la liaison flux d’un circuit change de $\Delta\Phi_B$ sur l’intervalle de temps $\Delta t$, le changement induit un empf dans le circuit avec valeur moyenne
$$
\mathcal{E}_m = -\frac{\Delta\Phi_B}{\Delta t} .
$$
Le f.é.m. dépend uniquement du *taux* auquel le flux change, donc un grand flux constant donne zéro f.é.m.. La loi Lenz’s explique le signe moins. La loi Faraday’s peut être utilisée pour calculer l’f.é.m. chaque fois que le flux est connu. Par exemple, une bobine de tours $100$, chacune de la zone $40\,\mathrm{cm^2}$, est perpendiculaire à un champ qui augmente de $0.10\,\mathrm{T}$ à $0.50\,\mathrm{T}$ dans $0.20\,\mathrm{s}$. Le changement de l’articulation des flux est
$$
\Delta\Phi_B = 100 \cdot 40 \cdot 10^{-4} \cdot (0.50 - 0.10)\,\mathrm{Wb} = 0.16\,\mathrm{Wb} ,
$$
donc la norme de la moyenne f.é.m. est $\dfrac{0.16}{0.20}\,\mathrm{V} = 0.80\,\mathrm{V}$. Si la bobine forme un circuit fermé de résistance totale $4.0\,\mathrm{\Omega}$, le courant induit moyen est $0.20\,\mathrm{A}$.
:::

:::definizione{#fem-istantanea titolo="Force électromotrice induite instantanée"}
Pour trouver l’f.é.m. à un instant $t$, laissez l’intervalle $\Delta t$ approcher zéro. La limite du rapport $\dfrac{\Delta\Phi_B}{\Delta t}$ comme $\Delta t \to 0$ est la dérivée du flux par rapport au temps, comme discuté dans le chapitre sur les dérivées en mathématiques de cinquième année de secondaire. Le **instantanée** est donc
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} .
$$
Si le flux change uniformément, en augmentant ou en diminuant de la même quantité à intervalles de temps égaux, l’f.é.m. instantané est constant et égal à l’f.é.m. moyen. Par exemple, supposons que le lien de flux d’une boucle soit $\Phi_B(t) = 2.0 \cdot 10^{-3}\,t^2$, avec $\Phi_B$ dans les webers et $t$ en secondes. La dérivée est $4.0 \cdot 10^{-3}\,t$, donc
$$
\mathcal{E}(t) = -4.0 \cdot 10^{-3}\,t ,
\qquad
\mathcal{E}(3.0\,\mathrm{s}) = -1.2 \cdot 10^{-2}\,\mathrm{V} = -12\,\mathrm{mV} .
$$
Dans le même exemple, la valeur moyenne f.é.m. entre $0$ et $3.0\,\mathrm{s}$ est $-\dfrac{18 \cdot 10^{-3}\,\mathrm{Wb}}{3.0\,\mathrm{s}} = -6.0\,\mathrm{mV}$. Cela diffère de la valeur instantanée, car le flux ne change pas uniformément.

::grafico{f="(x>=0?1:NaN)*2*x^2;12*x-18;6*x" punti="3,18,pieno" segmenti="3,0,3,18" xmin=-0.5 xmax=4.5 ymin=-4 ymax=36 nomi="t,Φ" legenda="\Phi_B(t) = 2t^2;\text{tangente à } t = 3;\text{sécante entre } 0 \text{ et } 3" titolo="Flux $\Phi_B$ en $\mathrm{mWb}$ en fonction de $t$ en $\mathrm{s}$. Le f.é.m. instantané à $t = 3\,\mathrm{s}$ est le négatif de la pente de la droite tangente, donnant $-12\,\mathrm{mV}$. La moyenne f.é.m. entre $0$ et $3\,\mathrm{s}$ est la négative de la pente de la droite sécante, donnant $-6\,\mathrm{mV}$"}

:::

:::esempio{#lettura-grafico-flusso titolo="Lire la force électromotrice sur la courbe du flux en fonction du temps"}
La liaison flux d’une boucle augmente uniformément de $0$ à $12\,\mathrm{mWb}$ entre $t = 0$ et $t = 2\,\mathrm{s}$, reste constante jusqu’à $t = 3\,\mathrm{s}$, puis retourne uniformément à zéro entre $t = 3\,\mathrm{s}$ et $t = 4\,\mathrm{s}$. Chaque partie du graphique est un segment linéaire, de sorte que l’f.é.m. est constant sur chaque intervalle et peut être trouvé à partir de la moyenne f.é.m. :
$$
\mathcal{E} =
\begin{cases}
-\dfrac{12\,\mathrm{mWb}}{2\,\mathrm{s}} = -6\,\mathrm{mV} & \text{si } 0 < t < 2\,\mathrm{s} \\[10pt]
0 & \text{si } 2\,\mathrm{s} < t < 3\,\mathrm{s} \\[10pt]
-\dfrac{-12\,\mathrm{mWb}}{1\,\mathrm{s}} = 12\,\mathrm{mV} & \text{si } 3\,\mathrm{s} < t < 4\,\mathrm{s}
\end{cases}
$$
Le signe de la f.é.m. change lorsque le flux va de l’augmentation à la diminution. Sa norme est deux fois plus grande sur le dernier intervalle, car le flux change de la même quantité en deux temps. Lorsque le flux est constant, l’f.é.m. est zéro même si le flux est $12\,\mathrm{mWb}$.

::grafico{f="x<0?NaN:(x<=2?6*x:(x<=3?12:(x<=4?12-12*(x-3):0)))" xmin=-0.5 xmax=5 ymin=-2 ymax=14 nomi="t,Φ" legenda="\Phi_B(t)" titolo="Lien Flux $\Phi_B$ en $\mathrm{mWb}$ en fonction du temps $t$ en $\mathrm{s}$. Le f.é.m. est $-6\,\mathrm{mV}$ sur le premier intervalle, $0$ sur le second et $12\,\mathrm{mV}$ sur le troisième"}

:::

## Loi de Lenz

:::teorema{#legge-di-lenz titolo="Loi de Lenz"}
C’est une loi expérimentale. Le courant induit s’écoule dans une direction telle que le champ magnétique qu’il produit s’oppose au flux **changement** qui a généré le courant.

La loi Lenz, explique le signe moins dans la loi Faraday,. Avec ce signe inclus, la relation est également appelée la **Loi Faraday–Neumann–Lenz**. Pour déterminer la direction du courant induit, procédez en trois étapes :

1. Déterminer si le lien de flux augmente ou diminue.
2. Inférer la direction du champ induit à l’intérieur du circuit. Il s’oppose au champ extérieur si le flux augmente et se dirige dans la même direction si le flux diminue.
3. Utiliser la règle de droite pour trouver la direction du courant qui produit ce champ.

Par exemple, une boucle se trouve dans le plan de la page dans un champ qui indique hors de la page ($\odot$) et qui augmente. Le flux extérieur augmente, donc le champ induit à l’intérieur des points de boucle dans la page ($\otimes$). Le pouce droit pointant dans la page, les doigts se bouclent dans le sens horaire, de sorte que le courant induit coule **dans le sens horaire**.

Le signe de l’f.é.m. est défini par rapport à la $\hat{n}$ normale choisie pour calculer le flux. Un f.é.m. positif entraîne un courant dans la direction qui, par la règle de droite, produit un champ aligné sur $\hat{n}$. Un empf négatif conduit le courant dans la direction opposée. Dans cet exemple, avec $\hat{n}$ pointant hors de la page, le flux augmente, donc l’f.é.m. est négatif et le courant produit un champ dans la page.
:::

:::esempio{#magnete-anello titolo="Un aimant qui approche d’un anneau"}
Le pôle nord d’un aimant s’approche d’un anneau conducteur le long de l’axe de l’anneau. Le champ magnétique se dirige vers le nord, il passe donc par l’anneau dans la direction de l’aimant. Le flux augmente à mesure que l’aimant se rapproche. Par la loi de Lenz, le champ induit à l’intérieur de l’anneau pointe vers l’aimant. Vue du côté magnétique de l’anneau, le champ induit pointe vers l’observateur. Par la règle de droite, le courant se déplace donc dans le sens antihoraire. Le côté de l’anneau faisant face à l’aimant agit alors comme un pôle nord et repousse l’aimant qui s’approche.

::grafico{assi=0 uguale=1 poligoni="0.2,-0.3 1.2,-0.3 1.2,0.3 0.2,0.3;1.2,-0.3 2.2,-0.3 2.2,0.3 1.2,0.3" linee="4.110,0.000 4.108,0.250 4.102,0.494 4.093,0.726 4.079,0.940 4.063,1.131 4.044,1.294 4.023,1.426 3.999,1.522 3.975,1.580 3.950,1.600 3.925,1.580 3.901,1.522 3.877,1.426 3.856,1.294 3.837,1.131 3.821,0.940 3.807,0.726 3.798,0.494 3.792,0.250 3.790,0.000 3.792,-0.250 3.798,-0.494 3.807,-0.726 3.821,-0.940 3.837,-1.131 3.856,-1.294 3.877,-1.426 3.901,-1.522 3.925,-1.580 3.950,-1.600 3.975,-1.580 3.999,-1.522 4.023,-1.426 4.044,-1.294 4.063,-1.131 4.079,-0.940 4.093,-0.726 4.102,-0.494 4.108,-0.250 4.110,-0.000" vettori="1.2,0.75,2.4,0.75,v;2.6,0,3.5,0,B;4.6,-0.45,3.4,-0.45,B′" etichette="0.6,-0.1,S;1.6,-0.1,N;3.2,1.5,N;4.45,1.5,S" xmin=0 xmax=5.6 ymin=-2.2 ymax=2.2 titolo="Le pôle nord magnétique s’approche de l’anneau. Le champ magnétique $\vec{B}$ passe par l’anneau et son flux augmente, de sorte que le champ induit $\vec{B}\,'$ pointe vers l’aimant et le côté de l’anneau le plus proche de l’aimant devient un pôle nord"}

:::

:::osservazione{#lenz-energia titolo="Loi de Lenz et conservation de l’énergie"}
La loi de Lenz découle de la conservation de l’énergie. Dans l’exemple d’aimant-anneau, le courant induit repousse l’aimant. La personne qui pousse l’aimant agit donc positivement contre cette force. Ce travail devient l’énergie électrique du courant induit et est converti en chaleur dans l’anneau. Si le courant induit s’écoule dans la direction opposée, l’anneau attirerait l’aimant. L’aimant s’accélérerait, le flux changerait plus rapidement et le courant se renforcerait. L’énergie cinétique et électrique serait acquise sans aucun travail externe, en violation de la conservation de l’énergie.
:::

:::attenzione{#lenz-variazione}
Le champ induit s’oppose au *changement* en flux, plutôt qu’au champ externe lui-même. Lorsque le flux diminue, le champ induit pointe dans la même direction que le champ externe. Si le champ extérieur dans l’exemple de la boucle dans le plan de la page diminue, le flux extérieur diminue. Le champ induit dans la boucle indique alors hors de la page, et le courant se déplace dans le sens antihoraire.
:::

## Courant induit et charge passant par un circuit

:::teorema{#corrente-indotta-flusso titolo="Courant et flux induits"}
Dans un circuit de résistance totale $R$ dont le flux de liaison est en train de changer, le courant induit est
$$
i = \frac{\mathcal{E}}{R} = -\frac{1}{R}\,\frac{d\Phi_B}{dt} .
$$
Cette relation découle de la loi d’Ohm et de la loi de Faraday avec la convention de signature de Lenz. Il suppose que le champ magnétique produit par le courant induit est négligeable par rapport au champ externe. Le courant induit est proportionnel au taux de variation du flux et ne dure que tant que le flux change. Si un empf induit de $12\,\mathrm{mV}$ agit dans une boucle de résistance $0.040\,\mathrm{\Omega}$, le courant induit est $\dfrac{12 \cdot 10^{-3}}{0.040}\,\mathrm{A} = 0.30\,\mathrm{A}$.
:::

::::teorema{#carica-indotta titolo="Charge passant par un circuit"}
Soit $R$ soit la résistance totale d’un circuit, et que $\Delta\Phi_B$ soit le changement de la liaison du flux pendant un intervalle de temps dans lequel le flux ne change que dans une seule direction, soit en augmentant tout au long du circuit, soit en diminuant. La norme de la charge qui traverse une section transversale du circuit pendant cet intervalle est
$$
q = \frac{|\Delta\Phi_B|}{R} .
$$

La charge dépend uniquement du changement de flux et est indépendante du temps pris. Un changement lent produit un petit courant pendant longtemps, tandis qu’un changement rapide produit un grand courant pendant un court laps de temps. Le produit est le même. Par exemple, une boucle circulaire de rayon $4.0\,\mathrm{cm}$ et de résistance $0.050\,\mathrm{\Omega}$ est perpendiculaire à un champ de $0.30\,\mathrm{T}$ et est retirée du champ. Le flux va de $0.30 \cdot \pi \cdot 0.040^2\,\mathrm{Wb} \approx 1.51 \cdot 10^{-3}\,\mathrm{Wb}$ à zéro, donc
$$
q = \frac{1.51 \cdot 10^{-3}}{0.050}\,\mathrm{C} \approx 3.0 \cdot 10^{-2}\,\mathrm{C} ,
$$
indépendamment de la rapidité avec laquelle la boucle est enlevée. Le champ magnétique peut donc être déterminé en mesurant la charge.

:::dimostrazione
L’idée est de diviser l’intervalle de temps en de nombreux intervalles courts et de additionner les charges qui passent par le circuit pendant chaque circuit.

Diviser l’intervalle en intervalles $\Delta t_1$, $\Delta t_2$,... si court que le courant peut être traité comme constant pendant chaque intervalle. Pendant le premier intervalle, le flux change par $\Delta\Phi_1$, donc la loi Faraday, avec la convention de signe Lenz, donne un courant de $i_1 = -\dfrac{\Delta\Phi_1}{R\,\Delta t_1}$. La charge passant par le circuit pendant cet intervalle est le courant multiplié par le temps :
$$
q_1 = i_1\,\Delta t_1 = -\frac{\Delta\Phi_1}{R\,\Delta t_1} \cdot \Delta t_1 = -\frac{\Delta\Phi_1}{R} .
$$
La même chose tient pour chaque intervalle, donc la charge totale est
$$
q_1 + q_2 + \ldots = -\frac{\Delta\Phi_1 + \Delta\Phi_2 + \ldots}{R} = -\frac{\Delta\Phi_B}{R} ,
$$
parce que les variations de flux sur les intervalles individuels s’additionnent à la variation totale $\Delta\Phi_B$. Le flux change dans une seule direction, de sorte que les charges $q_1$, $q_2$,... tous ont le même signe et charge toujours se écoule dans la même direction. La norme de la charge est donc $\dfrac{|\Delta\Phi_B|}{R}$.
:::
::::

## Force électromotrice de mouvement

:::richiamo{titolo="La force de Lorentz"}
Une charge $q$ se déplaçant avec la vitesse $\vec{v}$ dans un champ magnétique $\vec{B}$ subit la force $\vec{F} = q\,\vec{v} \times \vec{B}$, de norme $|q|\,v B \sin\alpha$, où $\alpha$ est l’angle entre $\vec{v}$ et $\vec{B}$. Un fil droit de longueur $\ell$ transportant le courant $I$ subit la force $\vec{F} = I\,\vec{\ell} \times \vec{B}$. Voir le chapitre sur les champs magnétiques et la force de Lorentz.
:::

::::teorema{#fem-cinetica titolo="Force électromotrice aux bornes d’une tige en mouvement"}
Une tige de conduite de longueur $\ell$ se déplace à vitesse constante $\vec{v}$ dans un champ magnétique uniforme $\vec{B}$. La tige, $\vec{v}$, et $\vec{B}$ sont perpendiculaires. La masse induite entre les extrémités de la tige est alors
$$
\mathcal{E} = B \ell v .
$$
Ceci est appelé **mouvemental f.é.m.** (ou f.é.m. cinétique) parce qu’il est dû au mouvement du conducteur. Si la tige glisse sur deux rails conducteurs reliés par une résistance $R$, le courant du circuit est $I = \dfrac{B \ell v}{R}$. Par exemple, une tige de longueur $25\,\mathrm{cm}$ se déplaçant à $4.0\,\mathrm{m/s}$ dans un champ de $0.60\,\mathrm{T}$ a un empf de $0.60 \cdot 0.25 \cdot 4.0\,\mathrm{V} = 0.60\,\mathrm{V}$ à travers ses extrémités. Avec $R = 1.5\,\mathrm{\Omega}$, le courant est $0.40\,\mathrm{A}$.

::grafico{assi=0 uguale=1 linee="0,2.4 7,2.4;0,0 7,0;0,2.4 0,1.9 0.3,1.8 -0.3,1.6 0.3,1.4 -0.3,1.2 0.3,1.0 -0.3,0.8 0.3,0.6 0,0.5 0,0" poligoni="3.92,-0.3 4.08,-0.3 4.08,2.7 3.92,2.7" vettori="4.2,1.8,5.4,1.8,v;3.8,0.6,2.6,0.6,F;2.8,2.7,1.6,2.7,i;4.25,0.9,4.25,1.5" etichette="-0.8,1.2,R;1.2,1.7,⊗;2.4,1.7,⊗;1.2,0.7,⊗;5.6,0.6,⊗;6.4,1.7,⊗;6.4,0.6,⊗;4.4,1.15,i;4.15,-0.45,ℓ;6.4,2.8,B ⊗" xmin=-1.2 xmax=7.2 ymin=-0.8 ymax=3.2 titolo="Une tige sur deux rails dans un champ $\vec{B}$ dirigé vers la page ($\otimes$). La tige se déplace vers la droite, le courant induit s’écoule vers le haut de la tige et le sens antihoraire autour du circuit, et la force magnétique $\vec{F}$ sur la tige pointe vers la gauche"}

:::dimostrazione
Le f.é.m. peut être calculé de deux façons, qui donnent toutes deux le même résultat.

*Utilisant la force de Lorentz.* Les électrons de conduction et les ions de la tige se déplacent avec la tige à vitesse $\vec{v}$. Une charge $q$ dans la tige subit donc la **Force de Lorentz** $q\,\vec{v} \times \vec{B}$. Puisque $\vec{v}$ et $\vec{B}$ sont perpendiculaires, l’intensité de la force est $q v B$. La force est perpendiculaire à la fois à $\vec{v}$ et à $\vec{B}$, de sorte qu’elle agit le long de la tige. Le f.é.m. est le travail effectué sur une charge car il voyage d’une extrémité de la tige à l’autre, divisé par la charge. La force est constante et parallèle au déplacement $\ell$, de sorte que le travail est $W = q v B\,\ell$ et
$$
\mathcal{E} = \frac{W}{q} = \frac{q v B\,\ell}{q} = B \ell v .
$$

*Utiliser le changement de flux.* Considérez le circuit formé par la tige, les rails et la résistance. Soit $x$ soit la distance entre la tige et la résistance. La zone du circuit est $S = \ell x$, et le champ est perpendiculaire au circuit, de sorte que la liaison de flux est $\Phi_B = B \ell x$. Pendant l’intervalle $\Delta t$, la tige voyage à une distance $\Delta x = v\,\Delta t$, et le flux change de
$$
\Delta\Phi_B = B \ell\,\Delta x = B \ell v\,\Delta t .
$$
Par **Loi de Faraday**, la norme de l’f.é.m. est $\dfrac{\Delta\Phi_B}{\Delta t} = B \ell v$, en accord avec le premier calcul.
:::
::::

:::osservazione{#verso-corrente-sbarretta titolo="Sens du courant dans la tige"}
La direction du courant induit peut être déterminée à partir de la force Lorentz ou de la loi Lenz. Les deux méthodes sont d’accord. Dans la figure, le champ pointe dans la page et la tige se déplace à droite. Par la règle de droite, le produit $\vec{v} \times \vec{B}$ pointe vers le haut de la page, donc des charges positives sont poussées vers le haut et le courant s’écoule vers le haut de la tige. Pour appliquer la loi Lenz, notez que la zone de circuit augmente, donc le flux dans la page augmente. Le champ induit à l’intérieur du circuit indique hors de la page, qui est précisément le champ produit par un courant dans le sens antihoraire. Les deux méthodes donnent un courant qui s’écoule vers le haut de la tige et dans le sens antihoraire autour du circuit.
:::

## Force de freinage magnétique et bilan énergétique

::::teorema{#forza-frenante titolo="Force de freinage magnétique et bilan énergétique"}
Une tige de longueur $\ell$ glisse à vitesse constante $v$ le long de deux rails reliés par une résistance $R$, dans un champ uniforme $\vec{B}$ perpendiculaire au plan des rails. Les résistances de la tige et des rails, ainsi que les frottements, sont négligeables. La tige subit une force magnétique opposée à sa vitesse, de norme
$$
F = \frac{B^2 \ell^2 v}{R} ,
$$
et la puissance fournie par la force extérieure qui maintient la vitesse constante égale la puissance dissipée dans la résistance :
$$
P_{\text{mech}} = F v = R I^2 = P_{\text{DOSSIER}} .
$$
Tout le travail effectué en tirant la tige est converti en énergie électrique et puis à la chaleur dans la résistance par le chauffage Joule. Avec les valeurs de l’exemple f.é.m. motional, $B = 0.60\,\mathrm{T}$, $\ell = 0.25\,\mathrm{m}$, $v = 4.0\,\mathrm{m/s}$ et $R = 1.5\,\mathrm{\Omega}$, le courant est $I = 0.40\,\mathrm{A}$ et
$$
F = I \ell B = 0.40 \cdot 0.25 \cdot 0.60\,\mathrm{N} = 0.060\,\mathrm{N} ,
\qquad
F v = 0.24\,\mathrm{W} ,
\qquad
R I^2 = 1.5 \cdot 0.40^2\,\mathrm{W} = 0.24\,\mathrm{W} .
$$

:::dimostrazione
Le résultat pour l’f.é.m. sur une tige en mouvement, l’f.é.m. dans le circuit est $B \ell v$, donc le courant est
$$
I = \frac{B \ell v}{R} .
$$
La tige agit comme un fil de longueur $\ell$ portant un courant $I$ perpendiculaire à $\vec{B}$, de sorte qu’elle subit la force magnétique $I\,\vec{\ell} \times \vec{B}$, de norme
$$
F = I \ell B = \frac{B \ell v}{R} \cdot \ell B = \frac{B^2 \ell^2 v}{R} .
$$
Par la loi de Lenz, la force s’oppose au mouvement qui augmente le flux, donc il pointe en face de la vitesse. Dans le diagramme de la tige, le courant s’écoule vers le haut et le champ pointe dans la page, donc $\vec{\ell} \times \vec{B}$ pointe à gauche pendant que la tige se déplace à droite.

La vitesse est constante, donc par la première loi de Newton, la force externe équilibre la force magnétique et a norme $F$. Son puissance est
$$
P_{\text{mech}} = F v = \frac{B^2 \ell^2 v^2}{R} .
$$
La puissance dissipée dans la résistance est
$$
P_{\text{DOSSIER}} = R I^2 = R \cdot \frac{B^2 \ell^2 v^2}{R^2} = \frac{B^2 \ell^2 v^2}{R} ,
$$
qui vaut $P_{\text{mech}}$.
:::
::::

:::osservazione{#sbarretta-libera titolo="Tige libre de se déplacer et vitesse limite"}
Lorsque la force extérieure est retirée, la seule force restante sur la tige est la force de freinage, qui s’oppose à sa vitesse. La tige ralentit et son énergie cinétique est convertie en chaleur dans la résistance. Pour une tige de masse $50\,\mathrm{g}$ se déplaçant à $2.0\,\mathrm{m/s}$, l’énergie s’est dissipée dans la résistance au moment où la tige s’arrête est $\dfrac{1}{2} \cdot 0.050 \cdot 2.0^2\,\mathrm{J} = 0.10\,\mathrm{J}$.

Si les rails sont verticaux et qu’une tige de masse $m$ tombe, son poids $mg$ est constant tandis que la force de freinage augmente avec la vitesse. La tige se déplace jusqu’à ce que la force de freinage équilibre son poids, puis continue à vitesse constante. Cette **vitesse terminale** découle de la condition
$$
\frac{B^2 \ell^2 v_{\text{lim}}}{R} = m g
\qquad
\Longrightarrow
\qquad
v_{\text{lim}} = \frac{m g R}{B^2 \ell^2} .
$$
Avec $m = 10\,\mathrm{g}$, $R = 0.50\,\mathrm{\Omega}$, $B = 0.50\,\mathrm{T}$ et $\ell = 20\,\mathrm{cm}$, nous obtenons $v_{\text{lim}} = \dfrac{0.010 \cdot 9.81 \cdot 0.50}{0.50^2 \cdot 0.20^2}\,\mathrm{m/s} \approx 4.9\,\mathrm{m/s}$. A la vitesse terminale, l’énergie cinétique est constante, de sorte que la puissance fournie par la gravité, $m g\,v_{\text{lim}} \approx 0.48\,\mathrm{W}$, est entièrement dissipée dans la résistance.
:::

## Courants de Foucault

:::definizione{#correnti-foucault titolo="Courants de Foucault"}
Lorsqu’un morceau solide de métal se déplace à travers un champ magnétique ou est placé dans un champ magnétique changeant, le flux magnétique change à travers tous les chemins fermés à l’intérieur du métal. Les courants induits s’écoulent ensuite dans des voies fermées à l’intérieur du métal. Ils sont appelés courants **courants de eddy** ou Foucault. Par la loi Lenz, ces courants s’opposent au changement qui les génère, et la résistance électrique convertit leur énergie en chaleur dans le métal (chauffage de Joule).

Pour estimer le courant, il faut envisager un trajet circulaire du rayon $3.0\,\mathrm{cm}$ à l’intérieur d’une plaque métallique perpendiculaire à un champ qui augmente de $2.0\,\mathrm{T}$ par seconde. Supposons que le chemin ait une résistance $1.0 \cdot 10^{-3}\,\mathrm{\Omega}$. La f.é.m. autour du chemin est
$$
\mathcal{E} = \pi \cdot 0.030^2 \cdot 2.0\,\mathrm{V} \approx 5.7 \cdot 10^{-3}\,\mathrm{V} ,
$$
Donc le courant est environ $5.7\,\mathrm{A}$ et la puissance dissipée est environ $\dfrac{\left( 5.7 \cdot 10^{-3} \right)^2}{1.0 \cdot 10^{-3}}\,\mathrm{W} \approx 32\,\mathrm{mW}$. Un morceau de métal solide a une très faible résistance, donc même un petit f.é.m. produit de grands courants.
:::

:::osservazione{#applicazioni-foucault titolo="Freins magnétiques et plaques de cuisson à induction"}
Les courants d’Eddy produisent deux effets, une force de freinage et de la chaleur. Chacun a une application pratique.

- Dans le **freins magnétiques** utilisé sur les trains, camions et promenades de parc d’attractions, un disque métallique ou une plaque reliée aux roues passe entre les pôles d’un électroaimant. Par la loi de Lenz, les courants de Foucault dans le métal produisent une force opposée au mouvement. La force est proportionnelle à la vitesse, de sorte que le frein est efficace à des vitesses élevées. Le métal ne touche pas l’électroaimant, il n’y a donc pas de plaquettes de frein à user.
- Dans **Planches de cuisson à induction**, un courant alternatif dans une bobine sous la surface de cuisson produit un champ magnétique qui change de milliers de fois par seconde. Le champ traverse la base métallique de la poêle, où les courants de Foucault dissipent l’énergie par le chauffage Joule. La poêle chauffe donc alors que la surface de cuisson reste presque fraîche.

Dans les appareils où les courants de Foucault gaspillent l’énergie, comme les noyaux de transformateurs, le fer est divisé en minces feuilles isolées les unes des autres. Cela maintient les chemins fermés petits et les courants faibles.
:::

## Champ électrique induit

:::osservazione{#origine-campo-indotto titolo="Qu’est-ce qui met les charges en mouvement dans une spire fixe ?"}
Dans une tige en mouvement, la force de Lorentz produit l’f.é.m. parce que les charges se déplacent avec la tige. Dans une boucle *stationnaire* filetée par un champ magnétique changeant, les charges sont initialement au repos, et la force magnétique sur une charge stationnaire est nulle. Pourtant, le courant induit montre qu’une force agit sur les charges le long du fil. Il s’ensuit que le champ magnétique changeant produit un **champ électrique** qui fixe les charges dans la boucle en mouvement.
:::

:::definizione{#campo-elettrico-indotto titolo="Champ électrique induit"}
Un champ magnétique qui change au fil du temps génère un **champ électrique induit** dans l’espace environnant. Ce champ existe même sans la boucle. La boucle révèle sa présence à travers le courant induit. L’f.é.m. autour d’un chemin fermé est la **circulation** du champ électrique, c’est-à-dire la somme des contributions $\vec{E} \cdot \Delta\vec{\ell}$ le long du chemin divisé en segments courts $\Delta\vec{\ell}$ :
$$
\mathcal{E} = \Gamma(\vec{E}) = \sum \vec{E} \cdot \Delta\vec{\ell} .
$$
Faraday, la loi avec lenz, la convention de signature devient alors $\Gamma(\vec{E}) = -\dfrac{d\Phi_B}{dt}$. La propriété est vraie pour tout chemin fermé, même en l’absence de conducteurs. Les lignes de champ électrique induites forment **boucles fermées** autour de la région où le champ magnétique change.

Le champ peut être calculé facilement dans le cas où la plus grande symétrie est atteinte. Dans une région circulaire, le champ magnétique est uniforme et perpendiculaire à la page, et il change à une vitesse $\dfrac{dB}{dt}$. Les lignes de champ électrique induites sont des cercles concentriques avec la région. Sur un cercle de rayon $r$ à l’intérieur de la région, le champ a une grandeur constante et est tangent au cercle. La circulation est donc $E \cdot 2\pi r$ et le flux à travers le disque est $B\,\pi r^2$. L’équation des normes donne
$$
E \cdot 2\pi r = \pi r^2\,\frac{dB}{dt}
\qquad
\Longrightarrow
\qquad
E = \frac{r}{2}\,\frac{dB}{dt} .
$$
Pour $r = 5.0\,\mathrm{cm}$ et $\dfrac{dB}{dt} = 0.20\,\mathrm{T/s}$, le champ induit a une norme $\dfrac{0.050}{2} \cdot 0.20\,\mathrm{V/m} = 5.0 \cdot 10^{-3}\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 unicolore=1 linee="1.000,0.000 0.991,0.131 0.966,0.259 0.924,0.383 0.866,0.500 0.793,0.609 0.707,0.707 0.609,0.793 0.500,0.866 0.383,0.924 0.259,0.966 0.131,0.991 0.000,1.000 -0.131,0.991 -0.259,0.966 -0.383,0.924 -0.500,0.866 -0.609,0.793 -0.707,0.707 -0.793,0.609 -0.866,0.500 -0.924,0.383 -0.966,0.259 -0.991,0.131 -1.000,0.000 -0.991,-0.131 -0.966,-0.259 -0.924,-0.383 -0.866,-0.500 -0.793,-0.609 -0.707,-0.707 -0.609,-0.793 -0.500,-0.866 -0.383,-0.924 -0.259,-0.966 -0.131,-0.991 -0.000,-1.000 0.131,-0.991 0.259,-0.966 0.383,-0.924 0.500,-0.866 0.609,-0.793 0.707,-0.707 0.793,-0.609 0.866,-0.500 0.924,-0.383 0.966,-0.259 0.991,-0.131 1.000,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000;3.000,0.000 2.974,0.392 2.898,0.776 2.772,1.148 2.598,1.500 2.380,1.826 2.121,2.121 1.826,2.380 1.500,2.598 1.148,2.772 0.776,2.898 0.392,2.974 0.000,3.000 -0.392,2.974 -0.776,2.898 -1.148,2.772 -1.500,2.598 -1.826,2.380 -2.121,2.121 -2.380,1.826 -2.598,1.500 -2.772,1.148 -2.898,0.776 -2.974,0.392 -3.000,0.000 -2.974,-0.392 -2.898,-0.776 -2.772,-1.148 -2.598,-1.500 -2.380,-1.826 -2.121,-2.121 -1.826,-2.380 -1.500,-2.598 -1.148,-2.772 -0.776,-2.898 -0.392,-2.974 -0.000,-3.000 0.392,-2.974 0.776,-2.898 1.148,-2.772 1.500,-2.598 1.826,-2.380 2.121,-2.121 2.380,-1.826 2.598,-1.500 2.772,-1.148 2.898,-0.776 2.974,-0.392 3.000,-0.000" vettori="1,-0.25,1,0.35;-1,0.25,-1,-0.35;2,-0.4,2,0.6,E;-2,0.4,-2,-0.6;0,3,-1.4,3;0,-3,1.4,-3" etichette="0.45,1.45,⊗;-0.75,1.45,⊗;0.45,-1.6,⊗;-0.75,-1.6,⊗;1.35,2.35,⊗;-1.65,2.35,⊗;1.35,-2.5,⊗;-1.65,-2.5,⊗;-0.25,-0.1,⊗;3.1,2.5,B ⊗ augmente" xmin=-4 xmax=4.6 ymin=-3.5 ymax=3.5 titolo="Induit des lignes de champ électrique dans une région où le champ magnétique pointe dans la page ($\otimes$) et augmente. Les droites sont des cercles dirigés dans le sens antihoraire, et la norme du champ est $E = \dfrac{r}{2}\,\dfrac{dB}{dt}$"}

:::

:::attenzione{#campo-indotto-non-conservativo}
Le champ électrique induit n’est *pas* prudent, contrairement au champ électrostatique produit par les charges stationnaires, dont la circulation est nulle. Dans l’exemple avec $r = 5.0\,\mathrm{cm}$ et $\dfrac{dB}{dt} = 0.20\,\mathrm{T/s}$, la circulation autour du cercle est
$$
\Gamma(\vec{E}) = \pi \cdot 0.050^2 \cdot 0.20\,\mathrm{V} \approx 1.6 \cdot 10^{-3}\,\mathrm{V} .
$$
Le travail effectué sur un électron dans un circuit complet est donc $e\,\Gamma(\vec{E}) \approx 2.5 \cdot 10^{-22}\,\mathrm{J}$ et la même quantité de travail est faite sur chaque circuit, même si l’électron revient au même point. Ce champ ne peut être décrit par un seul potentiel électrique. Le champ électrique induit apparaît dans les équations de Maxwell, discutées dans le chapitre sur les équations de Maxwell et les ondes électromagnétiques.
:::
