export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(livello,f)=>[[2,7],[3,4],[4,9],[5,3],[6,5],[7,2]].forEach(([a,b],i)=>es(livello,...f(a,b,i)));
  const segno=n=>n>0?'+'+n:String(n);
  // Coefficienti dal termine noto al termine di grado massimo.
  function P(...v){
    return v.map((n,k)=>{
      if(!n)return '';
      const coeff=k && Math.abs(n)===1?'':Math.abs(n);
      return (n<0?'-':'+')+coeff+(k===0?'':k===1?'x':T`x^{${k}}`);
    }).reverse().join('').replace(/^\+/,'')||'0';
  }
  const scomp='Scomporre in fattori a coefficienti reali.|Factor over the real numbers.|Factorizar sobre los números reales.';
  const sviluppa='Sviluppare e ridurre i termini simili.|Expand and collect like terms.|Desarrollar y reducir los términos semejantes.';
  const div=T`Trovare il quoziente $Q$ e il resto $R$ della divisione di $A$ per $B$.|Find the quotient $Q$ and remainder $R$ when $A$ is divided by $B$.|Hallar el cociente $Q$ y el resto $R$ de la división de $A$ entre $B$.`;
  const righe=(r,s)=>T`\begin{gathered}${r}\\ ${s}\end{gathered}`;
  const dividi=(a,b,q,r)=>[righe('A='+a,'B='+b),T`Q=${q},\quad R=${r}`];

  parte('grado','Grado e identità|Degree and identities|Grado e identidades',['polinomi','principio-di-identita']);
  const gr=T`Trovare il grado $n$ e il coefficiente direttore $c$ di $P$.|Find the degree $n$ and leading coefficient $c$ of $P$.|Hallar el grado $n$ y el coeficiente principal $c$ de $P$.`;
  guida(gr,[T`P=(x^2-3)^2-x^4+2x`,T`P=x^4-6x^2+9-x^4+2x`,T`P=-6x^2+2x+9`,T`n=2,\qquad c=-6`],
    T`Il termine di grado quattro del quadrato si cancella con $-x^4$. La potenza massima che resta ha esponente $2$, quindi il suo coefficiente $-6$ è il coefficiente direttore.|The term of degree four in the square cancels with $-x^4$. The highest remaining exponent is $2$, so its coefficient $-6$ is the leading coefficient.|El término de grado cuatro del cuadrado se cancela con $-x^4$. El mayor exponente que queda es $2$, por lo que su coeficiente $-6$ es el coeficiente principal.`);
  const id=T`Trovare $h,k$ affinché l’identità valga per ogni $x$ reale.|Find $h,k$ so that the identity holds for all real $x$.|Hallar $h,k$ para que la identidad se cumpla para todo $x$ real.`;
  guida(id,[T`(x+2)(x+h)+k=x^2-3x+1`,T`x^2+(h+2)x+2h+k=x^2-3x+1`,T`h+2=-3\implies h=-5`,T`2h+k=1\implies k=11`],
    T`Il principio di identità impone l’uguaglianza dei coefficienti di ogni grado. Il confronto dei termini lineari determina $h$. Sostituendo tale valore nell’uguaglianza dei termini noti si trova $k$.|The polynomial identity principle requires equal coefficients at each degree. Comparing the linear terms determines $h$. Substituting this value into the equation for the constant terms gives $k$.|El principio de identidad exige que coincidan los coeficientes de cada grado. Al comparar los términos lineales se determina $h$. Al sustituir este valor en la igualdad de los términos independientes se obtiene $k$.`);
  gruppo(gr);
  sei(1,(a,b)=>[T`P=(${a}x^{${b}}-1)(3-${b}x^2)`,T`n=${b+2},\quad c=-${a*b}`]);
  gruppo('Calcolare il valore del polinomio nel punto indicato.|Evaluate the polynomial at the given point.|Evaluar el polinomio en el punto indicado.');
  sei(1,(a,b)=>[T`P=x^3-${b}x+1,\quad x=-${a}`,String(-(a**3)+b*a+1)]);
  gruppo(gr);
  sei(2,(a,b)=>[T`P=(x^{${a}}+${b})^2-x^{${2*a}}-x`,T`n=${a},\quad c=${2*b}`]);
  gruppo(id);
  sei(3,(a,b)=>[T`(x-${b})(x+h)+k=${P(a*b,a,1)}`,T`h=${a+b},\quad k=${b*(2*a+b)}`]);

  parte('potenze-di-binomi','Quadrati e cubi di binomi|Squares and cubes of binomials|Cuadrados y cubos de binomios',['prodotti-notevoli']);
  guida(sviluppa,[T`(4x+5)^2`,T`=(4x)^2+2\cdot4x\cdot5+5^2`,T`=16x^2+40x+25`],
    T`I quadrati delle due basi danno il primo e l’ultimo termine. Nel prodotto dei binomi il termine $4x\cdot5$ compare due volte, quindi il coefficiente lineare è $40$.|The squares of the two terms give the first and last terms of the expansion. The product $4x\cdot5$ occurs twice, so the linear coefficient is $40$.|Los cuadrados de las dos bases dan el primer y el último término. En el producto de los binomios el término $4x\cdot5$ aparece dos veces, por lo que el coeficiente lineal es $40$.`);
  guida(scomp,[T`8x^3-36x^2+54x-27`,T`8x^3=(2x)^3,\quad 27=3^3`,T`-3(2x)^2\cdot3=-36x^2`,T`3(2x)\cdot3^2=54x`,T`(2x-3)^3`],
    T`I termini estremi suggeriscono il cubo della differenza fra $2x$ e $3$. Entrambi i termini misti coincidono con quelli dati, quindi la scomposizione è verificata.|The first and last terms suggest the cube of the difference between $2x$ and $3$. Both mixed terms agree with the given coefficients, which verifies the factorization.|Los términos extremos sugieren el cubo de la diferencia entre $2x$ y $3$. Ambos términos mixtos coinciden con los dados, lo que verifica la factorización.`);
  gruppo(sviluppa);
  sei(1,(a,b)=>[T`(${a}x-${b})^2`,P(b*b,-2*a*b,a*a)]);
  gruppo('Riconoscere il quadrato di un binomio.|Write each expression as the square of a binomial.|Escribir cada expresión como el cuadrado de un binomio.');
  sei(2,(a,b)=>[P(a*a,2*a*b,b*b),T`(${b}x+${a})^2`]);
  gruppo(sviluppa);
  sei(2,(a,b,i)=>{const c=(-1)**i*b;return [T`(x${segno(c)})^3`,P(c**3,3*c*c,3*c,1)]});
  gruppo(T`Trovare il coefficiente di $x^4$ senza sviluppare tutte le potenze.|Find the coefficient of $x^4$ without fully expanding the powers.|Hallar el coeficiente de $x^4$ sin desarrollar todas las potencias.`);
  sei(3,(a,b)=>[T`(${a}x^2-${b})^3+(2x^2+1)^2`,String(4-3*a*a*b)]);

  parte('differenze','Differenza di quadrati e cubi|Differences of squares and cubes|Diferencias de cuadrados y de cubos',['differenza-di-quadrati','somma-e-differenza-di-cubi']);
  guida(scomp,[T`(3x+1)^2-(2x-5)^2`,T`A-B=3x+1-2x+5=x+6`,T`A+B=3x+1+2x-5=5x-4`,T`A^2-B^2=(x+6)(5x-4)`],
    T`Le due basi sono $A=3x+1$ e $B=2x-5$. Sottraendo la seconda si cambia il segno di entrambi i suoi termini. Il prodotto della differenza per la somma restituisce il polinomio.|The two bases are $A=3x+1$ and $B=2x-5$. Subtracting the second reverses both of its signs. The product of the difference and the sum gives the polynomial.|Las bases son $A=3x+1$ y $B=2x-5$. Al restar la segunda se cambia el signo de sus dos términos. El producto de la diferencia por la suma da el polinomio.`);
  guida(scomp,[T`64x^3+125`,T`=(4x)^3+5^3`,T`=(4x+5)((4x)^2-4x\cdot5+5^2)`,T`=(4x+5)(16x^2-20x+25)`],
    T`La somma dei cubi è divisibile per la somma delle basi. Nel fattore quadratico il prodotto delle basi ha segno negativo. Il fattore è positivo perché vale $(4x-\dfrac52)^2+\dfrac{75}4$.|The sum of cubes is divisible by the sum of the bases. Their product has a negative sign in the quadratic factor. That factor is positive because it equals $(4x-\dfrac52)^2+\dfrac{75}4$.|La suma de cubos es divisible por la suma de las bases. Su producto tiene signo negativo en el factor cuadrático. Este factor es positivo porque equivale a $(4x-\dfrac52)^2+\dfrac{75}4$.`);
  gruppo(scomp);
  sei(1,(a,b)=>[T`${a*a}x^2-${(b+5)**2}`,T`(${a}x-${b+5})(${a}x+${b+5})`]);
  sei(2,(a,b)=>[T`(x+${a})^2-${b*b}`,T`(x${segno(a-b)})(x+${a+b})`]);
  sei(2,(a,b,i)=>{const c=b*(-1)**i;return [P(c**3,0,0,a**3),T`(${a}x${segno(c)})(${P(c*c,-a*c,a*a)})`]});
  gruppo('Scomporre sui razionali applicando più volte la differenza di quadrati.|Factor over the rationals by repeatedly using a difference of squares.|Factorizar sobre los racionales aplicando varias veces la diferencia de cuadrados.');
  sei(3,(a,b)=>[T`x^8-${(a+2)**8}`,T`(x-${a+2})(x+${a+2})(x^2+${(a+2)**2})(x^4+${(a+2)**4})`]);

  parte('raccoglimento','Fattori comuni e trinomi|Common factors and trinomials|Factores comunes y trinomios',['raccoglimenti','trinomio-speciale','strategia-di-fattorizzazione']);
  guida(scomp,[T`3x^3+15x^2+2x+10`,T`=3x^2(x+5)+2(x+5)`,T`=(3x^2+2)(x+5)`],
    T`I primi due termini hanno in comune $3x^2$, gli ultimi due hanno in comune $2$. Dopo i due raccoglimenti compare lo stesso binomio $x+5$, quindi si può raccogliere anche quello.|The first two terms share the factor $3x^2$, and the last two share $2$. Factoring each pair gives the same binomial $x+5$, which can then be factored out.|Los dos primeros términos tienen el factor común $3x^2$ y los dos últimos comparten el factor $2$. Al agrupar cada par aparece el mismo binomio $x+5$, que se puede extraer como factor común.`);
  guida(scomp,[T`x^4-29x^2+100`,T`y=x^2,\quad y^2-29y+100`,T`-25-4=-29,\quad (-25)(-4)=100`,T`(x^2-25)(x^2-4)`,T`=(x-5)(x+5)(x-2)(x+2)`],
    T`Nella variabile $y$ si cerca una coppia di numeri di somma $-29$ e prodotto $100$. Ottenuti i due fattori, si ripristina $y=x^2$. Entrambi sono differenze di quadrati.|In the variable $y$, we need two numbers with sum $-29$ and product $100$. Once the two factors are found, substitute $y=x^2$ back. Both are differences of squares.|En la variable $y$ se buscan dos números de suma $-29$ y producto $100$. Una vez obtenidos los dos factores, se sustituye de nuevo $y=x^2$. Ambos son diferencias de cuadrados.`);
  gruppo(scomp);
  sei(1,(a,b)=>[P(0,-a*b*b,0,a),T`${a}x(x-${b})(x+${b})`]);
  sei(2,(a,b)=>[P(-a*b,b-a,1),T`(x-${a})(x+${b})`]);
  gruppo('Scomporre per raccoglimento parziale.|Factor by grouping.|Factorizar por agrupación.');
  sei(2,(a,b)=>[P(-a*b,b,-a,1),T`(x-${a})(x^2+${b})`]);
  gruppo(scomp);
  sei(3,(a,b)=>[P(a*a*(b+8)**2,0,-a*a-(b+8)**2,0,1),T`(x-${a})(x+${a})(x-${b+8})(x+${b+8})`]);

  parte('divisioni','Divisione con resto|Polynomial division with remainder|División con resto',['divisione-tra-polinomi','principio-di-identita']);
  guida(div,[T`A=x^3+4x-5,\quad B=x^2+2`,T`\frac{x^3}{x^2}=x`,T`A-xB=x^3+4x-5-(x^3+2x)`,T`Q=x,\quad R=2x-5`],
    T`Il rapporto fra i termini di grado massimo fornisce il primo termine del quoziente. La differenza ha grado uno, minore del grado del divisore. Perciò è già il resto.|Dividing the leading terms gives the first term of the quotient. The difference has degree one, less than the degree of the divisor, so it is already the remainder.|El cociente de los términos de mayor grado da el primer término del cociente de la división. La diferencia tiene grado uno, menor que el grado del divisor, por lo que ya es el resto.`);
  guida(div,[T`A=2x^3-3x^2+5,\quad B=x^2-x+1`,T`A-2xB=-x^2-2x+5`,T`(-x^2-2x+5)+B=-3x+6`,T`Q=2x-1,\qquad R=-3x+6`],
    T`Dopo la prima sottrazione resta un termine di grado due. Il rapporto dei termini direttori vale $-1$, quindi nel secondo passaggio si somma il divisore. Il resto ottenuto ha grado inferiore a due.|After the first subtraction a quadratic term remains. The ratio of the leading terms is $-1$, so the second step adds the divisor. The resulting remainder has degree less than two.|Tras la primera resta queda un término de grado dos. El cociente de los términos principales es $-1$, por lo que en el segundo paso se suma el divisor. El resto obtenido tiene grado menor que dos.`);
  gruppo(div);
  sei(1,(a,b)=>dividi(P(b,-a,1),P(-a,1),'x',b));
  gruppo(T`Ricostruire il dividendo $A$ conoscendo divisore, quoziente e resto.|Recover the dividend $A$ from the divisor, quotient and remainder.|Reconstruir el dividendo $A$ a partir del divisor, el cociente y el resto.`);
  sei(2,(a,b)=>[righe(T`B=x^2+${a},\quad Q=x-${b}`,'R=x+1'),P(1-a*b,a+1,-b,1)]);
  gruppo(div);
  sei(2,(a,b)=>dividi(P(a,b,1,-a,1),P(1,0,1),P(0,-a,1),P(a,b+a)));
  sei(3,(a,b)=>dividi(P(b-a,a*b+1,-b-2*a,2),P(1,-b,2),P(-a,1),P(b,0)));

  parte('resti','Resto e divisibilità|Remainders and divisibility|Resto y divisibilidad',['teorema-del-resto','teorema-di-ruffini','ruffini']);
  const resto=T`Calcolare il resto della divisione di $P$ per $B$ senza eseguire la divisione.|Find the remainder when $P$ is divided by $B$ without performing the division.|Calcular el resto de dividir $P$ entre $B$ sin efectuar la división.`;
  guida(resto,[T`P=2x^4-x^2+3x+1,\quad B=x+2`,T`B(-2)=0`,T`P(-2)=2\cdot16-4-6+1`,T`R=23`],
    T`Il divisore si scrive $x-(-2)$. Per il teorema del resto si valuta il dividendo in $-2$. Le potenze di esponente pari sono positive, mentre il termine lineare contribuisce con $-6$.|The divisor is $x-(-2)$. By the remainder theorem, evaluate the dividend at $-2$. The even powers are positive, while the linear term contributes $-6$.|El divisor se escribe $x-(-2)$. Por el teorema del resto se evalúa el dividendo en $-2$. Las potencias de exponente par son positivas, mientras que el término lineal aporta $-6$.`);
  guida(div,[T`A=x^3-8x+6,\quad B=x-3`,T`(1,0,-8,6)`,T`0+3\cdot1=3,\quad -8+3\cdot3=1`,T`6+3\cdot1=9`,T`Q=x^2+3x+1,\quad R=9`],
    T`Nella regola di Ruffini si inserisce uno zero per il termine di secondo grado mancante. Si riporta il primo coefficiente e si somma a ogni coefficiente successivo il prodotto del risultato precedente per $3$. L’ultimo numero è il resto.|In synthetic division, insert zero for the missing quadratic term. Bring down the first coefficient, then add the previous result multiplied by $3$ to each successive coefficient. The final number is the remainder.|En la regla de Ruffini se escribe un cero por el término de segundo grado ausente. Se baja el primer coeficiente y se suma a cada coeficiente siguiente el resultado anterior multiplicado por $3$. El último número es el resto.`);
  gruppo(resto);
  sei(1,(a,b)=>[T`P=x^3+${a}x^2-2,\quad B=x+${b}`,String((a-b)*b*b-2)]);
  gruppo(T`Trovare $k$ affinché $B$ divida $P$.|Find $k$ so that $B$ divides $P$.|Hallar $k$ para que $B$ divida a $P$.`);
  sei(2,(a,b)=>[T`P=x^3+kx-${a*b},\quad B=x-${a}`,T`k=${b-a*a}`]);
  gruppo(div);
  sei(2,(a,b)=>dividi(P(b,0,-1,1),P(a,1),P(a*(a+1),-a-1,1),b-a*a*(a+1)));
  gruppo(T`Ricavare il resto della divisione di $P$ per $x^2-1$ dai due valori dati.|Find the remainder when $P$ is divided by $x^2-1$ using the two given values.|Obtener el resto de dividir $P$ entre $x^2-1$ usando los dos valores dados.`);
  sei(3,(a,b)=>[T`P(1)=${a+b},\quad P(-1)=${a-b}`,P(a,b)]);

  parte('radici','Radici razionali e molteplicità|Rational roots and multiplicities|Raíces racionales y multiplicidades',['radici-razionali','molteplicita-di-una-radice','ruffini']);
  const rad=T`Trovare le radici reali e le rispettive molteplicità $m$.|Find the real roots and their multiplicities $m$.|Hallar las raíces reales y sus multiplicidades $m$.`;
  guida(rad,[T`P=2x^3-x^2-8x+4`,T`P=x^2(2x-1)-4(2x-1)`,T`P=(2x-1)(x-2)(x+2)`,T`x\in\left\{-2,\frac12,2\right\},\quad m=1`],
    T`Raggruppando i primi due e gli ultimi due termini si ottiene un fattore comune di primo grado. La differenza di quadrati dà gli altri due fattori. Le tre radici sono distinte e ciascun fattore compare una sola volta.|Grouping the first two and last two terms gives a common linear factor. The difference of squares yields two more factors. The three roots are distinct and each factor appears once.|Al agrupar los dos primeros y los dos últimos términos se obtiene un factor común de primer grado. La diferencia de cuadrados da los otros dos factores. Las tres raíces son distintas y cada factor aparece una sola vez.`);
  guida(rad,[T`P=x^3+3x^2-9x-27`,T`P=(x+3)(x^2-9)`,T`P=(x+3)^2(x-3)`,T`m(-3)=2,\quad m(3)=1`],
    T`Il primo raccoglimento individua la radice $-3$. Anche il quoziente si annulla in quel punto, quindi si divide di nuovo per $x+3$. Il fattore rimasto vale $-6$ in $-3$, perciò la molteplicità è esattamente due.|Factoring by grouping gives the root $-3$. The quotient also vanishes there, so divide by $x+3$ again. The remaining factor equals $-6$ at $-3$, so the multiplicity is exactly two.|La primera agrupación da la raíz $-3$. También el cociente se anula en ese punto, por lo que se vuelve a dividir entre $x+3$. El factor restante vale $-6$ en $-3$, así que la multiplicidad es exactamente dos.`);
  gruppo(rad);
  sei(1,(a,b)=>[T`P=(x+${a})^{${b}}(x-${a})^2`,T`m(-${a})=${b},\quad m(${a})=2`]);
  gruppo('Determinare tutte le radici razionali.|Find all rational roots.|Determinar todas las raíces racionales.');
  sei(2,(a,b)=>[P(-b,a*b,-1,a),T`x=\frac1{${a}}`]);
  gruppo(rad);
  sei(2,(a,b)=>[P(a*a*b,a*a-2*a*b,b-2*a,1),T`m(${a})=2,\quad m(-${b})=1`]);
  gruppo(T`Trovare $h,k$ affinché $r$ sia una radice di molteplicità esattamente due.|Find $h,k$ so that $r$ is a root of multiplicity exactly two.|Hallar $h,k$ para que $r$ sea una raíz de multiplicidad exactamente dos.`);
  sei(3,(a,b)=>[T`P=x^3+hx^2+kx-${a*a*b},\quad r=${a}`,T`h=${-2*a-b},\quad k=${a*a+2*a*b}`]);

  parte('frazioni','Frazioni algebriche e dominio|Rational expressions and domains|Fracciones algebraicas y dominio',['strategia-di-fattorizzazione','trinomio-speciale','somma-e-differenza-di-cubi']);
  const riduci=T`Semplificare e indicare i valori reali esclusi.|Simplify and state the excluded real values.|Simplificar e indicar los valores reales excluidos.`;
  guida(riduci,[T`\frac{x^2+3x-18}{x^2-9}`,T`x^2-9=(x-3)(x+3)\ne0`,T`\frac{(x+6)(x-3)}{(x-3)(x+3)}`,T`=\frac{x+6}{x+3},\quad x\ne\pm3`],
    T`Gli zeri del denominatore iniziale sono $-3$ e $3$. Nel dominio il fattore $x-3$ è diverso da zero, quindi si può semplificare. L’esclusione di $3$ resta valida anche dopo la riduzione.|The original denominator vanishes at $-3$ and $3$. On the domain, $x-3$ is nonzero and can be cancelled. The exclusion of $3$ still applies after simplification.|El denominador inicial se anula en $-3$ y $3$. En el dominio, el factor $x-3$ es distinto de cero y se puede simplificar. La exclusión de $3$ se mantiene tras la reducción.`);
  guida(riduci,[T`\frac{x^3+64}{x^2-4x+16}`,T`x^2-4x+16=(x-2)^2+12>0`,T`x^3+64=(x+4)(x^2-4x+16)`,T`x+4,\qquad x\in\mathbb R`],
    T`Il denominatore è positivo per ogni numero reale. La somma dei cubi contiene proprio questo fattore, perciò la frazione si riduce a un polinomio senza esclusioni.|The denominator is positive for all real numbers. The sum of cubes contains this very factor, so the expression reduces to a polynomial with no exclusions.|El denominador es positivo para todo número real. La suma de cubos contiene ese mismo factor, por lo que la fracción se reduce a un polinomio sin exclusiones.`);
  gruppo(riduci);
  sei(1,(a,b)=>[T`\frac{x^2-${a*a}}{${b}x-${a*b}}`,T`\frac{x+${a}}{${b}},\quad x\ne ${a}`]);
  sei(2,(a,b)=>[T`\frac{${P(-a*b,a-b,1)}}{x^2-${a*a}}`,T`\frac{x-${b}}{x-${a}},\quad x\ne\pm ${a}`]);
  sei(2,(a,b)=>[T`\frac{x^3-${a**3}}{${P(a*a,a,1)}}`,T`x-${a},\quad x\in\mathbb R`]);
  sei(3,(a,b)=>[T`\frac{${P(a*a*b,-2*a*b,a*a+b,-2*a,1)}}{${P(-a*b,b,-a,1)}}`,T`x-${a},\quad x\ne ${a}`]);
}
