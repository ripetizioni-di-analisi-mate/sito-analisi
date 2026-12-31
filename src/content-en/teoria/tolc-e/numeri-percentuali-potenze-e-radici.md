---
titolo: "Numbers, percentages, powers and roots"
sommario: "Integers, rational and real numbers, fractions, proportions and percentages, absolute values, powers, roots and their properties."
---

## Integers, rational numbers and real numbers

:::definizione{#insiemi-numerici titolo="Number sets"}
We use **natural numbers** for counting. They are $0, 1, 2, 3, \dots$ and form the set $\mathbb{N}$. Adding their opposites $-1, -2, -3, \dots$ gives the **integers**, denoted by $\mathbb{Z}$. An account balance of $-150$ euros is an integer but is not a natural number.

A **rational number** can be written as a fraction $\dfrac{a}{b}$, where $a$ and $b$ are integers and $b$ is nonzero (in symbols, $b \neq 0$). The set of rational numbers is denoted by $\mathbb{Q}$. Every integer is rational because $5 = \dfrac{5}{1}$.

The **real numbers**, denoted by $\mathbb{R}$, are all numbers with a finite or infinite decimal expansion. A real number that is not rational is **irrational**. Examples include $\sqrt{2} = 1{,}41421\dots$, the positive number whose square is $2$, and $\pi = 3{,}14159\dots$, the ratio of a circle's circumference to its diameter.

Each set contains the preceding one. The symbol $\subset$ means “is a subset of”, so we write
$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}.
$$
This classification helps you decide which set a result belongs to. For example, $\dfrac{12}{4} = 3$ is a natural number even though it is written as a fraction, whereas $\dfrac{12}{5} = 2{,}4$ is rational but is not an integer.
:::

