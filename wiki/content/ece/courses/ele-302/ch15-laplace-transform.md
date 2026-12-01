---
title: "Ch 15: Introduction to the Laplace Transform"
tags:
  - ele302
---

## Overview

> [!info] Readings Alexander & Sadiku, **Ch 15**

The Laplace transform takes a circuit's signals out of the time domain, where inductors and capacitors mean derivatives and integrals, and into the $s$-domain, where they're just impedances. Differential equations become algebra, and the energy stored in L and C before the switch turns into ordinary sources. The math is the same as in MTH 425. What this chapter adds is what it **means** for a circuit:

1. **Switches and kicks** are steps and impulses, and a delay is a factor of $e^{-as}$.
2. **Initial conditions become sources**, so a charged capacitor is an empty one plus a battery.
3. **Poles are the circuit's personality.** Where they sit tells you the response's shape (decay, ringing, damping case) before you invert anything.
4. **Partial fractions** fill in how much of each piece there is, and the initial and final value theorems check both ends in one line.
5. **The impulse response $h(t)$ is the transform pair of $H(s)$**, so output = $H$ × input. Convolution in time becomes multiplication in $s$.

> [!tip] Background pages
> - [[ch04-laplace-transform|MTH 425 Ch 4]]: the transform table and the mechanics
> - [[ch08-second-order-circuits|Ch 8: Second-Order Circuits]]: the damping cases, which come back here as pole locations
> - [[ch14-frequency-response|Ch 14: Frequency Response]]: $s$, impedances and $H(s)$

## Notes

### What the transform is (and why circuits use it)

> [!info] What you're learning
> - **About:** what the Laplace integral actually does to a circuit signal, and why it starts at $0^-$.
> - **Goal:** read the definition in circuit terms, know when it converges, and see why it turns differential equations into algebra.
> - **Connects to:** the $s = \sigma + j\omega$ used for impedances in Ch 14. This is where that $s$ comes from.

> [!tip] Math background
> [[ch04-laplace-transform|MTH 425 Ch 4]] covers the math: the integral, the table and solving ODEs. This page is about what it means for circuits.

In Ch 14 we already wrote impedances with $s = \sigma + j\omega$ ($Z_L = sL$, $Z_C = 1/sC$). The Laplace transform is where that $s$ comes from:

$$
F(s) = \int_{0^-}^{\infty} f(t)\,e^{-st}\,dt
$$

| Piece | Why it's there in circuits |
| --- | --- |
| Lower limit $0$ (one-sided) | Circuits get switched on at $t = 0$. Everything before that is packed into the initial conditions $v_C(0^-)$ and $i_L(0^-)$, so we only integrate from the switch onward. |
| $0^-$, not $0$ | It counts an impulse sitting exactly at $t = 0$, and the initial conditions are the values just **before** the switch, which are the ones we actually know. |
| $e^{-st}$ | A decaying weight. It has to beat $f(t)$ as $t \to \infty$ or the integral blows up. |

**Convergence.** Split $s = \sigma + j\omega$. The $e^{-j\omega t}$ part only spins (its size is always 1), so only $\sigma$ decides whether the integral settles. For $e^{-at}u(t)$ the integrand's size is $e^{-(\sigma + a)t}$, so it converges for $\sigma > -a$.

**Why bother.** Differentiating in time becomes multiplying by $s$, and integrating becomes dividing by $s$. The differential equations from Ch 7 and Ch 8 turn into algebra, which is why L and C can be treated as impedances.

#### Example: from the definition

$\mathcal{L}\{4e^{-3t}u(t)\} = 4\int_0^\infty e^{-(s+3)t}\,dt = \dfrac{4}{s+3}$, converging for $\sigma > -3$. The 4 pulls straight out (linearity).

### Singularity functions are circuit events

> [!info] What you're learning
> - **About:** the three "event" signals, the step, the impulse and the ramp, and what each one physically means in a circuit.
> - **Goal:** write switches, delays and pulses with $u(t)$, know why the impulse transforms to 1, and tell when a capacitor charges in a straight line instead of an exponential.
> - **Connects to:** every input later in the chapter is built from these, and $\mathcal{L}\{\delta\} = 1$ is what links $H(s)$ to the impulse response.

In circuits, $u(t)$, $\delta(t)$ and $r(t)$ aren't just table entries. Each is something physically happening at $t = 0$:

