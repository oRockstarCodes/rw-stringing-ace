---
title: "8. Junction Capacitance & Optoelectronic Devices"
tags:
  - pcs224
---
## Overview

> [!info] Readings Neamen **7.3.2, 14.2.1, 14.2.2, 14.3.1–14.3.3, 14.5** · week 8

[[ch07-pn-junction|Chapter 7]] built the p-n junction and found its depletion width. This chapter does two things with that junction. First it treats the junction as a **capacitor**, and then it shines **light** on it (or gets light out of it).

The chapter comes down to six ideas:

1. The depletion region is two layers of fixed charge with an insulating gap between them, so a reverse-biased junction is a **capacitor**. Because the charge isn't proportional to the voltage, we define $C = dQ/dV$, and it works out to $C = \varepsilon_sA/w$.
2. More reverse bias widens $w$, so the capacitance **drops**. In a **one-sided** junction, a plot of $1/C'^2$ against bias is a straight line whose slope gives the doping of the light side.
3. A photon can only create (or come from) an electron-hole pair if $hf \ge E_g$. Below the gap the material is **transparent**.
4. **Direct-gap** materials (GaAs) turn recombination into light efficiently. **Indirect-gap** materials (Si) mostly turn it into heat.
5. Light absorbed in the depletion region makes a current in the **reverse** direction. A **solar cell** runs with no external source, a **photodiode** runs in reverse bias, and a **PIN** diode widens the depletion region to make it fast.
6. An **LED** runs the other way: forward bias pushes carriers together and they recombine, emitting photons of energy about $E_g$.

> [!note] Junction capacitance was not on the midterm. Everything in this chapter is on the final.

## Notes

### Junction capacitance

> [!info] What you're learning
> - **About:** Why a reverse-biased junction stores charge like a capacitor.
> - **Goal:** Find the depletion capacitance, see how bias changes it, and use a one-sided junction to measure doping.
> - **Connects to:** The depletion width from Ch 7, and parallel plates from Ch 1.

**Why a capacitance matters.** When a diode switches from forward to reverse bias, the current doesn't stop instantly. The depletion region has to grow, which means uncovering more ions, which means moving charge. That charging and discharging distorts the current for a short time. The junction behaves as if a small capacitor were connected across it, and that capacitor limits how fast the diode can switch.

**Ordinary capacitor first.** A capacitor is two conductors holding equal and opposite charge $\pm Q$ with a potential difference $V$ between them. Its capacitance is

$$
C = \frac{Q}{V} \tag{8.1}
$$