:::definizione{#numeri-decimali titolo="Decimal representation of a number"}
Dividing the numerator by the denominator gives the decimal expansion of a fraction. There are two possibilities.

- The division ends, giving a **terminating decimal** such as $\dfrac{3}{8} = 0{,}375$.
- The division continues and a group of digits, called the **repeating block**, repeats indefinitely. This gives a **repeating decimal** such as $\dfrac{1}{3} = 0{,}333\dots$, written $0{,}\overline{3}$ with a bar above the repeating block.

The rational numbers are precisely those with terminating or repeating decimal expansions. An irrational number has infinitely many decimal digits that never settle into a repeating pattern. An expression such as $\sqrt{2} \approx 1{,}41$ therefore gives only an approximation. The symbol $\approx$ means “approximately equal to”.
:::

:::teorema{#frazione-generatrice titolo="Converting a decimal to a fraction"}
To write a terminating decimal as a fraction, use a power of $10$ as the denominator, with as many zeros as there are decimal places. Then reduce the fraction.
$$
0{,}125 = \frac{125}{1000} = \frac{1}{8}.
$$
For a repeating decimal such as $x = 0{,}\overline{27} = 0{,}272727\dots$, multiply by $100$ because the repeating block contains two digits. Subtract the original number to cancel the digits after the decimal point.
$$
\begin{aligned}
100x &= 27{,}2727\dots\\[6pt]
100x - x &= 27{,}2727\dots - 0{,}2727\dots = 27\\[6pt]
x &= \frac{27}{99} = \frac{3}{11}.
\end{aligned}
$$
:::

:::definizione{#retta-reale titolo="The real number line and ordering"}
The **real number line** represents each real number by a point. Choose the point corresponding to $0$, a unit of length and a positive direction. A number $a$ is **less than** a number $b$, written $a < b$, when $a$ lies to the left of $b$. The symbol $\leq$ means “less than or equal to”. Similarly, $b > a$ is read as “$b$ is greater than $a$” and $\geq$ means “greater than or equal to”.

Of two negative numbers, the one farther from zero is smaller. Since $-0{,}6$ lies to the left of $-0{,}55$, we have $-0{,}6 < -0{,}55$.
:::

::grafico{assi=0 uguale=1 linee="-3.6,0 3.7,0;3.45,0.15 3.7,0 3.45,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" punti="-2.5,0,pieno;0.75,0,pieno;2.236,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;-2.57,0.35,a;0.68,0.35,b;2.17,0.35,c" xmin=-3.9 xmax=4 ymin=-0.9 ymax=0.8 titolo="Points $a = -\dfrac{5}{2}$, $b = \dfrac{3}{4}$ and $c = \sqrt{5}$ on the real number line. The numbers increase from left to right, so $a < b < c$"}

## Divisibility, primes, GCD and LCM

:::definizione{#divisori-e-multipli titolo="Divisors, multiples and prime numbers"}
An integer $a$ is **divisible** by an integer $b \neq 0$ if dividing $a$ by $b$ leaves a remainder of zero. In that case $b$ is a **divisor** of $a$ and $a$ is a **multiple** of $b$. For example, $91$ is divisible by $7$ because $91 = 7 \cdot 13$.

A **prime number** is a natural number greater than $1$ whose only positive divisors are $1$ and itself. The first few primes are $2, 3, 5, 7, 11, 13, 17, 19$. Every composite natural number greater than $1$ can be expressed uniquely as a product of primes, up to their order. This expression is called its **prime factorization**.
$$
60 = 2^2 \cdot 3 \cdot 5, \qquad 72 = 2^3 \cdot 3^2.
$$
:::

:::teorema{#criteri-di-divisibilita titolo="Divisibility tests"}
A natural number is divisible

- by $2$ if its last digit is even,
- by $3$ if the sum of its digits is divisible by $3$, and by $9$ if the sum of its digits is divisible by $9$,
- by $5$ if its last digit is $0$ or $5$.

The digits of $6291$ add up to $6 + 2 + 9 + 1 = 18$, which is divisible by $9$. Therefore $6291$ is divisible by $9$.

To test whether $n$ is prime, it suffices to try the prime divisors whose squares do not exceed $n$. In a product $n = a \cdot b$ with $a \leq b$ the smaller factor satisfies $a^2 \leq n$. For $n = 101$ we test $2$, $3$, $5$ and $7$ because $11^2 = 121 > 101$. None of these divisions gives a remainder of zero, so $101$ is prime.
:::

:::definizione{#mcd-e-mcm titolo="Greatest common divisor and least common multiple"}
The **greatest common divisor** of two or more natural numbers, denoted by $\mathrm{GCD}$, is the largest number that divides them all. The **least common multiple**, denoted by $\mathrm{LCM}$, is the smallest positive integer that is a multiple of all of them. Both can be read from the prime factorizations.

- The $\mathrm{GCD}$ is the product of the *common* prime factors, each raised to its lowest exponent.
- The $\mathrm{LCM}$ is the product of *all* prime factors, common or otherwise, each raised to its highest exponent.

For $60 = 2^2 \cdot 3 \cdot 5$ and $72 = 2^3 \cdot 3^2$ the common prime factors are $2$ and $3$, so
$$
\mathrm{GCD}(60, 72) = 2^2 \cdot 3 = 12, \qquad \mathrm{LCM}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360.
$$
The $\mathrm{GCD}$ reduces a fraction to lowest terms in one step, as in $\dfrac{60}{72} = \dfrac{60 \div 12}{72 \div 12} = \dfrac{5}{6}$. The $\mathrm{LCM}$ of the denominators is the least common denominator when adding two fractions. The $\mathrm{LCM}$ also tells us how long it takes for two events that recur at regular intervals to coincide again.
:::

## Fractions and order of operations

:::definizione{#frazioni-equivalenti titolo="Equivalent fractions and comparisons"}
In a fraction $\dfrac{a}{b}$, the number $a$ is the **numerator** and $b$ is the **denominator**. The denominator tells us how many equal parts make up a whole, and the numerator tells us how many of those parts we take. Multiplying or dividing both by the same nonzero number gives an **equivalent** fraction representing the same number.
$$
\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}.
$$
A fraction is in lowest terms when the $\mathrm{GCD}$ of its numerator and denominator is $1$.

For fractions with the same positive denominator, compare the numerators. To compare $\dfrac{4}{7}$ and $\dfrac{5}{9}$, use the common denominator $63$.
$$
\frac{4}{7} = \frac{36}{63}, \qquad \frac{5}{9} = \frac{35}{63}.
$$
Since $36 > 35$, we have $\dfrac{4}{7} > \dfrac{5}{9}$. Comparing the decimal expansions gives the same result, with $\dfrac{4}{7} = 0{,}571\dots$ and $\dfrac{5}{9} = 0{,}555\dots$.
:::

:::teorema{#operazioni-frazioni titolo="Operations with fractions"}
- **Addition and subtraction.** Write both fractions with a common denominator and add or subtract the numerators.
- **Multiplication.** Multiply the numerators together and the denominators together.
- **Division.** Swap the numerator and denominator of a nonzero fraction to obtain its reciprocal. Dividing by a fraction is equivalent to multiplying by its reciprocal.

$$
\begin{aligned}
\frac{3}{4} + \frac{1}{6} &= \frac{9}{12} + \frac{2}{12} = \frac{11}{12}\\[6pt]
\frac{4}{9} \cdot \frac{3}{8} &= \frac{12}{72} = \frac{1}{6}\\[6pt]
\frac{2}{3} \div \frac{4}{5} &= \frac{2}{3} \cdot \frac{5}{4} = \frac{10}{12} = \frac{5}{6}
\end{aligned}
$$
In the sum, the common denominator $12$ is the $\mathrm{LCM}$ of $4$ and $6$. To see why the division rule works, recall that dividing $\dfrac{2}{3}$ by $\dfrac{4}{5}$ means finding a number that, when multiplied by $\dfrac{4}{5}$, gives $\dfrac{2}{3}$. Our quotient meets this requirement because $\dfrac{5}{6} \cdot \dfrac{4}{5} = \dfrac{20}{30} = \dfrac{2}{3}$.

Multiply to find a fraction of a quantity. For instance, $\dfrac{3}{8}$ of $240$ euros is $\dfrac{3}{8} \cdot 240 = 90$ euros.
:::

:::teorema{#ordine-delle-operazioni titolo="Order of operations"}
Start with any operations in brackets. Evaluate powers first, then multiplication and division from left to right, then addition and subtraction from left to right.
$$
\begin{aligned}
1 - \frac{2}{3} \cdot \left(\frac{1}{4} + \frac{1}{2}\right) &= 1 - \frac{2}{3} \cdot \frac{3}{4}\\[6pt]
&= 1 - \frac{1}{2}\\[6pt]
&= \frac{1}{2}
\end{aligned}
$$
Calculate the product $\dfrac{2}{3} \cdot \dfrac{3}{4}$ before subtracting because multiplication takes precedence. Performing the subtraction $1 - \dfrac{2}{3}$ first would give a different value, $\dfrac{1}{3} \cdot \dfrac{3}{4} = \dfrac{1}{4}$.
:::

## Proportions and percentages

:::definizione{#rapporti-e-proporzioni titolo="Ratios and proportions"}
The **ratio** of two numbers $a$ and $b$, where $b \neq 0$, is the quotient $\dfrac{a}{b}$, also written $a : b$. If a company employs $12$ office workers and $30$ production workers, the ratio of office workers to production workers is $\dfrac{12}{30} = \dfrac{2}{5}$. There are $2$ office workers for every $5$ production workers.

A **proportion** states that two ratios are equal, $a : b = c : d$. We call $a$ and $d$ the extremes, and $b$ and $c$ the means. In any proportion the product of the means equals the product of the extremes.
$$
\frac{a}{b} = \frac{c}{d} \quad\Longrightarrow\quad a \cdot d = b \cdot c.
$$
The arrow $\Longrightarrow$ means “implies”. Multiplying both sides of the proportion by $b \cdot d$ gives the equality on the right. This lets us find an unknown term. From $x : 12 = 5 : 8$ we get $8x = 60$, hence $x = \dfrac{15}{2} = 7{,}5$.
:::

:::definizione{#proporzionalita titolo="Direct and inverse proportionality"}
Two quantities are **directly proportional** when their ratio stays constant. If one doubles, so does the other. The cost of goods sold by weight is directly proportional to the quantity purchased. If $4\,\mathrm{kg}$ costs $10$ euros, the price of $1\,\mathrm{kg}$ is $\dfrac{10}{4} = 2{,}5$ euros, so $6\,\mathrm{kg}$ costs $6 \cdot 2{,}5 = 15$ euros.

Two quantities are **inversely proportional** when their product stays constant. If one doubles, the other halves. For people working at the same rate, the time needed to finish a job is inversely proportional to the number of people doing it. If $4$ people take $9$ hours, the work requires $4 \cdot 9 = 36$ person-hours, so $6$ people take $\dfrac{36}{6} = 6$ hours.

To split a quantity in proportion to several numbers, divide the quantity by their sum and multiply the result by each number. To split $600$ euros in proportion to $1$, $2$ and $3$, first find the value of one part, $\dfrac{600}{1 + 2 + 3} = 100$ euros. The three shares are $100$, $200$ and $300$ euros.
:::

:::definizione{#percentuale titolo="Percentage"}
The symbol $\%$ means “percent” and represents a fraction with denominator $100$, as in $p\% = \dfrac{p}{100}$. Thus $35\% = \dfrac{35}{100} = 0{,}35$. Percentage problems involve three quantities, the total, the part and the percentage, linked by the following equation.
$$
\text{part} = \frac{p}{100} \cdot \text{total}.
$$
Knowing any two of the quantities lets us find the third.

- $15\%$ of $240$ is $0{,}15 \cdot 240 = 36$.
- If $18$ out of $60$ students study away from home, the percentage is $\dfrac{18}{60} = 0{,}30 = 30\%$.
- If $40\%$ of a number is $26$, the number is $\dfrac{26}{0{,}40} = 65$.
:::

:::teorema{#variazioni-percentuali titolo="Percentage increases and discounts"}
Increasing a quantity $Q$ by $p\%$ means adding to $Q$ an amount equal to $\dfrac{p}{100}$ of the original quantity. The final value is
$$
Q + \frac{p}{100}\,Q = Q \cdot \left(1 + \frac{p}{100}\right).
$$
Decreasing $Q$ by $p\%$ gives $Q \cdot \left(1 - \dfrac{p}{100}\right)$. The number by which we multiply $Q$ is the **change factor**. An increase of $12\%$ gives a factor of $1{,}12$, and a discount of $30\%$ gives a factor of $0{,}70$.

A television priced at $450$ euros with a discount of $30\%$ costs $450 \cdot 0{,}70 = 315$ euros. To recover the original price, divide the discounted price by the factor. A price of $315$ euros after a discount of $30\%$ means the original price was $\dfrac{315}{0{,}70} = 450$ euros.

The **percentage change** from an initial value to a final value compares the difference between the two values with the initial value.
$$
\frac{\text{final value} - \text{initial value}}{\text{initial value}}.
$$
When rent rises from $500$ to $540$ euros, the percentage increase is $\dfrac{540 - 500}{500} = \dfrac{40}{500} = 0{,}08 = 8\%$.
:::

:::teorema{#variazioni-successive titolo="Successive percentage changes"}
For two successive percentage changes, the second applies to the value obtained after the first. We therefore multiply the change factors. A price of $100$ euros that rises by $10\%$ and then falls by $20\%$ becomes
$$
100 \cdot 1{,}10 \cdot 0{,}80 = 88 \text{ euro}.
$$
The overall factor is $1{,}10 \cdot 0{,}80 = 0{,}88$, corresponding to a decrease of $12\%$.
:::

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 110,2 110,3.4 0,3.4;0,0 88,0 88,1.4 0,1.4" etichette="26,4.5,100 euro (initial price);28,2.5,110 euro (after +10%);20,0.5,88 euro (after −20%)" xmin=-5 xmax=120 ymin=-1 ymax=6.5 titolo="A price of $100$ euros rises by $10\%$ and then falls by $20\%$. The decrease is calculated on $110$ euros and amounts to $22$ euros"}

:::attenzione
Successive percentage changes cannot simply be added. An increase of $10\%$ followed by a decrease of $10\%$ does not restore the initial value. An amount of $100$ euros becomes $110$ euros and then $110 \cdot 0{,}90 = 99$ euros, since the second $10\%$ applies to $110$ euros and equals $11$ euros.
:::

## Absolute value

:::definizione{#valore-assoluto titolo="Absolute value"}
The **absolute value** of a real number $a$, written $|a|$, is the number itself if $a$ is positive or zero, and its opposite if $a$ is negative.
$$
|a| = \begin{cases} a & \text{if } a \geq 0\\ -a & \text{if } a < 0 \end{cases}
$$
When $a$ is negative, $-a$ is positive. For example, if $a = -7$, then $|-7| = -(-7) = 7$. On the real number line, $|a|$ is the distance from $a$ to zero. An absolute value is therefore nonnegative and equals zero only for $a = 0$.
:::

:::teorema{#distanza titolo="Distance between two points on a line"}
The distance between the points representing $a$ and $b$ is $|a - b|$, which also equals $|b - a|$. The distance between $-3$ and $5$ is
$$
|5 - (-3)| = |8| = 8.
$$
Subtract before taking the absolute value. The expression $|5 - (-3)|$ equals $8$, whereas $|5| - |-3|$ equals $2$.
:::

::grafico{assi=0 uguale=1 poligoni="-3,-0.07 5,-0.07 5,0.07 -3,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-3,0,pieno;5,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;0.1,0.45,distance 8" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="The line segment joining $-3$ and $5$ has length $|5 - (-3)| = 8$"}

:::teorema{#proprieta-valore-assoluto titolo="Properties of absolute value"}
For all real numbers $a$ and $b$, the following identities hold.
$$
|a \cdot b| = |a| \cdot |b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|} \quad (b \neq 0), \qquad |-a| = |a|.
$$
For a sum we have the inequality $|a + b| \leq |a| + |b|$. Equality holds when $a$ and $b$ have the same sign. For $a = 6$ and $b = -2$ we get $|a + b| = 4$, whereas $|a| + |b| = 8$.

To remove the absolute value bars from a variable expression, first determine the sign of the expression inside. If $x < 2$, the difference $x - 2$ is negative, so $|x - 2| = -(x - 2) = 2 - x$.
:::

## Powers

:::definizione{#potenze titolo="Power with a natural number exponent"}
For a real number $a$ and a natural number $n \geq 1$, the **power** $a^n$ is the product of $n$ factors, each equal to $a$. We call $a$ the **base** and $n$ the **exponent**.
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32.
$$
A power with a negative base is positive if the exponent is even and negative if the exponent is odd, since the product of two negative factors is positive. For example, $(-3)^2 = 9$ and $(-3)^3 = -27$. By contrast, $-3^2$ denotes the opposite of $3^2$, namely $-9$, because the exponent applies only to $3$.
:::

:::teorema{#proprieta-potenze titolo="Properties of powers"}
The following rules hold for nonzero bases $a$ and $b$ and natural exponents $m$ and $n$. In the quotient of powers with the same base, we assume that $m$ is greater than $n$.

| Operation | Rule | Example |
|---|---|---|
| Produced with the same base | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Quotient with the same base | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^6}{5^2} = 5^4$ |
| Power of a power | $\left(a^m\right)^n = a^{m \cdot n}$ | $\left(3^2\right)^4 = 3^8$ |
| Produced with the same exponent | $a^n \cdot b^n = (a \cdot b)^n$ | $2^3 \cdot 5^3 = 10^3$ |
| Quotient of powers with the same exponent | $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$ | $\dfrac{6^4}{3^4} = 2^4$ |

The first rule follows by counting factors. The product $2^3 \cdot 2^4$ consists of $3 + 4 = 7$ factors equal to $2$. The rules apply to products and quotients. There is no analogous rule for sums of powers, since $2^3 + 2^4 = 8 + 16 = 24$ differs from $2^7 = 128$.
:::

:::definizione{#esponente-zero-negativo titolo="Zero and negative exponents"}
For $a \neq 0$ and a natural number $n$, define
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}.
$$
These definitions preserve the quotient rule for all integer exponents. The laws of exponents now hold for positive, negative and zero exponents. Indeed, $\dfrac{a^3}{a^3}$ equals $1$, and the rule gives $a^{3-3} = a^0$. Similarly, $\dfrac{a^2}{a^5} = \dfrac{1}{a^3}$ and the rule gives $a^{2-5} = a^{-3}$.

A negative exponent therefore indicates a reciprocal, as in $2^{-3} = \dfrac{1}{8}$ and $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$.
:::

:::definizione{#notazione-scientifica titolo="Scientific notation"}
A positive number is in **scientific notation** when it has the form $a \cdot 10^k$ with $1 \leq a < 10$ and an integer $k$. The exponent $k$ indicates how many places to move the decimal point. It is positive for numbers greater than or equal to $10$ and negative for numbers less than $1$.
$$
4\,700\,000 = 4{,}7 \cdot 10^6, \qquad 0{,}00032 = 3{,}2 \cdot 10^{-4}.
$$
This notation is useful for calculations involving very large or very small numbers, such as items in a government budget. In products and quotients, work separately with the decimal factors and the powers of $10$.
$$
\frac{8{,}4 \cdot 10^9}{2 \cdot 10^4} = \frac{8{,}4}{2} \cdot 10^{9-4} = 4{,}2 \cdot 10^5.
$$
:::

:::teorema{#confronto-potenze titolo="Comparing powers"}
To compare two powers, rewrite them with the same base or the same exponent.

- For a common base greater than $1$, the power with the larger exponent is larger, as in $2^{10} < 2^{12}$. If the base is between $0$ and $1$, each additional factor reduces the product, so the order reverses. For example, $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$ is greater than $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$.
- For a common positive exponent and positive bases, the power with the larger base is larger, as in $7^5 < 8^5$.

To compare $4^{15}$ and $8^{9}$, use the common base $2$. We have $4^{15} = \left(2^2\right)^{15} = 2^{30}$ and $8^9 = \left(2^3\right)^9 = 2^{27}$, so $4^{15} > 8^9$. To compare $2^{15}$ and $3^{10}$, use the common exponent $5$. We have $2^{15} = \left(2^3\right)^5 = 8^5$ and $3^{10} = \left(3^2\right)^5 = 9^5$, so $2^{15} < 3^{10}$.
:::

## Roots and powers with rational exponents

:::definizione{#radice titolo="The nth root"}
Let $a \geq 0$ and let $n$ be a natural number greater than or equal to $2$. The **$n$-th root** of $a$, denoted by $\sqrt[n]{a}$, is the nonnegative number that, when raised to the power $n$, gives $a$. We call $a$ the **radicand** and $n$ the **index**. For $n = 2$ we omit the index and speak of the **square root**. For $n = 3$ we speak of the cube root.
$$
\sqrt{49} = 7 \ \text{ because } \ 7^2 = 49, \qquad \sqrt[3]{8} = 2 \ \text{ because } \ 2^3 = 8.
$$
Although $(-7)^2$ also equals $49$, the symbol $\sqrt{49}$ denotes only the positive value $7$.

The index determines which radicands have a real root.

- For an **even** index, the radicand must be nonnegative because an even power is never negative. The expression $\sqrt{-4}$ does not represent a real number.
- For an **odd** index, negative radicands also have real roots. For example, $\sqrt[3]{-27} = -3$ because $(-3)^3 = -27$.
:::

:::teorema{#radice-di-un-quadrato titolo="Root of a square"}
For every real number $a$ we have
$$
\sqrt{a^2} = |a|.
$$
By definition, the square root is nonnegative, so for $a = -5$ we obtain $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$. When variables are involved we can remove the absolute value once the sign is known. If $x \geq 0$, then $\sqrt{x^2} = x$. If $x < 0$, then $\sqrt{x^2} = -x$.
:::

:::teorema{#proprieta-radici titolo="Properties of roots"}
For $a \geq 0$ and $b \geq 0$ we have
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad (b > 0).
$$
The first rule lets us **take perfect square factors outside the radical**.
$$
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}.
$$
To add like radicals, add their coefficients, just as in $6x + 3x = 9x$. Thus $6\sqrt{2} + 3\sqrt{2} = 9\sqrt{2}$. If the radicands differ, first take any perfect square factors outside the radicals.
$$
\sqrt{12} + \sqrt{75} = \sqrt{4 \cdot 3} + \sqrt{25 \cdot 3} = 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}.
$$
:::

:::attenzione
In general, the square root of a sum differs from the sum of the square roots. For $a = 9$ and $b = 16$ we have $\sqrt{9 + 16} = \sqrt{25} = 5$, whereas $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::teorema{#razionalizzazione titolo="Rationalizing the denominator"}
To **rationalize** a fraction, write an equivalent fraction with no radicals in the denominator. Multiply the numerator and denominator by the same factor, chosen to make the new denominator rational.

If the denominator is $\sqrt{a}$, use the factor $\sqrt{a}$ because $\sqrt{a} \cdot \sqrt{a} = a$.
$$
\frac{6}{\sqrt{3}} = \frac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$
If the denominator is $\sqrt{a} - \sqrt{b}$, use the factor $\sqrt{a} + \sqrt{b}$. The product of a difference and the corresponding sum is a difference of squares, so $\left(\sqrt{a} - \sqrt{b}\right)\left(\sqrt{a} + \sqrt{b}\right) = a - b$. For a denominator of $\sqrt{a} + \sqrt{b}$, use $\sqrt{a} - \sqrt{b}$.
$$
\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{\left(\sqrt{7} - \sqrt{3}\right)\left(\sqrt{7} + \sqrt{3}\right)} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{7 - 3} = \sqrt{7} + \sqrt{3}.
$$
:::

:::definizione{#esponente-razionale titolo="Power with a rational exponent"}
For $a > 0$ and a fraction $\dfrac{m}{n}$ with $n \geq 2$, we define
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.
$$
The denominator of the exponent gives the index of the root, and the numerator gives the power. In particular, $a^{\frac{1}{2}} = \sqrt{a}$. This definition extends the laws of exponents to rational exponents. For example, $a^{\frac{1}{2}} \cdot a^{\frac{1}{2}} = a^{\frac{1}{2} + \frac{1}{2}} = a$, in agreement with $\sqrt{a} \cdot \sqrt{a} = a$.

Taking the root before raising the result to a power keeps the intermediate numbers small.
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad 25^{-\frac{3}{2}} = \frac{1}{25^{\frac{3}{2}}} = \frac{1}{\left(\sqrt{25}\right)^3} = \frac{1}{125}.
$$
:::

:::esempio{titolo="Comparing radicals"}
Positive numbers have the same order as their squares. To compare $3\sqrt{2}$ and $2\sqrt{5}$, compute their squares, $\left(3\sqrt{2}\right)^2 = 9 \cdot 2 = 18$ and $\left(2\sqrt{5}\right)^2 = 4 \cdot 5 = 20$. Since $18 < 20$, we have $3\sqrt{2} < 2\sqrt{5}$.
:::

## Quick methods for multiple-choice questions

:::osservazione
The mathematics section of the TOLC-E gives you $13$ questions in $30$ minutes, just over two minutes per question on average. Each question has five options and only one correct answer. A correct answer earns $1$ point, an unanswered question earns $0$ points and an incorrect answer costs $0{,}25$ points.
:::

:::esempio{titolo="Estimating the order of magnitude"}
Rounding the numbers gives an estimate. When the options are far apart, the estimate can identify the answer. For instance, $19\%$ of $412$ is close to $20\%$ of $400$, or $80$. Of the options $7{,}83$, $78{,}28$, $216{,}8$ and $782{,}8$, only $78{,}28$ is close to this estimate.
:::

:::esempio{titolo="Checking answers by substitution"}
When a question asks for a number satisfying a condition, try each option directly. For the question “$24\%$ of what number equals $60$?”, check the answer $250$ by calculating $0{,}24 \cdot 250 = 60$.
:::

:::esempio{titolo="Checking the sign"}
The sign of a result can rule out some answers before you calculate. An absolute value and a square root are both nonnegative, so a negative answer is impossible for either. A negative base raised to an odd exponent gives a negative result, so for $(-2)^7$ we can rule out positive answers.
:::

:::esempio{titolo="Percentage changes starting from 100"}
When a question on successive percentage changes gives no initial value, the overall percentage change is independent of that value. Starting with $100$ makes the final value easy to interpret. After an increase of $50\%$ and a decrease of $50\%$ we get $100 \cdot 1{,}5 \cdot 0{,}5 = 75$, so the overall change is a decrease of $25\%$.
:::