| Function | What happens in the circuit | Transform |
| --- | --- | --- |
| $V_0\,u(t)$ | A switch closes and connects a $V_0$ source at $t = 0$ | $\dfrac{V_0}{s}$ |
| $V_0\,u(t-a)$ | The same switch, closing $a$ seconds late | $\dfrac{V_0\,e^{-as}}{s}$ |
| $V_0[u(t) - u(t-a)]$ | Switch on at 0, off at $a$ (a pulse) | $\dfrac{V_0}{s}(1 - e^{-as})$ |
| $\delta(t)$ | An instant kick: a finite charge delivered in zero time, like the current spike $i = CV_0\,\delta(t)$ when a capacitor's voltage jumps by $V_0$ | $1$ |
| $r(t) = t\,u(t)$ | A capacitor charged by a constant current: $v = (I/C)\,t$ | $\dfrac{1}{s^2}$ |

- **Delay = $e^{-as}$.** Whenever that factor shows up, read it as "this happens $a$ seconds late".
- **$\mathcal{L}\{\delta\} = 1$ is the important one.** A transform of 1 means every frequency, equally strong: the impulse is a hammer tap that rings the circuit at all frequencies at once. Hit a circuit with $\delta(t)$ and the output is $H(s)\cdot 1 = H(s)$, so **the transfer function from Ch 14 is the Laplace transform of the impulse response**.
- **$\delta \to u \to r$:** each is the integral of the one before, and in $s$ that's $1 \to 1/s \to 1/s^2$. Integrating in time is dividing by $s$, which is the same reason $Z_C = 1/sC$.

> [!tip] Why constant current gives a straight line, not the RC exponential
> The exponential you know from Ch 7 comes from a **voltage** source charging C through R: $i = (V_s - v_C)/R$, so as $v_C$ rises the current fades. A **current** source fixes $i = I$ no matter what, so $dv_C/dt = I/C$ is constant and $v_C$ ramps.
>
> The test: **if a rising $v_C$ can reduce the charging current, you get an exponential; if nothing can, you get a straight line.**
> - R **in series** with a current source changes nothing. With I fixed, $V_R = IR$ is fixed too, and the source's own voltage climbs instead: $v_{\text{source}} = IR + v_C(t)$. (Current source: current fixed, voltage adjusts. Voltage source: the other way round.)
> - R **in parallel** with C does matter. Some of I leaks through R, the leak $v_C/R$ grows, and $v_C$ settles exponentially at $IR$.
>
> In $s$, the exponential shows up as a pole off the origin. RC with a voltage step gives $V_0/[s(1+sRC)]$, with a pole at $-1/RC$. A pure current source gives $I/(Cs^2)$, with poles only at 0, so there's no exponential.

#### Example: switches and a current source

1. A 12 V source switched in at $t = 0$ and out at $t = 5$ s: $v(t) = 12[u(t) - u(t-5)]$, so $V(s) = \dfrac{12}{s}(1 - e^{-5s})$.
2. 3 mA into an uncharged 1 mF capacitor: $v_C = (3\text{ mA}/1\text{ mF})\,t = 3t\,u(t)$, so $V_C(s) = 3/s^2$. Equivalently, $V_C = Z_C \cdot I(s) = \dfrac{1}{sC}\cdot\dfrac{I}{s}$: impedance times a step of current, with no differential equation needed.

### Properties, through circuit eyes

> [!info] What you're learning
> - **About:** what the transform properties *do* in a circuit, above all the derivative rule and its $-f(0^-)$ term.
> - **Goal:** turn a capacitor's or inductor's stored energy into an ordinary source, so a whole circuit can be solved with KVL and KCL in $s$.
> - **Connects to:** the initial conditions from Ch 7 and Ch 8, and the s-domain circuit analysis that Ch 16 is built on.

| Property | Math | What it does in a circuit |
| --- | --- | --- |
| Linearity | $af + bg \leftrightarrow aF + bG$ | Superposition still works in $s$ |
| Time shift | $f(t-a)u(t-a) \leftrightarrow e^{-as}F(s)$ | A delayed switch |
| Integration | $\int_0^t f\,d\tau \leftrightarrow F(s)/s$ | Capacitor charge, inductor current |
| Frequency shift | $e^{-at}f(t) \leftrightarrow F(s+a)$ | Damping slides every pole left by $a$: a pure LC ring ($\pm j\omega$) becomes the Ch 8 underdamped ring ($-\alpha \pm j\omega_d$) |
| **Differentiation** | $f' \leftrightarrow sF(s) - f(0^-)$ | **Where the circuit's memory enters** |

#### Initial conditions become sources

Push each element's equation through the derivative rule:

