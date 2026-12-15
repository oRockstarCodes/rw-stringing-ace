---
title: "Practice Final: Version B"
tags:
  - mth425
---

Solutions for the Version B practice final. Have the exam beside you: each question shows its answer, and **Show detailed solution** opens the steps.

[[mth-425-practice-final-b-solutions.pdf|Short solutions as a PDF]]

### Question 1: The definition of the transform, and a trigonometric forcing term

**(a)** $\mathcal L\{f\}=\dfrac{2e^{-3s}}{s},\quad s>0$

**(b)**

$$
y=e^{-t}-\left(e^{-(t-\pi)}+\cos t-\sin t\right)U(t-\pi)
$$

<span class="solution-starts"></span>

**(a) Idea.** $f$ is zero before $t=3$, so the defining integral starts at 3.

**Step 1. Write the definition.**

$$
\mathcal L\{f\}=\int_0^\infty e^{-st}f(t)\,dt=\int_0^3e^{-st}\cdot0\,dt+\int_3^\infty e^{-st}\cdot2\,dt
$$

**Step 2. Treat the improper integral as a limit.**

$$
\mathcal L\{f\}=\lim_{b\to\infty}\int_3^b2e^{-st}\,dt
$$

**Step 3. Antiderivative.** $\int2e^{-st}\,dt=-\dfrac2se^{-st}$, so

$$
\mathcal L\{f\}=\lim_{b\to\infty}\Big[-\frac2se^{-st}\Big]_3^b=\lim_{b\to\infty}\frac{2}{s}\left(e^{-3s}-e^{-sb}\right)
$$

**Step 4. Take the limit.** For $s>0$, $e^{-sb}\to0$:

$$
\boxed{\mathcal L\{f\}=\frac{2e^{-3s}}{s},\quad s>0}
$$

**(b) Step 1. Write $g$ with a unit step.** It is $0$ before $\pi$ and $2\sin t$ from $\pi$ on:

$$
g(t)=2\sin t\,U(t-\pi)
$$

**Step 2. Transform it.** The sine is not yet shifted, so use

$$
\mathcal L\{g(t)U(t-a)\}=e^{-as}\mathcal L\{g(t+a)\}
$$

Here $a=\pi$, and $2\sin(t+\pi)=-2\sin t$:

$$
\mathcal L\{g\}=e^{-\pi s}\mathcal L\{-2\sin t\}=-\frac{2e^{-\pi s}}{s^2+1}
$$

