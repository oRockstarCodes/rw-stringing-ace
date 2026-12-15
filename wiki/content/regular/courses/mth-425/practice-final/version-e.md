---
title: "Practice Final: Version E"
tags:
  - mth425
---

Solutions for the Version E practice final. Have the exam beside you: each question shows its answer, and **Show detailed solution** opens the steps.

[[mth-425-practice-final-e-solutions.pdf|Short solutions as a PDF]]

### Question 1: Direct transforms, and a repeated root

**(a)**

$$
\frac{1}{2s}+\frac{s}{2(s^2+36)}+\frac{2}{(s+2)^3}+\frac{2}{s^2-4}
$$

$$
\mathcal L\{t^2U(t-1)\}=e^{-s}\left(\frac{2}{s^3}+\frac{2}{s^2}+\frac1s\right)
$$

**(b)** $y=e^{-t}\left(1+2t+t^3\right)$

<span class="solution-starts"></span>

**(a) Step 1. Rewrite** what the table cannot take directly:

$$
\cos^23t=\tfrac12+\tfrac12\cos6t,\qquad\sinh2t=\tfrac12\left(e^{2t}-e^{-2t}\right)
$$

**Step 2. Transform term by term.**

| Term | Rule | Transform |
|---|---|---|
| $\tfrac12+\tfrac12\cos6t$ | $1$ and $\cos kt$ | $\dfrac{1}{2s}+\dfrac{s}{2(s^2+36)}$ |
| $t^2e^{-2t}$ | $t^2$, with $s$ shifted to $s+2$ | $\dfrac{2}{(s+2)^3}$ |
| $\sinh2t$ | $\tfrac12\left(\frac{1}{s-2}-\frac{1}{s+2}\right)$ | $\dfrac{2}{s^2-4}$ |

$$
\boxed{\frac{1}{2s}+\frac{s}{2(s^2+36)}+\frac{2}{(s+2)^3}+\frac{2}{s^2-4}}
$$

**Step 3.** For $t^2U(t-1)$ use $\mathcal L\{g(t)U(t-a)\}=e^{-as}\mathcal L\{g(t+a)\}$ with

$$
g(t+1)=(t+1)^2=t^2+2t+1
$$

$$
\boxed{\mathcal L\{t^2U(t-1)\}=e^{-s}\left(\frac{2}{s^3}+\frac{2}{s^2}+\frac1s\right)}
$$

**(b) Step 1. Transform the left side.** With $y(0)=y'(0)=1$:

