---
title: "Practice Final: Version D"
tags:
  - mth425
---

Worked solutions for the Version D practice final, one question at a time. Have the exam beside you and open **Show answer** for the question you want to check.

[[mth-425-practice-final-d-solutions.pdf|Short solutions as a PDF]]

### Question 1: Inverse transforms and a cosine forcing term

<span class="answer-starts"></span>

**(a) Step 1. Form.** A repeated factor needs both powers:

$$
\frac{3s+1}{(s-1)^2(s+1)}=\frac{A}{s-1}+\frac{B}{(s-1)^2}+\frac{C}{s+1}
$$

**Step 2.** $3s+1=A(s-1)(s+1)+B(s+1)+C(s-1)^2$. At $s=1$: $B=2$. At $s=-1$: $C=-\tfrac12$. Matching $s^2$: $A=-C=\tfrac12$.

$$
\boxed{f=\tfrac12e^t+2te^t-\tfrac12e^{-t}}
$$

**(b) Step 1. Ignore $e^{-2s}$ for now and complete the square:**

$$
\frac{s+3}{s^2+4s+5}=\frac{(s+2)+1}{(s+2)^2+1}\quad\longrightarrow\quad e^{-2t}(\cos t+\sin t)
$$

**Step 2. Apply the delay.** $e^{-2s}$ replaces $t$ by $t-2$ everywhere:

$$
\boxed{f=e^{-2(t-2)}\big(\cos(t-2)+\sin(t-2)\big)U(t-2)}
$$

**(c) Step 1. Transform.** $(s^2+2s+2)Y=\dfrac{5s}{s^2+1}$.

**Step 2. Partial fractions** with two irreducible quadratics:

$$
Y=\frac{5s}{(s^2+1)(s^2+2s+2)}=\frac{s+2}{s^2+1}-\frac{s+4}{s^2+2s+2}
$$

**Step 3.** Complete the square: $\dfrac{s+4}{(s+1)^2+1}=\dfrac{(s+1)+3}{(s+1)^2+1}$.

$$
\boxed{y=\cos t+2\sin t-e^{-t}(\cos t+3\sin t)}
$$

### Question 2: A system with complex roots

<span class="answer-starts"></span>

**Step 1. Transform.**

$$
sX-1=X-2Y,\qquad sY=2X+Y
$$

**Step 2.** From the second, $Y=\dfrac{2X}{s-1}$. Then $(s-1)X+\dfrac{4X}{s-1}=1$.

**Step 3.**

$$
X=\frac{s-1}{(s-1)^2+4},\qquad Y=\frac{2}{(s-1)^2+4}
$$

**Step 4.** These are $\cos2t$ and $\sin2t$ shifted by $e^t$:

$$
\boxed{x=e^t\cos2t,\qquad y=e^t\sin2t}
$$

### Question 3: Vector functions and a tangent plane

<span class="answer-starts"></span>

**(a)** Continuity needs $\mathbf r(1)=\lim_{t\to1}\mathbf r(t)$, component by component.

1. $\dfrac{\sin\pi t}{t-1}$ is $0/0$, so by L'Hôpital it tends to $\pi\cos\pi=-\pi$.
2. $\dfrac{t^2-1}{t-1}=t+1\to2$.
3. $\dfrac{\ln t}{t-1}\to\dfrac{1/t}{1}=1$.

$$
\boxed{\mathbf r(1)=\langle-\pi,\;2,\;1\rangle}
$$

**(b)** Integrate each component: $\mathbf r=\langle t^2+c_1,\;\sin t+c_2,\;-e^{-t}+c_3\rangle$. Then $\mathbf r(0)=\langle1,0,2\rangle$ gives $c_1=1$, $c_2=0$, $c_3=3$:

$$
\boxed{\mathbf r(t)=\langle t^2+1,\;\sin t,\;3-e^{-t}\rangle}
$$

**(c)** Cross first, then differentiate:

$$
\mathbf u\times\mathbf v=\langle t^4-t,\;1-t^3,\;0\rangle
$$

$$
\boxed{\frac{d}{dt}\left[\mathbf u\times\mathbf v\right]=\langle4t^3-1,\;-3t^2,\;0\rangle}
$$

**(d)** For $z=f(x,y)$ the plane is $z=f+f_x\,(x-a)+f_y\,(y-b)$. Here $f_x=\dfrac{2x}{x^2+y^2}=2$ and $f_y=\dfrac{2y}{x^2+y^2}=0$ at $(1,0)$:

$$
\boxed{z=2x-2}
$$

### Question 4: A field on a domain with a hole

<span class="answer-starts"></span>

**(a)** By the quotient rule:

$$
\frac{\partial P}{\partial y}=\frac{-(x^2+y^2)+2y^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2},\qquad\frac{\partial Q}{\partial x}=\frac{(x^2+y^2)-2x^2}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}
$$

They are equal.

**(b)** On $x=\cos t$, $y=\sin t$: $\mathbf F\cdot d\mathbf r=(\sin^2t+\cos^2t)\,dt=dt$, so

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=2\pi}
$$

A path-independent integral is zero around every closed curve, so this one is **not** path independent. $P_y=Q_x$ only guarantees that on a simply connected domain, and this domain has a hole at the origin.

