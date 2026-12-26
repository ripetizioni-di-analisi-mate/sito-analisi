---
titolo: "Esponenziali e logaritmi"
sommario: "Potenze con esponente reale, funzione esponenziale, logaritmi e loro proprietà, equazioni e disequazioni esponenziali e logaritmiche, capitalizzazione composta e tempo di raddoppio."
---

## Potenze con esponente reale

:::definizione{#potenza-esponente-reale titolo="Potenza con esponente reale"}
Per una base $a > 0$ la potenza con esponente razionale è definita da $a^{\frac{m}{n}} = \sqrt[n]{a^m}$, come si è visto nel capitolo su numeri, percentuali, potenze e radici. Per un esponente irrazionale come $\sqrt{2} = 1{,}41421\dots$ si considerano le potenze che hanno come esponente i valori decimali $1{,}4$, $1{,}41$, $1{,}414$, sempre più vicini a $\sqrt{2}$:
$$
2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}41} \approx 2{,}657, \qquad 2^{1{,}414} \approx 2{,}665.
$$
Il simbolo $\approx$ si legge «circa uguale a». Questi risultati si avvicinano a un numero ben determinato, che si indica con $2^{\sqrt{2}}$ e vale circa $2{,}665$. In questo modo la **potenza** $a^x$ è definita per ogni base $a > 0$ e per ogni esponente reale $x$, e il suo valore è sempre un numero positivo.

La base si prende positiva perché con una base negativa alcuni esponenti non danno un numero reale: $(-4)^{\frac{1}{2}}$ sarebbe $\sqrt{-4}$, che non esiste nei numeri reali.
:::