- **Capacitor:** $i = C\,\dfrac{dv}{dt} \;\Rightarrow\; V = \dfrac{1}{sC}\,I + \dfrac{v(0^-)}{s}$
- **Inductor:** $v = L\,\dfrac{di}{dt} \;\Rightarrow\; V = sL\,I - L\,i(0^-)$

Each reads as impedance × current plus a source. **An element that starts with stored energy = the same element empty + a source.** Once the memory is a source, the circuit is solved with plain KVL/KCL in $s$, with no differential equation (that's Ch 16).

![[ele-302-laplace-ic-models.svg]]

| Element | Stores | Series form | Parallel form |
| --- | --- | --- | --- |
| Capacitor | voltage $v(0^-)$ | voltage source $\dfrac{v(0^-)}{s}$, aiding | current source $C\,v(0^-)$ |
| Inductor | current $i(0^-)$ | voltage source $L\,i(0^-)$, opposing | current source $\dfrac{i(0^-)}{s}$ |

The two forms are a source transformation of each other. Use whichever makes the KVL or KCL easier.

> [!tip] Reading the sources: "/s" vs no "/s"
> - **A source with $/s$** is a steady DC source that's there for all $t \ge 0$. The capacitor's series form is literally a $v(0^-)$ **battery** in series with an empty capacitor.
> - **A source with no $/s$** is an **impulse**: an instant kick at $t = 0$ only. The inductor's series source $L\,i(0^-)$ is the voltage $L\,i(0^-)\,\delta(t)$, and applying it to an empty inductor gives $i = \frac{1}{L}\int v\,dt = i(0^-)$. The kick loads the starting current in, then vanishes. The units agree: $\text{H}\cdot\text{A} = \text{V}\cdot\text{s}$, the units of a voltage transform. The capacitor's parallel source $C\,v(0^-)$ does the same thing with a charge $Q = Cv(0^-)$ dumped in instantly.
>
> Easy slips: $i(0^-)$ is the inductor's starting **current** (it stores current, not charge), and the $s$ in $v(0^-)/s$ is the Laplace variable, not seconds.
>
> If the capacitor's battery never goes away, how does it ever discharge? The terminal voltage is battery + the voltage on the "empty" C. As current flows out, the empty C charges with the opposite sign, so the total decays to 0.

#### Example: RC discharge without a differential equation

$C = 0.5$ F charged to 4 V is connected across $R = 2\ \Omega$ at $t = 0$.

1. Model: $Z_C = \dfrac{1}{0.5s} = \dfrac{2}{s}$, in series with a $\dfrac{4}{s}$ battery.
2. KVL: $I = \dfrac{4/s}{2/s + 2} = \dfrac{2}{s+1}$, so $V_C = IR = \dfrac{4}{s+1}$.
3. Inverse: $v_C = 4e^{-t}u(t)$. Check: $\tau = RC = 1$ s. ✔

The pole at $s = -1 = -1/RC$ gives the decay rate before you invert anything.

### Poles tell you the response's shape

> [!info] What you're learning
> - **About:** how the location of each pole on the s-plane decides what the time response looks like.
> - **Goal:** sketch a response (decay rate, ringing frequency, final level, damping case) straight from $F(s)$ without inverting, and tell the forced pieces from the natural ones.
> - **Connects to:** Ch 8's overdamped, critically damped and underdamped cases, which turn out to be three places the poles can sit.

A **pole** is a value of $s$ that makes the denominator of $F(s)$ zero. Every pole $p$ contributes one term $K e^{pt}$ to the time response, so **where the poles sit decides what the response looks like, before you invert anything**.

| Pole location | Term in $f(t)$ | Looks like |
| --- | --- | --- |
| Negative real, $-a$ | $Ke^{-at}$ | Decays, no ringing |
| Complex pair, $-\alpha \pm j\omega_d$ | $Ke^{-\alpha t}\cos(\omega_d t + \phi)$ | Decaying ring |
| On the $j\omega$ axis, $\pm j\omega$ | $K\cos(\omega t + \phi)$ | Rings forever |
| Origin, $0$ | $K$ | A constant (DC level) |
| Repeated real, $-a$ twice | $(A + Bt)e^{-at}$ | Decays, with an extra $t$ |
| Right half-plane | $Ke^{+at}$ | Grows: unstable |

Read two numbers off a pole at $-\alpha \pm j\omega_d$:

- **$\alpha = -\text{Re}(p)$**: how far left of the $j\omega$ axis, i.e. how fast it dies (envelope $e^{-\alpha t}$, $\tau = 1/\alpha$, settled after about $5/\alpha$).
- **$\omega_d = \text{Im}(p)$**: how high up, i.e. how fast it rings.

#### This is Ch 8 again

A series RLC's denominator is $s^2 + \frac{R}{L}s + \frac{1}{LC} = s^2 + 2\alpha s + \omega_0^2$, the [[ch08-second-order-circuits|Ch 8]] characteristic equation. Its roots are $-\alpha \pm \sqrt{\alpha^2 - \omega_0^2} = -\alpha \pm j\sqrt{\omega_0^2 - \alpha^2}$, so the Ch 8 formula $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$ is just the imaginary part of the poles. Read it straight off the poles if you have them, and use the formula when you only have R, L and C.

| Ch 8 case | Condition | Poles |
| --- | --- | --- |
| Overdamped | $\alpha > \omega_0$ | Two separate real poles (the square root is real, so no ringing) |
| Critically damped | $\alpha = \omega_0$ | One double real pole |
| Underdamped | $\alpha < \omega_0$ | Complex pair |
| Lossless ($R = 0$) | $\alpha = 0$ | On the $j\omega$ axis |

#### Forced vs natural, sorted by where each pole came from

- Poles from the **source** give the **forced** response, and they mirror the input's shape. No source or an impulse gives none (the response just dies out), a step gives $0$ (a DC level), a ramp gives a double pole at $0$, a sine at $\omega$ gives $\pm j\omega$ (the steady sine of AC/phasor analysis), and $e^{-at}$ gives $-a$. That's why the forced response looks like the input.
- Poles from the **circuit** (R, L, C) give the **natural** response, the transient. In passive RLC with resistance in the path they're always in the left half, because resistors only remove energy. A circuit pole at $0$ needs charge with nowhere to drain (an op-amp integrator $-1/sRC$, or a current source into a bare C). Right-half poles need something that adds energy, such as an op amp with positive feedback.

> [!note] A pole at 0 isn't automatic
> It only shows up when something constant is left forever. The RC discharge above, $4/(s+1)$, has no pole at 0, and it settles at 0 V.

#### Example: reading a step response from its poles

Series RLC, $R = 4\ \Omega$, $L = 1$ H, $C = \frac{1}{13}$ F, a 10 V step, output across C:

$$
V_C(s) = \frac{130}{s(s^2 + 4s + 13)}
$$

- Poles: $0$ (from the step source) and $-2 \pm j3$ (from the circuit).
- $\alpha = 2$ (check: $R/2L = 2$), $\omega_d = 3$ (check: $\sqrt{13 - 4} = 3$), $\omega_0 = \sqrt{13} > \alpha$, so it's underdamped.
- Final value 10 V: with C open at DC, no current flows and all 10 V sits on C. The pole at 0 agrees: $130/13 = 10$.
- Sketch without inverting: starts at 0, overshoots and rings around 10 V at 3 rad/s (period $\approx 2.1$ s) inside an $e^{-2t}$ envelope, and has settled after about $5/\alpha = 2.5$ s.

### Partial fractions split the response into pieces

> [!info] What you're learning
> - **About:** what partial fractions mean in a circuit: each term is one piece of the response.
> - **Goal:** get the exact $f(t)$ quickly (cover-up, complex pairs kept as a quadratic), check it at both ends, and spot which pole controls the settling time.
> - **Connects to:** the poles from the previous section, which set each piece's shape. Partial fractions fill in how much of each piece there is.

$$
F(s) = \frac{K_1}{s - p_1} + \frac{K_2}{s - p_2} + \cdots \quad\Rightarrow\quad f(t) = K_1 e^{p_1 t} + K_2 e^{p_2 t} + \cdots
$$

- **The pole $p$** (set by the circuit or the source) decides each piece's **shape**.
- **The residue $K$** (set by the source size and the initial conditions) decides **how much** of that piece gets excited.

So the poles say what kinds of motion are possible, and partial fractions say how much of each one actually happens.

**Cover-up for a simple pole:** $K = (s - p)\,F(s)\big|_{s = p}$. Cover that pole's factor and plug $p$ into what's left.

**Complex pair:** don't split it into complex fractions. Keep it as $\dfrac{As + B}{(s+\alpha)^2 + \omega_d^2}$, then split the top into an $(s + \alpha)$ part and an $\omega_d$ part to get $e^{-\alpha t}\cos\omega_d t$ and $e^{-\alpha t}\sin\omega_d t$.

> [!tip] Two free checks every time
> 1. **At $t = 0$** the pieces must add up to the known initial value.
> 2. **The constant term** must match the DC analysis of the circuit.
>
> If either fails, there's an algebra slip.

#### Example: finishing the underdamped RLC

$$
\frac{130}{s(s^2 + 4s + 13)} = \frac{10}{s} - \frac{10s + 40}{(s+2)^2 + 9} = \frac{10}{s} - \frac{10(s+2)}{(s+2)^2 + 9} - \frac{20}{3}\cdot\frac{3}{(s+2)^2 + 9}
$$

$v_C = 10 - 10e^{-2t}\cos 3t - \tfrac{20}{3}e^{-2t}\sin 3t$. The 10 is forced (from the step) and the rest is the natural ring. Checks: $t = 0$ gives $10 - 10 = 0$ ✔, and the constant 10 V matches DC analysis ✔.

#### Example: overdamped RLC and the dominant pole

Series RLC, $R = 4\ \Omega$, $L = 1$ H, $C = \frac{1}{3}$ F, a 6 V step, output across C:

$$
V_C = \frac{18}{s(s+1)(s+3)} = \frac{6}{s} - \frac{9}{s+1} + \frac{3}{s+3} \quad\Rightarrow\quad v_C = 6 - 9e^{-t} + 3e^{-3t}
$$

Before any algebra: two real circuit poles (overdamped, $\alpha = 2 > \omega_0 = \sqrt{3}$), the pole at 0 is the forced piece, and the final value is 6 V. Check: $v_C(0) = 6 - 9 + 3 = 0$ ✔.

![[ele-302-laplace-dominant-pole.svg]]

At $t = 0$ the three pieces cancel. The fast piece (pole $-3$, $\tau = \frac{1}{3}$ s) is gone by about 1.5 s. After that, the only thing still holding $v_C$ below 6 V is the slow piece (pole $-1$, $\tau = 1$ s), which takes about 4.6 s to fall under 1%. **The circuit is only done when its slowest piece is done**, so the pole closest to the $j\omega$ axis, the **dominant pole**, sets the settling time.

### Initial and final value theorems

> [!info] What you're learning
> - **About:** getting a response's starting and settling values directly from $F(s)$, without inverting.
> - **Goal:** use both theorems to check work or answer "where does it start / end?" in one line, understand why they multiply by $s$, and know when the final value theorem gives a wrong answer.
> - **Connects to:** the "$t = 0^+$ circuit" and "$t = \infty$ circuit" (shorts and opens) from Ch 7 and Ch 8, which the two limits reproduce.

$$
f(0^+) = \lim_{s \to \infty} s\,F(s) \qquad\qquad f(\infty) = \lim_{s \to 0} s\,F(s)
$$

**Circuit meaning.** Look at what each limit does to the impedances:

| | $s \to \infty$ (very high frequency) | $s \to 0$ (DC) |
| --- | --- | --- |
| Capacitor, $1/sC$ | $\to 0$: **short** | $\to \infty$: **open** |
| Inductor, $sL$ | $\to \infty$: **open** | $\to 0$: **short** |
| Same as the circuit at… | $t = 0^+$ (nothing stored yet) | $t = \infty$ |

So the theorems are the "$t = 0^+$ circuit" and the "$t = \infty$ circuit" from Ch 7 and Ch 8, done in $s$.

**Why multiply by $s$.** Take $V_C = \frac{6}{s} - \frac{9}{s+1} + \frac{3}{s+3}$ (the overdamped example above):

| Piece | In $s$ | $\times s$ | $s \to 0$ | $s \to \infty$ |
| --- | --- | --- | --- | --- |
| 6 (forced) | $6/s$ | $6$ | 6 | 6 |
| $-9e^{-t}$ | $-9/(s+1)$ | $-9s/(s+1)$ | 0 | $-9$ |
| $3e^{-3t}$ | $3/(s+3)$ | $3s/(s+3)$ | 0 | 3 |
| **Total** | | | **6** $= v_C(\infty)$ | **0** $= v_C(0^+)$ |

- At $s \to 0$, the $\times s$ cancels the step's $1/s$ so the final level comes out, and the $s$ on top of every decaying piece sends it to 0.
- At $s \to \infty$, each piece $\to$ its residue, so you get the sum of all the pieces at $t = 0$.
- Without the $s$ it's useless: $F(0)$ blows up for a step and $F(\infty)$ is always 0.
- One-line proof: $\mathcal{L}\{f'\} = sF - f(0^-)$, and as $s \to 0$ the left side becomes $\int_0^\infty f'\,dt = f(\infty) - f(0)$.

**Why bother, if you could just plug $t = \infty$ into $f(t)$?** You can, if you already have $f(t)$. But the circuit hands you $F(s)$ first, and getting $f(t)$ means partial fractions and an inverse. The theorems skip that step. Use them:

1. as a ten-second check on $F(s)$ before doing the slow partial fractions,
2. when the question only asks for the start or end value,
3. when shorts and opens are hard to see (op amps, dependent sources, coupled coils), since the limit works on any formula.

> [!warning] The final value theorem only works if the response settles
> Every pole of $sF(s)$ must be in the **left half**. Otherwise the theorem still returns a number, and it's wrong.
> - **On the $j\omega$ axis:** a lossless LC (R = 0, L = 1 H, C = 1/4 F, 10 V step) gives $sV_C = \frac{40}{s^2 + 4}$, with poles $\pm j2$. The theorem says 10 V, but $v_C = 10 - 10\cos 2t$ swings between 0 and 20 V forever. 10 V is only the middle of the swing. Same for a sine source: $\frac{10}{s^2 + 25}$ gives "0" for a wave that never stops.
> - **In the right half:** positive feedback, $V = \frac{2}{s - 0.5}$. The theorem says 0 V, but $v = 2e^{0.5t}$ blows up.

#### Example: checking a step response at both ends

Series RLC, $R = 4\ \Omega$, $L = 1$ H, $C = \frac{1}{13}$ F, 10 V step, nothing stored: $I = \dfrac{10}{s^2 + 4s + 13}$ and $V_L = \dfrac{10s}{s^2 + 4s + 13}$.

| | Circuit prediction | Theorem |
| --- | --- | --- |
| $i(0^+)$ | L open → 0 | $\lim_{s\to\infty} \frac{10s}{s^2+\cdots} = 0$ |
| $i(\infty)$ | C open → 0 | $\lim_{s\to 0} \frac{10s}{13} = 0$ |
| $v_L(0^+)$ | L open, C short, no drop on R → all 10 V on L | $\lim_{s\to\infty} \frac{10s^2}{s^2+\cdots} = 10$ |
| $v_L(\infty)$ | L short → 0 | $\lim_{s\to 0} \frac{10s^2}{13} = 0$ |

Quick limits: at $s \to \infty$ only the highest powers matter; at $s \to 0$ only the constant terms do. So the full 10 V jumps onto the inductor at the switch, then moves over to the capacitor.

### Impulse response and convolution

> [!info] What you're learning
> - **About:** finding a circuit's output for an input of any shape, not just steps and sines.
> - **Goal:** know what the impulse response $h(t)$ is and why $\mathcal{L}\{h\} = H(s)$, see why the output is the sum of echoes from every slice of the input, and use $Y = HX$ instead of the convolution integral.
> - **Connects to:** $\mathcal{L}\{\delta\} = 1$ from the singularity-function section, and "output = $H$ × input" from Ch 14.

**Impulse response.** $h(t)$ is the circuit's output when you hit it with one instant kick $\delta(t)$, starting from nothing stored. Since $\mathcal{L}\{\delta\} = 1$, the output in $s$ is $H(s) \cdot 1$, so

$$
\mathcal{L}\{h(t)\} = H(s)
$$

One function, two views: $H(j\omega)$ is how the circuit treats each frequency (Ch 14), and $h(t)$ is how it reacts to a kick.

**Any input is a row of kicks.** Chop $x(t)$ into thin slices. Each slice is a small impulse of size $x(\tau)\,\Delta\tau$, and it produces its own echo: a scaled copy of $h$ starting at $\tau$. Because the circuit is linear and doesn't change over time, the output is all the echoes added up:

$$
y(t) = \int_0^t x(\tau)\,h(t - \tau)\,d\tau = x * h \qquad\Longleftrightarrow\qquad Y(s) = H(s)\,X(s)
$$

Here $h(t - \tau)$ is how much a kick from $\tau$ still matters at time $t$, so **$h$ is the circuit's memory profile**. For an RC, recent input counts most and older input fades as $e^{-t/RC}$. Convolution in time is multiplication in $s$, so in circuits you never do the integral. You multiply and invert.

![[ele-302-laplace-convolution-echoes.svg]]

A 1 V, 2 s pulse into an RC with $\tau = 1$ s, cut into 8 slices. Each slice's kick makes the output jump by its size and then fade as $e^{-t}$. With more, thinner slices the sawtooth sum smooths into the exact output. After 2 s no new kicks arrive, and the output is just the old echoes fading.

#### Step response

The **step response** is the output when you flip on a 1 V (or 1 A) source at $t = 0$ and leave it on, starting from nothing stored. It's the "step response of an RC/RLC" from Ch 7 and Ch 8. Impulse response and step response are the two standard tests: the impulse is the math's favourite (its transform is $H$), and the step is the lab's (easy to make and see on a scope). Either one fully describes the circuit, and a $V_0$ step just scales the unit step response by $V_0$.

**Step response = integral of the impulse response.** A step is a running total of impulses ($u = \int \delta$, so $\frac{1}{s} = 1 \div s$), so the step's output is $H(s) \div s$, the impulse response integrated. Picture it as area: the step response at time $t$ is the area under $h$ from 0 to $t$. Early on $h$ is tall, so it climbs fast; later $h$ is tiny, so it levels off. The total area under $h$ is the final value ($H(0)$).

> [!tip] Why the impulse response jumps but the step response doesn't
> With the output across C, $v_C$ can only jump if an infinite current dumps charge in instantly ($i = C\,dv/dt$).
> - A **1 V step** gives a finite current $1/R$, so $v_C$ starts at 0 and climbs (initial slope $1/RC$). The input jumps, but the capacitor voltage can't.
> - An **impulse** is the limit of a pulse $1/\varepsilon$ volts tall and $\varepsilon$ wide. While it's on, a current of about $1/(\varepsilon R)$ delivers a charge $Q \approx 1/R$ however thin the pulse is, so $v_C = Q/C = 1/RC$. As $\varepsilon \to 0$ that delivery takes zero time: the jump. That's why $h = \frac{1}{RC}e^{-t/RC}$ in general.
>
> The initial value theorem agrees: impulse $s\cdot\frac{1}{s+1} \to 1$, step $s\cdot\frac{1}{s(s+1)} \to 0$.

#### Example: RC low-pass, $H(s) = \frac{1}{s+1}$

- Impulse response: $h = e^{-t}u(t)$. The $u(t)$ says it's zero until the kick arrives.
- Step response by multiplying: $Y = \dfrac{1}{s(s+1)} = \dfrac{1}{s} - \dfrac{1}{s+1}$, so $y = 1 - e^{-t}$. The pole at 0 (from the step) gives the forced 1, and the pole at $-1$ (from the RC) gives the natural $-e^{-t}$.
- Check: $\int_0^t e^{-\tau}\,d\tau = 1 - e^{-t}$ ✔.

### Solving integrodifferential circuit equations

> [!info] What you're learning
> - **About:** KVL around an RLC loop gives an equation with a derivative (from L) and an integral (from C) in it. Laplace turns it straight into algebra, initial conditions included.
> - **Goal:** transform such an equation term by term, solve for $I(s)$ and invert, and see that each transformed term is exactly an element's s-domain model.
> - **Connects to:** the derivative rule and initial-condition sources above, partial fractions to invert, and Ch 16, which skips writing the equation and works straight from the s-domain circuit.

For a series RLC driven by $v_s$:

$$
L\frac{di}{dt} + Ri + \frac{1}{C}\int_0^t i\,d\tau + v_C(0) = v_s(t)
$$

Transform it term by term:

| Time-domain term | Transformed | s-domain model |
| --- | --- | --- |
| $L\,\dfrac{di}{dt}$ | $sL\,I - L\,i(0)$ | impedance $sL$ + opposing source $L\,i(0)$ |
| $Ri$ | $R\,I$ | $R$, unchanged |
| $\dfrac{1}{C}\displaystyle\int_0^t i\,d\tau$ | $\dfrac{I}{sC}$ | impedance $\dfrac{1}{sC}$ |
| $v_C(0)$ | $\dfrac{v_C(0)}{s}$ | the capacitor's battery |

**The transformed equation is KVL around the s-domain circuit** built from the initial-condition models. Writing the equation and transforming it gives the same result as drawing the s-domain circuit and doing KVL, which is why Ch 16 goes straight to the drawing. The initial conditions drop in by themselves: there's no separate step for them, unlike Ch 8, where you differentiated into a 2nd-order ODE and fitted constants.

#### Example: RLC with a starting current

$R = 3\ \Omega$, $L = 1$ H, $C = \frac{1}{2}$ F, a 4 V step, $i(0) = 1$ A, $v_C(0) = 0$.

1. Transform: $(sI - 1) + 3I + \dfrac{2I}{s} = \dfrac{4}{s}$. The $-1$ is the inductor's starting current, entering automatically.
2. Multiply by $s$: $I(s^2 + 3s + 2) = s + 4$, so $I = \dfrac{s + 4}{(s+1)(s+2)} = \dfrac{3}{s+1} - \dfrac{2}{s+2}$.
3. Invert: $i = 3e^{-t} - 2e^{-2t}$.

Checks: $i(0) = 3 - 2 = 1$ A ✔ (the inductor's current can't jump), and $i(\infty) = 0$ ✔ (C is open at DC). Two real poles mean it's overdamped, and the slower pole at $-1$ sets the settling time.

#### Example: charged capacitor meets a step

$R = 1\ \Omega$, $C = 1$ F pre-charged to 2 V, a 5 V step at $t = 0$.

1. KVL: $i + \displaystyle\int_0^t i\,d\tau + 2 = 5u(t)$
2. Transform: $I + \dfrac{I}{s} + \dfrac{2}{s} = \dfrac{5}{s}$, so $I(s+1) = 3$ and $I = \dfrac{3}{s+1}$
3. Invert: $i = 3e^{-t}u(t)$, with $\tau = RC = 1$ s

The 3 is $5 - 2$: only the difference between the source and what the capacitor already holds drives current. Check: at $0^+$ C still holds 2 V, so R sees 3 V and $i = 3$ A ✔. The "+2" in the equation becomes $2/s$, the capacitor's series battery. (The current can jump to 3 A; only the capacitor's voltage can't jump.)

## Key formulas

$$
F(s) = \int_{0^-}^{\infty} f(t)\,e^{-st}\,dt \qquad \mathcal{L}\{u(t)\} = \frac{1}{s} \qquad \mathcal{L}\{e^{-at}u(t)\} = \frac{1}{s+a}
$$

$$
\mathcal{L}\{\delta(t)\} = 1 \qquad \mathcal{L}\{t\,u(t)\} = \frac{1}{s^2} \qquad \mathcal{L}\{f(t-a)\,u(t-a)\} = e^{-as}F(s)
$$

$$
\mathcal{L}\{f'\} = sF(s) - f(0^-) \qquad \mathcal{L}\Big\{\int_0^t f\,d\tau\Big\} = \frac{F(s)}{s} \qquad \mathcal{L}\{e^{-at}f(t)\} = F(s+a)
$$

$$
V_C = \frac{1}{sC}I + \frac{v_C(0^-)}{s} \qquad V_L = sL\,I - L\,i_L(0^-)
$$

$$
f(0^+) = \lim_{s\to\infty} sF(s) \qquad f(\infty) = \lim_{s\to 0} sF(s)\ \ \text{(only if all poles of } sF \text{ are in the left half)}
$$

$$
Y(s) = H(s)\,X(s) \qquad h(t) = \mathcal{L}^{-1}\{H(s)\} \qquad y(t) = \int_0^t x(\tau)\,h(t-\tau)\,d\tau
$$

## Examples

Worked examples sit right after the concept they use: RC discharge (initial-condition models), the underdamped and overdamped RLC step responses (poles, partial fractions, the dominant pole), the RLC end-value checks (initial and final value theorems), the RC low-pass impulse and step responses (convolution), and the two integrodifferential examples above.

## Common mistakes

- Thinking a charging capacitor is always exponential. It's only exponential when a rising $v_C$ can cut the charging current. A current source, even with R in series, charges C in a straight line.
- Reading $v(0^-)/s$ as "divided by seconds". $s$ is the Laplace variable, and the $/s$ just means a constant (step) source.
- Writing the inductor's source as a charge, or treating $L\,i(0^-)$ as a battery. It uses the starting **current**, and with no $/s$ it's an impulse, an instant kick.
- Splitting a complex pole pair into complex partial fractions. Keep it as $\frac{As+B}{(s+\alpha)^2 + \omega_d^2}$.
- Using the final value theorem without checking the poles. Poles of $sF(s)$ on the $j\omega$ axis or in the right half give a confident wrong number.
- Dropping the $\times s$ in the initial and final value theorems. $F(0)$ blows up for a step and $F(\infty)$ is always 0.
- Expecting a step response across a capacitor to jump because the input jumps. Only an impulse (infinite current) can jump a capacitor's voltage.
- Writing $i$ for $\sqrt{-1}$ in circuit work. Use $j$, since $i$ is current.
- Leaving off $u(t)$ on an impulse or step response. It's zero before the input arrives.
