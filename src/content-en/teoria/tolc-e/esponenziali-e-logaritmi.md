---
titolo: "Exponentials and logarithms"
sommario: "Powers with real exponents, the exponential function, logarithms and their properties, exponential and logarithmic equations and inequalities, compound interest and doubling time."
---

## Powers with real exponents

:::definizione{#potenza-esponente-reale titolo="Power with a real exponent"}
For a base $a > 0$, the power with a rational exponent is defined by $a^{\frac{m}{n}} = \sqrt[n]{a^m}$, as discussed in the chapter on numbers, percentages, powers and roots. For an irrational exponent such as $\sqrt{2} = 1{,}41421\dots$, consider the powers with decimal exponents $1{,}4$, $1{,}41$ and $1{,}414$, which approach $\sqrt{2}$.
$$
2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}41} \approx 2{,}657, \qquad 2^{1{,}414} \approx 2{,}665.
$$
The symbol $\approx$ means “approximately equal to”. The results approach a definite number denoted by $2^{\sqrt{2}}$, approximately $2{,}665$. This defines the **power** $a^x$ for every base $a > 0$ and every real exponent $x$. Its value is always positive.

The base must be positive because some powers of a negative base have no real value. For example, $(-4)^{\frac{1}{2}}$ would equal $\sqrt{-4}$, which is not a real number.
:::