**Step 3. Transform the left side.** $\mathcal L\{y'\}=sY-y(0)=sY-1$, so

$$
sY-1+Y=-\frac{2e^{-\pi s}}{s^2+1}
$$

**Step 4. Solve for $Y$.**

$$
Y=\frac{1}{s+1}-e^{-\pi s}\,\frac{2}{(s+1)(s^2+1)}
$$

**Step 5. Partial fractions.** Set

$$
\frac{1}{(s+1)(s^2+1)}=\frac{A}{s+1}+\frac{Bs+C}{s^2+1}
$$

Multiply through by the denominator:

$$
1=A(s^2+1)+(Bs+C)(s+1)
$$

| Choose | Equation | Result |
|---|---|---|
| $s=-1$ | $1=2A$ | $A=\tfrac12$ |
| $s^2$ terms | $0=A+B$ | $B=-\tfrac12$ |
| constants | $1=A+C$ | $C=\tfrac12$ |

The fraction in $Y$ has a 2 on top, so double the constants:

$$
\frac{2}{(s+1)(s^2+1)}=\frac{1}{s+1}-\frac{s}{s^2+1}+\frac{1}{s^2+1}
$$

**Step 6. Invert each piece.** Call the result $h(t)$:

$$
h(t)=e^{-t}-\cos t+\sin t
$$

**Step 7. Apply the delay.** $e^{-\pi s}H(s)$ inverts to $h(t-\pi)U(t-\pi)$. Using $\cos(t-\pi)=-\cos t$ and $\sin(t-\pi)=-\sin t$:

$$
h(t-\pi)=e^{-(t-\pi)}+\cos t-\sin t
$$

**Step 8. Put it together.** The first term $\dfrac{1}{s+1}$ inverts to $e^{-t}$:

$$
\boxed{y=e^{-t}-\left(e^{-(t-\pi)}+\cos t-\sin t\right)U(t-\pi)}
$$

### Question 2: System of equations, both unknowns

$$
x=2e^{3t}-e^{2t},\qquad y=e^{3t}-e^{2t}
$$

<span class="solution-starts"></span>

**Idea.** Transform both equations, then solve the two algebra equations for $X$ and $Y$.

**Step 1. Transform.** With $x(0)=1$ and $y(0)=0$:

$$
sX-1=4X-2Y,\qquad sY-0=X+Y
$$

**Step 2. Get $Y$ from the second equation.** $(s-1)Y=X$, so $Y=\dfrac{X}{s-1}$.

**Step 3. Substitute into the first.**

$$
(s-4)X+\frac{2X}{s-1}=1
$$

**Step 4. Clear the fraction.** Multiply every term by $s-1$:

$$
\big[(s-4)(s-1)+2\big]X=s-1
$$

$$
(s^2-5s+6)X=s-1
$$

**Step 5. Solve.** Since $s^2-5s+6=(s-2)(s-3)$:

$$
X=\frac{s-1}{(s-2)(s-3)},\qquad Y=\frac{X}{s-1}=\frac{1}{(s-2)(s-3)}
$$

**Step 6. Partial fractions.** Each has the form $\dfrac{A}{s-2}+\dfrac{B}{s-3}$. Cover up one factor and evaluate at its root:

| Fraction | $A$ (at $s=2$) | $B$ (at $s=3$) |
|---|---|---|
| $X$ | $\dfrac{2-1}{2-3}=-1$ | $\dfrac{3-1}{3-2}=2$ |
| $Y$ | $\dfrac{1}{2-3}=-1$ | $\dfrac{1}{3-2}=1$ |

$$
X=-\frac{1}{s-2}+\frac{2}{s-3},\qquad Y=-\frac{1}{s-2}+\frac{1}{s-3}
$$

**Step 7. Invert** with $\mathcal L^{-1}\left\{\dfrac{1}{s-a}\right\}=e^{at}$:

$$
\boxed{x=2e^{3t}-e^{2t},\qquad y=e^{3t}-e^{2t}}
$$

Check: $x(0)=2-1=1$ and $y(0)=1-1=0$.

### Question 3: Vector functions and a directional derivative

**(a)** A helix of radius 3:

![[mth-425-pf-b-q3.svg]]

$$
\mathbf r'=\langle-3\sin t,\;3\cos t,\;4\rangle,\qquad\mathbf r''=\langle-3\cos t,\;-3\sin t,\;0\rangle
$$

$$
\mathbf r'\cdot\mathbf r''=0,\qquad\mathbf r'\times\mathbf r''=\langle12\sin t,\;-12\cos t,\;9\rangle
$$

**(b)** $L=5\pi$ and

$$
\mathbf r(s)=\left\langle3\cos\tfrac s5,\;3\sin\tfrac s5,\;\tfrac{4s}{5}\right\rangle
$$

**(c)** $D_{\mathbf u}f=-\dfrac73$

<span class="solution-starts"></span>

**(a) Sketch.** $x^2+y^2=9\cos^2t+9\sin^2t=9$ while $z=4t$ climbs steadily, so this is a helix of radius 3. It turns counterclockwise seen from above and rises $8\pi$ in one turn.

**Derivatives.** Differentiate each component, then differentiate again:

$$
\mathbf r'=\langle-3\sin t,\;3\cos t,\;4\rangle,\qquad\mathbf r''=\langle-3\cos t,\;-3\sin t,\;0\rangle
$$

**Dot product.** Multiply matching components and add:

$$
\mathbf r'\cdot\mathbf r''=(-3\sin t)(-3\cos t)+(3\cos t)(-3\sin t)+(4)(0)
$$

$$
\boxed{\mathbf r'\cdot\mathbf r''=9\sin t\cos t-9\sin t\cos t=0}
$$

**Cross product.** Expand the determinant one component at a time:

| Component | Work | Result |
|---|---|---|
| $\mathbf i$ | $(3\cos t)(0)-(4)(-3\sin t)$ | $12\sin t$ |
| $\mathbf j$ | $(4)(-3\cos t)-(-3\sin t)(0)$ | $-12\cos t$ |
| $\mathbf k$ | $(-3\sin t)(-3\sin t)-(3\cos t)(-3\cos t)$ | $9\sin^2t+9\cos^2t=9$ |

$$
\boxed{\mathbf r'\times\mathbf r''=\langle12\sin t,\;-12\cos t,\;9\rangle}
$$

**(b) Step 1. Speed.**

$$
\lVert\mathbf r'\rVert=\sqrt{9\sin^2t+9\cos^2t+16}=\sqrt{9+16}=5
$$

**Step 2. Length.** $L=\int_0^\pi\lVert\mathbf r'\rVert\,dt=\int_0^\pi5\,dt=5\pi$.

**Step 3. Arc length parameter.** $s=\int_0^t5\,du=5t$, so $t=s/5$.

**Step 4. Replace $t$ by $s/5$** in $\mathbf r(t)$:

$$
\boxed{L=5\pi,\qquad\mathbf r(s)=\left\langle3\cos\tfrac s5,\;3\sin\tfrac s5,\;\tfrac{4s}{5}\right\rangle}
$$

**(c) Step 1. Partial derivatives** of $f=xy^2+yz^3$:

$$
f_x=y^2,\qquad f_y=2xy+z^3,\qquad f_z=3yz^2
$$

**Step 2. Gradient at $(2,-1,1)$:**

$$
\nabla f=\langle(-1)^2,\;2(2)(-1)+1^3,\;3(-1)(1)^2\rangle=\langle1,-3,-3\rangle
$$

**Step 3. Unit direction.** $\overrightarrow{PQ}=Q-P=\langle2,1,2\rangle$ has length $\sqrt{4+1+4}=3$, so $\mathbf u=\tfrac13\langle2,1,2\rangle$.

**Step 4. Dot.** $D_{\mathbf u}f=\nabla f\cdot\mathbf u$:

$$
\boxed{D_{\mathbf u}f=\frac{2-3-6}{3}=-\frac73}
$$

### Question 4: Path dependence and a potential function

**(a)** Not conservative. The integral is $\dfrac23$ along $y=x$ and $\dfrac35$ along $y=x^2$.

**(b)** $P_y=Q_x=2x$ everywhere, so it is independent of the path. The value is $\pi^2-1$.

<span class="solution-starts"></span>

**(a) Step 1. Name the parts.** $\mathbf F=P\,\mathbf i+Q\,\mathbf j$ with $P=y^2$ and $Q=xy$.

**Step 2. Test.** A conservative field has $P_y=Q_x$. Here $P_y=2y$ but $Q_x=y$. They differ, so $\mathbf F$ is **not** conservative.

**Step 3. Set up the integral.**

$$
\int_C\mathbf F\cdot d\mathbf r=\int_CP\,dx+Q\,dy=\int_Cy^2\,dx+xy\,dy
$$

**Step 4. Put each path in.** Replace every $y$ and $dy$:

| Path | $dy$ | $y^2\,dx$ | $xy\,dy$ | Total |
|---|---|---|---|---|
| $y=x$ | $dx$ | $x^2\,dx$ | $x^2\,dx$ | $2x^2\,dx$ |
| $y=x^2$ | $2x\,dx$ | $x^4\,dx$ | $2x^4\,dx$ | $3x^4\,dx$ |

**Step 5. Along $y=x$:**

$$
\int_0^12x^2\,dx=\Big[\tfrac23x^3\Big]_0^1=\boxed{\frac23}
$$

**Step 6. Along $y=x^2$:**

$$
\int_0^13x^4\,dx=\Big[\tfrac35x^5\Big]_0^1=\boxed{\frac35}
$$

Same endpoints, different answers: exactly what "not conservative" means.

**(b) Step 1. Test.** $P=2xy+\cos x$ and $Q=x^2-2y$ give $P_y=2x=Q_x$. This holds on the whole plane, which has no holes, so the integral is independent of the path.

**Step 2. Integrate $\phi_x=P$ in $x$.** The "constant" may depend on $y$:

$$
\phi=\int(2xy+\cos x)\,dx=x^2y+\sin x+g(y)
$$

**Step 3. Match $\phi_y=Q$.** Differentiating gives $\phi_y=x^2+g'(y)$, so

$$
x^2+g'(y)=x^2-2y
$$

Then $g'(y)=-2y$ and $g(y)=-y^2$:

$$
\phi=x^2y+\sin x-y^2
$$

**Step 4. Evaluate at the endpoints.**

| Point | $\phi$ |
|---|---|
| $(\pi,1)$ | $\pi^2(1)+\sin\pi-1^2=\pi^2-1$ |
| $(0,0)$ | $0+\sin0-0=0$ |

$$
\int_C\mathbf G\cdot d\mathbf r=\phi(\pi,1)-\phi(0,0)=\boxed{\pi^2-1}
$$

### Question 5: Green's theorem and surface area

**(a)** $0$

**(b)** $\dfrac{13\pi}{3}$

<span class="solution-starts"></span>

**(a) Step 1. Orientation.** Green's theorem assumes counterclockwise. This triangle is traversed clockwise, so it gets a minus sign:

$$
\oint_CP\,dx+Q\,dy=-\iint_R(Q_x-P_y)\,dA
$$

**Step 2. Integrand.** $P=\cos(x^2)+y^2$ and $Q=x^2+e^{y^2}$, so $P_y=2y$ and $Q_x=2x$:

$$
Q_x-P_y=2x-2y
$$

The terms $\cos(x^2)$ and $e^{y^2}$ drop out.

**Step 3. Limits.** The triangle is $0\le x\le1$, $0\le y\le1-x$.

**Step 4. Inner integral.**

$$
\int_0^{1-x}(2x-2y)\,dy=\Big[2xy-y^2\Big]_0^{1-x}=2x(1-x)-(1-x)^2
$$

Expanding gives $-3x^2+4x-1$.

**Step 5. Outer integral,** with the minus sign:

$$
-\int_0^1(-3x^2+4x-1)\,dx=-\Big[-x^3+2x^2-x\Big]_0^1=-(-1+2-1)=\boxed{0}
$$

The region is symmetric in $x$ and $y$, so the two terms cancel. A zero around one closed path does **not** make the field conservative: here $P_y\ne Q_x$.

**(b) Step 1. Surface area formula.**

$$
A=\iint\sqrt{1+z_x^2+z_y^2}\,dA
$$

For $z=x^2+y^2$, $z_x=2x$ and $z_y=2y$, so $dS=\sqrt{1+4x^2+4y^2}\,dA$.

**Step 2. Shadow.** $z\le2$ means $x^2+y^2\le2$, so $r\le\sqrt2$.

**Step 3. Polar form,** with $dA=r\,dr\,d\theta$:

$$
A=\int_0^{2\pi}\!\!\int_0^{\sqrt2}\sqrt{1+4r^2}\,r\,dr\,d\theta
$$

**Step 4. Substitute** $u=1+4r^2$, $du=8r\,dr$. The limits become $u=1$ to $u=9$:

$$
\int_0^{\sqrt2}\sqrt{1+4r^2}\,r\,dr=\frac18\int_1^9u^{1/2}\,du=\frac18\Big[\tfrac23u^{3/2}\Big]_1^9=\frac{27-1}{12}=\frac{13}{6}
$$

**Step 5. The $\theta$ integral** contributes $2\pi$:

$$
\boxed{\frac{13\pi}{3}}
$$

### Question 6: A region between curves, and polar coordinates

**(a)** $\dfrac{32}{15}$

**(b)** $\dfrac\pi4\left(1-e^{-4}\right)$

<span class="solution-starts"></span>

**(a) Step 1. Where the curves meet.** $2x^2=1+x^2$ gives $x^2=1$, so $x=\pm1$.

**Step 2. Which is on top.** At $x=0$, $2x^2=0$ and $1+x^2=1$, so $2x^2$ is the lower curve:

$$
\int_{-1}^1\int_{2x^2}^{1+x^2}(x+2y)\,dy\,dx
$$

**Step 3. Inner integral.**

$$
\int_{2x^2}^{1+x^2}(x+2y)\,dy=\Big[xy+y^2\Big]_{2x^2}^{1+x^2}
$$

$$
=x(1+x^2-2x^2)+(1+x^2)^2-4x^4
$$

$$
=(x-x^3)+(1+2x^2-3x^4)
$$

**Step 4. Outer integral.** The odd part $x-x^3$ integrates to zero over $[-1,1]$. The even part is twice its integral from 0 to 1:

$$
2\int_0^1(1+2x^2-3x^4)\,dx=2\Big[x+\tfrac23x^3-\tfrac35x^5\Big]_0^1
$$

$$
=2\left(1+\frac23-\frac35\right)=\boxed{\frac{32}{15}}
$$

**(b) Idea.** $x^2+y^2$ in the exponent and a circular boundary: use polar.

**Step 1. Region.** $0\le y\le\sqrt{4-x^2}$ with $0\le x\le2$ is a quarter disk of radius 2, so $0\le r\le2$ and $0\le\theta\le\pi/2$.

**Step 2. Convert.** $x^2+y^2=r^2$ and $dA=r\,dr\,d\theta$:

$$
\int_0^{\pi/2}\!\!\int_0^2e^{-r^2}r\,dr\,d\theta
$$

**Step 3. Inner integral.** With $u=r^2$, $du=2r\,dr$:

$$
\int_0^2e^{-r^2}r\,dr=\Big[-\tfrac12e^{-r^2}\Big]_0^2=\tfrac12\left(1-e^{-4}\right)
$$

**Step 4. The $\theta$ integral** contributes $\pi/2$:

$$
\boxed{\frac\pi4\left(1-e^{-4}\right)}
$$

### Question 7: Verifying Stokes' theorem

The line integral and the surface integral both equal $-16\pi$.

<span class="solution-starts"></span>

**Idea.** Compute each side separately and compare:

$$
\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS
$$

**Line integral, step 1. The boundary.** The paraboloid meets $z=0$ where $x^2+y^2=4$. An upward normal means counterclockwise:

$$
x=2\cos t,\quad y=2\sin t,\quad z=0,\qquad0\le t\le2\pi
$$

**Step 2. Differentials.** $dx=-2\sin t\,dt$, $dy=2\cos t\,dt$, $dz=0$.

**Step 3. Substitute.**

$$
\oint_C3y\,dx-x\,dy+z^2\,dz=\int_0^{2\pi}\left(-12\sin^2t-4\cos^2t\right)dt
$$

**Step 4. Integrate.** Over a full period, $\int\sin^2t\,dt=\int\cos^2t\,dt=\pi$:

$$
=-12\pi-4\pi=-16\pi
$$

**Surface integral, step 1. Curl** of $\mathbf F=\langle3y,-x,z^2\rangle$:

$$
\nabla\times\mathbf F=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle=\langle0,\;0,\;-1-3\rangle=\langle0,0,-4\rangle
$$

**Step 2. Normal.** For $z=4-x^2-y^2$ oriented upward:

$$
\mathbf n\,dS=\langle-z_x,-z_y,1\rangle\,dA=\langle2x,2y,1\rangle\,dA
$$

**Step 3. Dot.** $\langle0,0,-4\rangle\cdot\langle2x,2y,1\rangle=-4$.

**Step 4. Integrate** over the disk of radius 2, whose area is $4\pi$:

$$
\iint_{x^2+y^2\le4}(-4)\,dA=-4\cdot4\pi=-16\pi
$$

$$
\boxed{\text{Both sides equal }-16\pi}
$$

### Question 8: Divergence, curl and a tetrahedron

**(a)** $\operatorname{div}\mathbf F=3x+1$ and $\operatorname{curl}\mathbf F=\langle0,0,y\rangle$

**(b)** Flux $=\dfrac{10}{3}$

<span class="solution-starts"></span>

**(a) Divergence.** Differentiate each component by its own variable and add, for $\mathbf F=\langle x^2,xy,z\rangle$:

$$
\boxed{\operatorname{div}\mathbf F=2x+x+1=3x+1}
$$

**Curl.** Use $\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle$ with $P=x^2$, $Q=xy$, $R=z$:

$$
\boxed{\operatorname{curl}\mathbf F=\langle0-0,\;0-0,\;y-0\rangle=\langle0,0,y\rangle}
$$

**(b) Step 1. Apply the divergence theorem.**

$$
\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_D(3x+1)\,dV
$$

**Step 2. Limits.** Under the plane $x+y+z=2$ in the first octant:

$$
\int_0^2\!\int_0^{2-x}\!\int_0^{2-x-y}(3x+1)\,dz\,dy\,dx
$$

**Step 3. In $z$.** The integrand has no $z$, so it is multiplied by the height:

$$
(3x+1)(2-x-y)
$$

**Step 4. In $y$.**

$$
\int_0^{2-x}(3x+1)(2-x-y)\,dy=(3x+1)\frac{(2-x)^2}{2}
$$

Expanding gives $\tfrac12\left(3x^3-11x^2+8x+4\right)$.

**Step 5. In $x$.**

$$
\frac12\Big[\tfrac34x^4-\tfrac{11}{3}x^3+4x^2+4x\Big]_0^2=\frac12\left(12-\frac{88}{3}+16+8\right)=\frac{10}{3}
$$

**Shortcut to check it.** The volume is $V=\tfrac16\cdot2^3=\tfrac43$. A tetrahedron's centroid is the average of its four corners, so $\bar x=\tfrac{2+0+0+0}{4}=\tfrac12$ and $\iiint x\,dV=\bar xV=\tfrac23$:

$$
\boxed{\text{Flux}=3\cdot\tfrac23+\tfrac43=\frac{10}{3}}
$$

### Question 9: A line integral with respect to arc length, and a triple integral

**(a)** $5$

**(b)** $\dfrac{7}{12}$

<span class="solution-starts"></span>

**(a) Step 1. Parametrize** the segment from $(0,0,0)$ to $(2,1,2)$:

$$
\mathbf r(t)=\langle2t,\;t,\;2t\rangle,\qquad0\le t\le1
$$

**Step 2. Find $ds$.**

$$
ds=\lVert\mathbf r'(t)\rVert\,dt=\sqrt{4+1+4}\,dt=3\,dt
$$

**Step 3. Put the path into the integrand.** $x+yz=2t+(t)(2t)=2t+2t^2$.

**Step 4. Integrate.**

$$
\int_0^1(2t+2t^2)\,3\,dt=3\Big[t^2+\tfrac23t^3\Big]_0^1=3\left(1+\frac23\right)=\boxed{5}
$$

**(b) Step 1. In $z$:**

$$
\int_0^{x+y}2z\,dz=\Big[z^2\Big]_0^{x+y}=(x+y)^2
$$

**Step 2. In $y$,** treating $x$ as a constant:

$$
\int_0^x(x+y)^2\,dy=\Big[\tfrac13(x+y)^3\Big]_0^x=\frac{(2x)^3-x^3}{3}=\frac{7x^3}{3}
$$

**Step 3. In $x$:**

$$
\int_0^1\frac{7x^3}{3}\,dx=\Big[\tfrac{7}{12}x^4\Big]_0^1=\boxed{\frac{7}{12}}
$$
