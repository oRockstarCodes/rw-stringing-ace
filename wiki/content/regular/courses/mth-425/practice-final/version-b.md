---
title: "Practice Final: Version B"
tags:
  - mth425
---

Worked solutions for the Version B practice final, one question at a time. Have the exam beside you and open **Show answer** for the question you want to check.

[[mth-425-practice-final-b-solutions.pdf|Short solutions as a PDF]]

### Question 1: The definition of the transform, and a trigonometric forcing term

<span class="answer-starts"></span>

**(a) Idea.** $f$ is zero before $t=3$, so the defining integral starts at 3.

$$
\mathcal L\{f\}=\int_0^\infty e^{-st}f(t)\,dt=\lim_{b\to\infty}\int_3^b2e^{-st}\,dt=\lim_{b\to\infty}\frac{2}{s}\left(e^{-3s}-e^{-sb}\right)
$$

For $s>0$, $e^{-sb}\to0$:

$$
\boxed{\mathcal L\{f\}=\frac{2e^{-3s}}{s},\quad s>0}
$$

**(b) Step 1. Write $g$ with a unit step:** $g(t)=2\sin t\,U(t-\pi)$.

**Step 2. Transform it.** The sine is not yet shifted, so use $\mathcal L\{g(t)U(t-a)\}=e^{-as}\mathcal L\{g(t+a)\}$. Since $\sin(t+\pi)=-\sin t$:

$$
\mathcal L\{g\}=-\frac{2e^{-\pi s}}{s^2+1}
$$

**Step 3. Solve for $Y$.** $(s+1)Y-1=\mathcal L\{g\}$, so

$$
Y=\frac{1}{s+1}-e^{-\pi s}\,\frac{2}{(s+1)(s^2+1)}
$$

**Step 4. Partial fractions.**

$$
\frac{2}{(s+1)(s^2+1)}=\frac{1}{s+1}-\frac{s}{s^2+1}+\frac{1}{s^2+1}\quad\longrightarrow\quad e^{-t}-\cos t+\sin t
$$

**Step 5. Shift by $\pi$.** Replace $t$ by $t-\pi$, using $\cos(t-\pi)=-\cos t$ and $\sin(t-\pi)=-\sin t$:

$$
\boxed{y=e^{-t}-\left(e^{-(t-\pi)}+\cos t-\sin t\right)U(t-\pi)}
$$

### Question 2: System of equations, both unknowns

<span class="answer-starts"></span>

**Step 1. Transform.**

$$
sX-1=4X-2Y,\qquad sY=X+Y
$$

**Step 2. Eliminate $Y$.** From the second, $Y=\dfrac{X}{s-1}$. The first becomes $(s-4)X+\dfrac{2X}{s-1}=1$.

**Step 3. Solve.** Multiplying by $s-1$ gives $(s^2-5s+6)X=s-1$, so

$$
X=\frac{s-1}{(s-2)(s-3)},\qquad Y=\frac{1}{(s-2)(s-3)}
$$

**Step 4. Partial fractions** (cover-up at $s=2$ and $s=3$):

$$
X=-\frac{1}{s-2}+\frac{2}{s-3},\qquad Y=-\frac{1}{s-2}+\frac{1}{s-3}
$$

$$
\boxed{x=2e^{3t}-e^{2t},\qquad y=e^{3t}-e^{2t}}
$$

Check: $x(0)=1$ and $y(0)=0$.

### Question 3: Vector functions and a directional derivative

<span class="answer-starts"></span>

**(a) Sketch.** $x^2+y^2=9$ while $z=4t$ climbs steadily, so this is a helix of radius 3. It turns counterclockwise seen from above and rises $8\pi$ in one turn.

![[mth-425-pf-b-q3.svg]]

**Derivatives.** Differentiate each component:

$$
\mathbf r'=\langle-3\sin t,\;3\cos t,\;4\rangle,\qquad\mathbf r''=\langle-3\cos t,\;-3\sin t,\;0\rangle
$$