$$
\mathcal L\{y''\}=s^2Y-s-1,\qquad\mathcal L\{2y'\}=2sY-2
$$

**Step 2. Transform the right side.** $\mathcal L\{6te^{-t}\}=\dfrac{6}{(s+1)^2}$, so

$$
(s^2+2s+1)Y-s-3=\frac{6}{(s+1)^2}
$$

**Step 3. Solve.** $s^2+2s+1=(s+1)^2$, so

$$
Y=\frac{s+3}{(s+1)^2}+\frac{6}{(s+1)^4}
$$

**Step 4. Split,** writing $s+3=(s+1)+2$:

$$
Y=\frac{1}{s+1}+\frac{2}{(s+1)^2}+\frac{6}{(s+1)^4}
$$

**Step 5. Invert** with $\dfrac{n!}{(s+1)^{n+1}}\to t^ne^{-t}$:

$$
\boxed{y=e^{-t}\left(1+2t+t^3\right)}
$$

### Question 2: A system with a repeated root

$x=(1+t)e^{2t},\qquad y=te^{2t}$

<span class="solution-starts"></span>

**Step 1. Transform.** With $x(0)=1$, $y(0)=0$:

$$
sX-1=3X-Y,\qquad sY=X+Y
$$

**Step 2. Get $Y$ from the second.** $(s-1)Y=X$, so $Y=\dfrac{X}{s-1}$.

**Step 3. Substitute into the first.**

$$
(s-3)X+\frac{X}{s-1}=1
$$

**Step 4. Solve.** Multiply by $s-1$: $\big[(s-3)(s-1)+1\big]X=s-1$, and the bracket is $s^2-4s+4=(s-2)^2$:

$$
X=\frac{s-1}{(s-2)^2},\qquad Y=\frac{1}{(s-2)^2}
$$

**Step 5. Split $X$,** writing $s-1=(s-2)+1$:

$$
X=\frac{1}{s-2}+\frac{1}{(s-2)^2}
$$

**Step 6. Invert.** $\dfrac{1}{s-2}\to e^{2t}$ and $\dfrac{1}{(s-2)^2}\to te^{2t}$:

$$
\boxed{x=(1+t)e^{2t},\qquad y=te^{2t}}
$$

### Question 3: Directional derivative, level curve and normal line

**(a)** $D_{\mathbf u}f=-\dfrac{3+2\sqrt3}{3}$

**(b)** Level curve $y=x^2+1$, tangent line $y=4x-3$.

![[mth-425-pf-e-q3.svg]]

**(c)**

$$
\frac{x-1}{6}=\frac{y-2}{3}=\frac{z-3}{2}
$$

<span class="solution-starts"></span>

**(a) Step 1. Partial derivatives** of $f=x^2y\sin z+y^2\cos z$, evaluated at $(1,2,\pi/6)$, where $\sin z=\tfrac12$ and $\cos z=\tfrac{\sqrt3}{2}$:

| Partial | Formula | Value |
|---|---|---|
| $f_x$ | $2xy\sin z$ | $2$ |
| $f_y$ | $x^2\sin z+2y\cos z$ | $\tfrac12+2\sqrt3$ |
| $f_z$ | $x^2y\cos z-y^2\sin z$ | $\sqrt3-2$ |

$$
\nabla f=\left\langle2,\;\tfrac12+2\sqrt3,\;\sqrt3-2\right\rangle
$$

**Step 2. Unit direction.** $\langle1,-2,2\rangle$ has length 3, so $\mathbf u=\tfrac13\langle1,-2,2\rangle$.

**Step 3. Dot.**

$$
\boxed{D_{\mathbf u}f=\frac{2-(1+4\sqrt3)+(2\sqrt3-4)}{3}=-\frac{3+2\sqrt3}{3}}
$$

**(b) Step 1. Level value.** $f(2,5)=5-4=1$, so the level curve is $y-x^2=1$, the parabola $y=x^2+1$.

**Step 2. Gradient.** $\nabla f=\langle-2x,1\rangle=\langle-4,1\rangle$ at $(2,5)$, perpendicular to the curve.

**Step 3. Tangent line:** $-4(x-2)+(y-5)=0$.

$$
\boxed{y=4x-3}
$$

**(c) Step 1. Gradient.** With $F=xyz$, $\nabla F=\langle yz,xz,xy\rangle=\langle6,3,2\rangle$ at $(1,2,3)$.

**Step 2. Normal line,** through $(1,2,3)$ in that direction:

$$
\boxed{\frac{x-1}{6}=\frac{y-2}{3}=\frac{z-3}{2}}
$$

### Question 4: Curl, divergence and a piecewise path

**(a)** $\operatorname{curl}\mathbf F=\langle-2yz,\;-2xz,\;-x^2\rangle$, so $\mathbf F$ is not conservative. $\operatorname{div}(\operatorname{curl}\mathbf F)=0$.

**(b)** $\operatorname{div}\mathbf F=-2$, so the point is a sink.

**(c)** $12$

<span class="solution-starts"></span>

**(a) Step 1. Curl,** $\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle$, with $P=x^2y$, $Q=yz^2$, $R=zx^2$:

$$
\boxed{\operatorname{curl}\mathbf F=\langle-2yz,\;-2xz,\;-x^2\rangle}
$$

It is not zero, so $\mathbf F$ is **not** conservative.

**Step 2. Verify $\operatorname{div}(\operatorname{curl}\mathbf F)=0$:**

$$
\frac{\partial}{\partial x}(-2yz)+\frac{\partial}{\partial y}(-2xz)+\frac{\partial}{\partial z}(-x^2)=0+0+0=0
$$

**(b)** $\operatorname{div}\mathbf F=P_x+Q_y+R_z=2xy+z^2+x^2$. At $(1,-2,1)$:

$$
\boxed{\operatorname{div}\mathbf F=-4+1+1=-2}
$$

Negative divergence means net flow inward, so the point is a **sink**.

**(c) Split the path** into its two segments:

| Segment | On it | $y\,dx+x^2\,dy$ | Integral |
|---|---|---|---|
| $(0,0)\to(2,0)$ | $y=0$, $dy=0$ | $0$ | $0$ |
| $(2,0)\to(2,3)$ | $x=2$, $dx=0$ | $4\,dy$ | $12$ |

$$
\int_0^34\,dy=\boxed{12}
$$

### Question 5: Green's theorem on a half annulus, and a parabolic cylinder

**(a)** $\dfrac{15\pi}{4}$

**(b)** $\dfrac{13}{2}$

<span class="solution-starts"></span>

**(a) Step 1. Integrand.** $P=\tan^{-1}x-\dfrac{y^3}{3}$ and $Q=\dfrac{x^3}{3}+\ln(1+y^2)$:

$$
Q_x-P_y=x^2-(-y^2)=x^2+y^2
$$

The $\tan^{-1}x$ and $\ln(1+y^2)$ terms drop out.

**Step 2. Region.** The upper half annulus: $1\le r\le2$, $0\le\theta\le\pi$.

**Step 3. Polar integral.**

$$
\int_0^\pi\!\!\int_1^2r^2\cdot r\,dr\,d\theta=\pi\Big[\tfrac14r^4\Big]_1^2=\pi\cdot\frac{16-1}{4}=\boxed{\frac{15\pi}{4}}
$$

**(b) Step 1. Surface element.** The surface is a graph over the $xz$-plane, $y=x^2$:

$$
dS=\sqrt{1+y_x^2+y_z^2}\,dx\,dz=\sqrt{1+4x^2}\,dx\,dz
$$

**Step 2. Set up,** with $0\le x\le\sqrt2$ and $0\le z\le3$:

$$
\int_0^3\!\!\int_0^{\sqrt2}x\sqrt{1+4x^2}\,dx\,dz
$$

**Step 3. Inner integral.** With $u=1+4x^2$, $du=8x\,dx$, $u$ from 1 to 9:

$$
\frac18\int_1^9u^{1/2}\,du=\frac1{12}\Big[u^{3/2}\Big]_1^9=\frac{27-1}{12}
$$

**Step 4. The $z$ integral** contributes 3:

$$
3\cdot\frac{27-1}{12}=\boxed{\frac{13}{2}}
$$

### Question 6: Choosing the order, and a wedge

**(a)** $\dfrac{1-e^{-4}}{2}$

**(b)** $V=\dfrac{9\pi}{4}$

<span class="solution-starts"></span>

**(a) Idea.** $e^{-y^2}$ cannot be integrated in $y$ first, so integrate in $x$ first.

**Step 1. Limits.** The region is $0\le x\le y$, $0\le y\le2$:

$$
\int_0^2\!\!\int_0^ye^{-y^2}\,dx\,dy
$$

**Step 2. Inner integral.** The integrand is constant in $x$, so it gives $ye^{-y^2}$.

**Step 3. Substitute** $u=y^2$, $du=2y\,dy$, with $u$ from 0 to 4:

$$
\int_0^2ye^{-y^2}\,dy=\frac12\int_0^4e^{-u}\,du=\boxed{\frac{1-e^{-4}}{2}}
$$

**(b) Step 1. Shadow.** In the first octant, between the planes $x=0$ and $y=x$: that is $\tfrac\pi4\le\theta\le\tfrac\pi2$, with $0\le r\le3$.

**Step 2. Height.** From $z=0$ up to $\sqrt{9-r^2}$.

**Step 3. Set up and integrate.**

$$
V=\int_{\pi/4}^{\pi/2}\!\int_0^3\sqrt{9-r^2}\,r\,dr\,d\theta
$$

The $r$ integral is $\Big[-\tfrac13(9-r^2)^{3/2}\Big]_0^3=\tfrac13\cdot27=9$, and the angle is $\tfrac\pi4$:

$$
\boxed{V=\frac{9\pi}{4}}
$$

### Question 7: Stokes' theorem on a triangle

$\displaystyle\oint_C\mathbf F\cdot d\mathbf r=-9$

<span class="solution-starts"></span>

**Idea.** Use the flux of the curl through the triangle that $C$ bounds.

**Step 1. Curl.** For $\mathbf F=\langle2y,3z,x\rangle$:

$$
\nabla\times\mathbf F=\langle0-3,\;0-1,\;0-2\rangle=\langle-3,-1,-2\rangle
$$

**Step 2. Surface.** $z=2-2x-y$ with upward normal:

$$
\mathbf n\,dS=\langle-z_x,-z_y,1\rangle\,dA=\langle2,1,1\rangle\,dA
$$

**Step 3. Dot.** $(\nabla\times\mathbf F)\cdot\mathbf n\,dS=(-6-1-2)\,dA=-9\,dA$.

**Step 4. Shadow.** The triangle $x,y\ge0$, $2x+y\le2$ has legs 1 and 2, so its area is $\tfrac12\cdot1\cdot2=1$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=-9}
$$

