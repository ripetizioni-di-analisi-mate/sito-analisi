---
titolo: "Polynomials and algebraic expressions"
sommario: "Algebraic expressions, rearranging formulas, monomials, polynomials, special products, factorisation, polynomial division using Ruffini’s rule and algebraic fractions."
---

## Algebraic expressions and rearranging formulas

:::definizione{#espressioni-letterali titolo="Algebraic expression and numerical value"}
An **algebraic expression** combines numbers and letters using arithmetic operations. Each letter represents an unspecified number and is called a **variable**. If a ticket costs $12$ euros and the booking fee is $3$ euros, the total cost of $n$ tickets is $12n + 3$ euros. We omit the multiplication sign between a number and a letter, so $12n$ means $12 \cdot n$.

To find the **numerical value** of an expression, replace each letter with its assigned value and carry out the operations. For $n = 5$, the cost is $12 \cdot 5 + 3 = 63$ euros. Put negative numbers in parentheses when substituting. For $x = -3$ the expression $x^2 - 2x$ has the value
$$
(-3)^2 - 2 \cdot (-3) = 9 + 6 = 15.
$$
:::

:::esempio{titolo="From words to an algebraic expression"}
Some questions ask you to translate a relationship described in words into an expression. The word order determines the order of the operations.

| Phrase | Expression |
|---|---|
| double $a$ increased by $3$ | $2a + 3$ |
| twice the sum of $a$ and $3$ | $2(a + 3)$ |
| the square of the difference between $a$ and $b$ | $(a - b)^2$ |
| the difference between the squares of $a$ and $b$ | $a^2 - b^2$ |
| the $p$ discounted price of $20\%$ | $0{,}80\,p$ |
| half of the integer following $n$ | $\dfrac{n + 1}{2}$ |

For $a = 5$ and $b = 2$ the third expression is $(5 - 2)^2 = 9$, while the fourth is $25 - 4 = 21$.
:::

:::teorema{#formule-inverse titolo="Rearranging formulas"}
A **formula** is an equality relating several quantities. The expressions to the left and right of the equals sign are its two **sides**. To rearrange a formula for a given variable, isolate that variable on one side. Adding or subtracting the same quantity on both sides preserves equality. Multiplying or dividing both sides by the same nonzero quantity also preserves equality.

Under simple interest, a principal of $C$ invested for $t$ years at an annual rate of $i$ grows to a **final amount** $M$ given by $M = C(1 + i\,t)$. To solve for $t$, assuming $C$ and $i$ are nonzero, divide both sides by $C$, subtract $1$ and divide by $i$.
$$
\begin{aligned}
\frac{M}{C} &= 1 + i\,t\\[6pt]
\frac{M}{C} - 1 &= i\,t\\[6pt]
t &= \frac{1}{i}\left(\frac{M}{C} - 1\right) = \frac{M - C}{C\,i}.
\end{aligned}
$$
With $C = 2\,000$ euros, $i = 0{,}05$ and $M = 2\,300$ euros, the result is $t = \dfrac{300}{2\,000 \cdot 0{,}05} = \dfrac{300}{100} = 3$ years. These two rules are the principles of equivalence used to solve equations, as discussed in the chapter on equations.
:::

## Monomials

:::definizione{#monomi titolo="Monomial"}
A **monomial** is a product of a number and variables raised to nonnegative integer powers, such as $-5a^2b$. The number is the **coefficient** and the variables with their exponents form the **variable part**. An unwritten coefficient equals $1$, so $x^3$ has coefficient $1$ and $-x^3$ has coefficient $-1$.

The **degree** of a monomial is the sum of the exponents of its variables. The monomial $-5a^2b$ has degree $2 + 1 = 3$ because the exponent of $b$ is $1$. A nonzero constant is a monomial of degree $0$.

Two monomials are **like terms** if their variable parts are identical. The monomials $3a^2b$ and $-7a^2b$ are like terms, whereas $3a^2b$ and $3ab^2$ have different variable parts.
:::

:::teorema{#operazioni-monomi titolo="Operations with monomials"}
- **Addition.** Add the coefficients of like terms and keep the variable part unchanged. Unlike terms cannot be combined into a single monomial.
- **Multiplication.** Multiply the coefficients and add the exponents of each variable.
- **Division.** Divide the coefficients and subtract the exponents of each variable.
- **Powers.** Raise the coefficient to the given power and multiply each exponent by the outer exponent.

$$
\begin{aligned}
3a^2b - 7a^2b &= -4a^2b\\[6pt]
\left(-2x^3y\right) \cdot \left(5xy^2\right) &= -10x^4y^3\\[6pt]
12a^5b^2 \div \left(4a^2b\right) &= 3a^3b\\[6pt]
\left(-2a^3b\right)^3 &= -8a^9b^3
\end{aligned}
$$
Adding like terms amounts to counting. Taking $3$ copies of $a^2b$ and subtracting $7$ copies of $a^2b$ leaves $-4$ copies of $a^2b$. The other three rules follow from applying the laws of exponents to each variable, as explained in the chapter on numbers, percentages, powers and roots. In division, each variable in the divisor must be nonzero.
:::

## Polynomials

:::definizione{#polinomi titolo="Polynomial"}
A **polynomial** is a sum of monomials called **terms**. A polynomial with two terms is a **binomial** and one with three is a **trinomial**. Combining like terms gives the polynomial in **simplified form**. For example, $3x^2 + 5x - x^2 + 2$ simplifies to $2x^2 + 5x + 2$.

:::

:::definizione{#grado-di-un-polinomio titolo="Degree, leading coefficient and constant term"}
The **degree** of a simplified polynomial is the highest degree among its terms. A polynomial in one variable $x$ is usually written in descending order of powers.
$$
P(x) = 4x^3 - 2x^2 + 7x - 5.
$$
We read $P(x)$ as “$P$ of $x$”. This polynomial has degree $3$. The coefficient of the highest-degree term, here $4$, is the **leading coefficient**. The term without a variable, here $-5$, is the **constant term**. The value of the polynomial at $x = 2$ is denoted by $P(2)$ and equals $4 \cdot 8 - 2 \cdot 4 + 7 \cdot 2 - 5 = 33$.
:::

:::teorema{#operazioni-polinomi titolo="Sum and product of polynomials"}
To find the **sum** of two polynomials, combine like terms. For a **difference**, the minus sign before the second polynomial reverses the sign of each of its terms.
$$
\begin{aligned}
\left(3x^2 - 2x + 1\right) - \left(x^2 - 5x + 4\right) &= 3x^2 - 2x + 1 - x^2 + 5x - 4\\[6pt]
&= 2x^2 + 3x - 3.
\end{aligned}
$$
To find the **product** of two polynomials, multiply every term of the first polynomial by every term of the second, then add the results. This repeatedly applies the distributive law $a(b + c) = ab + ac$.
$$
\begin{aligned}
(x + 3)(x + 2) &= x \cdot x + x \cdot 2 + 3 \cdot x + 3 \cdot 2\\[6pt]
&= x^2 + 5x + 6
\end{aligned}
$$
The degree of the product of two nonzero polynomials equals the sum of their degrees because the leading term of the product is the product of the leading terms. The product $\left(2x^3 - 1\right)\left(x^2 + 4\right)$ has degree $3 + 2 = 5$ and leading term $2x^3 \cdot x^2 = 2x^5$.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,2 7,2" etichette="1.8,3.9,x²;5.3,3.9,3x;1.8,0.9,2x;5.4,0.9,6;1.9,6.3,x;5.4,6.3,3;-0.5,3.9,x;-0.5,0.9,2" xmin=-1.2 xmax=8 ymin=-0.6 ymax=7 titolo="A rectangle with sides $x + 3$ and $x + 2$ consists of four rectangles with areas $x^2$, $3x$, $2x$ and $6$. Its total area is $x^2 + 5x + 6$"}

:::teorema{#principio-di-identita titolo="Polynomial identity principle"}
An equality between two expressions that holds for every value of the variables is an **identity**. Two polynomials in the same variable, each in standard form, agree for every value of that variable precisely when the coefficients of corresponding powers are equal.

This principle lets us determine unknown coefficients. Suppose the equality
$$
(a - 1)x^2 + 3x + b = 2x^2 + 3x - 4
$$
holds for every $x$. The coefficients of $x^2$ must agree, as must the constant terms, so $a - 1 = 2$ and $b = -4$. Hence $a = 3$ and $b = -4$.
:::

## Special products

:::teorema{#prodotti-notevoli titolo="Special products"}
Special products are common polynomial products that can be expanded without multiplying term by term. The letters $a$, $b$ and $c$ can stand for any numbers or expressions.

| Name | Formula |
|---|---|
| Square of a sum | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Square of a difference | $(a - b)^2 = a^2 - 2ab + b^2$ |
| Sum by difference | $(a + b)(a - b) = a^2 - b^2$ |
| Cube of a sum | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ |
| Cube of a difference | $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ |
| Square of a trinomial | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ |

To derive each identity, expand the product. For the square of a sum we get $(a + b)(a + b) = a^2 + ab + ba + b^2$. The terms $ab$ and $ba$ are equal, so their sum is $2ab$, **twice the product** of the terms. In the product of a sum and a difference, the terms $-ab$ and $+ba$ cancel, leaving the two squares.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6;4,0 6,0 6,2 4,2" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,2 6,2" etichette="1.8,3.9,a²;4.8,3.9,ab;1.8,0.9,ab;4.8,0.9,b²;1.9,6.3,a;4.9,6.3,b;-0.5,3.9,a;-0.5,0.9,b" xmin=-1.2 xmax=7 ymin=-0.6 ymax=7 titolo="A square of side $a + b$ consists of squares of areas $a^2$ and $b^2$ and two rectangles of area $ab$ each. Its total area is $a^2 + 2ab + b^2$"}

:::esempio{titolo="Applying special product identities"}
In the formulas, $a$ and $b$ stand for the two terms of the binomial, each including its coefficient.
$$
\begin{aligned}
(3x - 2)^2 &= (3x)^2 - 2 \cdot 3x \cdot 2 + 2^2 = 9x^2 - 12x + 4\\[6pt]
(2x + 5y)(2x - 5y) &= (2x)^2 - (5y)^2 = 4x^2 - 25y^2\\[6pt]
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8\\[6pt]
(x - y + 3)^2 &= x^2 + y^2 + 9 - 2xy + 6x - 6y
\end{aligned}
$$
In the last expansion, the three cross terms are $2 \cdot x \cdot (-y) = -2xy$, $2 \cdot x \cdot 3 = 6x$ and $2 \cdot (-y) \cdot 3 = -6y$.

These identities also shorten numerical calculations. The product $47 \cdot 53$ is $(50 - 3)(50 + 3) = 2\,500 - 9 = 2\,491$, and $31^2 = (30 + 1)^2 = 900 + 60 + 1 = 961$.
:::

:::attenzione
The square of a sum differs from the sum of the squares because the expansion includes twice the product of the terms. For $a = 3$ and $b = 4$ we get $(3 + 4)^2 = 49$, whereas $3^2 + 4^2 = 25$. The difference between the two results is twice the product, $2 \cdot 3 \cdot 4 = 24$.
:::

## Factorisation

:::definizione{#scomposizione titolo="Factorization"}
To **factor** a polynomial is to write it as a product of polynomials of lower degree. This reverses multiplication. From $(x + 3)(x + 2) = x^2 + 5x + 6$ we see that $x^2 + 5x + 6$ factors as $(x + 3)(x + 2)$. A polynomial that cannot be expressed as a product of lower-degree polynomials is **irreducible**. All linear polynomials, such as $x - 4$, are irreducible.

Factoring lets us simplify algebraic fractions and find the greatest common divisor and least common multiple of polynomials. It also helps solve equations of degree greater than one, as discussed in the chapter on equations.
:::

:::teorema{#raccoglimento titolo="Common factors and factoring by grouping"}
To **factor out the greatest common factor**, write the polynomial as the product of a factor common to all terms and the remaining polynomial. Take the greatest common divisor of the coefficients and multiply it by every variable present in all terms, each raised to its lowest exponent.
$$
6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y).
$$
We divided each term by $3x^2y$, using $6x^3y \div 3x^2y = 2x$ and $9x^2y^2 \div 3x^2y = 3y$. Expanding the product on the right gives the original polynomial.

Use **factoring by grouping** when no nontrivial factor is common to all terms. Factor each group so that the same polynomial appears in every group, then factor out that polynomial.
$$
\begin{aligned}
ax + ay + 3x + 3y &= a(x + y) + 3(x + y)\\[6pt]
&= (x + y)(a + 3).
\end{aligned}
$$
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Factoring using special products"}
Reading the special product identities from right to left lets us factor polynomials that match their expanded forms.

| Polynomial | Decomposition |
|---|---|
| Difference in squares | $a^2 - b^2 = (a + b)(a - b)$ |
| Square of a sum | $a^2 + 2ab + b^2 = (a + b)^2$ |
| Square of a difference | $a^2 - 2ab + b^2 = (a - b)^2$ |
| Sum of cubes | $a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right)$ |
| Difference in cubes | $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$ |

$$
\begin{aligned}
9x^2 - 16 &= (3x)^2 - 4^2 = (3x + 4)(3x - 4)\\[6pt]
x^2 - 10x + 25 &= x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2\\[6pt]
x^3 - 8 &= x^3 - 2^3 = (x - 2)\left(x^2 + 2x + 4\right)
\end{aligned}
$$
A trinomial is a perfect square when two terms are squares and the third is twice the product of their signed square roots. In $x^2 - 10x + 25$ the squares are $x^2$ and $5^2$, and $10x = 2 \cdot x \cdot 5$. Verify the cube identities by expanding each product. In $(a + b)\left(a^2 - ab + b^2\right)$ the terms $-a^2b$ and $+a^2b$ cancel, as do $ab^2$ and $-ab^2$, leaving $a^3$ and $b^3$.

If all terms have a common factor, factor it out first, as in $2x^3 - 18x = 2x\left(x^2 - 9\right) = 2x(x + 3)(x - 3)$.
:::

:::attenzione
The sum of two squares cannot be factored using these identities. The polynomial $x^2 + 9$ differs from $(x + 3)^2 = x^2 + 6x + 9$ and $(x + 3)(x - 3) = x^2 - 9$. For $x = 1$ the three polynomials take the values $10$, $16$ and $-8$. Moreover, $x^2 + 9$ is not a product of two linear polynomials with real coefficients. Such a product vanishes for some $x$, whereas $x^2 + 9$ is at least $9$ for every real $x$.
:::

:::teorema{#trinomio-di-secondo-grado titolo="Quadratic trinomial"}
The product $(x + m)(x + n)$ equals $x^2 + (m + n)x + mn$. Thus the trinomial $x^2 + sx + p$ factors as $(x + m)(x + n)$ if we can find two numbers $m$ and $n$ whose sum is $s$ and whose product is $p$.
$$
\begin{cases}
m + n = s\\
m \cdot n = p
\end{cases}
$$
For $x^2 - x - 12$ we need two numbers with sum $-1$ and product $-12$. Since their product is negative, the numbers have opposite signs. Among the pairs with product $-12$, the pair with sum $-1$ consists of $3$ and $-4$, so
$$
x^2 - x - 12 = (x + 3)(x - 4).
$$
If the coefficient of $x^2$ is a number $a$ other than $1$, look for two numbers whose sum equals the coefficient of $x$ and whose product equals $a$ times the constant term. Use these numbers to split the term in $x$, then factor by grouping. For $2x^2 + 7x + 3$ the sum is $7$ and the product is $2 \cdot 3 = 6$, so the two numbers are $1$ and $6$.
$$
\begin{aligned}
2x^2 + 7x + 3 &= 2x^2 + x + 6x + 3\\[6pt]
&= x(2x + 1) + 3(2x + 1)\\[6pt]
&= (2x + 1)(x + 3).
\end{aligned}
$$
The chapter on equations explains how to factor a trinomial using the quadratic formula.
:::

## Polynomial division and Ruffini’s rule

:::teorema{#divisione-con-resto titolo="Division with remainder"}
Dividing $17$ by $5$ gives a **quotient** of $3$ and a **remainder** of $2$, because $17 = 5 \cdot 3 + 2$ and the remainder is smaller than the **divisor**. A similar result holds for polynomials in one variable. Given a polynomial $A(x)$, the **dividend**, and a nonzero polynomial $B(x)$, the **divisor**, there is a unique quotient $Q(x)$ and a unique remainder $R(x)$ such that
$$
A(x) = B(x) \cdot Q(x) + R(x),
$$
where the remainder is either the zero polynomial or a polynomial of degree less than that of $B(x)$. When the remainder is zero, $A(x)$ is **divisible** by $B(x)$. If the degree of $A(x)$ is at least that of $B(x)$, the degree of the quotient equals the difference between the two degrees.

To divide $A(x) = 2x^3 - 3x^2 + 4x - 5$ by $B(x) = x^2 - x + 1$, divide the leading term of the dividend by the leading term of the divisor, multiply the result by the divisor and subtract this product from the dividend. Repeat with the resulting polynomial until the remainder is zero or its degree is less than that of the divisor.
$$
\begin{aligned}
2x^3 \div x^2 &= 2x\\[6pt]
A(x) - 2x \cdot B(x) &= -x^2 + 2x - 5\\[6pt]
-x^2 \div x^2 &= -1\\[6pt]
\left(-x^2 + 2x - 5\right) - (-1) \cdot B(x) &= x - 4
\end{aligned}
$$
The quotient is $Q(x) = 2x - 1$ and the remainder is $R(x) = x - 4$.
:::

:::teorema{#regola-di-ruffini titolo="Ruffini’s rule"}
**Ruffini’s rule** uses only the coefficients to divide a polynomial by a binomial of the form $x - a$. To divide $x^3 - 4x^2 + x + 8$ by $x - 2$, write the coefficients $1$, $-4$, $1$ and $8$ of the dividend in a row and put $a = 2$ at the left of the second row.
$$
\begin{array}{c|ccc|c}
 & 1 & -4 & 1 & 8\\
2 & & 2 & -4 & -6\\
\hline
 & 1 & -2 & -3 & 2
\end{array}
$$
Bring the first coefficient down to the third row. Multiply each entry in the third row by $2$ and write the result in the second row of the next column. Add the two entries in that column and write their sum in the third row. The first three entries of the third row give the coefficients of the quotient, whose degree is one less than that of the dividend. The final entry is the remainder.
$$
x^3 - 4x^2 + x + 8 = (x - 2)\left(x^2 - 2x - 3\right) + 2.
$$
If a power of $x$ is missing from the dividend, insert the coefficient $0$ in its place. When dividing by $x + 3$, put $a = -3$ on the left because $x + 3 = x - (-3)$.
:::

::::teorema{#teorema-del-resto titolo="Remainder theorem and divisibility by x − a"}
The remainder when dividing a polynomial $P(x)$ by $x - a$ is $P(a)$, the value of the polynomial at $x = a$. Consequently, $P(x)$ is divisible by $x - a$ precisely when $P(a) = 0$. A number $a$ for which $P(a) = 0$ is a **zero** of the polynomial.

For $P(x) = x^3 - 4x^2 + x + 8$ we obtain $P(2) = 8 - 16 + 2 + 8 = 2$, the same remainder as with Ruffini’s rule. The theorem gives the remainder without performing the division. The remainder when dividing $x^4 - 3x + 1$ by $x + 1$ is the value at $x = -1$, namely $1 + 3 + 1 = 5$.

:::dimostrazione
The divisor $x - a$ has degree $1$, so the remainder is a constant $r$ and we have $P(x) = (x - a) \cdot Q(x) + r$. Substituting $x = a$ makes the product $(a - a) \cdot Q(a)$ zero, so $P(a) = r$.
:::
::::

:::esempio{titolo="Factoring with Ruffini’s rule"}
To factor a polynomial of degree $3$ or higher, find a zero $a$ and divide by $x - a$. If the polynomial has integer coefficients, any integer zero must divide the constant term. Indeed, if $a$ is an integer zero, the constant term is the negative of the sum of the other terms, all multiples of $a$. For $P(x) = x^3 - 2x^2 - 5x + 6$ we therefore test the positive and negative divisors of $6$. Since $P(1) = 1 - 2 - 5 + 6 = 0$, the polynomial is divisible by $x - 1$.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6\\
1 & & 1 & -1 & -6\\
\hline
 & 1 & -1 & -6 & 0
\end{array}
$$
The quotient is $x^2 - x - 6$. Factor this trinomial using the numbers $2$ and $-3$, whose sum is $-1$ and whose product is $-6$.
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)\left(x^2 - x - 6\right) = (x - 1)(x + 2)(x - 3).
$$
The zeros of the polynomial are $1$, $-2$ and $3$, one from each factor. In the Cartesian plane the curve $y = P(x)$ meets the $x$-axis at the points with these values of $x$.
:::

::grafico{f="x^3-2*x^2-5*x+6" xmin=-3.2 xmax=4.2 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" etichette="-2.95,1,x = −2;1.15,1,x = 1;2.2,1,x = 3" titolo="The curve $y = x^3 - 2x^2 - 5x + 6$ meets the $x$-axis at $x = -2$, $x = 1$ and $x = 3$, the zeros of the polynomial"}

## GCD and LCM of polynomials

:::definizione{#mcd-e-mcm-polinomi titolo="GCD and LCM of polynomials"}
To find the greatest common divisor ($\mathrm{GCD}$) and least common multiple ($\mathrm{LCM}$) of two or more polynomials, factor each polynomial into irreducible factors and proceed as for natural numbers.

- The $\mathrm{GCD}$ is the product of the common factors, each raised to its lowest exponent.
- The $\mathrm{LCM}$ is the product of all distinct factors, each raised to its highest exponent.

For $x^2 - 4$ and $x^2 - 4x + 4$ the factorizations are
$$
x^2 - 4 = (x + 2)(x - 2), \qquad x^2 - 4x + 4 = (x - 2)^2.
$$
The only common factor is $x - 2$, which has exponents $1$ and $2$ respectively, so
$$
\mathrm{GCD} = x - 2, \qquad \mathrm{LCM} = (x + 2)(x - 2)^2.
$$
For monomials apply the rule to the coefficients and each variable. For $6a^2b$ and $4ab^3$ we obtain $\mathrm{GCD} = 2ab$ and $\mathrm{LCM} = 12a^2b^3$. To simplify an algebraic fraction, divide its numerator and denominator by their $\mathrm{GCD}$. The $\mathrm{LCM}$ of the denominators gives the common denominator for adding algebraic fractions.
:::

## Algebraic fractions

:::definizione{#frazioni-algebriche titolo="Algebraic fractions and domain restrictions"}
An **algebraic fraction** is a quotient of two polynomials, such as $\dfrac{x + 1}{x - 3}$. An expression formed from algebraic fractions is also called a rational expression. Division by zero is undefined, so the variables may take only values that leave the denominator nonzero. The **domain restrictions** specify these values.

The expression $\dfrac{x + 1}{x - 3}$ is defined for $x \neq 3$. For the fraction $\dfrac{5}{x^2 - 4}$, factor the denominator to get $x^2 - 4 = (x + 2)(x - 2)$. A product is zero precisely when at least one of its factors is zero, so the domain restrictions are
$$
\begin{cases}
x \neq -2\\
x \neq 2
\end{cases}
$$
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Simplifying an algebraic fraction"}
Simplify an algebraic fraction by dividing the numerator and denominator by a common factor, as with $\dfrac{6}{8} = \dfrac{3}{4}$. Factor the numerator and denominator, then cancel common factors.
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}.
$$
The original denominator gives the restrictions $x \neq 0$ and $x \neq -3$. The equality holds for all values of $x$ that satisfy them. At $x = -3$ the original fraction is undefined even though the simplified expression has a value.
:::

:::attenzione
We may cancel only factors shared by the entire numerator and denominator. We cannot cancel individual terms in a sum. In $\dfrac{x + 6}{x + 2}$ the variable $x$ is a term of a sum and the fraction is already in lowest terms. For $x = 2$ the fraction equals $\dfrac{8}{4} = 2$, whereas cancelling $x$ would give $\dfrac{6}{2} = 3$.
:::

:::teorema{#operazioni-frazioni-algebriche titolo="Operations with algebraic fractions"}
The rules are the same as for numerical fractions.

- **Addition and subtraction.** Use a common denominator, the $\mathrm{LCM}$ of the denominators, and add or subtract the numerators.
- **Multiplication.** Multiply the numerators together and the denominators together. Cancel factors shared by a numerator and a denominator.
- **Division.** Multiply the first fraction by the reciprocal of the second, obtained by swapping its numerator and denominator. The domain restrictions must also exclude values that make the numerator of the second fraction zero.

$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2(x - 1)}{(x - 1)(x + 1)} = \frac{3x - 1}{x^2 - 1}\\[6pt]
\frac{x^2 - 1}{x} \cdot \frac{3x}{x + 1} &= \frac{(x + 1)(x - 1) \cdot 3x}{x \cdot (x + 1)} = 3(x - 1)\\[6pt]
\frac{x}{x - 2} \div \frac{x^2}{x^2 - 4} &= \frac{x}{x - 2} \cdot \frac{(x + 2)(x - 2)}{x^2} = \frac{x + 2}{x}
\end{aligned}
$$
In the sum, multiply each numerator by the factor needed to bring its denominator to the common denominator $(x - 1)(x + 1)$. In the quotient, the domain restrictions are $x \neq 2$, $x \neq -2$ and $x \neq 0$.
:::

:::esempio{titolo="Average cost of production"}
If producing $x$ units costs $4x + 500$ euros, the average cost per unit is the total cost divided by the number of units, with $x > 0$.
$$
\frac{4x + 500}{x} = \frac{4x}{x} + \frac{500}{x} = 4 + \frac{500}{x}.
$$
Split a fraction with a single term in the denominator into a sum of fractions, one for each term in the numerator. For $x = 100$ units, the average cost is $4 + 5 = 9$ euros.
:::

## Quick methods for multiple-choice questions

:::esempio{titolo="Testing an identity by substitution"}
Expressions that agree for all values of the variables also agree at any chosen number. When the five options are expansions or factorizations, substitute a number to eliminate any option whose value differs from the original expression. At $x = 1$ the polynomial $x^2 - x - 12$ equals $-12$. The option $(x - 3)(x + 4)$ equals $(-2) \cdot 5 = -10$ and is therefore incorrect, whereas $(x + 3)(x - 4)$ equals $4 \cdot (-3) = -12$.

Two distinct expressions can agree at a particular number. Check any remaining candidate with a second value or by working through the algebra.
:::

:::esempio{titolo="Leading and constant terms of a product"}
In a product of polynomials the leading term is the product of the leading terms, and the constant term is the product of the constant terms. The expansion of $(2x - 3)(x + 5)(x - 1)$ has leading term $2x \cdot x \cdot x = 2x^3$ and constant term $(-3) \cdot 5 \cdot (-1) = 15$. Any answer with constant term $-15$ is therefore incorrect.
:::

:::esempio{titolo="Sum of coefficients"}
The value $P(1)$ equals the sum of the coefficients because every power of $1$ equals $1$. For the polynomial $x^3 + 2x^2 - 7x + 4$ the coefficients add up to $1 + 2 - 7 + 4 = 0$. Thus $P(1) = 0$ and the polynomial is divisible by $x - 1$.
:::

:::esempio{titolo="Finding the remainder and testing divisibility without long division"}
If the divisor is $x - a$ and we need only the remainder, use the remainder theorem and substitute directly. This also lets us find an unknown coefficient. The polynomial $x^3 + kx - 6$ is divisible by $x - 2$ when its value at $x = 2$ is zero, that is, when $8 + 2k - 6 = 0$. This equation holds for $k = -1$.
:::

:::esempio{titolo="Domain restrictions and simplification"}
Determine the domain restrictions of an algebraic fraction before simplifying it. The fraction $\dfrac{x - 2}{x^2 - 2x}$ has denominator $x(x - 2)$, so it is defined for $x \neq 0$ and $x \neq 2$. After simplification it becomes $\dfrac{1}{x}$, where the restriction $x \neq 2$ is no longer visible.
:::