**(c)** The circle $(x-3)^2+y^2=1$ does not go around the origin. $\mathbf F$ is smooth inside it, so Green's theorem applies with $Q_x-P_y=0$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=0}
$$

### Question 5: Area by a line integral, and a flux computed directly

<span class="answer-starts"></span>

**(a) Step 1.** Green's theorem gives $A=\tfrac12\oint_Cx\,dy-y\,dx$.

**Step 2.** With $x=3\cos t$, $y=2\sin t$: $x\,dy-y\,dx=6(\cos^2t+\sin^2t)\,dt=6\,dt$.

$$
A=\tfrac12\int_0^{2\pi}6\,dt=\boxed{6\pi}
$$

**(b) Step 1.** For $z=4-x^2-y^2$ upward, $\mathbf n\,dS=\langle2x,2y,1\rangle\,dA$.

**Step 2.** $\mathbf F\cdot\mathbf n\,dS=(2x^2+2y^2+z)\,dA$. Substituting $z=4-r^2$ gives $(r^2+4)\,dA$.

**Step 3.** Over the disk of radius 2:

$$
\int_0^{2\pi}\!\!\int_0^2(r^2+4)\,r\,dr\,d\theta=2\pi(4+8)=\boxed{24\pi}
$$

### Question 6: Changing the order, and an annulus

<span class="answer-starts"></span>

**(a) Step 1. Sketch.** $0\le x\le2$ and $1\le y\le2x+1$, a triangle with corners $(0,1)$, $(2,1)$, $(2,5)$.

![[mth-425-pf-d-q6.svg]]

**Step 2. Horizontal strips** run from the line $x=\tfrac{y-1}{2}$ to $x=2$, for $1\le y\le5$:

$$
\boxed{\int_1^5\!\!\int_{(y-1)/2}^2f(x,y)\,dx\,dy}
$$

**(b) Step 1.** The $y$ term integrates to zero, since the annulus is symmetric about the $x$-axis.

**Step 2.** In polar, $x^2=r^2\cos^2\theta$:

$$
\int_0^{2\pi}\cos^2\theta\,d\theta\int_1^3r^3\,dr=\pi\cdot\frac{81-1}{4}=\boxed{20\pi}
$$

**(c) Step 1.** The solid is the tetrahedron $x,y,z\ge0$, $x+y+z\le1$.

**Step 2.** For $dx\,dz\,dy$, project onto the $yz$-plane: $0\le y\le1$, $0\le z\le1-y$. Then $x$ runs from 0 to $1-y-z$:

$$
\boxed{\int_0^1\!\!\int_0^{1-y}\!\!\int_0^{1-y-z}f\,dx\,dz\,dy}
$$

### Question 7: Stokes' theorem

<span class="answer-starts"></span>

**Step 1. Curl.** For $\mathbf F=\langle-y^3,x^3,z^3\rangle$:

$$
\nabla\times\mathbf F=\langle0,\;0,\;3x^2+3y^2\rangle
$$

**Step 2. Surface.** The part of $z=3-2x-2y$ inside the cylinder, with upward normal $\mathbf n\,dS=\langle2,2,1\rangle\,dA$.

**Step 3.** $(\nabla\times\mathbf F)\cdot\mathbf n\,dS=3r^2\,dA$ over the unit disk:

$$
\int_0^{2\pi}\!\!\int_0^13r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac34=\boxed{\frac{3\pi}{2}}
$$

### Question 8: Verifying the divergence theorem

<span class="answer-starts"></span>

**Triple integral.** $\operatorname{div}\mathbf F=1-1+2z=2z$. The cross-section is the unit disk, of area $\pi$:

$$
\iiint2z\,dV=\pi\int_0^22z\,dz=4\pi
$$

**Flux, face by face.**

1. Top ($z=2$, $\mathbf n=\mathbf k$): $\mathbf F\cdot\mathbf n=z^2=4$, so the flux is $4\pi$.
2. Bottom ($z=0$, $\mathbf n=-\mathbf k$): $\mathbf F\cdot\mathbf n=-z^2=0$.
3. Side ($\mathbf n=\langle x,y,0\rangle$): $\mathbf F\cdot\mathbf n=x^2-y^2=\cos2\theta$, which integrates to zero over $0\le\theta\le2\pi$.

$$
\boxed{\text{Both sides equal }4\pi}
$$

### Question 9: Mass of a wire, and a triple integral

<span class="answer-starts"></span>

**(a) Step 1.** With $x=\tfrac12y^2$, $\dfrac{dx}{dy}=y$, so $ds=\sqrt{1+y^2}\,dy$.

**Step 2.**

$$
m=\int_0^{\sqrt3}y\sqrt{1+y^2}\,dy=\Big[\tfrac13(1+y^2)^{3/2}\Big]_0^{\sqrt3}=\frac{8-1}{3}=\boxed{\frac73}
$$

**(b) Step 1.** In cylindrical coordinates $\sqrt{x^2+y^2}=r$ and $dV=r\,dz\,dr\,d\theta$.

**Step 2.** The limits are all constants, so the integral separates:

$$
\int_0^{2\pi}d\theta\int_0^3r^2\,dr\int_1^3z\,dz=2\pi\cdot9\cdot4=\boxed{72\pi}
$$