:::teorema{#proprieta-potenze-reali titolo="Proprietà delle potenze con esponente reale"}
Per basi $a > 0$ e $b > 0$ e per esponenti reali $x$ e $y$ valgono le stesse regole delle potenze con esponente intero:
$$
\begin{aligned}
a^x \cdot a^y &= a^{x+y}, & \frac{a^x}{a^y} &= a^{x-y},\\[6pt]
\left(a^x\right)^y &= a^{x \cdot y}, & (a \cdot b)^x &= a^x \cdot b^x.
\end{aligned}
$$
Valgono inoltre $a^0 = 1$ e $a^{-x} = \dfrac{1}{a^x}$. Le regole restano valide perché ogni esponente reale si approssima con esponenti razionali, per i quali sono già note.

Con queste regole si scrivono potenze diverse con la stessa base. Poiché $4 = 2^2$, si ottiene $4^{1{,}5} = \left(2^2\right)^{1{,}5} = 2^{3} = 8$. Allo stesso modo $9^x = \left(3^2\right)^x = 3^{2x}$ e $2^{x+3} = 2^x \cdot 2^3 = 8 \cdot 2^x$.
:::

## Funzione esponenziale

:::definizione{#funzione-esponenziale titolo="Funzione esponenziale"}
Una **funzione** è una regola che a ogni valore di una variabile $x$ associa un solo valore $y$. Fissata una base $a > 0$ diversa da $1$ (in simboli, $a \neq 1$), la **funzione esponenziale** di base $a$ associa a ogni numero reale $x$ la potenza $a^x$, e si scrive $y = a^x$. La variabile si trova all'esponente, mentre in una potenza come $x^2$ si trova alla base. La base $1$ è esclusa perché $1^x = 1$ per ogni $x$.

La tabella riporta alcuni valori delle funzioni di base $2$ e di base $\dfrac{1}{2}$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $\left(\dfrac{1}{2}\right)^x$ | $4$ | $2$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ |

Quando $x$ aumenta di $1$, il valore di $2^x$ raddoppia e il valore di $\left(\dfrac{1}{2}\right)^x$ si dimezza. Una grandezza che in ogni periodo viene moltiplicata per lo stesso numero, come un capitale che matura interessi, è descritta da una funzione esponenziale.
:::

:::teorema{#grafico-esponenziale titolo="Crescita, decrescita e grafico"}
Una funzione è **crescente** quando, all'aumentare di $x$, aumenta anche $y$. È **decrescente** quando, all'aumentare di $x$, il valore $y$ diminuisce. Per la funzione $y = a^x$ valgono le seguenti proprietà.

- La funzione è definita per ogni $x$ reale e assume solo valori positivi, quindi il grafico si trova sopra l'asse $x$.
- Il grafico passa per il punto $(0; 1)$, perché $a^0 = 1$, e per il punto $(1; a)$.
- Se $a > 1$ la funzione è crescente. Se $0 < a < 1$ la funzione è decrescente.
- Il grafico si avvicina all'asse $x$ senza toccarlo, verso sinistra se $a > 1$ e verso destra se $0 < a < 1$. Una retta a cui un grafico si avvicina in questo modo si chiama **asintoto**.

Passando da $x$ a $x + 1$ il valore $a^x$ viene moltiplicato per $a$, perché $a^{x+1} = a \cdot a^x$. Il prodotto di un numero positivo per $a$ è maggiore di quel numero se $a > 1$ ed è minore se $0 < a < 1$. Per questo motivo la funzione è crescente nel primo caso e decrescente nel secondo.

::grafico{f="2^x;(1/2)^x" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=9.2 punti="0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno;-1,2,pieno;-2,4,pieno;-3,8,pieno" legenda="y = 2^x;y = \left(\dfrac{1}{2}\right)^x" titolo="I grafici di $y = 2^x$, crescente, e di $y = \left(\dfrac{1}{2}\right)^x$, decrescente: entrambi passano per il punto $(0; 1)$ e si trovano sopra l'asse $x$"}
:::

:::teorema{#confronto-esponenti titolo="Uguaglianza e confronto tra potenze con la stessa base"}
Una funzione crescente o decrescente non assume due volte lo stesso valore. Perciò, per $a > 0$ e $a \neq 1$, due potenze con la stessa base sono uguali solo se hanno lo stesso esponente:
$$
a^x = a^y \quad\Longleftrightarrow\quad x = y.
$$
Il simbolo $\Longleftrightarrow$ si legge «se e solo se» e indica che ciascuna delle due relazioni ha come conseguenza l'altra. Nelle disuguaglianze il verso dipende dalla base:
$$
\begin{aligned}
&\text{se } a > 1 && a^x < a^y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{se } 0 < a < 1 && a^x < a^y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Con la base $3$ risulta $3^{4} < 3^{5}$, cioè $81 < 243$. Con la base $\dfrac{1}{2}$ l'ordine si inverte, perché $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$ è maggiore di $\left(\dfrac{1}{2}\right)^{5} = \dfrac{1}{32}$. Su queste equivalenze si basa la risoluzione delle equazioni e delle disequazioni esponenziali.
:::

## Logaritmi

:::definizione{#logaritmo titolo="Logaritmo"}
L'esponente da dare a $2$ per ottenere $8$ è $3$, perché $2^3 = 8$. Questo esponente si chiama logaritmo in base $2$ di $8$. In generale, per $a > 0$, $a \neq 1$ e $b > 0$, il **logaritmo** in base $a$ di $b$ è l'esponente da dare ad $a$ per ottenere $b$. Si indica con $\log_a b$:
$$
\log_a b = c \quad\Longleftrightarrow\quad a^c = b.
$$
Il numero $a$ è la **base** e $b$ è l'**argomento** del logaritmo. Per calcolare un logaritmo si scrive quindi l'argomento come potenza della base e si legge l'esponente:
$$
\log_2 8 = 3, \qquad \log_{10} 1000 = 3, \qquad \log_3 \frac{1}{9} = -2, \qquad \log_4 2 = \frac{1}{2}.
$$
Le ultime due uguaglianze valgono perché $3^{-2} = \dfrac{1}{9}$ e $4^{\frac{1}{2}} = \sqrt{4} = 2$. Un logaritmo può essere negativo o frazionario, come ogni esponente.
:::

:::definizione{#condizioni-di-esistenza-logaritmo titolo="Condizioni di esistenza"}
Le **condizioni di esistenza** di un'espressione sono le condizioni sotto le quali l'espressione indica un numero reale. Per $\log_a b$ la base è positiva e diversa da $1$ e l'argomento è positivo:
$$
\begin{cases} a > 0\\ a \neq 1\\ b > 0 \end{cases}
$$
Una potenza con base positiva è sempre positiva, quindi nessun esponente dato a $2$ produce $-4$ oppure $0$. Per questo motivo $\log_2 (-4)$ e $\log_2 0$ non esistono.

Quando l'argomento contiene un'incognita, la condizione diventa una disequazione. L'espressione $\log_3 (x - 2)$ esiste per $x - 2 > 0$, cioè per $x > 2$. Nelle equazioni e nelle disequazioni logaritmiche con questa condizione si stabilisce quali soluzioni sono accettabili.
:::

:::teorema{#casi-particolari-logaritmo titolo="Casi particolari"}
Per ogni base $a > 0$, $a \neq 1$, valgono le uguaglianze
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^k = k, \qquad a^{\log_a b} = b \quad (b > 0).
$$
Le prime tre seguono dalla definizione, perché $a^0 = 1$, $a^1 = a$ e l'esponente da dare ad $a$ per ottenere $a^k$ è $k$. La quarta afferma che, elevando $a$ all'esponente che produce $b$, si ottiene $b$.
$$
\log_5 1 = 0, \qquad \log_7 7 = 1, \qquad \log_2 2^{10} = 10, \qquad 3^{\log_3 5} = 5.
$$
Con la terza uguaglianza un logaritmo si calcola in un passaggio: $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$.
:::

:::definizione{#logaritmi-decimali-e-naturali titolo="Logaritmo decimale e logaritmo naturale"}
Due basi hanno una scrittura abbreviata. Il **logaritmo decimale** ha base $10$ e in questo capitolo si indica con $\log x$, senza scrivere la base. Il **logaritmo naturale** ha come base il numero $e = 2{,}71828\dots$, un numero irrazionale detto numero di Nepero, e si indica con $\ln x$.
$$
\log 100 = 2, \qquad \log 0{,}001 = -3, \qquad \ln e = 1, \qquad \ln e^3 = 3.
$$
Il logaritmo decimale di una potenza di $10$ è il suo esponente, quindi indica l'ordine di grandezza di un numero. Poiché $e > 1$, per la base $e$ valgono tutte le proprietà delle basi maggiori di $1$.
:::

## Proprietà dei logaritmi

:::teorema{#proprieta-logaritmi titolo="Proprietà dei logaritmi"}
Per $a > 0$, $a \neq 1$, per $x > 0$ e $y > 0$ e per ogni numero reale $k$ valgono le seguenti regole.

| Logaritmo | Regola | Esempio |
|---|---|---|
| di un prodotto | $\log_a (x \cdot y) = \log_a x + \log_a y$ | $\log_2 (4 \cdot 8) = 2 + 3 = 5$ |
| di un quoziente | $\log_a \dfrac{x}{y} = \log_a x - \log_a y$ | $\log_3 \dfrac{81}{3} = 4 - 1 = 3$ |
| di una potenza | $\log_a x^k = k \cdot \log_a x$ | $\log_2 8^5 = 5 \cdot 3 = 15$ |

Le regole seguono dalle proprietà delle potenze, perché i logaritmi sono esponenti. Se $x = a^m$ e $y = a^n$, allora $x \cdot y = a^{m+n}$. L'esponente del prodotto è $m + n$, cioè la somma dei due logaritmi.

Dalla regola della potenza si ottengono due casi frequenti:
$$
\log_a \frac{1}{x} = -\log_a x, \qquad \log_a \sqrt[n]{x} = \frac{1}{n} \cdot \log_a x.
$$
Lette da destra a sinistra, le regole permettono di riunire più logaritmi con la stessa base in uno solo. Per esempio $\log_6 4 + \log_6 9 = \log_6 36 = 2$, anche se nessuno dei due addendi è un numero intero.
:::

:::attenzione
Il logaritmo di una somma è diverso dalla somma dei logaritmi. Con la base $2$ si ottiene $\log_2 (4 + 4) = \log_2 8 = 3$, mentre $\log_2 4 + \log_2 4 = 2 + 2 = 4$. Per $\log_a (x + y)$ non esiste una regola di scomposizione.
:::

:::teorema{#cambio-di-base titolo="Cambio di base"}
Un logaritmo in base $a$ si scrive con i logaritmi in un'altra base $c$, con $c > 0$ e $c \neq 1$, per mezzo della formula
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$
La formula si ottiene ponendo $\log_a b = t$, cioè $a^t = b$. Calcolando il logaritmo in base $c$ dei due membri e applicando la regola della potenza si ha $t \cdot \log_c a = \log_c b$, da cui si ricava $t$.

La nuova base si sceglie in modo che numeratore e denominatore si calcolino subito. Poiché $32$ e $8$ sono potenze di $2$, si passa alla base $2$:
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}.
$$
Scegliendo $c = b$ si ottiene $\log_a b = \dfrac{1}{\log_b a}$, perché $\log_b b = 1$. Quindi $\log_9 3 = \dfrac{1}{\log_3 9} = \dfrac{1}{2}$.
:::

:::esempio{titolo="Logaritmi ricavati da un valore noto"}
Dal valore approssimato $\log 2 \approx 0{,}301$ si ricavano altri logaritmi decimali. Poiché $5 = \dfrac{10}{2}$, la regola del quoziente dà $\log 5 = \log 10 - \log 2 \approx 1 - 0{,}301 = 0{,}699$. Poiché $8 = 2^3$, la regola della potenza dà $\log 8 = 3 \cdot \log 2 \approx 0{,}903$.
:::

## Funzione logaritmica

:::definizione{#funzione-logaritmica titolo="Funzione logaritmica"}
Fissata una base $a > 0$ diversa da $1$, la **funzione logaritmica** di base $a$ associa a ogni numero $x > 0$ il suo logaritmo, e si scrive $y = \log_a x$. La tabella riporta alcuni valori della funzione di base $2$.

| $x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|
| $\log_2 x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

La tabella è quella della funzione $y = 2^x$ con le due righe scambiate. Infatti $y = \log_2 x$ equivale a $x = 2^y$. La funzione esponenziale associa a $3$ il numero $8$ e la funzione logaritmica associa a $8$ il numero $3$. Per questo motivo si dice che le due funzioni sono una l'**inversa** dell'altra. Il punto $(3; 8)$ appartiene al grafico di $y = 2^x$ e il punto $(8; 3)$ al grafico di $y = \log_2 x$, quindi i due grafici sono simmetrici rispetto alla retta $y = x$.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=9.5 ymin=-4 ymax=9.5 punti="3,8,pieno;8,3,pieno;0,1,pieno;1,0,pieno" legenda="y = 2^x;y = x;y = \log_2 x" titolo="I grafici di $y = 2^x$ e di $y = \log_2 x$ sono simmetrici rispetto alla retta $y = x$: al punto $(3; 8)$ del primo corrisponde il punto $(8; 3)$ del secondo"}
:::

:::teorema{#grafico-logaritmo titolo="Segno, crescita e grafico"}
Per la funzione $y = \log_a x$ valgono le seguenti proprietà.

- La funzione è definita solo per $x > 0$, quindi il grafico si trova a destra dell'asse $y$. L'asse $y$ è un asintoto del grafico.
- Il grafico passa per il punto $(1; 0)$, perché $\log_a 1 = 0$, e per il punto $(a; 1)$.
- Se $a > 1$ la funzione è crescente. Il logaritmo è negativo per $0 < x < 1$ ed è positivo per $x > 1$.
- Se $0 < a < 1$ la funzione è decrescente. Il logaritmo è positivo per $0 < x < 1$ ed è negativo per $x > 1$.

Il segno si ricava dalla definizione. Con la base $2$, un numero maggiore di $1$ si ottiene con un esponente positivo e un numero compreso tra $0$ e $1$ con un esponente negativo: $\log_2 8 = 3$ e $\log_2 \dfrac{1}{8} = -3$.

::grafico{f="log(x)/log(2);-log(x)/log(2)" xmin=-0.6 xmax=9.4 ymin=-3.8 ymax=3.8 punti="1,0,pieno;2,1,pieno;4,2,pieno;8,3,pieno;2,-1,pieno;4,-2,pieno;8,-3,pieno" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="I grafici di $y = \log_2 x$, crescente, e di $y = \log_{\frac{1}{2}} x$, decrescente: entrambi passano per il punto $(1; 0)$ e si trovano a destra dell'asse $y$"}
:::

:::teorema{#confronto-logaritmi titolo="Uguaglianza e confronto tra logaritmi con la stessa base"}
Per $x > 0$ e $y > 0$ due logaritmi con la stessa base sono uguali solo se hanno lo stesso argomento:
$$
\log_a x = \log_a y \quad\Longleftrightarrow\quad x = y.
$$
Nelle disuguaglianze il verso dipende dalla base, come per le potenze:
$$
\begin{aligned}
&\text{se } a > 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{se } 0 < a < 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Con la base $3$ risulta $\log_3 5 < \log_3 7$. Con la base $\dfrac{1}{2}$ risulta $\log_{\frac{1}{2}} 5 > \log_{\frac{1}{2}} 7$.

Con il confronto si stima anche un logaritmo che non è intero. Poiché $8 < 10 < 16$, cioè $2^3 < 10 < 2^4$, il numero $\log_2 10$ è compreso tra $3$ e $4$.
:::

## Equazioni e disequazioni esponenziali

:::teorema{#equazioni-esponenziali titolo="Equazioni esponenziali con la stessa base"}
Un'**equazione esponenziale** è un'equazione in cui l'incognita compare all'esponente di una potenza. Quando i due membri si scrivono come potenze della stessa base, l'equazione equivale all'uguaglianza degli esponenti. Nell'equazione $4^x = 8^{x-1}$ le basi $4$ e $8$ sono potenze di $2$:
$$
\begin{aligned}
\left(2^2\right)^x &= \left(2^3\right)^{x-1}\\[6pt]
2^{2x} &= 2^{3x-3}\\[6pt]
2x &= 3x - 3\\[6pt]
x &= 3
\end{aligned}
$$
La verifica dà $4^3 = 64$ e $8^{2} = 64$. Un'equazione come $3^x = -9$ non ha soluzioni, perché una potenza con base positiva è sempre positiva.
:::

:::teorema{#sostituzione-esponenziale titolo="Equazioni risolubili con una sostituzione"}
Quando nell'equazione compaiono $a^x$ e $a^{2x} = \left(a^x\right)^2$, si indica $a^x$ con una nuova incognita $t$. L'equazione diventa di secondo grado in $t$ e si risolve come indicato nel capitolo sulle equazioni. Poiché $t = a^x$ è una potenza, sono accettabili solo i valori $t > 0$. Nell'equazione $4^x - 2^x - 12 = 0$ si pone $t = 2^x$, quindi $4^x = \left(2^x\right)^2 = t^2$:
$$
\begin{aligned}
t^2 - t - 12 &= 0\\[6pt]
(t - 4)(t + 3) &= 0\\[6pt]
t = 4 \quad &\text{oppure} \quad t = -3
\end{aligned}
$$
Il valore $t = -3$ si scarta perché $2^x$ non è mai negativo. Da $2^x = 4$ segue $x = 2$, che è l'unica soluzione.

Con un raccoglimento si risolvono le equazioni in cui gli esponenti differiscono per una costante. In $2^{x+1} + 2^x = 24$ si scrive $2^{x+1} = 2 \cdot 2^x$, quindi $2^x \cdot (2 + 1) = 24$. Ne segue $2^x = 8$ e $x = 3$.
:::

:::teorema{#equazioni-esponenziali-con-logaritmi titolo="Equazioni risolte con i logaritmi"}
Quando i due membri non si scrivono come potenze della stessa base, la soluzione si esprime con un logaritmo. Per $a > 0$, $a \neq 1$ e $b > 0$, la definizione di logaritmo dà
$$
a^x = b \quad\Longleftrightarrow\quad x = \log_a b.
$$
L'equazione $2^x = 7$ ha la soluzione $x = \log_2 7$, che è un numero compreso tra $2$ e $3$ perché $4 < 7 < 8$. Prima di passare al logaritmo si isola la potenza: da $3 \cdot 5^x = 60$ si ricava $5^x = 20$, quindi $x = \log_5 20$.

Con il cambio di base la soluzione si scrive con i logaritmi decimali: $\log_2 7 = \dfrac{\log 7}{\log 2}$.
:::

:::teorema{#disequazioni-esponenziali titolo="Disequazioni esponenziali"}
In una **disequazione esponenziale** si scrivono i due membri come potenze della stessa base e si passa alla disequazione tra gli esponenti.

- Se la base è maggiore di $1$, il verso della disequazione resta lo stesso.
- Se la base è compresa tra $0$ e $1$, il verso si inverte.

Nella disequazione $2^{x-1} > 8$ la base $2$ è maggiore di $1$:
$$
\begin{aligned}
2^{x-1} &> 2^3\\[6pt]
x - 1 &> 3\\[6pt]
x &> 4
\end{aligned}
$$
Nella disequazione $\left(\dfrac{1}{3}\right)^x > 9$ la base è minore di $1$ e $9 = \left(\dfrac{1}{3}\right)^{-2}$:
$$
\begin{aligned}
\left(\frac{1}{3}\right)^x &> \left(\frac{1}{3}\right)^{-2}\\[6pt]
x &< -2
\end{aligned}
$$
Quando un membro è negativo o nullo non servono calcoli. La disequazione $2^x > -1$ è verificata per ogni $x$ reale e la disequazione $2^x < 0$ non ha soluzioni, perché $2^x$ è sempre positivo.
:::

## Equazioni e disequazioni logaritmiche

:::teorema{#equazioni-logaritmiche titolo="Equazioni logaritmiche"}
Un'**equazione logaritmica** è un'equazione in cui l'incognita compare nell'argomento di un logaritmo. Si indicano con $A(x)$ e $B(x)$ due espressioni che contengono l'incognita. La risoluzione si svolge in tre passaggi.

1. Si scrivono le condizioni di esistenza: ogni argomento è maggiore di zero.
2. Si porta l'equazione alla forma $\log_a A(x) = k$, che equivale ad $A(x) = a^k$, oppure alla forma $\log_a A(x) = \log_a B(x)$, che equivale ad $A(x) = B(x)$.
3. Si accettano solo le soluzioni che soddisfano le condizioni di esistenza.

Nell'equazione $\log_2 (x - 1) = 3$ la condizione di esistenza è $x > 1$. Per la definizione di logaritmo si ha $x - 1 = 2^3 = 8$, quindi $x = 9$, che è accettabile.

Nell'equazione $\log_2 x + \log_2 (x - 2) = 3$ le condizioni di esistenza sono
$$
\begin{cases} x > 0\\ x - 2 > 0 \end{cases} \quad\Longleftrightarrow\quad x > 2.
$$
Con la regola del prodotto il primo membro diventa un solo logaritmo:
$$
\begin{aligned}
\log_2 \left[x \cdot (x - 2)\right] &= 3\\[6pt]
x^2 - 2x &= 8\\[6pt]
(x - 4)(x + 2) &= 0\\[6pt]
x = 4 \quad &\text{oppure} \quad x = -2
\end{aligned}
$$
Il valore $x = -2$ non soddisfa la condizione $x > 2$ e si scarta. Sostituito nell'equazione darebbe infatti $\log_2 (-2)$, che non esiste. L'unica soluzione è $x = 4$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Disequazioni logaritmiche"}
In una **disequazione logaritmica** le condizioni di esistenza e la disequazione tra gli argomenti valgono insieme, quindi si scrivono in un sistema. Nel passaggio dai logaritmi agli argomenti il verso resta lo stesso se la base è maggiore di $1$ e si inverte se la base è compresa tra $0$ e $1$.

Nella disequazione $\log_3 (x - 1) < 2$ si scrive $2 = \log_3 9$. La base $3$ è maggiore di $1$, quindi
$$
\begin{cases} x - 1 > 0\\ x - 1 < 9 \end{cases} \quad\Longleftrightarrow\quad 1 < x < 10.
$$
Nella disequazione $\log_{\frac{1}{2}} x > -3$ si scrive $-3 = \log_{\frac{1}{2}} 8$, perché $\left(\dfrac{1}{2}\right)^{-3} = 8$. La base è minore di $1$, quindi il verso si inverte:
$$
\begin{cases} x > 0\\ x < 8 \end{cases} \quad\Longleftrightarrow\quad 0 < x < 8.
$$
:::

:::attenzione
Senza la condizione di esistenza l'insieme trovato contiene valori per i quali il logaritmo non esiste. Dalla sola disequazione $x - 1 < 9$ si otterrebbe $x < 10$, che comprende $x = 0$. Per questo valore l'argomento di $\log_3 (x - 1)$ è $-1$ e il logaritmo non è definito.
:::

## Capitalizzazione composta, crescita e dimezzamento

:::definizione{#capitalizzazione-composta titolo="Capitalizzazione composta"}
Un capitale $C$ è una somma di denaro investita. Il **tasso di interesse** annuo $i$ è la frazione del capitale che si riceve come interesse dopo un anno: con $i = 5\% = 0{,}05$ un capitale di $1\,000$ euro produce in un anno $50$ euro. Nella **capitalizzazione composta** l'interesse di ogni anno si aggiunge al capitale e nell'anno seguente produce a sua volta interesse. Ogni anno la somma viene quindi moltiplicata per il fattore $1 + i$, e dopo $n$ anni è diventata
$$
M = C \cdot (1 + i)^n.
$$
La somma $M$ si chiama **montante**. Un capitale di $1\,000$ euro al $5\%$ annuo dopo $2$ anni dà
$$
M = 1\,000 \cdot 1{,}05^2 = 1\,000 \cdot 1{,}1025 = 1\,102{,}50 \text{ euro}.
$$
Se l'interesse fosse calcolato ogni anno solo sul capitale iniziale, si otterrebbero $1\,000 + 2 \cdot 50 = 1\,100$ euro. La differenza di $2{,}50$ euro è l'interesse maturato nel secondo anno sui $50$ euro del primo. La formula è un caso di variazioni percentuali successive, nelle quali i fattori di variazione si moltiplicano.
:::

:::teorema{#crescita-e-decrescita-esponenziale titolo="Crescita e decrescita esponenziale"}
Una grandezza che ha valore iniziale $Q_0$ e che in ogni periodo varia della stessa percentuale $r$ dopo $t$ periodi vale
$$
Q(t) = Q_0 \cdot (1 + r)^t.
$$
Il tasso $r$ è positivo per una crescita ed è negativo per una diminuzione. La base $1 + r$ è maggiore di $1$ nel primo caso ed è compresa tra $0$ e $1$ nel secondo, quindi la funzione è crescente oppure decrescente.

Un macchinario acquistato a $10\,000$ euro che perde ogni anno il $20\%$ del valore ha $r = -0{,}20$ e base $0{,}8$. Dopo $3$ anni vale
$$
10\,000 \cdot 0{,}8^3 = 10\,000 \cdot 0{,}512 = 5\,120 \text{ euro}.
$$
La perdita in euro cambia di anno in anno, perché il $20\%$ si calcola su un valore sempre più basso: è di $2\,000$ euro nel primo anno, di $1\,600$ euro nel secondo e di $1\,280$ euro nel terzo.
:::

:::teorema{#tempo-di-raddoppio titolo="Tempo di raddoppio e tempo di dimezzamento"}
Il **tempo di raddoppio** di una grandezza che cresce con tasso $r$ in ogni periodo è il numero $t$ di periodi dopo il quale il valore è il doppio di quello iniziale. Dividendo per $Q_0$ i due membri di $Q_0 \cdot (1 + r)^t = 2 \cdot Q_0$ si ottiene l'equazione esponenziale $(1 + r)^t = 2$, la cui soluzione è
$$
t = \log_{1+r} 2 = \frac{\log 2}{\log (1 + r)}.
$$
Il valore iniziale $Q_0$ non compare nel risultato, quindi il tempo di raddoppio dipende solo dal tasso. Al tasso del $5\%$ annuo un capitale raddoppia in $\dfrac{\log 2}{\log 1{,}05} \approx 14{,}2$ anni.

Una grandezza che raddoppia ogni $T$ periodi vale $Q_0 \cdot 2^{\frac{t}{T}}$ dopo $t$ periodi, perché l'esponente $\dfrac{t}{T}$ è il numero dei raddoppi avvenuti. Allo stesso modo il **tempo di dimezzamento** $T$ è il tempo dopo il quale il valore è la metà, e la grandezza vale
$$
Q(t) = Q_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T}}.
$$
Un bene che vale $8\,000$ euro e che dimezza il proprio valore ogni $4$ anni subisce in $12$ anni $\dfrac{12}{4} = 3$ dimezzamenti, quindi dopo $12$ anni vale $8\,000 \cdot \dfrac{1}{8} = 1\,000$ euro.

::grafico{curve="t,8*(1/2)^(t/4),0,17" xmin=-2 xmax=17.5 ymin=-0.8 ymax=9.2 nomi="t,V" punti="0,8,pieno;4,4,pieno;8,2,pieno;12,1,pieno;16,0.5,pieno" segmenti="4,0,4,4;0,4,4,4;8,0,8,2;0,2,8,2;12,0,12,1;0,1,12,1" legenda="V = 8 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{4}}" titolo="Valore $V$ del bene, in migliaia di euro, dopo $t$ anni: ogni $4$ anni il valore si dimezza e passa da $8$ a $4$, a $2$, a $1$"}
:::

:::esempio{titolo="Ricavare il numero di anni"}
Un capitale di $2\,000$ euro investito al $10\%$ annuo composto diventa $2\,420$ euro dopo $n$ anni. Dalla formula del montante si ha $2\,000 \cdot 1{,}1^n = 2\,420$, quindi $1{,}1^n = \dfrac{2\,420}{2\,000} = 1{,}21$. Poiché $1{,}1^2 = 1{,}21$, risulta $n = 2$. Quando il secondo membro non è una potenza nota della base, il numero di anni si scrive con i logaritmi: da $1{,}1^n = 1{,}5$ si ottiene $n = \dfrac{\log 1{,}5}{\log 1{,}1}$.
:::

## Metodi rapidi per i quiz

:::esempio{titolo="Potenze da riconoscere"}
Per calcolare un logaritmo o per risolvere un'equazione esponenziale si riconosce un numero come potenza di una base. La tabella riporta alcune potenze di $2$, di $3$ e di $5$.

| Base | Potenze |
|---|---|
| $2$ | $2^4 = 16$, $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$, $2^{10} = 1024$ |
| $3$ | $3^3 = 27$, $3^4 = 81$, $3^5 = 243$ |
| $5$ | $5^3 = 125$, $5^4 = 625$ |
:::

:::esempio{titolo="Controllo di un logaritmo con la definizione"}
Ogni uguaglianza $\log_a b = c$ si controlla calcolando la potenza $a^c$. L'uguaglianza $\log_{\frac{1}{2}} 8 = -3$ è vera, perché $\left(\dfrac{1}{2}\right)^{-3} = 2^3 = 8$. L'uguaglianza $\log_{\frac{1}{2}} 8 = 3$ è falsa, perché $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$.
:::

:::esempio{titolo="Verifica delle risposte per sostituzione"}
Quando le risposte di un'equazione sono numeri interi, ciascuna si controlla sostituendola nell'equazione. Per $3^{x+1} + 3^x = 36$ il valore $x = 2$ dà $3^3 + 3^2 = 27 + 9 = 36$, quindi è soluzione. Il valore $x = 3$ dà $81 + 27 = 108$, quindi non è soluzione.
:::

:::esempio{titolo="Condizioni di esistenza prima dei calcoli"}
Nelle equazioni e nelle disequazioni logaritmiche le condizioni di esistenza escludono alcune risposte prima di ogni calcolo. Nell'equazione $\log_2 (x - 3) + \log_2 (x - 1) = 3$ gli argomenti sono entrambi positivi per $x > 3$. Tra le risposte $x = -1$, $x = 2$, $x = 3$ e $x = 5$ solo $x = 5$ soddisfa questa condizione. La sostituzione la conferma, perché $\log_2 2 + \log_2 4 = 1 + 2 = 3$.
:::

:::esempio{titolo="Passaggio a una base maggiore di 1"}
Una potenza o un logaritmo con base compresa tra $0$ e $1$ si riscrive con la base reciproca, che è maggiore di $1$:
$$
\left(\frac{1}{a}\right)^x = a^{-x}, \qquad \log_{\frac{1}{a}} x = -\log_a x.
$$
Dopo questo passaggio la disequazione ha base maggiore di $1$, e il verso cambia quando si moltiplicano i due membri per $-1$. La disequazione $\log_{\frac{1}{2}} x > -3$ diventa $-\log_2 x > -3$, cioè $\log_2 x < 3$, quindi $0 < x < 8$.
:::

:::esempio{titolo="Stima di un logaritmo tra due interi"}
Un logaritmo che non è intero si colloca tra due interi consecutivi confrontando l'argomento con le potenze della base. Per $\log_3 50$ si ha $27 < 50 < 81$, cioè $3^3 < 50 < 3^4$, quindi $\log_3 50$ è compreso tra $3$ e $4$. Tra le risposte $2{,}1$, $3{,}56$, $4{,}2$ e $16{,}7$ solo $3{,}56$ si trova tra $3$ e $4$.
:::