### Question 8: The divergence theorem, twice

**(a)** $\dfrac{2916\pi}{5}$

**(b)** $\dfrac{416}{5}$

<span class="solution-starts"></span>

**(a) Step 1.** $\operatorname{div}\mathbf F=3x^2+3y^2+3z^2=3\rho^2$.

**Step 2. Apply the divergence theorem** to get a triple integral over the ball $D$, in spherical coordinates with $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$:

$$
\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_D3\rho^2\,dV=\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^33\rho^4\sin\phi\,d\rho\,d\phi\,d\theta
$$

**Step 3. The angle integrals.** $\int_0^{2\pi}d\theta=2\pi$ and $\int_0^\pi\sin\phi\,d\phi=2$, which give $4\pi$.

**Step 4. The radial integral.**

$$
4\pi\int_0^33\rho^4\,d\rho=12\pi\cdot\frac{3^5}{5}=\boxed{\frac{2916\pi}{5}}
$$

**(b) Step 1.** $\operatorname{div}\mathbf F=z+2y+1$.

**Step 2. Apply the divergence theorem,** with $0\le x\le3$, $-2\le y\le2$, $0\le z\le4-y^2$:

$$
\iiint_D(z+2y+1)\,dV=\int_0^3\!\!\int_{-2}^2\!\int_0^{4-y^2}(z+2y+1)\,dz\,dy\,dx
$$