in farads (F). A farad is huge, so real values are in µF or pF. For two parallel plates of area $A$ a distance $d$ apart, the field between them is $E = \sigma/\varepsilon_0$ with $\sigma = Q/A$ ([[ch01-electrostatics-review#Example 1.1: Field and force from charged plates|Chapter 1]]), so $V = Ed = Qd/\varepsilon_0A$ and

$$
C = \frac{\varepsilon_0A}{d} \tag{8.2}
$$

Bigger plates store more charge per volt. Plates further apart store less.

**The junction is not an ordinary capacitor.** In the depletion region the "plates" are the layer of exposed donor ions on the n side and the layer of exposed acceptor ions on the p side ([[ch07-pn-junction#How a junction forms|Chapter 7]]). The charge isn't on two thin sheets, it's spread through the whole region, and the region's width depends on the voltage. So $Q$ is **not** proportional to $V$, and $Q/V$ isn't a constant.

Instead we define the capacitance as the **slope** of the $Q$ against $V$ curve:

$$
C = \frac{dQ}{dV_R} \tag{8.3}
$$

For parallel plates the curve is a straight line, so the slope is just $Q/V$ and Eq. (8.3) gives Eq. (8.1) back. For the junction, the curve bends over, and the slope changes with the bias.

**The sliver picture.** You can see Eq. (8.3) happening:

1. Raise the reverse bias a little, say from $1$ V to $2$ V. The battery pulls a few more carriers away from the junction, so a **thin extra layer of ions** is uncovered at each edge of the depletion region.
2. That sliver of new charge is $\Delta Q$, and the extra voltage that made it is $\Delta V$. Capacitance is just how much charge one extra volt uncovers: $C = \Delta Q/\Delta V$.
3. Now repeat at high bias, from $8$ V to $9$ V. The region is already wide, and the same extra volt uncovers a **thinner** sliver (about half as thick here). Less charge per volt means **less capacitance**, just as plates further apart store less.

That's why $Q/V$ doesn't work for a junction: each volt adds a thinner sliver than the last, so the charge per volt has to be measured as a slope, one small step at a time.

<div class="melon-semi" data-view="capsteps">Step-by-step capacitance diagram (open this page on the site to use it).</div>

*Figure 8.1: From plates to junction, one step at a time. An ordinary capacitor stores $Q = CV$, and closer plates store more. In the junction the two slabs of bare ions are the plates and the depletion width $w$ is the gap. A small extra reverse voltage uncovers a thin sliver of new charge (yellow) at each edge, and that $\Delta Q/\Delta V$ is the capacitance. At higher bias the same extra volt uncovers a thinner sliver, so $C$ falls.*

**Working it out.** Per unit area, the charge on the n side is $Q' = eN_dx_n$. Using $x_n$ from [[ch07-pn-junction#Width of the space charge region|Eq. (7.11a)]]:

$$
Q' = eN_dx_n = \left[2e\varepsilon_s V_{total}\,\frac{N_aN_d}{N_a+N_d}\right]^{1/2}, \qquad V_{total} = V_{bi} + V_R
$$

Differentiate with respect to $V_R$ (only $V_{total}$ depends on it):

$$
C' = \frac{dQ'}{dV_R} = \left[\frac{e\varepsilon_sN_aN_d}{2V_{total}(N_a+N_d)}\right]^{1/2} \tag{8.4}
$$

Compare that with $w$ from Eq. (7.11c), and it simplifies to something that looks exactly like a parallel-plate capacitor:

$$
C' = \frac{\varepsilon_s}{w}, \qquad C = \frac{\varepsilon_sA}{w} \tag{8.5}
$$

- $C'$ is the capacitance **per unit area** (F/cm²) and $Q'$ the charge per unit area (C/cm²). $C = C'A$ for a junction of area $A$.
- $w = x_n + x_p$ is the depletion width, and it plays the role of the plate gap $d$.
- $\varepsilon_s = \varepsilon_r\varepsilon_0$ is the semiconductor's permittivity, not $\varepsilon_0$, because the field sits inside silicon. For Si, $\varepsilon_s = 11.7\times8.85\times10^{-14} = 1.04\times10^{-12}$ F/cm.

> [!tip] Eq. (8.5) is the one to remember. Find $w$ the Chapter 7 way, then $C' = \varepsilon_s/w$. The only thing that makes it a *junction* capacitor is that $w$ depends on the bias.

**What bias does.** Reverse bias widens $w$ ($w \propto \sqrt{V_{bi} + V_R}$), and a wider gap means **less** capacitance. So

$$
C' \propto \frac{1}{\sqrt{V_{bi} + V_R}}
$$

Increasing the reverse bias **decreases** the junction capacitance. That's why a reverse-biased diode can be used as a voltage-controlled capacitor (a *varactor*), for example to tune a radio.

#### Example 8.1: Capacitance of the Chapter 7 junction

Take the junction from [[ch07-pn-junction#Example 7.10: Depletion widths under reverse bias|Example 7.10]] ($N_a = 2\times10^{16}$, $N_d = 5\times10^{15}$ cm⁻³, $V_{bi} = 0.694$ V), with an area of $A = 1\times10^{-4}$ cm² (a $100\ \mu$m square). Find $C$ at $V_R = 2.1$ V and at zero bias.

**At $V_R = 2.1$ V**, Example 7.10 found $w = 0.95\ \mu$m $= 0.95\times10^{-4}$ cm. By Eq. (8.5):

$$
C' = \frac{\varepsilon_s}{w} = \frac{1.04\times10^{-12}}{0.95\times10^{-4}} = 1.09\times10^{-8}\ \text{F/cm}^2, \qquad C = C'A = 1.09\ \text{pF}
$$

**At zero bias**, $V_{total}$ drops from $2.79$ V to $0.694$ V. Since $w \propto \sqrt{V_{total}}$:

$$
w = 0.95\sqrt{\frac{0.694}{2.79}} = 0.47\ \mu\text{m}, \qquad C = 1.09\ \text{pF}\times\frac{0.95}{0.47} = 2.19\ \text{pF}
$$

Removing the reverse bias halves the width and doubles the capacitance. At $V_R = 10$ V it would fall to $0.56$ pF.

<span class="answer-ends"></span>

**One-sided junctions.** If one side is much more heavily doped, the junction is **one-sided** ([[ch07-pn-junction#Example 7.12: A one-sided junction|Example 7.12]]):

- $N_a \gg N_d$ is called a **p⁺n** junction. The depletion region is almost all on the n side, so $x_p \approx 0$ and $w \approx x_n$.
- $N_d \gg N_a$ is an **n⁺p** junction, with $w \approx x_p$.

A metal-semiconductor contact and the MOS capacitor ([[ch09-mosfet-operation|Chapter 9]]) are also one-sided: the metal holds its charge in an extremely thin sheet, so all the depletion is in the semiconductor.

For a p⁺n junction, $(N_a + N_d)/(N_aN_d) \approx 1/N_d$, so $w = \sqrt{2\varepsilon_sV_{total}/(eN_d)}$ and

$$
C' = \left[\frac{e\varepsilon_sN_d}{2(V_{bi} + V_R)}\right]^{1/2} \quad\Rightarrow\quad \frac{1}{(C')^2} = \frac{2(V_{bi} + V_R)}{e\varepsilon_sN_d} \tag{8.6}
$$

**Measuring doping.** Eq. (8.6) says $1/C'^2$ is a **straight line** in $V_R$:

- the **slope** is $\dfrac{2}{e\varepsilon_sN_d}$, so it gives the doping of the **lightly doped** side;
- the line hits $1/C'^2 = 0$ at $V_R = -V_{bi}$, so the intercept gives the built-in potential.

<div class="melon-semi" data-view="jcap">Interactive junction capacitance diagram (open this page on the site to use it).</div>

*Figure 8.2: A silicon p⁺n junction with $N_d = 10^{16}$ cm⁻³ and $V_{bi} = 0.81$ V (the junction of Example 8.2). The red strip is the thin sheet of negative charge on the heavy side and the + marks are the uncovered donors on the light side, so the dashed gap is $w$. Raise $V_R$: the gap grows only into the light side, $C' = \varepsilon_s/w$ curves down, and $1/C'^2$ rises along a straight line whose slope gives $N_d$.*

This is the standard lab way to measure the doping of a sample. To measure the p-type doping $N_a$ of a sample, put it against an n-type region with **much higher** doping ($N_d \gg N_a$). Then the depletion region lies in your sample and the slope gives $N_a$. If the partner were lightly doped, the slope would report the partner's doping instead.

#### Example 8.2: Doping from a $1/C'^2$ plot

A silicon p⁺n junction is measured at two reverse biases:

| $V_R$ (V) | $1/C'^2$ (cm⁴/F²) |
| --- | --- |
| 0 | $9.8\times10^{14}$ |
| 5 | $7.01\times10^{15}$ |

Find $N_d$ and $V_{bi}$.

**Slope:**

$$
\text{slope} = \frac{7.01\times10^{15} - 0.98\times10^{15}}{5} = 1.21\times10^{15}\ \frac{\text{cm}^4}{\text{F}^2\cdot\text{V}}
$$

**Doping**, from slope $= 2/(e\varepsilon_sN_d)$:

$$
N_d = \frac{2}{e\varepsilon_s\cdot\text{slope}} = \frac{2}{(1.602\times10^{-19})(1.04\times10^{-12})(1.21\times10^{15})} = 1.0\times10^{16}\ \text{cm}^{-3}
$$

**Intercept:** the line reaches zero at $V_R = -\dfrac{9.8\times10^{14}}{1.21\times10^{15}} = -0.81$ V, so $V_{bi} = 0.81$ V. (A check: with $N_a = 10^{18}$ cm⁻³ on the p⁺ side, Eq. (7.8) gives $0.81$ V.)

> [!note] Eq. (8.6) gives $N_d$ from capacitance readings alone, which is what a lab C–V profiler does. The MOS capacitor in [[ch11-threshold-voltage-and-mos-cv|Chapter 11]] is characterized the same way.

### Optical absorption and emission

> [!info] What you're learning
> - **About:** How light and a semiconductor interact at all.
> - **Goal:** Know when a photon is absorbed, what colour a material emits, and why GaAs glows and silicon doesn't.
> - **Connects to:** Photons from Ch 2, and band gaps from Ch 5.

Every device in the rest of this chapter rests on two processes between the [[ch05-band-structure-and-fermi-function#From atomic levels to energy bands|valence and conduction bands]]:

| Process | What happens | Energy |
| --- | --- | --- |
| **Generation** (absorption) | A photon lifts an electron from the valence band to the conduction band, creating an electron-hole pair (**EHP**) | A photon of $hf \ge E_g$ is absorbed |
| **Recombination** (emission) | A conduction electron drops into a hole and both disappear | Energy $\approx E_g$ is released as a photon (or as heat) |

**The gap sets the threshold.** A photon with $hf < E_g$ can't lift an electron across the gap, because there are no allowed states inside it. It passes straight through, and the material is **transparent** to it. Using $E = hc/\lambda$ with $hc = 1240$ eV·nm ([[ch02-photoelectric-effect#Example 2.2: Photon energy from wavelength|Chapter 2]]), the longest wavelength a material absorbs is

$$
\lambda_{\max} = \frac{1240\ \text{eV}\cdot\text{nm}}{E_g} \tag{8.7}
$$

| Material | $E_g$ (eV) | $\lambda_{\max}$ | Meaning |
| --- | --- | --- | --- |
| Ge | 0.66 | 1880 nm | Absorbs infrared |
| Si | 1.12 | 1107 nm | Absorbs all visible light, transparent past ~1.1 µm |
| GaAs | 1.42 | 873 nm | Emits near-infrared |
| GaN | 3.4 | 365 nm | Transparent to visible light, emits UV |

Because $E = hc/\lambda$, a longer wavelength means a lower frequency and so less energy per photon. That flips the inequality: "enough energy" ($hf \ge E_g$) is the same test as "short enough wavelength" ($\lambda \le \lambda_{\max}$). A wavelength longer than $\lambda_{\max}$ passes through.

Absorption is **all-or-nothing**: one photon gives all of its energy to one electron, or none. Two sub-gap photons can't add up, because after the first one the electron would have to wait inside the gap, where there are no states. So making sub-gap light brighter still doesn't get it absorbed (the same threshold idea as the [[ch02-photoelectric-effect|photoelectric effect]]). A photon with *more* than $E_g$ is absorbed, and the electron lands higher up in the conduction band, then loses the extra energy as heat as it settles to the band edge.

The same number works in reverse for emission: an LED's colour is set by its gap (this is [[ch05-band-structure-and-fermi-function#Example 5.3: Light and the gap|Example 5.3 and Lab 4]]).

#### Example 8.3: Below the gap

A semiconductor with $E_g = 2.0$ eV is lit with $1.5$ eV photons. What happens?

Mostly nothing. $1.5$ eV is less than the gap, so a photon can't create an electron-hole pair, and it isn't turned into heat or re-emitted at $2.0$ eV either. The material is **largely transparent** to these photons. (By Eq. (8.7) it only starts absorbing below $620$ nm.)

<span class="answer-ends"></span>

**Momentum: direct and indirect gaps.** In any electron-hole interaction, **both energy and momentum** must be conserved. A photon carries a lot of energy but almost no momentum. So a photon can only link two states with the *same* electron momentum.

Plot the band edges against the electron's momentum. On this plot a photon's effect is a **vertical arrow** whose length is $hf$: it lifts the electron in energy but can't move it sideways in momentum.

- **Direct gap** (GaAs): the bottom of the conduction band sits right above the top of the valence band, at the same momentum. An electron can drop straight down and give all its energy to a photon. Recombination **emits light** efficiently.
- **Indirect gap** (Si, Ge): the conduction-band minimum is at a different momentum from the valence-band maximum. To recombine, the electron must also get rid of momentum, which needs a lattice vibration (a **phonon**). This is much less likely, and most of the energy ends up as **heat**.

<div class="melon-semi" data-view="ek">Interactive direct and indirect band gap diagram (open this page on the site to use it).</div>

*Figure 8.3: Electron energy against momentum for Si (indirect) and GaAs (direct). The photon's arrow has length $hf$ and points straight up, since it carries almost no momentum. Below $E_g$ its tip stops in the gap and the photon passes through. In Si the conduction-band minimum sits at a different momentum, so a phonon has to supply the sideways step; in GaAs the electron goes straight up (and can come straight back down as light).*

So almost all optoelectronic emitters (LEDs, lasers) use direct-gap materials. Silicon is fine for *absorbing* light (solar cells, cameras), because a phonon can help there, but it's a very poor light emitter.

#### Example 8.4: Why not a silicon LED?

Why is GaAs much better than Si for an LED?

Because GaAs has a **direct** gap, so an electron and hole can recombine and emit a photon while conserving momentum. In silicon the recombination needs a phonon too, so it's unlikely and mostly produces heat. It is *not* because GaAs has a smaller gap (it doesn't: $1.42$ eV against $1.12$ eV), and silicon can certainly form a p-n junction.

<span class="answer-ends"></span>

**Where the carriers go.** Now put the absorption inside a p-n junction. The depletion region has a strong built-in field pointing from n to p ([[ch07-pn-junction#Example 7.2: Which way does the field point?|Example 7.2]]). An EHP created there is pulled apart immediately:

- the **electron** is pushed against the field, toward the **n** side;
- the **hole** is pushed along the field, toward the **p** side.

Electrons arriving on n and holes arriving on p make a current flowing from n to p inside the device. That's the **reverse** direction of the diode, and it's the basis of every light detector below.

#### Example 8.5: An EHP in the depletion region

A blue photon is absorbed in the depletion region of an unbiased p-n junction. Where do the electron and hole go?

The built-in field points from n to p. The electron (negative) moves opposite the field, toward the **n region**. The hole moves with the field, toward the **p region**. They move *away* from each other, which is why the pair doesn't simply recombine again.

### Photodetectors

> [!info] What you're learning
> - **About:** Devices that turn light into an electrical signal.
> - **Goal:** Tell a photoconductor from a photodiode, and explain why a PIN diode is fast.
> - **Connects to:** Conductivity from Ch 3, and reverse bias from Ch 7.

**Photoconductor (photoresistor).** The simplest detector has **no junction** at all. It's a slab of semiconductor with two contacts. Light creates extra electrons and holes, which raises the [[ch03-intro-to-semiconductors#Drift current and mobility|conductivity]] $\sigma = e(n\mu_n + p\mu_p)$. At a fixed applied voltage, more conductivity means more current. These are also called light-dependent resistors (LDRs), and they're used for infrared detection and in photocopiers (xerography). A photoconductor is passive: it doesn't generate a voltage, it just changes its resistance.

**Photodiode.** A photodiode is a p-n junction run in **reverse bias**. In the dark only the tiny reverse saturation current $I_S$ flows ([[ch07-pn-junction#Applying a voltage: forward and reverse bias|Chapter 7]]). Light adds a **photocurrent**, which is usually much larger than $I_S$, so the signal stands out clearly. It's sensitive and fast.

The photocurrent has two parts, depending on where the photon is absorbed:

| Part | Where the EHP is made | How it gets out | Speed |
| --- | --- | --- | --- |
| **Prompt** photocurrent | Inside the depletion region | The field sweeps it out at once | Fast |
| **Delayed** (steady-state) photocurrent | In the neutral region nearby | It has to diffuse slowly to the depletion region first, and some recombine on the way | Slow |

The neutral regions have no field, so carriers there just wander by diffusion. The depletion region is where the field does the work.

Why no field in the neutral regions? Far from the junction, every fixed ion still has its free carrier beside it: each $-$ acceptor ion on the p side is balanced by a $+$ hole, and each $+$ donor ion on the n side by an electron. The net charge is zero, so nothing creates a field. Only in the depletion region are the carriers gone, leaving bare ions. The applied bias doesn't add a field there either: the neutral regions are full of carriers and conduct like wires, so almost all of the reverse voltage drops across the depletion region.

**Why reverse bias, and not forward?** In reverse bias the dark background is just the tiny $I_S$, so the photocurrent stands out. Forward bias would bury the photocurrent under a large, exponentially growing forward current, and it would also shrink $w$, so fewer photons land in the field region and the response gets slower.

**PIN photodiode.** When speed matters, you want only the prompt photocurrent, so you want the depletion region **as wide as possible**. A **PIN** diode puts a wide, undoped **intrinsic** (i) layer between the p and n layers. Under reverse bias, the depletion region spreads across the whole intrinsic layer. Now most photons are absorbed where there's a field, and the carriers are swept out quickly instead of diffusing.

<div class="melon-semi" data-view="pin">Animated photodiode and PIN diode (open this page on the site to use it).</div>

*Figure 8.4: A reverse-biased photodiode. Each photon makes an electron and a hole at a random depth. Pairs made in the dashed depletion region are swept apart at once (prompt). In a neutral region there's no field, so the minority carrier wanders until it reaches the depletion region (delayed) or recombines first (lost). Switch to the PIN diode: the depletion region fills the whole intrinsic layer and almost every pair is prompt.*

> [!tip] Why the intrinsic layer depletes so easily: from [[ch07-pn-junction#Width of the space charge region|Chapter 7]], the depletion region reaches furthest into the most lightly doped material. An undoped layer is as lightly doped as it gets.

#### Example 8.6: Detector concept checks

**(a) Photoconductor or photodiode?** A photoconductor has no junction and works because light **raises its conductivity**. A photodiode uses a **p-n junction** (reverse-biased) to separate the carriers. Neither one makes light.

**(b) Fastest response.** In a reverse-biased photodiode, a photon absorbed **inside the depletion region** gives the fastest current, because the field sweeps the pair apart immediately. A photon absorbed deep in a neutral region gives a slow, diffusion-limited current.

**(c) Why PIN is faster.** The wide intrinsic layer becomes a wide depletion region, so more of the photocarriers are swept out by the field instead of diffusing slowly. It doesn't remove the gap, and the diode still runs in reverse bias.

### Solar cells

> [!info] What you're learning
> - **About:** A junction that delivers power from light.
> - **Goal:** Read a solar cell's I–V curve, find $I_{SC}$ and $V_{OC}$, and size the load for a given operating point.
> - **Connects to:** The diode equation from Ch 7.

A solar cell is a p-n junction with light falling on it and a load resistor $R$ connected across it, with **no battery**. Here's what happens:

1. EHPs generated in the depletion region are swept apart (Example 8.5), which drives a **photocurrent** $I_L$ in the reverse direction. $I_L$ is set by the light intensity.
2. That current flows through the load $R$ and creates a voltage across it.
3. The same voltage sits across the diode, with the p side positive. That's **forward bias**, so an ordinary forward [[ch07-pn-junction#Applying a voltage: forward and reverse bias|diode current]] flows, in the opposite direction to $I_L$.

So the net current has two competing pieces. Taking the photocurrent direction as positive:

$$
I = I_L - I_S\left(e^{V/V_t} - 1\right) \tag{8.8}
$$

where $V$ is the voltage across the cell (forward, so positive), $I_S$ the reverse saturation current, and $V_t = k_BT/e = 0.02586$ V. The current always flows in the reverse-bias direction; the forward diode current just eats into it. A solar cell **works in forward bias** that it creates itself.

**Two limiting cases** pin down the curve:

| Case | Load | Voltage | Current |
| --- | --- | --- | --- |
| **Short circuit** | $R = 0$ | $V = 0$, so no forward current | Largest possible: $I_{SC} = I_L$ |
| **Open circuit** | $R = \infty$ | Largest possible: $V_{OC}$ | $I = 0$ |

Setting $I = 0$ in Eq. (8.8) gives the open-circuit voltage, the forward voltage at which the diode's forward current exactly cancels the photocurrent:

$$
I_{SC} = I_L, \qquad V_{OC} = V_t\ln\!\left(\frac{I_L}{I_S} + 1\right) \tag{8.9}
$$

**Power.** The power delivered to the load is $P = IV$, the area of the rectangle under the operating point on the I–V curve. At both limiting cases the power is zero (one of $I$ or $V$ vanishes). Somewhere in between there's a load $R$ that makes the rectangle as big as possible, the **maximum power point**.

![[pcs-224-solar-cell-iv.svg]]
*Figure 8.5: Solar cell I–V curves (photocurrent drawn positive, $V$ the voltage across the cell) for a dim and a bright light. Each curve starts at $I_{SC}$ (short circuit, $R = 0$) and ends at $V_{OC}$ (open circuit, $R = \infty$). The power delivered is the area of the rectangle under the operating point, and the shaded one is the largest. Doubling the light doubles $I_{SC}$ but moves $V_{OC}$ only a little, because $V_{OC}$ depends on the logarithm of $I_L$.*

**More light.** At fixed temperature, more intense light means more photons, so $I_L$ and therefore $I_{SC}$ **increase**. $V_{OC}$ **increases** too, because a bigger forward voltage is needed to cancel a bigger photocurrent. But by Eq. (8.9) it only grows with $\ln I_L$: doubling the light adds just $V_t\ln2 \approx 18$ mV.

**How an open cell reaches $V_{OC}$.** Picture the light switching on with the terminals open:

1. The field sweeps photo-electrons to the n side and holes to the p side, but with the wire cut they can't leave, so they **pile up**.
2. The piled-up charge makes a voltage with the p side positive, which is **forward bias**. It lowers the barrier, so some electrons start leaking back across the junction.
3. The voltage keeps climbing and the leak grows **exponentially** with it, until the leak equals $I_L$. Then charge leaks back as fast as the light delivers it, nothing more piles up, and the voltage stops: that's $V_{OC}$.

So $V_{OC}$ is the forward voltage at which the diode leaks back exactly $I_L$. That's also why it barely moves with more light: to cancel twice the photocurrent the leak must double, and since it grows as $e^{V/V_t}$, that takes only $V_t\ln2$ more volts. $I_{SC}$ is the opposite extreme: a wire keeps $V = 0$, nothing leaks back, and every photo-electron goes round the circuit (measured with an ammeter, which acts like a wire).

#### Example 8.7: Solar cell concept checks

**(a) Open terminals.** A lit solar cell with its terminals left open ($R \to \infty$)<span class="answer-starts"></span> has **zero current**, but it produces its **maximum voltage** $V_{OC}$.

**(b) Brighter light.** <span class="answer-starts"></span>$I_{SC}$ increases and $V_{OC}$ also increases (slightly, logarithmically). So the whole I–V curve grows, much taller and a little wider, as in Figure 8.5.

**(c) Which bias?** There's no external source, but the cell's own voltage puts the junction in **forward bias**, while the net current still flows in the reverse direction.

#### Example 8.8: Sizing the load

A $400$ nm laser with power $1.0$ mW shines on a solar cell at room temperature with $I_S = 10^{-9}$ A. Assume every photon creates one EHP that contributes to the current. What resistor in series with the cell makes the cell's voltage $90\%$ of $V_{OC}$?

**Step 1: photocurrent.** Each photon carries $E = 1240/400 = 3.10$ eV $= 4.97\times10^{-19}$ J. The number per second ([[ch02-photoelectric-effect#Example 2.3: Photons per second|Chapter 2]]) is

$$
\frac{P}{E} = \frac{1.0\times10^{-3}}{4.97\times10^{-19}} = 2.01\times10^{15}\ \text{s}^{-1}
$$

and each one gives one electron of charge, so $I_L = (1.602\times10^{-19})(2.01\times10^{15}) = 3.23\times10^{-4}$ A $= 0.323$ mA. This is also $I_{SC}$.

**Step 2: open-circuit voltage**, Eq. (8.9):

$$
V_{OC} = (0.02586)\ln\!\left(\frac{3.23\times10^{-4}}{10^{-9}} + 1\right) = (0.02586)(12.68) = 0.328\ \text{V}
$$

**Step 3: operating point.** $V = 0.9V_{OC} = 0.295$ V. The forward diode current at that voltage is

$$
I_S\left(e^{V/V_t} - 1\right) = (10^{-9})\left(e^{0.295/0.02586} - 1\right) = (10^{-9})(9.07\times10^{4}) = 9.1\times10^{-5}\ \text{A}
$$

so the current through the load is $I = I_L - 9.1\times10^{-5} = 3.23\times10^{-4} - 0.91\times10^{-4} = 2.32\times10^{-4}$ A.

**Step 4: resistor.**

$$
R = \frac{V}{I} = \frac{0.295}{2.32\times10^{-4}} = 1.27\ \text{k}\Omega
$$

The cell delivers $P = VI = 68\ \mu$W out of the $1000\ \mu$W of light. Most of the loss is that each $3.1$ eV photon only returns $e\times0.3$ V of energy. (The true maximum power point is at about $0.27$ V with a $900\ \Omega$ load, giving $78\ \mu$W.)

<div class="melon-semi" data-view="solar">Interactive solar cell and load diagram (open this page on the site to use it).</div>

*Figure 8.6: The solar cell of Example 8.8 driving a load. The light power sets $I_L$, the resistor sets the slope of the load line $I = V/R$, and the cell sits where the line crosses its I–V curve. The shaded rectangle is the power $P = VI$, and the hollow dot is the maximum power point. The presets give Example 8.8 ($V = 0.9V_{OC}$ with $1.27$ kΩ), maximum power, short circuit and open circuit.*

<div class="melon-semi" data-view="solaranim">Animated solar cell process (open this page on the site to use it).</div>

*Figure 8.7: The same cell, animated. Each photon makes an electron-hole pair in the depletion region, and the field sends the electron to n and the hole to p. An electron then either goes out through the wire and the load and back into the p side, where it fills a hole (the useful current), or turns back and leaks across the junction (grey), because the voltage across $R$ forward-biases the cell. In short circuit nothing leaks and $I = I_{SC}$; in open circuit everything leaks and $V = V_{OC}$.*

<span class="answer-ends"></span>

**Heterojunction solar cells.** Only EHPs made in or near the depletion region produce useful current. Light that's absorbed near the top surface, far from the junction, is mostly wasted. A **heterojunction** uses two different semiconductors on the two sides. If the n side (on top, facing the light) has a **wider** gap than the photon energy, it doesn't absorb the light and acts as a transparent **window**, letting the photons reach the junction. The p side has a narrower gap and absorbs them:

$$
E_{g,n} > hf > E_{g,p}
$$

### LEDs

> [!info] What you're learning
> - **About:** The light-emitting diode, a solar cell run backwards.
> - **Goal:** Explain how forward bias produces light and why LEDs use heterojunctions.
> - **Connects to:** Forward bias from Ch 7, and Lab 4.

In a **forward-biased** junction, electrons cross into the p side and holes into the n side ([[ch07-pn-junction#Applying a voltage: forward and reverse bias|Chapter 7]]). There they're surrounded by majority carriers of the other sign, so they **recombine** in the neutral regions near the junction. In a direct-gap material each recombination emits a photon of energy about $E_g$. That's a light-emitting diode.

- Every diode emits *some* light, but an ordinary diode reabsorbs most of it. An LED is built to get the photons out, and its plastic case acts as a lens that directs them.
- The light output is **proportional to the forward current**: each recombining electron gives at most one photon.
- LEDs (transmitters) and photodiodes (receivers) are paired in optical communication.

**Heterojunction LEDs.** A photon of energy $E_g$ can be absorbed again by the same material, since it's exactly enough to cross the gap. To stop this, the light-emitting **active region** is made of a narrow-gap semiconductor and surrounded by **wider-gap** layers. The emitted photons have less energy than the outer layers' gap, so those layers are transparent to them (Eq. 8.7) and the light escapes. This is the same window trick as the heterojunction solar cell.

#### Example 8.9: Why the wide-gap layers?

In a heterojunction LED, why is the active region surrounded by wider-gap material?

So that photons from the narrow-gap active region can **pass through with less reabsorption**. The wide-gap layers are transparent at the active region's photon energy. They don't stop recombination (the active region still needs it), and the LED still runs in forward bias.

<span class="answer-ends"></span>

**The blue LED.** Blue light ($460$–$490$ nm) needs photons of about $2.5$–$2.7$ eV, so a gap near $2.7$ eV. (The lecture rounds this to "about 3 eV".) Red and green LEDs existed for decades, but a bright blue one was very hard, mostly because nobody could make good **p-type** material with a wide enough gap. Shuji Nakamura demonstrated the first high-brightness blue LED in 1994, based on InGaN. Blue LEDs plus a phosphor make white light, which is today's LED lighting. Isamu Akasaki, Hiroshi Amano and Nakamura shared the 2014 Nobel Prize in Physics for it.

> [!note] Lab 4 measured LEDs of several colours. Their turn-on voltage tracks the gap, $eV \approx E_g = hc/\lambda$, which gave Planck's constant a second way ([[ch05-band-structure-and-fermi-function#Example 5.3: Light and the gap|Chapter 5]]).

## Key formulas

**Junction (depletion) capacitance**

$$
C = \frac{dQ}{dV_R}, \qquad C' = \frac{\varepsilon_s}{w} = \left[\frac{e\varepsilon_sN_aN_d}{2(V_{bi}+V_R)(N_a+N_d)}\right]^{1/2} \tag{8.3–8.5}
$$

- $C'$: capacitance per unit area (F/cm²), $C = C'A$; $w$: depletion width from Eq. (7.11c); $\varepsilon_s = 11.7\varepsilon_0 = 1.04\times10^{-12}$ F/cm for Si
- More reverse bias, wider $w$, **smaller** $C$

**One-sided (p⁺n) junction**

$$
\frac{1}{(C')^2} = \frac{2(V_{bi}+V_R)}{e\varepsilon_sN_d} \tag{8.6}
$$

- Slope $2/(e\varepsilon_sN_d)$ gives the **light** side's doping; intercept at $V_R = -V_{bi}$

**Absorption edge**

$$
hf \ge E_g, \qquad \lambda_{\max} = \frac{1240\ \text{eV}\cdot\text{nm}}{E_g} \tag{8.7}
$$

**Solar cell** (photocurrent positive)

$$
I = I_L - I_S\left(e^{V/V_t} - 1\right), \qquad I_{SC} = I_L, \qquad V_{OC} = V_t\ln\!\left(\frac{I_L}{I_S} + 1\right) \tag{8.8, 8.9}
$$

- $I_L = e\times$(EHPs collected per second); $P = IV$ is the rectangle under the operating point

## Common mistakes

- Using $C = Q/V$ for a junction. $Q$ isn't proportional to $V$, so use the slope $dQ/dV$, which gives $C = \varepsilon_sA/w$
- Thinking more reverse bias gives *more* capacitance. It widens $w$, so $C$ goes **down**
- Using $\varepsilon_0$ instead of $\varepsilon_s$ in $C' = \varepsilon_s/w$
- In a one-sided junction, reading the slope of $1/C'^2$ as the doping of the **heavy** side. It measures the **light** side, so to measure a sample, pair it with a much more heavily doped partner
- Expecting sub-gap photons to be absorbed as heat. Below $E_g$ the material is simply transparent
- Saying GaAs makes better LEDs because its gap is smaller. The reason is the **direct** gap (momentum conservation)
- Getting the carrier directions backwards in the depletion region. The field points n → p, so electrons go to **n** and holes go to **p**
- Calling a photoconductor a diode. It has no junction; it's a light-controlled resistor
- Saying a solar cell is reverse-biased. Its voltage forward-biases the junction, while the net current flows in the reverse direction
- Thinking $V_{OC}$ doubles when the light doubles. $I_{SC}$ doubles, but $V_{OC}$ only gains $V_t\ln2 \approx 18$ mV
- Running an LED in reverse bias. Light comes from **forward**-bias recombination