:::teorema{#proprieta-potenze-reali titolo="Properties of powers with real exponents"}
For bases $a > 0$ and $b > 0$ and real exponents $x$ and $y$, the same rules hold as for integer exponents.
$$
\begin{aligned}
a^x \cdot a^y &= a^{x+y}, & \frac{a^x}{a^y} &= a^{x-y},\\[6pt]
\left(a^x\right)^y &= a^{x \cdot y}, & (a \cdot b)^x &= a^x \cdot b^x.
\end{aligned}
$$
We also have $a^0 = 1$ and $a^{-x} = \dfrac{1}{a^x}$. These rules remain valid because every real exponent can be approximated by rational exponents for which the rules already hold.

These rules let us rewrite different powers using the same base. Since $4 = 2^2$, we get $4^{1{,}5} = \left(2^2\right)^{1{,}5} = 2^{3} = 8$. Similarly, $9^x = \left(3^2\right)^x = 3^{2x}$ and $2^{x+3} = 2^x \cdot 2^3 = 8 \cdot 2^x$.
:::

## Exponential function

:::definizione{#funzione-esponenziale titolo="Exponential function"}
A **function** assigns each value of a variable $x$ exactly one output $y$. Given a fixed base $a > 0$ other than $1$ (in symbols, $a \neq 1$), the **exponential function** with base $a$ assigns to each real number $x$ the power $a^x$ and is written $y = a^x$. The variable occurs in the exponent, whereas in a power such as $x^2$ it occurs in the base. We exclude the base $1$ because $1^x = 1$ for every $x$.

The table gives some values of the exponential functions with bases $2$ and $\dfrac{1}{2}$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $\left(\dfrac{1}{2}\right)^x$ | $4$ | $2$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ |

When $x$ increases by $1$, the value of $2^x$ doubles and the value of $\left(\dfrac{1}{2}\right)^x$ halves. An exponential function describes a quantity multiplied by the same factor in each period, such as an investment earning compound interest.
:::

:::teorema{#grafico-esponenziale titolo="Growth, decay and graph"}
A function is **increasing** if increasing $x$ causes $y$ to increase. It is **decreasing** if increasing $x$ causes $y$ to decrease. The following properties hold for $y = a^x$.

- The function is defined for every real $x$ and takes only positive values, so its graph lies above the $x$-axis.
- The graph passes through $(0; 1)$ because $a^0 = 1$, and through $(1; a)$.
- If $a > 1$, the function is increasing. If $0 < a < 1$, it is decreasing.
- The graph approaches the $x$-axis without touching it, to the left when $a > 1$ and to the right when $0 < a < 1$. A line approached in this way is called an **asymptote**.

Moving from $x$ to $x + 1$ multiplies the value $a^x$ by $a$ because $a^{x+1} = a \cdot a^x$. Multiplying a positive number by $a$ increases it when $a > 1$ and decreases it when $0 < a < 1$. Hence the function increases in the first case and decreases in the second.

::grafico{f="2^x;(1/2)^x" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=9.2 punti="0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno;-1,2,pieno;-2,4,pieno;-3,8,pieno" legenda="y = 2^x;y = \left(\dfrac{1}{2}\right)^x" titolo="The increasing curve $y = 2^x$ and the decreasing curve $y = \left(\dfrac{1}{2}\right)^x$ both pass through $(0; 1)$ and lie above the $x$-axis"}
:::

:::teorema{#confronto-esponenti titolo="Equality and comparison of powers with the same base"}
A strictly increasing or decreasing function never takes the same value twice. Thus, for $a > 0$ and $a \neq 1$, two powers of the same base are equal only when their exponents are equal.
$$
a^x = a^y \quad\Longleftrightarrow\quad x = y.
$$
The symbol $\Longleftrightarrow$ means “if and only if”. Each statement implies the other. The direction of an inequality depends on the base.
$$
\begin{aligned}
&\text{if } a > 1 && a^x < a^y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{if } 0 < a < 1 && a^x < a^y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
For base $3$ we get $3^{4} < 3^{5}$, or $81 < 243$. For base $\dfrac{1}{2}$ the order reverses because $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$ is greater than $\left(\dfrac{1}{2}\right)^{5} = \dfrac{1}{32}$. These equivalences let us solve exponential equations and inequalities.
:::

## Logarithms

:::definizione{#logaritmo titolo="Logarithm"}
To raise $2$ to a power and obtain $8$, we need the exponent $3$ because $2^3 = 8$. We call this exponent the logarithm to base $2$ of $8$. In general, for $a > 0$, $a \neq 1$ and $b > 0$, the **logarithm** to base $a$ of $b$ is the exponent to which we must raise $a$ to obtain $b$. We denote it by $\log_a b$.
$$
\log_a b = c \quad\Longleftrightarrow\quad a^c = b.
$$
The number $a$ is the **base** and $b$ is the **argument** of the logarithm. To evaluate the logarithm, write the argument as a power of the base and read off the exponent.
$$
\log_2 8 = 3, \qquad \log_{10} 1000 = 3, \qquad \log_3 \frac{1}{9} = -2, \qquad \log_4 2 = \frac{1}{2}.
$$
The last two equalities hold because $3^{-2} = \dfrac{1}{9}$ and $4^{\frac{1}{2}} = \sqrt{4} = 2$. Like any exponent, a logarithm can be negative or fractional.
:::

:::definizione{#condizioni-di-esistenza-logaritmo titolo="Domain restrictions"}
The **domain restrictions** of an expression specify when it represents a real number. For $\log_a b$ the base must be positive and different from $1$, and the argument must be positive.
$$
\begin{cases} a > 0\\ a \neq 1\\ b > 0 \end{cases}
$$
Every real power of a positive base is positive, so no exponent applied to $2$ can produce $-4$ or $0$. For this reason $\log_2 (-4)$ and $\log_2 0$ are undefined over the reals.

If the argument contains an unknown, the restriction becomes an inequality. The expression $\log_3 (x - 2)$ is defined for $x - 2 > 0$, that is, for $x > 2$. In logarithmic equations and inequalities this condition determines which solutions are admissible.
:::

:::teorema{#casi-particolari-logaritmo titolo="Special cases"}
For every base satisfying $a > 0$ and $a \neq 1$ we have the identities
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^k = k, \qquad a^{\log_a b} = b \quad (b > 0).
$$
The first three follow from the definition because $a^0 = 1$, $a^1 = a$ and the exponent needed to raise $a$ to obtain $a^k$ is $k$. The fourth states that raising $a$ to the exponent that produces $b$ gives $b$.
$$
\log_5 1 = 0, \qquad \log_7 7 = 1, \qquad \log_2 2^{10} = 10, \qquad 3^{\log_3 5} = 5.
$$
The third identity lets us evaluate a logarithm in one step, as in $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$.
:::

:::definizione{#logaritmi-decimali-e-naturali titolo="Common and natural logarithms"}
We use shorter notation for two bases. The **common logarithm** has base $10$ and in this chapter we write it as $\log x$, omitting the base. The **natural logarithm** has base $e = 2{,}71828\dots$, the irrational number known as Euler’s number, and we write it as $\ln x$.
$$
\log 100 = 2, \qquad \log 0{,}001 = -3, \qquad \ln e = 1, \qquad \ln e^3 = 3.
$$
The common logarithm of a power of $10$ is its exponent, so it indicates the order of magnitude of a number. Since $e > 1$, base $e$ has all the properties of a base greater than $1$.
:::

## Properties of logarithms

:::teorema{#proprieta-logaritmi titolo="Properties of logarithms"}
For $a > 0$, $a \neq 1$, $x > 0$ and $y > 0$, and for every real number $k$, the following rules hold.

| Logarithm | Rule | Example |
|---|---|---|
| of a product | $\log_a (x \cdot y) = \log_a x + \log_a y$ | $\log_2 (4 \cdot 8) = 2 + 3 = 5$ |
| of an Quotient | $\log_a \dfrac{x}{y} = \log_a x - \log_a y$ | $\log_3 \dfrac{81}{3} = 4 - 1 = 3$ |
| Of a power | $\log_a x^k = k \cdot \log_a x$ | $\log_2 8^5 = 5 \cdot 3 = 15$ |

These rules follow from the laws of exponents because logarithms are exponents. If $x = a^m$ and $y = a^n$, then $x \cdot y = a^{m+n}$. The exponent of the product is $m + n$, the sum of the two logarithms.

Two common cases follow from the power rule.
$$
\log_a \frac{1}{x} = -\log_a x, \qquad \log_a \sqrt[n]{x} = \frac{1}{n} \cdot \log_a x.
$$
Reading these rules from right to left lets us combine several logarithms with the same base into a single logarithm. For example, $\log_6 4 + \log_6 9 = \log_6 36 = 2$, even though neither term is an integer.
:::

:::attenzione
In general, the logarithm of a sum differs from the sum of the logarithms. For base $2$ we get $\log_2 (4 + 4) = \log_2 8 = 3$, whereas $\log_2 4 + \log_2 4 = 2 + 2 = 4$. There is no corresponding rule for splitting $\log_a (x + y)$.
:::

:::teorema{#cambio-di-base titolo="Change of base"}
To express a logarithm to base $a$ using logarithms to another base $c$, with $c > 0$ and $c \neq 1$, use the formula
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$
To derive the formula, set $\log_a b = t$, so $a^t = b$. Taking logarithms to base $c$ on both sides and applying the power rule gives $t \cdot \log_c a = \log_c b$, from which we obtain $t$.

Choose a base that makes the numerator and denominator easy to evaluate. Since $32$ and $8$ are powers of $2$, switch to base $2$.
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}.
$$
Choosing $c = b$ gives $\log_a b = \dfrac{1}{\log_b a}$ because $\log_b b = 1$. Therefore $\log_9 3 = \dfrac{1}{\log_3 9} = \dfrac{1}{2}$.
:::

:::esempio{titolo="Logarithms from a known value"}
The approximation $\log 2 \approx 0{,}301$ lets us find other common logarithms. Since $5 = \dfrac{10}{2}$, the quotient rule gives $\log 5 = \log 10 - \log 2 \approx 1 - 0{,}301 = 0{,}699$. Since $8 = 2^3$, the power rule gives $\log 8 = 3 \cdot \log 2 \approx 0{,}903$.
:::

## Logarithmic function

:::definizione{#funzione-logaritmica titolo="Logarithmic function"}
Fix a base $a > 0$ different from $1$. The **logarithmic function** with base $a$ maps each number $x > 0$ to its logarithm, written $y = \log_a x$. The table shows some values for base $2$.

| $x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|
| $\log_2 x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

This is the table for the function $y = 2^x$ with the rows interchanged. Indeed, $y = \log_2 x$ is equivalent to $x = 2^y$. The exponential function maps $3$ to $8$, and the logarithmic function maps $8$ to $3$. The functions are therefore **inverses** of each other. The point $(3; 8)$ lies on the graph of $y = 2^x$ and $(8; 3)$ lies on the graph of $y = \log_2 x$. The two graphs are reflections of each other across the line $y = x$.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=9.5 ymin=-4 ymax=9.5 punti="3,8,pieno;8,3,pieno;0,1,pieno;1,0,pieno" legenda="y = 2^x;y = x;y = \log_2 x" titolo="The graphs of $y = 2^x$ and $y = \log_2 x$ are reflections across the line $y = x$. The point $(3; 8)$ on the first corresponds to $(8; 3)$ on the second"}
:::

:::teorema{#grafico-logaritmo titolo="Sign, growth and graph"}
The function $y = \log_a x$ has the following properties.

- The function is defined only for $x > 0$, so its graph lies to the right of the $y$-axis. The $y$-axis is an asymptote of the graph.
- The graph passes through $(1; 0)$ because $\log_a 1 = 0$, and through $(a; 1)$.
- If $a > 1$, the function is increasing. The logarithm is negative for $0 < x < 1$ and positive for $x > 1$.
- If $0 < a < 1$, the function is decreasing. The logarithm is positive for $0 < x < 1$ and negative for $x > 1$.

The sign follows from the definition. For base $2$, an exponent must be positive to produce a number greater than $1$ and negative to produce a number between $0$ and $1$. For example, $\log_2 8 = 3$ and $\log_2 \dfrac{1}{8} = -3$.

::grafico{f="log(x)/log(2);-log(x)/log(2)" xmin=-0.6 xmax=9.4 ymin=-3.8 ymax=3.8 punti="1,0,pieno;2,1,pieno;4,2,pieno;8,3,pieno;2,-1,pieno;4,-2,pieno;8,-3,pieno" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="The increasing curve $y = \log_2 x$ and the decreasing curve $y = \log_{\frac{1}{2}} x$ both pass through $(1; 0)$ and lie to the right of the $y$-axis"}
:::

:::teorema{#confronto-logaritmi titolo="Equality and comparison of logarithms with the same base"}
For $x > 0$ and $y > 0$, two logarithms with the same base are equal only if their arguments agree.
$$
\log_a x = \log_a y \quad\Longleftrightarrow\quad x = y.
$$
As with powers, the direction of an inequality depends on the base.
$$
\begin{aligned}
&\text{if } a > 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{if } 0 < a < 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
For base $3$ we get $\log_3 5 < \log_3 7$. For base $\dfrac{1}{2}$ we get $\log_{\frac{1}{2}} 5 > \log_{\frac{1}{2}} 7$.

This comparison also lets us estimate a noninteger logarithm. Since $8 < 10 < 16$, or equivalently $2^3 < 10 < 2^4$, the number $\log_2 10$ lies between $3$ and $4$.
:::

## Exponential equations and inequalities

:::teorema{#equazioni-esponenziali titolo="Exponential equations with the same base"}
In an **exponential equation** the unknown appears in an exponent. When both sides can be written as powers of the same admissible base, the equation is equivalent to equating the exponents. In $4^x = 8^{x-1}$ the bases $4$ and $8$ are powers of $2$.
$$
\begin{aligned}
\left(2^2\right)^x &= \left(2^3\right)^{x-1}\\[6pt]
2^{2x} &= 2^{3x-3}\\[6pt]
2x &= 3x - 3\\[6pt]
x &= 3
\end{aligned}
$$
Substitution gives $4^3 = 64$ and $8^{2} = 64$. An equation such as $3^x = -9$ has no solutions because every real power of a positive base is positive.
:::

:::teorema{#sostituzione-esponenziale titolo="Solving equations by substitution"}
If the equation contains $a^x$ and $a^{2x} = \left(a^x\right)^2$, replace $a^x$ with a new variable $t$. This produces a quadratic in $t$, which we can solve as in the chapter on equations. Since $t = a^x$ represents a power of a positive base, only values satisfying $t > 0$ are admissible. In $4^x - 2^x - 12 = 0$ set $t = 2^x$, so $4^x = \left(2^x\right)^2 = t^2$.
$$
\begin{aligned}
t^2 - t - 12 &= 0\\[6pt]
(t - 4)(t + 3) &= 0\\[6pt]
t = 4 \quad &\text{or} \quad t = -3
\end{aligned}
$$
Discard $t = -3$ because $2^x$ is never negative. From $2^x = 4$ we get $x = 2$, the only solution.

Factoring helps when exponents differ by a constant. In $2^{x+1} + 2^x = 24$ write $2^{x+1} = 2 \cdot 2^x$ to obtain $2^x \cdot (2 + 1) = 24$. It follows that $2^x = 8$ and $x = 3$.
:::

:::teorema{#equazioni-esponenziali-con-logaritmi titolo="Solving equations using logarithms"}
If we cannot easily express both sides as powers of the same base, use a logarithm to express the solution. For $a > 0$, $a \neq 1$ and $b > 0$ the definition gives
$$
a^x = b \quad\Longleftrightarrow\quad x = \log_a b.
$$
The equation $2^x = 7$ has solution $x = \log_2 7$, which lies between $2$ and $3$ because $4 < 7 < 8$. Isolate the power before taking the logarithm. From $3 \cdot 5^x = 60$ we get $5^x = 20$, so $x = \log_5 20$.

The change-of-base formula expresses the solution in terms of common logarithms, $\log_2 7 = \dfrac{\log 7}{\log 2}$.
:::

:::teorema{#disequazioni-esponenziali titolo="Exponential inequalities"}
To solve an **exponential inequality**, write both sides as powers of the same base and compare the exponents.

- If the base is greater than $1$, keep the direction of the inequality.
- If the base lies between $0$ and $1$, reverse the direction.

In $2^{x-1} > 8$ the base $2$ is greater than $1$, so
$$
\begin{aligned}
2^{x-1} &> 2^3\\[6pt]
x - 1 &> 3\\[6pt]
x &> 4
\end{aligned}
$$
In $\left(\dfrac{1}{3}\right)^x > 9$ the base is less than $1$ and $9 = \left(\dfrac{1}{3}\right)^{-2}$, so
$$
\begin{aligned}
\left(\frac{1}{3}\right)^x &> \left(\frac{1}{3}\right)^{-2}\\[6pt]
x &< -2
\end{aligned}
$$
If one side is negative or zero, we can decide the answer directly. The inequality $2^x > -1$ holds for every real $x$ and $2^x < 0$ has no solutions because $2^x$ is always positive.
:::

## Logarithmic equations and inequalities

:::teorema{#equazioni-logaritmiche titolo="Logarithmic equations"}
In a **logarithmic equation** the unknown occurs in the argument of a logarithm. Let $A(x)$ and $B(x)$ denote two expressions containing the unknown. Solve the equation in three steps.

1. Write down the domain restrictions. Every argument must be positive.
2. Rewrite the equation in the form $\log_a A(x) = k$, equivalent to $A(x) = a^k$, or in the form $\log_a A(x) = \log_a B(x)$, equivalent to $A(x) = B(x)$.
3. Keep only the solutions satisfying all domain restrictions.

In $\log_2 (x - 1) = 3$ the domain restriction is $x > 1$. By the definition of a logarithm, $x - 1 = 2^3 = 8$, hence $x = 9$, which is admissible.

For the equation $\log_2 x + \log_2 (x - 2) = 3$ the domain restrictions are
$$
\begin{cases} x > 0\\ x - 2 > 0 \end{cases} \quad\Longleftrightarrow\quad x > 2.
$$
The product rule combines the logarithms on the left into a single logarithm.
$$
\begin{aligned}
\log_2 \left[x \cdot (x - 2)\right] &= 3\\[6pt]
x^2 - 2x &= 8\\[6pt]
(x - 4)(x + 2) &= 0\\[6pt]
x = 4 \quad &\text{or} \quad x = -2
\end{aligned}
$$
Discard $x = -2$ because it violates the condition $x > 2$. Substituting it into the equation would give $\log_2 (-2)$, which is undefined. The only solution is $x = 4$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Logarithmic inequalities"}
In a **logarithmic inequality**, the domain restrictions and the inequality between the arguments must all hold together. Write them as a system. When comparing the arguments, keep the direction if the base exceeds $1$ and reverse it if the base lies between $0$ and $1$.

In $\log_3 (x - 1) < 2$ write $2 = \log_3 9$. Since the base $3$ is greater than $1$, we get
$$
\begin{cases} x - 1 > 0\\ x - 1 < 9 \end{cases} \quad\Longleftrightarrow\quad 1 < x < 10.
$$
In $\log_{\frac{1}{2}} x > -3$ write $-3 = \log_{\frac{1}{2}} 8$ because $\left(\dfrac{1}{2}\right)^{-3} = 8$. The base is less than $1$, so reverse the direction.
$$
\begin{cases} x > 0\\ x < 8 \end{cases} \quad\Longleftrightarrow\quad 0 < x < 8.
$$
:::

:::attenzione
Omitting the domain restriction would include values for which the logarithm is undefined. Solving only $x - 1 < 9$ gives $x < 10$, which includes $x = 0$. At this value the argument of $\log_3 (x - 1)$ is $-1$, so the logarithm is undefined.
:::

## Compound interest, growth and halving

:::definizione{#capitalizzazione-composta titolo="Compound interest"}
The **principal** $C$ is the amount invested. The annual **interest rate** $i$ is the fraction of the principal earned as interest after one year. At a rate of $i = 5\% = 0{,}05$, an investment of $1\,000$ euros earns $50$ euros in a year. With **compound interest**, each year's interest is added to the principal and earns interest in the following year. The balance is therefore multiplied by $1 + i$ each year, so after $n$ years it becomes
$$
M = C \cdot (1 + i)^n.
$$
The sum $M$ is the **accumulated amount**. An investment of $1\,000$ euros at an annual rate of $5\%$ gives the following amount after $2$ years.
$$
M = 1\,000 \cdot 1{,}05^2 = 1\,000 \cdot 1{,}1025 = 1\,102{,}50 \text{ euro}.
$$
If interest were calculated each year only on the initial principal, the result would be $1\,000 + 2 \cdot 50 = 1\,100$ euros. The difference of $2{,}50$ euros is the interest earned in the second year on the $50$ euros earned in the first year. This formula is an example of successive percentage changes, where the factors are multiplied together.
:::

:::teorema{#crescita-e-decrescita-esponenziale titolo="Exponential growth and decay"}
A quantity starts at $Q_0$ and changes by the same percentage $r$ each period. After $t$ periods its value is
$$
Q(t) = Q_0 \cdot (1 + r)^t.
$$
The rate $r$ is positive for growth and negative for decline. The base $1 + r$ is greater than $1$ in the first case and between $0$ and $1$ in the second, so the function increases in the first case and decreases in the second.

For a machine purchased for $10\,000$ euros that loses $20\%$ of its value each year, we have $r = -0{,}20$ and a base of $0{,}8$. After $3$ years its value is
$$
10\,000 \cdot 0{,}8^3 = 10\,000 \cdot 0{,}512 = 5\,120 \text{ euro}.
$$
The loss in euros varies each year because $20\%$ applies to a steadily decreasing value. The loss is $2\,000$ euros in the first year, $1\,600$ euros in the second and $1\,280$ euros in the third.
:::

:::teorema{#tempo-di-raddoppio titolo="Doubling time and half-life"}
The **doubling time** of a quantity growing at a rate of $r$ per period is the number $t$ of periods needed to reach twice its initial value. Dividing by $Q_0$ on both sides of $Q_0 \cdot (1 + r)^t = 2 \cdot Q_0$ gives the exponential equation $(1 + r)^t = 2$, whose solution is
$$
t = \log_{1+r} 2 = \frac{\log 2}{\log (1 + r)}.
$$
The initial value $Q_0$ does not appear in the result, so the doubling time depends only on the rate. At an annual rate of $5\%$, an investment doubles in $\dfrac{\log 2}{\log 1{,}05} \approx 14{,}2$ years.

A quantity that doubles every $T$ periods reaches $Q_0 \cdot 2^{\frac{t}{T}}$ after $t$ periods, because the exponent $\dfrac{t}{T}$ counts the doublings. Similarly, the **half-life** $T$ is the time needed for the value to fall by half. The quantity then follows the formula
$$
Q(t) = Q_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T}}.
$$
An asset worth $8\,000$ euros loses half its value every $4$ years. In $12$ years its value halves $\dfrac{12}{4} = 3$ times, so after $12$ years it is worth $8\,000 \cdot \dfrac{1}{8} = 1\,000$ euros.

::grafico{curve="t,8*(1/2)^(t/4),0,17" xmin=-2 xmax=17.5 ymin=-0.8 ymax=9.2 nomi="t,V" punti="0,8,pieno;4,4,pieno;8,2,pieno;12,1,pieno;16,0.5,pieno" segmenti="4,0,4,4;0,4,4,4;8,0,8,2;0,2,8,2;12,0,12,1;0,1,12,1" legenda="V = 8 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{4}}" titolo="Asset value $V$ in thousands of euros after $t$ years. Every $4$ years the value halves, falling from $8$ to $4$, then $2$ and finally $1$"}
:::

:::esempio{titolo="Finding the number of years"}
An investment of $2\,000$ euros at an annual compound rate of $10\%$ grows to $2\,420$ euros after $n$ years. The compound interest formula gives $2\,000 \cdot 1{,}1^n = 2\,420$, so $1{,}1^n = \dfrac{2\,420}{2\,000} = 1{,}21$. Since $1{,}1^2 = 1{,}21$, we have $n = 2$. When the right side is not a familiar power of the base, use logarithms to find the number of years. From $1{,}1^n = 1{,}5$ we get $n = \dfrac{\log 1{,}5}{\log 1{,}1}$.
:::

## Quick methods for multiple-choice questions

:::esempio{titolo="Recognizing powers"}
To evaluate a logarithm or solve an exponential equation, it helps to recognize a number as a power of a given base. The table shows some powers of $2$, $3$ and $5$.

| Base | Powers |
|---|---|
| $2$ | $2^4 = 16$, $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$, $2^{10} = 1024$ |
| $3$ | $3^3 = 27$, $3^4 = 81$, $3^5 = 243$ |
| $5$ | $5^3 = 125$, $5^4 = 625$ |
:::

:::esempio{titolo="Checking a logarithm using its definition"}
Check any equality of the form $\log_a b = c$ by evaluating the power $a^c$. The equality $\log_{\frac{1}{2}} 8 = -3$ is true because $\left(\dfrac{1}{2}\right)^{-3} = 2^3 = 8$. The equality $\log_{\frac{1}{2}} 8 = 3$ is false because $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$.
:::

:::esempio{titolo="Checking answers by substitution"}
If the answer choices for an equation are integers, test them by substitution. For $3^{x+1} + 3^x = 36$ the value $x = 2$ gives $3^3 + 3^2 = 27 + 9 = 36$, so it is a solution. The value $x = 3$ gives $81 + 27 = 108$, so it is not a solution.
:::

:::esempio{titolo="Checking domain restrictions first"}
For logarithmic equations and inequalities, domain restrictions can rule out answers before any calculation. In $\log_2 (x - 3) + \log_2 (x - 1) = 3$ both arguments are positive for $x > 3$. Of the options $x = -1$, $x = 2$, $x = 3$ and $x = 5$, only $x = 5$ satisfies this condition. Substitution confirms it because $\log_2 2 + \log_2 4 = 1 + 2 = 3$.
:::

:::esempio{titolo="Switching to a base greater than 1"}
For a power or logarithm with a base between $0$ and $1$, use the reciprocal base, which is greater than $1$.
$$
\left(\frac{1}{a}\right)^x = a^{-x}, \qquad \log_{\frac{1}{a}} x = -\log_a x.
$$
The new base is greater than $1$, and the direction of the inequality reverses when we multiply both sides by $-1$. The inequality $\log_{\frac{1}{2}} x > -3$ becomes $-\log_2 x > -3$, or $\log_2 x < 3$, so $0 < x < 8$.
:::

:::esempio{titolo="Estimating a logarithm between two integers"}
To locate a noninteger logarithm between consecutive integers, compare its argument with powers of the base. For $\log_3 50$ we have $27 < 50 < 81$, or $3^3 < 50 < 3^4$, so $\log_3 50$ lies between $3$ and $4$. Of the options $2{,}1$, $3{,}56$, $4{,}2$ and $16{,}7$, only $3{,}56$ lies between $3$ and $4$.
:::