**Step 3. Integrate in $z$, then use $\int_0^3dx=3$:**

$$
3\int_{-2}^2\left(\frac{(4-y^2)^2}{2}+(2y+1)(4-y^2)\right)dy
$$

**Step 4. Split the integral.**

| Piece | Work | Value |
|---|---|---|
| $2y(4-y^2)$ | odd function | $0$ |
| $\tfrac12(4-y^2)^2$ | $\int_0^2(16-8y^2+y^4)\,dy$ | $\tfrac{256}{15}$ |
| $4-y^2$ | $2\int_0^2(4-y^2)\,dy$ | $\tfrac{32}{3}$ |

**Step 5. Add and multiply by 3.** $\tfrac{256}{15}+\tfrac{32}{3}=\tfrac{416}{15}$:

$$
\boxed{\text{Flux}=3\cdot\frac{416}{15}=\frac{416}{5}}
$$

### Question 9: A reversed path, and a volume in two coordinate systems

**(a)** $-12$

**(b)** Cylindrical:

$$
V=\int_0^{2\pi}\!\!\int_0^3\!\!\int_0^rr\,dz\,dr\,d\theta
$$

Spherical:

$$
V=\int_0^{2\pi}\!\!\int_{\pi/4}^{\pi/2}\!\!\int_0^{3\csc\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta
$$

Either one gives $V=18\pi$.

<span class="solution-starts"></span>

**(a) Step 1. Go the easy way,** from $(0,0)$ to $(2,4)$ with $y=x^2$, $dy=2x\,dx$:

$$
\int_0^2\left(x\cdot x^2+x^2\cdot2x\right)dx=\int_0^23x^3\,dx=\Big[\tfrac34x^4\Big]_0^2=12
$$

**Step 2. Reverse.** The curve $C$ runs the other way, so change the sign:

$$
\boxed{\int_Cxy\,dx+x^2\,dy=-12}
$$

**(b) Cylindrical.** Under the cone means $0\le z\le r$, and inside the cylinder means $r\le3$:

$$
V=\int_0^{2\pi}\!\!\int_0^3\!\!\int_0^rr\,dz\,dr\,d\theta
$$

**Spherical.** Under the cone and above $z=0$ means $\tfrac\pi4\le\phi\le\tfrac\pi2$. The wall $r=3$ is $\rho\sin\phi=3$:

$$
V=\int_0^{2\pi}\!\!\int_{\pi/4}^{\pi/2}\!\!\int_0^{3\csc\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta
$$

**Evaluate** the cylindrical one. The $z$ integral gives $r\cdot r=r^2$:

$$
\boxed{V=2\pi\int_0^3r^2\,dr=18\pi}
$$
