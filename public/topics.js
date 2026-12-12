/* MathFriend — 17 topics: key formulas + one solved example each.
   Formulas use LaTeX between $...$ and are rendered with KaTeX. */
window.MATHFRIEND_TOPICS = [
  {
    id: "algebra", icon: "🔤", name: "Algebra",
    blurb: "Equations, quadratics, exponents, logarithms and sequences.",
    formulas: [
      ["Quadratic formula", "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ for $ax^2 + bx + c = 0$"],
      ["Discriminant", "$D = b^2 - 4ac$ — $D>0$: two real roots, $D=0$: equal roots, $D<0$: complex roots"],
      ["Sum / product of roots", "$\\alpha + \\beta = -\\dfrac{b}{a}$, $\\quad \\alpha\\beta = \\dfrac{c}{a}$"],
      ["Log rules", "$\\log(ab) = \\log a + \\log b$, $\\quad \\log(a^n) = n\\log a$, $\\quad \\log_a b = \\dfrac{\\ln b}{\\ln a}$"],
      ["AP nth term & sum", "$a_n = a + (n-1)d$, $\\quad S_n = \\dfrac{n}{2}[2a + (n-1)d]$"],
      ["GP nth term & sum", "$a_n = ar^{n-1}$, $\\quad S_n = \\dfrac{a(r^n - 1)}{r - 1}$"],
    ],
    example: {
      q: "Solve $2x^2 - 7x + 3 = 0$.",
      a: "Here $a=2,\\ b=-7,\\ c=3$. Using the quadratic formula: $x = \\dfrac{7 \\pm \\sqrt{49 - 24}}{4} = \\dfrac{7 \\pm 5}{4}$. So $x = 3$ or $x = \\dfrac{1}{2}$.",
    },
  },
  {
    id: "trigonometry", icon: "📐", name: "Trigonometry",
    blurb: "Identities, compound angles, heights and distances.",
    formulas: [
      ["Basic identity", "$\\sin^2\\theta + \\cos^2\\theta = 1$, $\\quad 1 + \\tan^2\\theta = \\sec^2\\theta$"],
      ["Compound angles", "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$"],
      ["", "$\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$"],
      ["Double angle", "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\quad \\cos 2\\theta = 2\\cos^2\\theta - 1$"],
      ["Sine rule", "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$"],
      ["Cosine rule", "$c^2 = a^2 + b^2 - 2ab\\cos C$"],
    ],
    example: {
      q: "Prove that $\\dfrac{1 - \\cos 2\\theta}{\\sin 2\\theta} = \\tan\\theta$.",
      a: "$1 - \\cos 2\\theta = 2\\sin^2\\theta$ and $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$. Dividing: $\\dfrac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. ∎",
    },
  },
  {
    id: "calculus-limits", icon: "🎯", name: "Limits & Continuity",
    blurb: "Standard limits, L'Hôpital's rule, continuity checks.",
    formulas: [
      ["Standard limit", "$\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$"],
      ["Exponential limit", "$\\lim_{x \\to 0} \\dfrac{e^x - 1}{x} = 1$, $\\quad \\lim_{x \\to \\infty} \\left(1 + \\dfrac{1}{x}\\right)^x = e$"],
      ["Log limit", "$\\lim_{x \\to 0} \\dfrac{\\ln(1+x)}{x} = 1$"],
      ["L'Hôpital's rule", "For $\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$: $\\lim \\dfrac{f(x)}{g(x)} = \\lim \\dfrac{f'(x)}{g'(x)}$"],
      ["Continuity at a", "$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$"],
    ],
    example: {
      q: "Evaluate $\\lim_{x \\to 0} \\dfrac{\\sin 5x}{x}$.",
      a: "Write it as $5 \\cdot \\dfrac{\\sin 5x}{5x}$. As $x \\to 0$, $\\dfrac{\\sin 5x}{5x} \\to 1$, so the limit is $5 \\times 1 = 5$.",
    },
  },
  {
    id: "differentiation", icon: "📈", name: "Differentiation",
    blurb: "Derivatives, chain rule, maxima and minima.",
    formulas: [
      ["Power rule", "$\\dfrac{d}{dx} x^n = n x^{n-1}$"],
      ["Standard derivatives", "$\\dfrac{d}{dx} \\sin x = \\cos x$, $\\quad \\dfrac{d}{dx} e^x = e^x$, $\\quad \\dfrac{d}{dx} \\ln x = \\dfrac{1}{x}$"],
      ["Product rule", "$\\dfrac{d}{dx}[uv] = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}$"],
      ["Quotient rule", "$\\dfrac{d}{dx}\\left[\\dfrac{u}{v}\\right] = \\dfrac{v\\,u' - u\\,v'}{v^2}$"],
      ["Chain rule", "$\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx}$"],
      ["Maxima / minima", "$f'(x) = 0$; maximum if $f''(x) < 0$, minimum if $f''(x) > 0$"],
    ],
    example: {
      q: "Differentiate $f(x) = x^3 + 5x^2 - 4x + 7$.",
      a: "Apply the power rule term by term: $f'(x) = 3x^2 + 10x - 4 + 0 = 3x^2 + 10x - 4$.",
    },
  },
  {
    id: "integration", icon: "∫", name: "Integration",
    blurb: "Indefinite & definite integrals, areas under curves.",
    formulas: [
      ["Power rule", "$\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C \\quad (n \\ne -1)$"],
      ["Standard integrals", "$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$, $\\quad \\int e^x\\,dx = e^x + C$, $\\quad \\int \\sin x\\,dx = -\\cos x + C$"],
      ["By parts", "$\\int u\\,dv = uv - \\int v\\,du$"],
      ["Definite integral", "$\\int_a^b f(x)\\,dx = F(b) - F(a)$ where $F' = f$"],
      ["Area under curve", "$A = \\int_a^b |f(x)|\\,dx$"],
    ],
    example: {
      q: "Evaluate $\\int_0^2 (3x^2 + 2x)\\,dx$.",
      a: "Antiderivative: $x^3 + x^2$. Evaluate $0 \\to 2$: $(8 + 4) - (0 + 0) = 12$.",
    },
  },
  {
    id: "matrices", icon: "🧮", name: "Matrices & Determinants",
    blurb: "Matrix operations, inverse, rank, linear systems.",
    formulas: [
      ["2×2 determinant", "$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc$"],
      ["2×2 inverse", "$A^{-1} = \\dfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$"],
      ["Inverse (general)", "$A^{-1} = \\dfrac{\\operatorname{adj}(A)}{|A|}$, exists only if $|A| \\ne 0$"],
      ["Properties", "$(AB)^T = B^T A^T$, $\\quad |AB| = |A|\\,|B|$, $\\quad (AB)^{-1} = B^{-1}A^{-1}$"],
      ["Cramer's rule", "$x = \\dfrac{D_x}{D}$, $\\quad y = \\dfrac{D_y}{D}$ for a $2\\times2$ system"],
    ],
    example: {
      q: "Find the inverse of $A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$.",
      a: "$|A| = 6 - 5 = 1$. Swap diagonal, negate off-diagonal: $A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$.",
    },
  },
  {
    id: "vectors", icon: "➡️", name: "Vectors",
    blurb: "Dot & cross products, projections, planes and lines.",
    formulas: [
      ["Magnitude", "$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$"],
      ["Dot product", "$\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3$"],
      ["Cross product", "$|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$ (area of parallelogram)"],
      ["Projection", "Projection of $\\vec{a}$ on $\\vec{b}$ $= \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$"],
      ["Unit vector", "$\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|}$"],
    ],
    example: {
      q: "Find the angle between $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b} = \\hat{i} - \\hat{j}$.",
      a: "$\\vec{a}\\cdot\\vec{b} = 1 - 1 = 0$. Dot product zero means the vectors are perpendicular: $\\theta = 90°$.",
    },
  },
  {
    id: "complex", icon: "🌀", name: "Complex Numbers",
    blurb: "Modulus, argument, polar form, De Moivre's theorem.",
    formulas: [
      ["Standard form", "$z = a + ib$, $\\quad i^2 = -1$, conjugate $\\bar{z} = a - ib$"],
      ["Modulus & argument", "$|z| = \\sqrt{a^2 + b^2}$, $\\quad \\arg z = \\tan^{-1}\\left(\\dfrac{b}{a}\\right)$"],
      ["Polar form", "$z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$"],
      ["De Moivre", "$(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$"],
      ["Roots of unity", "Cube roots of 1: $1,\\ \\omega,\\ \\omega^2$ with $1 + \\omega + \\omega^2 = 0$"],
    ],
    example: {
      q: "Find the modulus and argument of $z = 1 + i\\sqrt{3}$.",
      a: "$|z| = \\sqrt{1 + 3} = 2$. $\\arg z = \\tan^{-1}(\\sqrt{3}) = 60° = \\dfrac{\\pi}{3}$. So $z = 2e^{i\\pi/3}$.",
    },
  },
  {
    id: "probability", icon: "🎲", name: "Probability",
    blurb: "Conditional probability, Bayes' theorem, distributions.",
    formulas: [
      ["Basic probability", "$P(A) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}$"],
      ["Addition rule", "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$"],
      ["Conditional", "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$"],
      ["Bayes' theorem", "$P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$"],
      ["Binomial", "$P(X = r) = \\binom{n}{r} p^r q^{n-r}$, mean $np$, variance $npq$"],
      ["Poisson", "$P(X = r) = \\dfrac{e^{-\\lambda}\\lambda^r}{r!}$, mean $=$ variance $= \\lambda$"],
    ],
    example: {
      q: "A bag has 5 red and 3 blue balls. Two balls are drawn without replacement. Probability both are red?",
      a: "$P = \\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{20}{56} = \\dfrac{5}{14} \\approx 0.357$.",
    },
  },
  {
    id: "statistics", icon: "📊", name: "Statistics",
    blurb: "Mean, variance, correlation, regression.",
    formulas: [
      ["Mean", "$\\bar{x} = \\dfrac{\\sum x_i}{n}$"],
      ["Variance", "$\\sigma^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n} = \\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$"],
      ["Standard deviation", "$\\sigma = \\sqrt{\\text{variance}}$"],
      ["Correlation", "$r = \\dfrac{\\operatorname{Cov}(x,y)}{\\sigma_x\\sigma_y}$, between $-1$ and $1$"],
      ["Regression line y on x", "$y - \\bar{y} = r\\dfrac{\\sigma_y}{\\sigma_x}(x - \\bar{x})$"],
    ],
    example: {
      q: "Find the mean and variance of $2, 4, 6, 8, 10$.",
      a: "Mean $= \\dfrac{30}{5} = 6$. Deviations: $-4,-2,0,2,4$; squares sum $= 16+4+0+4+16 = 40$. Variance $= \\dfrac{40}{5} = 8$, so $\\sigma = 2\\sqrt{2}$.",
    },
  },
  {
    id: "estimation", icon: "🎯", name: "Estimation",
    blurb: "Point & interval estimation, confidence intervals, MLE.",
    formulas: [
      ["Confidence interval (mean, σ known)", "$\\bar{x} \\pm z_{\\alpha/2}\\,\\dfrac{\\sigma}{\\sqrt{n}}$"],
      ["Confidence interval (mean, σ unknown)", "$\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\,\\dfrac{s}{\\sqrt{n}}$"],
      ["Confidence interval (proportion)", "$\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}$"],
      ["Standard error", "$SE(\\bar{x}) = \\dfrac{\\sigma}{\\sqrt{n}}$"],
      ["Unbiased estimator", "$E(\\hat{\\theta}) = \\theta$ — e.g. $s^2 = \\dfrac{\\sum(x_i-\\bar{x})^2}{n-1}$"],
    ],
    example: {
      q: "A sample of $n = 36$ has mean $\\bar{x} = 52$, with known $\\sigma = 12$. Find a 95% confidence interval for $\\mu$.",
      a: "$SE = \\dfrac{12}{\\sqrt{36}} = 2$. Margin $= 1.96 \\times 2 = 3.92$. CI $= 52 \\pm 3.92 = (48.08,\\ 55.92)$.",
    },
  },
  {
    id: "hypothesis", icon: "🧪", name: "Hypothesis Testing",
    blurb: "Z, t, chi-square and F tests, p-values, errors.",
    formulas: [
      ["Z-test (one mean)", "$z = \\dfrac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$"],
      ["t-test (one mean)", "$t = \\dfrac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$, df $= n - 1$"],
      ["Chi-square (variance)", "$\\chi^2 = \\dfrac{(n-1)s^2}{\\sigma_0^2}$, df $= n - 1$"],
      ["F-test (two variances)", "$F = \\dfrac{s_1^2}{s_2^2}$"],
      ["Decision rule", "Reject $H_0$ if $|\\text{test statistic}| > $ critical value, or if p-value $< \\alpha$"],
      ["Errors", "Type I: reject true $H_0$ (prob. $\\alpha$). Type II: accept false $H_0$ (prob. $\\beta$)"],
    ],
    example: {
      q: "Sample $n = 40$, $\\bar{x} = 52$, $\\sigma = 8$. Test $H_0: \\mu = 50$ at 5% level (two-tailed).",
      a: "$z = \\dfrac{52 - 50}{8/\\sqrt{40}} = \\dfrac{2}{1.265} \\approx 1.58$. Critical value $= 1.96$. Since $1.58 < 1.96$, do not reject $H_0$ — no significant difference.",
    },
  },
  {
    id: "differential-equations", icon: "🌊", name: "Differential Equations",
    blurb: "Variable separable, linear, exact and higher-order ODEs.",
    formulas: [
      ["Variable separable", "$\\dfrac{dy}{dx} = f(x)g(y) \\Rightarrow \\int \\dfrac{dy}{g(y)} = \\int f(x)\\,dx$"],
      ["Linear first order", "$\\dfrac{dy}{dx} + Py = Q$, integrating factor $= e^{\\int P\\,dx}$"],
      ["Exact equation", "$M\\,dx + N\\,dy = 0$ is exact if $\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x}$"],
      ["Second order, constant coeff.", "$ay'' + by' + cy = 0$: solve $am^2 + bm + c = 0$ for roots $m_1, m_2$"],
      ["Complementary function", "Distinct real roots: $y = C_1 e^{m_1 x} + C_2 e^{m_2 x}$"],
    ],
    example: {
      q: "Solve $\\dfrac{dy}{dx} = \\dfrac{y}{x}$.",
      a: "Separate: $\\dfrac{dy}{y} = \\dfrac{dx}{x}$. Integrate: $\\ln|y| = \\ln|x| + \\ln C$, so $y = Cx$.",
    },
  },
  {
    id: "laplace", icon: "🔁", name: "Laplace Transforms",
    blurb: "Standard transforms, inverse transforms, ODE solving.",
    formulas: [
      ["Definition", "$F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt$"],
      ["Standard pairs", "$\\mathcal{L}\\{1\\} = \\dfrac{1}{s}$, $\\quad \\mathcal{L}\\{t^n\\} = \\dfrac{n!}{s^{n+1}}$, $\\quad \\mathcal{L}\\{e^{at}\\} = \\dfrac{1}{s-a}$"],
      ["", "$\\mathcal{L}\\{\\sin at\\} = \\dfrac{a}{s^2 + a^2}$, $\\quad \\mathcal{L}\\{\\cos at\\} = \\dfrac{s}{s^2 + a^2}$"],
      ["Derivative rule", "$\\mathcal{L}\\{y'\\} = sY(s) - y(0)$, $\\quad \\mathcal{L}\\{y''\\} = s^2 Y(s) - sy(0) - y'(0)$"],
      ["First shifting", "$\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a)$"],
    ],
    example: {
      q: "Find $\\mathcal{L}\\{e^{2t}\\sin 3t\\}$.",
      a: "$\\mathcal{L}\\{\\sin 3t\\} = \\dfrac{3}{s^2 + 9}$. Shifting by $a = 2$: replace $s$ with $s - 2$ → $\\dfrac{3}{(s-2)^2 + 9}$.",
    },
  },
  {
    id: "numerical", icon: "🔢", name: "Numerical Methods",
    blurb: "Newton–Raphson, bisection, interpolation, Simpson's rule.",
    formulas: [
      ["Newton–Raphson", "$x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$"],
      ["Bisection", "Root stays in $[a, b]$ where $f(a)$ and $f(b)$ have opposite signs; halve each step"],
      ["Trapezoidal rule", "$\\int_a^b f \\approx \\dfrac{h}{2}\\left[y_0 + y_n + 2\\sum_{i=1}^{n-1} y_i\\right]$"],
      ["Simpson's 1/3 rule", "$\\int_a^b f \\approx \\dfrac{h}{3}\\left[y_0 + y_n + 4\\sum y_{\\text{odd}} + 2\\sum y_{\\text{even}}\\right]$"],
      ["Gauss elimination", "Reduce $[A \\mid b]$ to upper-triangular form, then back-substitute"],
    ],
    example: {
      q: "Use Newton–Raphson once to improve $x_0 = 1.5$ as a root of $f(x) = x^2 - 2$.",
      a: "$f(1.5) = 0.25$, $f'(x) = 2x$ so $f'(1.5) = 3$. $x_1 = 1.5 - \\dfrac{0.25}{3} \\approx 1.417$ (true $\\sqrt{2} \\approx 1.414$).",
    },
  },
  {
    id: "geometry", icon: "📏", name: "Coordinate Geometry",
    blurb: "Lines, circles, conic sections, distance formulas.",
    formulas: [
      ["Distance", "$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$"],
      ["Slope & line", "$m = \\dfrac{y_2-y_1}{x_2-x_1}$, line: $y - y_1 = m(x - x_1)$"],
      ["Circle", "$(x-h)^2 + (y-k)^2 = r^2$, centre $(h,k)$, radius $r$"],
      ["Parabola", "$y^2 = 4ax$: focus $(a, 0)$, directrix $x = -a$"],
      ["Ellipse", "$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$, eccentricity $e = \\sqrt{1 - \\dfrac{b^2}{a^2}}$"],
      ["Perpendicular lines", "$m_1 m_2 = -1$"],
    ],
    example: {
      q: "Find the centre and radius of $x^2 + y^2 - 6x + 4y - 12 = 0$.",
      a: "Complete squares: $(x-3)^2 + (y+2)^2 = 12 + 9 + 4 = 25$. Centre $(3, -2)$, radius $5$.",
    },
  },
  {
    id: "permutations", icon: "🔀", name: "Permutations & Combinations",
    blurb: "Counting, arrangements, selections, binomial theorem.",
    formulas: [
      ["Permutation", "${}^nP_r = \\dfrac{n!}{(n-r)!}$ (order matters)"],
      ["Combination", "${}^nC_r = \\dfrac{n!}{r!(n-r)!}$ (order does not matter)"],
      ["Circular arrangements", "$(n-1)!$ ways to seat $n$ people around a round table"],
      ["Repeated items", "$\\dfrac{n!}{p!\\,q!\\,r!}$ arrangements with repeats"],
      ["Binomial theorem", "$(x+y)^n = \\sum_{r=0}^{n} {}^nC_r\\, x^{n-r} y^r$"],
    ],
    example: {
      q: "In how many ways can a committee of 3 be chosen from 8 people?",
      a: "Order does not matter, so use combinations: ${}^8C_3 = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$ ways.",
    },
  },
];