$$
\boxed{\mathbf r'\cdot\mathbf r''=9\sin t\cos t-9\sin t\cos t=0}
$$

$$
\boxed{\mathbf r'\times\mathbf r''=\langle12\sin t,\;-12\cos t,\;9\rangle}
$$

**(b) Step 1. Speed.** $\lVert\mathbf r'\rVert=\sqrt{9\sin^2t+9\cos^2t+16}=5$.

**Step 2. Length.** $L=\int_0^\pi5\,dt=5\pi$.

**Step 3. Reparametrize.** $s=\int_0^t5\,du=5t$, so $t=s/5$:

$$
\boxed{L=5\pi,\qquad\mathbf r(s)=\left\langle3\cos\tfrac s5,\;3\sin\tfrac s5,\;\tfrac{4s}{5}\right\rangle}
$$

**(c) Step 1. Gradient.** $\nabla f=\langle y^2,\;2xy+z^3,\;3yz^2\rangle=\langle1,-3,-3\rangle$ at $(2,-1,1)$.

**Step 2. Unit direction.** $\overrightarrow{PQ}=\langle2,1,2\rangle$ has length 3, so $\mathbf u=\tfrac13\langle2,1,2\rangle$.

**Step 3. Dot.**

$$
\boxed{D_{\mathbf u}f=\frac{2-3-6}{3}=-\frac73}
$$

### Question 4: Path dependence and a potential function

<span class="answer-starts"></span>

**(a) Test.** $P=y^2$ and $Q=xy$ give $P_y=2y$ but $Q_x=y$. They differ, so $\mathbf F$ is **not** conservative.

**Along $y=x$** (so $dy=dx$):

$$
\int_0^1(x^2+x^2)\,dx=\boxed{\frac23}
$$

**Along $y=x^2$** (so $dy=2x\,dx$):

$$
\int_0^1\left(x^4+x^3\cdot2x\right)dx=\int_0^13x^4\,dx=\boxed{\frac35}
$$

Same endpoints, different answers: exactly what "not conservative" means.

**(b) Step 1. Test.** $P_y=2x=Q_x$ on the whole plane, which has no holes, so the integral is independent of the path.

**Step 2. Potential.** $\phi_x=2xy+\cos x$ gives $\phi=x^2y+\sin x+g(y)$. Then $\phi_y=x^2+g'(y)=x^2-2y$, so $g=-y^2$:

$$
\phi=x^2y+\sin x-y^2
$$

**Step 3. Evaluate.**

$$
\int_C\mathbf G\cdot d\mathbf r=\phi(\pi,1)-\phi(0,0)=\boxed{\pi^2-1}
$$

### Question 5: Green's theorem and surface area

<span class="answer-starts"></span>

**(a) Step 1. Orientation.** The triangle is traversed clockwise, so Green's theorem gets a minus sign.

**Step 2. Integrand.** $Q_x-P_y=2x-2y$. The terms $\cos(x^2)$ and $e^{y^2}$ drop out.

**Step 3. Integrate** over the triangle $x,y\ge0$, $x+y\le1$:

$$
-\int_0^1\!\!\int_0^{1-x}(2x-2y)\,dy\,dx=-\int_0^1\left[2x(1-x)-(1-x)^2\right]dx=-\left(\frac13-\frac13\right)=\boxed{0}
$$

The region is symmetric in $x$ and $y$, so the two terms cancel. A zero around one closed path does **not** make the field conservative: here $P_y\ne Q_x$.

**(b) Step 1. Surface element.** For $z=x^2+y^2$: $dS=\sqrt{1+4x^2+4y^2}\,dA$.

**Step 2. Shadow.** $z<2$ means $r\le\sqrt2$.

**Step 3. Polar integral**, with $u=1+4r^2$, $du=8r\,dr$:

$$
\int_0^{2\pi}\!\!\int_0^{\sqrt2}\sqrt{1+4r^2}\,r\,dr\,d\theta=2\pi\Big[\tfrac1{12}(1+4r^2)^{3/2}\Big]_0^{\sqrt2}=2\pi\cdot\frac{27-1}{12}
$$

$$
\boxed{\frac{13\pi}{3}}
$$

### Question 6: A region between curves, and polar coordinates

<span class="answer-starts"></span>

**(a) Step 1. Region.** $2x^2=1+x^2$ gives $x=\pm1$, and $2x^2$ is the lower curve.

**Step 2. Inner integral.**

$$
\int_{2x^2}^{1+x^2}(x+2y)\,dy=x(1-x^2)+(1+x^2)^2-4x^4=(x-x^3)+(1+2x^2-3x^4)
$$

**Step 3. Outer integral.** The odd part $x-x^3$ integrates to zero over $[-1,1]$:

$$
2\int_0^1(1+2x^2-3x^4)\,dx=2\left(1+\frac23-\frac35\right)=\boxed{\frac{32}{15}}
$$

**(b) Idea.** $x^2+y^2$ in the exponent and a circular boundary: use polar.

The limits $0\le y\le\sqrt{4-x^2}$, $0\le x\le2$ describe a quarter disk of radius 2:

$$
\int_0^{\pi/2}\!\!\int_0^2e^{-r^2}r\,dr\,d\theta=\frac\pi2\Big[-\tfrac12e^{-r^2}\Big]_0^2=\boxed{\frac\pi4\left(1-e^{-4}\right)}
$$

### Question 7: Verifying Stokes' theorem

<span class="answer-starts"></span>

**Idea.** Compute each side separately and compare.

**Line integral.** The boundary is $z=0$: $x=2\cos t$, $y=2\sin t$, counterclockwise for an upward normal.

$$
\oint_C3y\,dx-x\,dy+z^2\,dz=\int_0^{2\pi}\left(-12\sin^2t-4\cos^2t\right)dt=-12\pi-4\pi=-16\pi
$$

**Surface integral.** $\nabla\times\mathbf F=\langle0,0,-1-3\rangle=\langle0,0,-4\rangle$. For $z=4-x^2-y^2$ oriented upward, $\mathbf n\,dS=\langle2x,2y,1\rangle\,dA$:

$$
\iint_{x^2+y^2\le4}(-4)\,dA=-4\cdot4\pi=-16\pi
$$

$$
\boxed{\text{Both sides equal }-16\pi}
$$

### Question 8: Divergence, curl and a tetrahedron

<span class="answer-starts"></span>

**(a)** For $\mathbf F=\langle x^2,xy,z\rangle$:

$$
\boxed{\operatorname{div}\mathbf F=2x+x+1=3x+1}
$$

$$
\boxed{\operatorname{curl}\mathbf F=\langle0-0,\;0-0,\;y-0\rangle=\langle0,0,y\rangle}
$$

**(b) Step 1.** By the divergence theorem the flux is $\iiint_D(3x+1)\,dV$.

**Step 2. Volume** of the tetrahedron with intercepts 2: $V=\tfrac16\cdot2^3=\tfrac43$.

**Step 3. $\iiint x\,dV$.** The centroid of a tetrahedron is the average of its four corners, so $\bar x=\tfrac12$ and $\iiint x\,dV=\bar xV=\tfrac23$. (Integrating $\int_0^2x\cdot\tfrac12(2-x)^2\,dx$ gives the same.)

$$
\boxed{\text{Flux}=3\cdot\tfrac23+\tfrac43=\frac{10}{3}}
$$

### Question 9: A line integral with respect to arc length, and a triple integral

<span class="answer-starts"></span>

**(a) Step 1. Parametrize:** $\mathbf r=\langle2t,t,2t\rangle$ for $0\le t\le1$.

**Step 2.** $ds=\lVert\mathbf r'\rVert\,dt=3\,dt$.

**Step 3.** $x+yz=2t+2t^2$:

$$
\int_0^1(2t+2t^2)\,3\,dt=3\left(1+\frac23\right)=\boxed{5}
$$

**(b) Step 1. In $z$:** $\int_0^{x+y}2z\,dz=(x+y)^2$.

**Step 2. In $y$:**

$$
\int_0^x(x+y)^2\,dy=\frac{(2x)^3-x^3}{3}=\frac{7x^3}{3}
$$

**Step 3. In $x$:**

$$
\int_0^1\frac{7x^3}{3}\,dx=\boxed{\frac{7}{12}}
$$
