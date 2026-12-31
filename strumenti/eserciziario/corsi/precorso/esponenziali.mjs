export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const c=n=>n===1?'':n===-1?'-':String(n);
  const s=n=>n>0?'+'+n:n===0?'':String(n);
  const q=(n,d=1)=>{
    if(d<0)return q(-n,-d);
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    const g=gcd(Math.abs(n),d);
    return d===g?String(n/g):(n<0?'-':'')+T`\frac{${Math.abs(n)/g}}{${d/g}}`;
  };
  const serie=(l,f)=>[[2,3],[3,5],[4,2],[5,4],[7,2]].forEach(([a,b],j)=>es(l,...f(a,b,j+1)));
  const eq=T`Risolvere in $\mathbb R$.|Solve over $\mathbb R$.|Resolver en $\mathbb R$.`;
  const calc='Calcolare il valore esatto.|Find the exact value.|Calcular el valor exacto.';
  const param=T`Determinare per quali valori reali di $k$ l’equazione ammette soluzioni reali.|Find all real values of $k$ for which the equation has real solutions.|Determinar para qué valores reales de $k$ la ecuación tiene soluciones reales.`;
  const dom=T`Trovare il dominio reale di $f$.|Find the real domain of $f$.|Hallar el dominio real de $f$.`;
  const rec=a=>T`\left(\frac1{${a}}\right)`;

  parte('funzione','Valori, dominio e immagine|Values, domain and range|Valores, dominio e imagen',['funzione-esponenziale','base-reciproca']);
  const img=T`Trovare l’immagine di $f$ sull’intervallo indicato.|Find the range of $f$ on the given interval.|Hallar la imagen de $f$ en el intervalo indicado.`;
  guida(img,[T`f(x)=3^{1-x}-2,\quad x\in[-1,3)`,T`-2<1-x\le 2`,T`\frac19<3^{1-x}\le9`,T`f([-1,3))=\left(-\frac{17}9,7\right]`],
    T`L’esponente decresce, quindi il valore massimo si ottiene all’estremo sinistro. L’estremo destro è escluso. Poiché la base supera uno, l’esponenziale conserva l’ordine dei valori dell’esponente.|The exponent decreases, so the maximum occurs at the left endpoint. The right endpoint is excluded. Since the base exceeds one, the exponential preserves the order of the exponent values.|El exponente decrece, por lo que el máximo se alcanza en el extremo izquierdo. El extremo derecho está excluido. Como la base supera uno, la exponencial conserva el orden de los valores del exponente.`);
  guida(dom,[T`f(x)=\frac{\sqrt{5^x-1}}{5^x-25}`,T`5^x\ge1\iff x\ge0`,T`5^x\ne25\iff x\ne 2`,T`D=[0,2)\cup(2,+\infty)`],
    T`La radice richiede un radicando non negativo e il denominatore deve essere diverso da zero. Si confrontano le potenze di cinque e si intersecano le due condizioni. Lo zero appartiene al dominio perché annulla solo il numeratore.|The square root requires a nonnegative radicand and the denominator must be nonzero. Compare powers of five and intersect the two conditions. Zero belongs to the domain because only the numerator vanishes there.|La raíz exige un radicando no negativo y el denominador debe ser distinto de cero. Se comparan las potencias de cinco y se intersectan las condiciones. El cero pertenece al dominio porque solo anula el numerador.`);
  gruppo('Calcolare il valore della funzione nel punto indicato.|Evaluate the function at the given point.|Calcular el valor de la función en el punto indicado.');
  serie(1,(a,b)=>[T`f(x)=${a}^{x}+${b},\quad x=-2`,q(1+b*a*a,a*a)]);
  serie(1,(a,b)=>[T`f(x)=${rec(a*a)}^{x},\quad x=-\frac{${b}}2`,String(a**b)]);
  gruppo(img);
  serie(2,(a,b)=>[T`f(x)=${a}^{x-1},\quad x\in[0,${b})`,T`\left[\frac1{${a}},${a**(b-1)}\right)`]);
  serie(2,(a,b)=>[T`f(x)=${rec(a)}^{x}+${b},\quad x\in(-1,2]`,T`\left[${q(1+b*a*a,a*a)},${a+b}\right)`]);
  gruppo(dom);
  serie(3,(a,b)=>[T`f(x)=\frac{\sqrt{${a}^x-${a}}}{${a}^x-${a**b}}`,T`[1,${b})\cup(${b},+\infty)`]);

  parte('potenze','Prodotti, quozienti e raccoglimenti|Products, quotients and common factors|Productos, cocientes y factores comunes',['regole-delle-potenze','base-reciproca']);
  const rid=T`Scrivere come un’unica potenza della base indicata.|Write as a single power of the given base.|Escribir como una sola potencia de la base indicada.`;
  guida(rid,[T`\frac{27^{x+2}}{9^{2x-1}},\quad a=3`,T`27^{x+2}=3^{3x+6}`,T`9^{2x-1}=3^{4x-2}`,T`3^{3x+6-(4x-2)}=3^{8-x}`],
    T`Le due basi sono potenze di tre. Si moltiplicano gli esponenti nelle potenze di potenze. Nel quoziente si sottrae tutto l’esponente del denominatore, quindi il termine costante aumenta di due.|Both bases are powers of three. Multiply the exponents in each power of a power. The quotient subtracts the entire denominator exponent, so the constant term increases by two.|Ambas bases son potencias de tres. Se multiplican los exponentes en cada potencia de otra potencia. En el cociente se resta todo el exponente del denominador, por lo que el término constante aumenta en dos.`);
  guida(eq,[T`4^{x+1}-4^{x-1}=60`,T`4^{x-1}(4^2-1)=60`,T`15\cdot4^{x-1}=60`,T`4^{x-1}=4,\qquad x=2`],
    T`I due esponenti differiscono di due. Raccogliendo la potenza con esponente minore si ottiene un fattore costante pari a quindici. Dopo la divisione resta un’uguaglianza di potenze con la stessa base.|The exponents differ by two. Factoring out the power with the smaller exponent gives a constant factor of fifteen. After division, both sides are powers of the same base.|Los exponentes difieren en dos. Al extraer la potencia de menor exponente queda un factor constante igual a quince. Tras la división se obtiene una igualdad de potencias de la misma base.`);
  gruppo(rid);
  serie(1,(a,b)=>[T`${a}^{x+${b}}\cdot ${a}^{2x-1},\quad a=${a}`,T`${a}^{3x+${b-1}}`]);
  serie(1,(a,b)=>[T`\frac{${a*a}^x}{${a}^{x+${b}}},\quad a=${a}`,T`${a}^{x-${b}}`]);
  serie(2,(a,b)=>[T`${rec(a)}^{2-x}\sqrt{${a}^{${b}x}},\quad a=${a}`,T`${a}^{${q(b+2,2)}x-2}`]);
  gruppo(eq);
  serie(2,(a,b)=>[T`${a}^{x+2}+${a}^x=${(a*a+1)*a**b}`,T`x=${b}`]);
  serie(3,(a,b)=>[T`\frac{${a}^{x+1}-${a}^{x-1}}{${a}^x+${b}}=${q(a**(b-1)*(a*a-1),a**b+b)}`,T`x=${b}`]);

  parte('esponenti','Equazioni tra potenze della stessa base|Equations with a common base|Ecuaciones con una misma base',['stessa-base','base-reciproca']);
  guida(eq,[T`\left(\frac1{25}\right)^{x+1}=125^{x-2}`,T`5^{-2(x+1)}=5^{3(x-2)}`,T`-2x-2=3x-6`,T`5x=4,\qquad x=\frac45`],
    T`La base reciproca introduce il segno meno nell’esponente. Poiché la funzione esponenziale di base cinque è iniettiva, l’uguaglianza delle potenze equivale all’uguaglianza degli esponenti.|The reciprocal base introduces a minus sign in the exponent. Since the exponential with base five is injective, the powers are equal exactly when their exponents are equal.|La base recíproca introduce el signo negativo en el exponente. Como la función exponencial de base cinco es inyectiva, la igualdad de las potencias equivale a la de los exponentes.`);
  guida(eq,[T`7^{|2x-3|}=49^{x-1}`,T`|2x-3|=2x-2,\quad x\ge1`,T`2x-3=2x-2\Rightarrow -3=-2`,T`3-2x=2x-2\Rightarrow x=\frac54`,T`\left|2\cdot\frac54-3\right|=\frac12=2\cdot\frac54-2`],
    T`Il secondo membro dell’equazione tra esponenti deve essere non negativo. Il primo caso conduce a una contraddizione. Nel secondo si ottiene un valore che soddisfa il vincolo e verifica l’uguaglianza.|The right side of the equation between the exponents must be nonnegative. The first case gives a contradiction. The second gives a value satisfying both the restriction and the equality.|El segundo miembro de la ecuación entre exponentes debe ser no negativo. El primer caso conduce a una contradicción. El segundo da un valor que cumple la restricción y verifica la igualdad.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${a}^{2x+${b}}=\frac1{${a*a}}`,T`x=${q(-2-b,2)}`]);
  serie(1,(a,b)=>[T`${a*a}^{x-1}=${a}^{${b}-x}`,T`x=${q(b+2,3)}`]);
  serie(2,(a,b)=>[T`${rec(a*a)}^{x+${b}}=${a**3}^{x+1}`,T`x=${q(-2*b-3,5)}`]);
  serie(2,(a,b)=>[T`${a}^{x^2-${b+1}x}=\frac1{${a**b}}`,T`x\in\{1,${b}\}`]);
  serie(3,(a,b)=>[T`${a}^{|2x-${b}|}=${a}^{x+1}`,T`x\in\left\{${q(b-1,3)},${b+1}\right\}`]);

  parte('logaritmi','Basi diverse e logaritmi|Different bases and logarithms|Bases distintas y logaritmos',['esponenziale-uguale-k','basi-diverse']);
  guida(eq,[T`3^{2x-1}=11`,T`2x-1=\log_3 11`,T`2x=1+\log_3 11`,T`x=\frac{1+\log_3 11}{2}`],
    T`Poiché undici è positivo, il suo logaritmo in base tre esiste. Il logaritmo determina l’intero esponente. Si isola quindi l’incognita risolvendo l’equazione lineare.|Eleven is positive, so its base-three logarithm exists. The logarithm determines the entire exponent. Solve the resulting linear equation for the unknown.|Como once es positivo, existe su logaritmo en base tres. El logaritmo determina todo el exponente. Se despeja entonces la incógnita en la ecuación lineal.`);
  guida(eq,[T`2^{x+3}=7^{2-x}`,T`8\cdot2^x=49\cdot7^{-x}`,T`14^x=\frac{49}8`,T`x=\frac{\ln(49)-\ln(8)}{\ln(14)}`],
    T`Moltiplicando per $7^x$ si ottiene un solo prodotto di potenze con lo stesso esponente. Si divide per otto e si applica il logaritmo naturale. Il divisore $\ln(14)$ è positivo.|Multiplying by $7^x$ gives a product of powers with the same exponent. Divide by eight and take natural logarithms. The divisor $\ln(14)$ is positive.|Al multiplicar por $7^x$ se obtiene un producto de potencias con el mismo exponente. Se divide por ocho y se aplica el logaritmo natural. El divisor $\ln(14)$ es positivo.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${a}^{x-${b}}=13`,T`x=${b}+\log_{${a}}13`]);
  serie(1,(a,b,i)=>[T`${a}^{x^2}+${b}=${i}`,i<=b?T`\varnothing`:i===b+1?'x=0':T`x=\pm\sqrt{\log_{${a}}${i-b}}`]);
  serie(2,(a,b)=>[T`${rec(a)}^{${b}x+1}=17`,T`x=-\frac{1+\log_{${a}}17}{${b}}`]);
  serie(2,(a,b)=>[T`${a}^{x+1}=11^{${b}-x}`,T`x=\frac{${b}\ln 11-\ln ${a}}{\ln ${11*a}}`]);
  serie(3,(a,b)=>[T`${a}^{2x-1}=11^{x+${b}}`,T`x=\frac{\ln ${a}+${b}\ln11}{2\ln ${a}-\ln 11}`]);

  parte('sostituzione','Sostituzione e radici ammissibili|Substitution and admissible roots|Sustitución y raíces admisibles',['sostituzione-esponenziale','stessa-base']);
  guida(eq,[T`25^x-3\cdot5^x-10=0`,T`t=5^x>0,\quad t^2-3t-10=0`,T`(t-5)(t+2)=0`,T`t=5,\quad 5^x=5\iff x=1`],
    T`La base venticinque è il quadrato di cinque. La sostituzione produce un trinomio con radici $5$ e $-2$. Poiché una potenza di cinque è positiva, soltanto la prima radice è ammissibile.|Twenty-five is the square of five. Substitution gives a quadratic with roots $5$ and $-2$. Since a power of five is positive, only the first root is admissible.|Veinticinco es el cuadrado de cinco. La sustitución da un trinomio con raíces $5$ y $-2$. Como toda potencia de cinco es positiva, solo se admite la primera raíz.`);
  guida(eq,[T`2^x+2^{4-x}=10`,T`t=2^x>0,\quad t+\frac{16}t=10`,T`t^2-10t+16=(t-2)(t-8)=0`,T`2^x\in\{2,8\}\iff x\in\{1,3\}`],
    T`I due termini contengono esponenti con segni opposti. La sostituzione produce un denominatore positivo, quindi si può moltiplicare per $t$. Entrambe le radici sono potenze di due.|The exponents involve the variable with opposite signs. Substitution gives a positive denominator, so multiplication by $t$ is valid. Both roots are powers of two.|La incógnita tiene signos opuestos en los exponentes. La sustitución da un denominador positivo, por lo que se puede multiplicar por $t$. Ambas raíces son potencias de dos.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${a*a}^x-${a+a**b}\cdot ${a}^x+${a**(b+1)}=0`,T`x\in\{1,${b}\}`]);
  serie(1,(a,b)=>[T`${a*a}^x+${b}\cdot ${a}^x=${a**(b-1)*(a**(b-1)+b)}`,T`x=${b-1}`]);
  serie(2,(a,b)=>[T`${a}^x+${a}^{${b}-x}=${1+a**b}`,T`x\in\{0,${b}\}`]);
  serie(2,(a,b)=>[T`${a*a}^x-${2*b}\cdot ${a}^x+${b*b}=0`,T`x=\log_{${a}}${b}`]);
  serie(3,(a,b)=>[T`${a*a}^x-${b+1}\cdot ${11*a}^x+${b}\cdot121^x=0`,T`x\in\left\{0,\frac{\ln ${b}}{\ln ${a}-\ln11}\right\}`]);

  parte('disequazioni','Monotonia e disequazioni|Monotonicity and inequalities|Monotonía e inecuaciones',['disequazioni-esponenziali','base-reciproca']);
  guida(eq,[T`\left(\frac15\right)^{3x+2}\le125`,T`125=\left(\frac15\right)^{-3}`,T`3x+2\ge-3`,T`x\ge-\frac53`],
    T`La base appartiene all’intervallo $(0,1)$, quindi la funzione è decrescente. Nel confronto tra gli esponenti il verso si inverte. La divisione finale per tre conserva il nuovo verso.|The base lies in $(0,1)$, so the function is decreasing. Comparing exponents reverses the inequality. The final division by three preserves the new direction.|La base pertenece a $(0,1)$, por lo que la función es decreciente. Al comparar los exponentes se invierte el sentido de la desigualdad. La división final por tres conserva el nuevo sentido.`);
  guida(eq,[T`3^{x^2-4x}<\frac1{27}`,T`x^2-4x<-3`,T`(x-1)(x-3)<0`,T`1<x<3`],
    T`La funzione esponenziale di base tre cresce. Si confrontano perciò gli esponenti mantenendo il verso della disequazione. I due fattori hanno segni opposti solo tra le radici, escluse perché la disuguaglianza è stretta.|The exponential with base three is increasing, so the direction is preserved when comparing exponents. The factors have opposite signs only between the roots, which are excluded because the inequality is strict.|La exponencial de base tres es creciente, por lo que al comparar los exponentes se conserva el sentido. Los factores tienen signos opuestos solo entre las raíces, excluidas por ser estricta la desigualdad.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${a}^{${b}x-3}\ge${a*a}`,T`x\ge ${q(5,b)}`]);
  serie(1,(a,b)=>[T`${rec(a)}^{2x+${b}}>1`,T`x<${q(-b,2)}`]);
  serie(2,(a,b)=>[T`${a*a}^{x-${b}}<${rec(a)}^{x+1}`,T`x<${q(2*b-1,3)}`]);
  serie(2,(a,b)=>[T`${a}^{|x-${b}|}\le${a**3}`,T`${b-3}\le x\le ${b+3}`]);
  serie(3,(a,b)=>[T`${rec(a)}^{x^2-${b+2}x}\le ${a**(2*b)}`,b===2?T`\mathbb R`:T`(-\infty,2]\cup[${b},+\infty)`]);

  parte('segni','Quozienti, trinomi e parametri|Quotients, quadratics and parameters|Cocientes, trinomios y parámetros',['disequazioni-esponenziali','sostituzione-esponenziale','esponenziale-uguale-k']);
  guida(eq,[T`\frac{2^x-16}{2^x-2}\le0`,T`t=2^x>0,\quad t\ne2`,T`\frac{t-16}{t-2}\le0\iff2<t\le16`,T`2<2^x\le16\iff1<x\le4`],
    T`La frazione è negativa quando i due fattori hanno segni opposti. Lo zero del numeratore è ammesso, mentre quello del denominatore è escluso. La base due conserva l’ordine dei due estremi.|The fraction is negative when the two factors have opposite signs. The numerator may vanish, whereas the denominator must be nonzero. Base two preserves the order of the endpoints.|La fracción es negativa cuando los dos factores tienen signos opuestos. Se admite el cero del numerador y se excluye el del denominador. La base dos conserva el orden de los extremos.`);
  const due=T`Determinare per quali valori reali di $k$ l’equazione ha due soluzioni reali distinte.|Find the real values of $k$ for which the equation has two distinct real solutions.|Hallar los valores reales de $k$ para los que la ecuación tiene dos soluciones reales distintas.`;
  guida(due,[T`9^x-14\cdot3^x+k=0`,T`t=3^x>0,\qquad (t-7)^2=49-k`,T`t=7\pm\sqrt{49-k}`,T`0<\sqrt{49-k}<7`,T`0<k<49`],
    T`Le radici sono distinte se la radice quadrata è positiva. Per ottenere due potenze di tre deve essere positiva anche la radice minore del trinomio. Questa seconda condizione esclude il valore nullo del parametro.|The two roots are distinct if the square root is positive. For both roots to be powers of three, the smaller root of the quadratic must also be positive. This second condition excludes a zero parameter.|Las raíces son distintas si la raíz cuadrada es positiva. Para que ambas sean potencias de tres, la menor raíz del trinomio también debe ser positiva. Esta segunda condición excluye el valor nulo del parámetro.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`(${a}^x-1)(${a}^x-${a**b})<0`,T`0<x<${b}`]);
  serie(2,(a,b)=>[T`${a*a}^x+${b}\cdot ${a}^x\ge${a**(b-1)*(a**(b-1)+b)}`,T`x\ge${b-1}`]);
  serie(2,(a,b)=>[T`\frac{${a}^x-${a}}{${a}^x-${a**b}}\ge0`,T`(-\infty,1]\cup(${b},+\infty)`]);
  gruppo(param);
  serie(3,(a,b)=>[T`${a}^x=\frac{k-${a}}{k+${b}}`,T`k\in(-\infty,-${b})\cup(${a},+\infty)`]);
  gruppo(due);
  serie(3,(a,b,j)=>[T`${a*a}^x-${2*(j+2)}\cdot ${a}^x+k=0`,T`0<k<${(j+2)**2}`]);
}
