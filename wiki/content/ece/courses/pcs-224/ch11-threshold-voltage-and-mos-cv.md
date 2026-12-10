---
title: "11. Threshold Voltage & MOS C–V"
tags:
  - pcs224
---
## Overview

> [!info] Readings Neamen **10.1.2, 10.1.6, 10.2.1, 10.2.2** · week 12

[[ch09-mosfet-operation|Chapter 9]] used the threshold voltage $V_T$ as a given number, and [[ch10-cmos-work-function-flat-band|Chapter 10]] found the flat-band voltage $V_{FB}$. This chapter computes $V_T$ from the device's doping and oxide, and then shows how to measure all of it with a **capacitance–voltage (C–V)** sweep.

The chapter comes down to five ideas:

1. The **Fermi potential** $\phi_{Fp} = -V_t\ln(N_a/n_i)$ measures how p-type the bulk is. Inversion starts when the surface has bent by twice that: $\phi_{sT} = 2|\phi_{Fp}|$.
2. Past threshold, the electron density at the surface grows **exponentially** with the surface potential, so $\phi_s$ and the depletion width stop growing. The width is stuck at its maximum $x_{dT} = \sqrt{4\varepsilon_s|\phi_{Fp}|/(eN_a)}$.
3. The threshold voltage is flat band, plus the voltage to bend the bands by $2|\phi_{Fp}|$, plus the oxide voltage needed to hold the maximum depletion charge: $V_{TN} = |Q'_{SD}(\max)|/C'_{ox} + V_{FB} + 2|\phi_{Fp}|$.
4. The signs of $V_T$ and $V_{FB}$ tell you the device: NMOS has $V_T > V_{FB}$, PMOS has $V_T < V_{FB}$; **enhancement** devices are off at $V_{GS} = 0$, **depletion** devices are on.
5. The MOS capacitance is $C'_{ox}$ in accumulation, drops in depletion (oxide and depletion capacitances in series), bottoms out at threshold, and in inversion returns to $C'_{ox}$ at **low** frequency but stays at the minimum at **high** frequency.

## Notes

### Depletion layer thickness

> [!info] What you're learning
> - **About:** The surface potential and depletion width at threshold.
> - **Goal:** Compute the Fermi potential, the inversion electron density, and the maximum depletion width $x_{dT}$.
> - **Connects to:** The Fermi level position from Ch 6, and the one-sided junction from Ch 7–8.

**Fermi potential.** How far the Fermi level sits from mid-gap in the bulk, written as a potential, is the **Fermi potential**. For a p-type substrate:

$$
e\phi_{Fp} = E_F - E_{Fi}, \qquad \phi_{Fp} = -V_t\ln\frac{N_a}{n_i} \tag{11.1}
$$

and for an n-type substrate:

$$
e\phi_{Fn} = E_F - E_{Fi}, \qquad \phi_{Fn} = +V_t\ln\frac{N_d}{n_i} \tag{11.2}
$$

Here $V_t = k_BT/e = 0.0259$ V at 300 K is the **thermal voltage**, and $E_{Fi}$ the intrinsic level. These are the same logarithms as [[ch06-carrier-concentrations#Where is the Fermi level?|Chapter 6]]'s Eq. (6.11), divided by $e$. $\phi_{Fp}$ is **negative** (in p-type, $E_F$ is below $E_{Fi}$) and $\phi_{Fn}$ is positive.

#### Example 11.1: Fermi potentials

Find $\phi_{Fp}$ for silicon at $300$ K with $N_a = 10^{16}$ cm⁻³, and $\phi_{Fn}$ with $N_d = 10^{16}$ cm⁻³.

$$
\phi_{Fp} = -(0.0259)\ln\frac{10^{16}}{1.5\times10^{10}} = -(0.0259)(13.4) = -0.347\ \text{V}
$$

The n-type one has the same size and the opposite sign: $\phi_{Fn} = +0.347$ V.

<span class="answer-ends"></span>

**The threshold condition.** Threshold is defined as the gate voltage at which the **electron** concentration at the surface equals the **hole** concentration deep in the substrate ($p_0 \approx N_a$ for strong doping). Below that, there are more exposed acceptors than surface electrons. Above it, the surface electrons win.

In band terms ([[ch09-mosfet-operation#Charge and energy diagrams|Figure 9.1]]): in the bulk, $E_{Fi}$ sits $e|\phi_{Fp}|$ above $E_F$. For the surface to be equally n-type, $E_{Fi}$ there must sit $e|\phi_{Fp}|$ **below** $E_F$. So the bands have to bend down by $2e|\phi_{Fp}|$:

$$
\phi_{sT} = 2|\phi_{Fp}| \quad (\text{NMOS}), \qquad \phi_{sT} = -2\phi_{Fn} \quad (\text{PMOS}) \tag{11.3}
$$

**Reading $\phi_{Fp}$ on the band diagram.** $E_{Fi}$ is the intrinsic level, where the Fermi level would sit if the silicon were undoped (close to mid-gap). "Bulk" means deep in the substrate, where the bands are flat and the gate has no effect. So $e\phi_{Fp}$ is simply the **energy gap between $E_F$ and $E_{Fi}$ deep in the bulk**, divided by $e$ (0.35 eV of gap is $\phi_{Fp} = -0.35$ V). The surface bending $e\phi_s = E_{Fi,bulk} - E_{Fi,surface}$ is measured against the same level. The $2|\phi_{Fp}|$ of bending then happens in two equal stages: the first $|\phi_{Fp}|$ lowers the surface $E_{Fi}$ until it touches $E_F$ (the surface is **intrinsic**, $n_s = p_s = n_i$), and the second carries it $|\phi_{Fp}|$ below $E_F$, the mirror image of the bulk.

**Electron density at the surface.** The electron concentration at the surface follows from how far $E_F$ is above the *surface* intrinsic level ([[ch06-carrier-concentrations#Where is the Fermi level?|Chapter 6]]):

$$
n_s = n_ie^{(E_F - E_{Fi,s})/k_BT}
$$

Split the exponent into bulk and band bending: $E_F - E_{Fi,s} = (E_F - E_{Fi,B}) + (E_{Fi,B} - E_{Fi,s}) = e\phi_{Fp} + e\phi_s$. Then use $n_ie^{\phi_{Fp}/V_t} = n_i(n_i/N_a)$ and write $\phi_s = 2|\phi_{Fp}| + \Delta\phi_s$. The $n_i$'s cancel and

$$
n_s = N_a\,e^{\Delta\phi_s/V_t}, \qquad \Delta\phi_s = \phi_s - \phi_{sT} \tag{11.4}
$$

At threshold ($\Delta\phi_s = 0$), $n_s = N_a$, which is the definition. Past it, $n_s$ grows **exponentially**: every extra $60$ mV of band bending multiplies it by $10$.

#### Example 11.2: How fast the channel fills

A silicon NMOS has $N_a = 10^{16}$ cm⁻³. Find the surface electron density when $\phi_s$ is $0.2$ V above the threshold value.

$$
n_s = (10^{16})\,e^{0.2/0.0259} = (10^{16})(2.26\times10^{3}) = 2.26\times10^{19}\ \text{cm}^{-3}
$$

Just $0.1$ V above threshold it's already $4.8\times10^{17}$ cm⁻³, $48$ times the substrate doping.

<span class="answer-ends"></span>

**Why the depletion width maxes out.** This exponential is the reason the depletion region stops growing at threshold ([[ch09-mosfet-operation#Modes of operation|Chapter 9]]). For the gate's field to reach deeper and widen the depletion region, $\phi_s$ would have to rise. But a slight rise in $\phi_s$ brings a huge rise in $n_s$, and those electrons at the surface absorb the extra field and **shield** the substrate. So past threshold, $\phi_s$ stays close to $2|\phi_{Fp}|$ and $x_d$ stays at its threshold value.

**Depletion width.** The MOS capacitor is a [[ch08-junction-capacitance-and-optoelectronics#Junction capacitance|one-sided junction]]: the gate holds its charge in a thin sheet, so all the depletion is in the substrate, and the whole potential drop across the depletion region is $\phi_s$. So the one-sided width formula from [[ch07-pn-junction#Width of the space charge region|Chapter 7]] applies with $V_{total} \to \phi_s$:

$$
x_d = \left[\frac{2\varepsilon_s\phi_s}{eN_a}\right]^{1/2} \tag{11.5}
$$

At threshold, $\phi_s = 2|\phi_{Fp}|$, which gives the **maximum depletion width**:

$$
x_{dT} = \left[\frac{4\varepsilon_s|\phi_{Fp}|}{eN_a}\right]^{1/2} \quad (\text{NMOS}), \qquad x_{dT} = \left[\frac{4\varepsilon_s\phi_{Fn}}{eN_d}\right]^{1/2} \quad (\text{PMOS}) \tag{11.6}
$$

**Units.** Either use $\varepsilon_0 = 8.85\times10^{-14}$ F/cm with $e = 1.6\times10^{-19}$ C, or use $\varepsilon_0 = 5.52\times10^{5}$ $e$/(V·cm), in which case the $e$ cancels and you can leave it out.

#### Example 11.3: Maximum depletion width

A p-substrate silicon MOSFET at $300$ K with an aluminum gate has $N_a = 10^{15}$ cm⁻³ and $n_i = 1.5\times10^{10}$ cm⁻³. Find $x_{dT}$.

**Fermi potential:** $|\phi_{Fp}| = (0.0259)\ln(10^{15}/1.5\times10^{10}) = (0.0259)(11.1) = 0.287$ V.

**Width**, using $\varepsilon_s = 11.7\times5.52\times10^5$ $e$/(V·cm) so the $e$ cancels:

$$
x_{dT} = \left[\frac{4(11.7)(5.52\times10^{5})(0.287)}{10^{15}}\right]^{1/2} = \left[7.42\times10^{-9}\ \text{cm}^2\right]^{1/2} = 8.6\times10^{-5}\ \text{cm} = 0.86\ \mu\text{m}
$$

The gate material doesn't matter here; $x_{dT}$ depends only on the substrate. For $N_a = 10^{16}$ it would be $0.30\ \mu$m: heavier doping, thinner depletion layer.

### Threshold voltage

> [!info] What you're learning
> - **About:** The gate voltage that just turns the channel on.
> - **Goal:** Compute $V_{TN}$ and $V_{TP}$, classify enhancement and depletion devices, and find the surface charge in each mode.
> - **Connects to:** $V_{GS} = V_{ox} + \phi_s + \phi_{ms}$ and $V_{FB}$ from Ch 10.

**Building $V_T$.** Start from [[ch10-cmos-work-function-flat-band#Metal–semiconductor work function|Eq. (10.3)]], $V_{GS} = V_{ox} + \phi_s + \phi_{ms}$, and fill in each term at threshold:

- **Surface potential:** $\phi_s = 2|\phi_{Fp}|$ (Eq. 11.3).
- **Oxide voltage:** the oxide is a capacitor, so $V_{ox} = Q'_m/C'_{ox}$, with $Q'_m$ the gate charge per area.
- **Charge balance:** at threshold the semiconductor holds the full depletion charge $|Q'_{SD}(\max)| = eN_ax_{dT}$ (negative ions), and the oxide holds $Q'_{ss}$ (positive). Neutrality gives $Q'_m + Q'_{ss} = |Q'_{SD}(\max)|$.

Put it together:

$$
V_{TN} = \frac{|Q'_{SD}(\max)| - Q'_{ss}}{C'_{ox}} + 2|\phi_{Fp}| + \phi_{ms}
$$

and since $V_{FB} = \phi_{ms} - Q'_{ss}/C'_{ox}$ ([[ch10-cmos-work-function-flat-band#Flat-band voltage|Eq. 10.5]]):

$$
V_{TN} = \frac{|Q'_{SD}(\max)|}{C'_{ox}} + V_{FB} + 2|\phi_{Fp}|, \qquad |Q'_{SD}(\max)| = eN_ax_{dT} \tag{11.7}
$$

Read it as two steps up from flat band: bend the bands by $2|\phi_{Fp}|$, and put enough voltage across the oxide to hold the depletion charge. Both terms are positive, so **$V_{TN}$ is always more positive than $V_{FB}$**.

For a PMOS everything is mirrored. The depletion charge is positive donor ions, and the bands bend the other way:

$$
V_{TP} = -\frac{|Q'_{SD}(\max)|}{C'_{ox}} + V_{FB} - 2\phi_{Fn}, \qquad |Q'_{SD}(\max)| = eN_dx_{dT} \tag{11.8}
$$

so **$V_{TP}$ is always more negative than $V_{FB}$**.

> [!tip] With $\varepsilon_0 = 5.52\times10^5$ $e$/(V·cm), $|Q'_{SD}(\max)|/C'_{ox} = N_ax_{dT}t_{ox}/(3.9\times5.52\times10^5)$ comes out in volts with no $e$ to carry around, exactly like $Q'_{ss}/C'_{ox}$ in Chapter 10.

#### Example 11.4: Threshold voltage of an NMOS

A silicon NMOS has $N_a = 3\times10^{16}$ cm⁻³, a $20$ nm oxide, $Q'_{ss} = 5\times10^{10}$ cm⁻², and $\phi_{ms} = -1.0$ V. Find $V_{TN}$.

**Step 1: Fermi potential.** $|\phi_{Fp}| = (0.02586)\ln(3\times10^{16}/1.5\times10^{10}) = 0.375$ V, so $2|\phi_{Fp}| = 0.750$ V.

**Step 2: maximum depletion width**, Eq. (11.6):

$$
x_{dT} = \left[\frac{4(1.04\times10^{-12})(0.375)}{(1.602\times10^{-19})(3\times10^{16})}\right]^{1/2} = 1.80\times10^{-5}\ \text{cm} = 0.180\ \mu\text{m}
$$

**Step 3: depletion charge and oxide capacitance.**

$$
|Q'_{SD}(\max)| = eN_ax_{dT} = (1.602\times10^{-19})(3\times10^{16})(1.80\times10^{-5}) = 8.64\times10^{-8}\ \text{C/cm}^2
$$

$$
C'_{ox} = \frac{3.9(8.85\times10^{-14})}{20\times10^{-7}} = 1.73\times10^{-7}\ \text{F/cm}^2, \qquad \frac{|Q'_{SD}(\max)|}{C'_{ox}} = 0.50\ \text{V}
$$

**Step 4: flat band.** $Q'_{ss}/C'_{ox} = (5\times10^{10})(1.602\times10^{-19})/(1.73\times10^{-7}) = 0.046$ V, so $V_{FB} = -1.0 - 0.046 = -1.05$ V.

**Step 5: threshold**, Eq. (11.7):

$$
V_{TN} = 0.50 + (-1.05) + 0.75 = +0.20\ \text{V}
$$

Positive, so this is an **enhancement** NMOS (off at $V_{GS} = 0$), though only just. The large negative $\phi_{ms}$ of the gate almost made it a depletion device.

#### Example 11.5: Threshold voltage of a PMOS

A silicon PMOS has $N_d = 10^{16}$ cm⁻³, the same $20$ nm oxide and $Q'_{ss} = 5\times10^{10}$ cm⁻², and $\phi_{ms} = -0.30$ V. Find $V_{TP}$.

- $\phi_{Fn} = (0.02586)\ln(10^{16}/1.5\times10^{10}) = 0.347$ V, so $2\phi_{Fn} = 0.694$ V.
- $x_{dT} = 0.299\ \mu$m (Eq. 11.6), and $|Q'_{SD}(\max)|/C'_{ox} = eN_dx_{dT}/C'_{ox} = 0.278$ V.
- $V_{FB} = -0.30 - 0.046 = -0.346$ V.

By Eq. (11.8):

$$
V_{TP} = -0.278 + (-0.346) - 0.694 = -1.32\ \text{V}
$$

Negative, so this is an **enhancement** PMOS. Note that $V_{TP} < V_{FB}$, as it must be.

<span class="answer-ends"></span>

**Enhancement and depletion types.** Whether a transistor is on with **zero** gate voltage depends on the sign of $V_T$:

| | Enhancement type (off at $V_{GS} = 0$) | Depletion type (on at $V_{GS} = 0$) |
| --- | --- | --- |
| NMOS | $V_{TN} > 0$ | $V_{TN} < 0$ |
| PMOS | $V_{TP} < 0$ | $V_{TP} > 0$ |

Logic circuits (like the CMOS inverter) use enhancement devices, so that a zero input means "off".

**Telling NMOS from PMOS.** On a $V_{GS}$ axis, the three modes come in opposite orders:

- **NMOS:** accumulation, then $V_{FB}$, then depletion, then $V_{TN}$, then inversion. So $V_{TN} > V_{FB}$.
- **PMOS:** inversion, then $V_{TP}$, then depletion, then $V_{FB}$, then accumulation. So $V_{TP} < V_{FB}$.

#### Example 11.6: Identify the device and its mode

**(a)** $V_T = 1$ V and $V_{FB} = 2$ V. <span class="answer-starts"></span>$V_T < V_{FB}$, so it's a **PMOS**. (And since $V_{TP} > 0$, a depletion-type one.)

**(b)** $V_T = -1$ V and $V_{FB} = -2$ V. <span class="answer-starts"></span>$V_T > V_{FB}$, so it's an **NMOS**, and since $V_{TN} < 0$, it's a **depletion-type NMOS**.

**(c)** The device in (a) at $V_{GS} = 3$ V: <span class="answer-starts"></span>for a PMOS, voltages above $V_{FB} = 2$ V give **accumulation**.

**(d)** The device in (b) at $V_{GS} = -3$ V: <span class="answer-starts"></span>for an NMOS, voltages below $V_{FB} = -2$ V give **accumulation**.

#### Example 11.7: Why is $V_{TN}$ above $V_{FB}$?

<span class="answer-starts"></span>

After reaching flat band, extra gate voltage is still needed to **bend the bands to the threshold surface potential** ($2|\phi_{Fp}|$) and to **support the depletion charge** across the oxide ($|Q'_{SD}(\max)|/C'_{ox}$). It has nothing to do with the oxide conducting or a junction becoming forward-biased.

**Charge at the surface in each mode.** For an NMOS, the charge per unit area at the semiconductor surface is:

| Mode | Surface charge |
| --- | --- |
| Accumulation, $V_{GS} < V_{FB}$ | holes: $Q'_A = -C'_{ox}(V_{GS} - V_{FB})$, positive |
| Depletion, $V_{FB} < V_{GS} < V_T$ | exposed acceptors: $Q'_{SD} = -eN_ax_d$, $\phi_s > 0$ |
| Inversion, $V_{GS} > V_T$ | depletion charge fixed at $Q'_{SD}(\max)$, plus channel electrons $\lvert Q'_n\rvert = C'_{ox}(V_{GS} - V_T)$, $\phi_s \approx 2\lvert\phi_{Fp}\rvert$ |

In accumulation and in inversion the extra charge sits in a thin layer right at the surface, so each extra volt beyond $V_{FB}$ or $V_T$ simply adds $C'_{ox}$ worth of charge, as for a parallel-plate capacitor. This is where Chapter 9's [[ch09-mosfet-operation#I–V behaviour and saturation|Eq. (9.5)]] comes from. For a PMOS the signs flip: accumulated electrons are negative, the channel holes are positive.

#### Example 11.8: Free charge at the surface

**(a)** $V_T = -1$ V, $V_{FB} = -2$ V, $V_{GS} = 3$ V. <span class="answer-starts"></span>From Example 11.6 this is an NMOS, and $V_{GS} > V_T$, so it's in **inversion**. The free charge is the channel electrons: $|Q'_n| = C'_{ox}(3 - (-1)) = 4C'_{ox}$, **negative**.

**(b)** $V_T = 1$ V, $V_{FB} = 2$ V, $V_{GS} = 3$ V. <span class="answer-starts"></span>This is a PMOS in **accumulation** (Example 11.6c), so the free charge is accumulated **electrons**: $Q'_A = -C'_{ox}(3 - 2) = -C'_{ox}$, magnitude $C'_{ox}$, **negative**.

### MOSFET capacitance vs. voltage

> [!info] What you're learning
> - **About:** How the MOS capacitance changes with gate voltage and signal frequency.
> - **Goal:** Explain the C–V curve mode by mode, calculate $C'_{ox}$, $C'_{\min}$ and $C'_{FB}$, and read device parameters off a measured curve.
> - **Connects to:** Junction capacitance $C = dQ/dV$ from Ch 8, and everything above.

**How it's measured.** The MOS capacitance is a **small-signal** quantity. You set a DC gate voltage, add a small AC voltage on top, and measure how much charge sloshes back and forth:

$$
C = \frac{dQ}{dV} \tag{11.9}
$$

the same slope definition as the [[ch08-junction-capacitance-and-optoelectronics#Junction capacitance|junction capacitance]]. Sweeping the DC voltage traces the **C–V curve**. It depends on both the gate voltage (which mode) and the **frequency** of the AC signal. C–V measurements are a standard diagnostic for MOS devices, for example to see how radiation damage changes $Q'_{ss}$.

The whole curve comes from one question: **where does the charge change** when the gate voltage wiggles?

**Accumulation.** The wiggling charge is the layer of holes right at the oxide surface. So the capacitor is just the oxide, with plates on either side of it:

$$
C'(\text{acc}) = C'_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} \tag{11.10}
$$

**Depletion.** Now the charge changes at the **edge** of the depletion region, a distance $x_d$ into the silicon, as the edge moves in and out. The signal has to cross the oxide and then the depletion layer, so the two capacitances are **in series**: $C'_{ox}$, and the depletion layer's $C'_{SD} = \varepsilon_s/x_d$ (Chapter 8's $\varepsilon_s/w$):

$$
\frac{1}{C'(\text{depl})} = \frac{1}{C'_{ox}} + \frac{1}{C'_{SD}} \quad\Rightarrow\quad C'(\text{depl}) = \frac{\varepsilon_{ox}}{t_{ox} + \left(\dfrac{\varepsilon_{ox}}{\varepsilon_s}\right)x_d} \tag{11.11}
$$

The depletion layer acts like extra oxide of thickness $(\varepsilon_{ox}/\varepsilon_s)x_d$. A more positive gate voltage widens $x_d$, so the capacitance **decreases**. It reaches its **minimum** at threshold, where $x_d = x_{dT}$:

$$
C'_{\min} = \frac{\varepsilon_{ox}}{t_{ox} + \left(\dfrac{\varepsilon_{ox}}{\varepsilon_s}\right)x_{dT}} \tag{11.12}
$$

**Inversion.** Here the depletion width is frozen, and any extra charge goes into the inversion layer, right at the oxide surface. If the electrons can keep up with the signal, the capacitor is the oxide alone again:

$$
C'(\text{inv}) = C'_{ox} \quad (\text{low frequency}) \tag{11.13}
$$

**Low versus high frequency.** Where do the extra inversion electrons come from? A p-type substrate has very few electrons. They have to be supplied by

1. **diffusion** of minority electrons from the p-type bulk, and
2. **thermal generation** of electron-hole pairs in the depletion region.

Both are slow. At **low frequency** (quasi-static) they keep up, the inversion layer follows the signal, and $C \to C'_{ox}$. At **high frequency** they can't keep up. Then the inversion layer doesn't change, it can't shield the substrate, and the AC field reaches through to the depletion edge and pushes holes back and forth there instead. So at high frequency, the capacitance in inversion **stays at $C'_{\min}$**, the same as at the end of depletion.

**Flat band.** At $V_{FB}$, $\phi_s = 0$ and Eq. (11.5) would give $x_d = 0$ and $C = C'_{ox}$. That's not right: even with flat bands, a small field still reaches a short distance into the substrate before the holes screen it out. That distance is the **Debye length**:

$$
x_{DB} = \left[\frac{(k_BT/e)\,\varepsilon_s}{eN_a}\right]^{1/2}, \qquad C'_{FB} = \frac{\varepsilon_{ox}}{t_{ox} + \left(\dfrac{\varepsilon_{ox}}{\varepsilon_s}\right)x_{DB}} \tag{11.14}
$$

So $C'_{FB}$ is a little below $C'_{ox}$: the curve is already sloping down as it passes $V_{FB}$.

![[pcs-224-mos-cv.svg]]
*Figure 11.1: C–V curves for the NMOS of Example 11.4 (p substrate, $V_{FB} = -1.05$ V, $V_T = 0.20$ V), normalized to $C'_{ox}$. Accumulation (shaded, $V_G < V_{FB}$) sits at $C'_{ox}$. Through depletion the capacitance falls as $x_d$ grows, passing $C'_{FB} \approx 0.72\,C'_{ox}$ at flat band and bottoming out at $C'_{\min} \approx 0.25\,C'_{ox}$ at threshold. In inversion the high-frequency curve stays at $C'_{\min}$, while the low-frequency curve (dashed) climbs back to $C'_{ox}$. For a PMOS (n substrate) the whole picture is mirrored left to right.*

#### Example 11.9: Capacitances of the Example 11.4 device

$N_a = 3\times10^{16}$ cm⁻³, $t_{ox} = 20$ nm, $x_{dT} = 0.180\ \mu$m. Find $C'_{ox}$, $C'_{\min}$ and $C'_{FB}$.

**Oxide:** $C'_{ox} = 1.73\times10^{-7}$ F/cm² (Example 11.4). The ratio $\varepsilon_{ox}/\varepsilon_s = 3.9/11.7 = 1/3$.

**Minimum**, Eq. (11.12):

$$
C'_{\min} = \frac{3.45\times10^{-13}}{20\times10^{-7} + \tfrac{1}{3}(1.80\times10^{-5})} = \frac{3.45\times10^{-13}}{8.0\times10^{-6}} = 4.3\times10^{-8}\ \text{F/cm}^2 \approx 0.25\,C'_{ox}
$$

**Flat band.** Debye length:

$$
x_{DB} = \left[\frac{(0.02586)(1.04\times10^{-12})}{(1.602\times10^{-19})(3\times10^{16})}\right]^{1/2} = 2.36\times10^{-6}\ \text{cm} = 0.024\ \mu\text{m}
$$

$$
C'_{FB} = \frac{3.45\times10^{-13}}{20\times10^{-7} + \tfrac{1}{3}(2.36\times10^{-6})} = 1.24\times10^{-7}\ \text{F/cm}^2 \approx 0.72\,C'_{ox}
$$

These are the numbers marked on Figure 11.1.

<div class="melon-semi" data-view="mosc">Interactive MOS capacitor and C–V diagram (open this page on the site to use it).</div>

*Figure 11.2: The MOS capacitor of Example 11.4. Slide $V_G$ from accumulation through depletion to inversion. Top left, the bands near the surface bend up (accumulation) or down (depletion and inversion) until $E_i$ crosses $E_F$. Bottom left, the charges: the gate sheet, accumulated holes, the block of exposed acceptor ions of depth $x_d$, and the inversion electrons. Right, the point on the C–V curve at high or low frequency. Depletion follows Eq. (11.11) exactly; the accumulation tail and the low-frequency rise are drawn as simple smooth shapes.*

#### Example 11.10: C–V concept checks

**(a) How is C–V measured?** Superimpose a **small AC voltage** on a chosen DC gate voltage and measure the AC capacitance. Repeat across DC voltages.

**(b) Why is accumulation at $C'_{ox}$?** Holes accumulate very close to the oxide surface and **respond to the AC signal**, so the only gap between the charges is the oxide.

**(c) Depletion, gate made more positive.** $x_d$ **increases**, so the capacitance **decreases**.

**(d) Strong inversion, LF against HF.** At low frequency the inversion charge responds and $C$ rises back toward $C'_{ox}$. At high frequency it can't, and $C$ stays near its minimum.

**(e) Why a Debye length at flat band?** Because a field still penetrates a finite distance into the semiconductor even when the depletion formula gives $x_d = 0$.

#### Example 11.11: Reading a high-frequency C–V curve

A high-frequency C–V curve (positive $V_G$ to the right) is flat and high on the **right**, drops through a slope just to the left of $V_G = 0$, and is flat and low on the far left. $V_G = 0$ falls on the high plateau.

**What device?** The high plateau is accumulation, and it's at **positive** gate voltage. Positive gates attract electrons, so the substrate is **n-type**: it's a **PMOS**. At $V_G = 0$ it's in accumulation, so it's **off** with zero gate bias: an **enhancement PMOS**.

**Where's threshold?** Coming from the right, the curve drops through depletion and stops falling where inversion begins. So $V_T$ is the **bottom corner** on the left, where the slope meets the low plateau. (For a PMOS, inversion is to the left of $V_T$.)

#### Example 11.12: Device parameters from a C–V curve

An MOS capacitor of area $2\times10^{-3}$ cm² on silicon ($N = 2\times10^{16}$ cm⁻³) with an SiO₂ oxide has $\phi_{ms} = -0.50$ V. Its high-frequency C–V curve sits at $200$ pF for **positive** gate voltages and has its flat-band point at $V_{FB} = -0.8$ V. (This is Neamen problem 10.27.)

**(a) n or p?** Accumulation (the maximum, $C_{ox}$) is at positive gate voltage, so the substrate is **n-type**.

**(b) Oxide thickness.** $C'_{ox} = 200\ \text{pF}/2\times10^{-3}\ \text{cm}^2 = 1.0\times10^{-7}$ F/cm², so

$$
t_{ox} = \frac{\varepsilon_{ox}}{C'_{ox}} = \frac{3.9(8.85\times10^{-14})}{1.0\times10^{-7}} = 3.45\times10^{-6}\ \text{cm} = 345\ \text{Å}
$$

**(c) Oxide charge.** From $V_{FB} = \phi_{ms} - Q'_{ss}/C'_{ox}$:

$$
\frac{Q'_{ss}}{C'_{ox}} = \phi_{ms} - V_{FB} = -0.50 - (-0.8) = 0.30\ \text{V}
$$

$$
Q'_{ss} = (0.30)(1.0\times10^{-7}) = 3.0\times10^{-8}\ \text{C/cm}^2 = 1.9\times10^{11}\ e/\text{cm}^2
$$

**(d) Flat-band capacitance.** Debye length with $N_d = 2\times10^{16}$:

$$
x_{DB} = \left[\frac{(0.02586)(1.04\times10^{-12})}{(1.602\times10^{-19})(2\times10^{16})}\right]^{1/2} = 2.89\times10^{-6}\ \text{cm}
$$

$$
C'_{FB} = \frac{3.45\times10^{-13}}{3.45\times10^{-6} + \tfrac{1}{3}(2.89\times10^{-6})} = 7.8\times10^{-8}\ \text{F/cm}^2, \qquad C_{FB} = C'_{FB}A = 156\ \text{pF}
$$

So flat band sits at about $78\%$ of the accumulation value.

### Solving MOSFET problems

> [!info] What you're learning
> - **About:** A single checklist for any MOSFET question.
> - **Goal:** Go from device type to mode to region to charge or current without missing a step.
> - **Connects to:** Chapters 9–11.

Most MOSFET questions are answered by the same chain of decisions:

1. **NMOS or PMOS?** NMOS: n channel, n⁺ source and drain, p substrate. If you're only given $V_T$ and $V_{FB}$: NMOS has $V_T > V_{FB}$, PMOS has $V_T < V_{FB}$. For a PMOS, switch to the easy way now: $V_{GS} \to V_{SG}$, $V_{DS} \to V_{SD}$, $V_{TN} \to -V_{TP}$ ([[ch09-mosfet-operation#I–V behaviour and saturation|Chapter 9]]).
2. **Which mode?** Compare $V_{GS}$ with $V_{FB}$ and $V_T$:
   - **accumulation** ($V_{GS} < V_{FB}$ for NMOS): $Q'_A = -C'_{ox}(V_{GS} - V_{FB})$, $\phi_s < 0$;
   - **depletion** ($V_{FB} < V_{GS} < V_T$): $Q'_{SD} = -eN_ax_d$, $\phi_s > 0$;
   - **inversion** ($V_{GS} > V_T$): the MOSFET is on, $|Q'_n| = C'_{ox}(V_{GS} - V_T)$, $\phi_s \approx 2|\phi_{Fp}|$.
3. **If it's on, which region?** Compute $V_{DS}(sat) = V_{GS} - V_T$ (or $V_{SD}(sat) = V_{SG} + V_{TP}$). If $V_{DS} > V_{DS}(sat)$ it's saturated: $I_D = K_n(V_{GS} - V_T)^2$. Otherwise, non-saturation: $I_D = K_n[2(V_{GS} - V_T)V_{DS} - V_{DS}^2]$.
4. **Need $V_T$ itself?** Build it from the bottom: $\phi_{Fp}$ → $x_{dT}$ → $|Q'_{SD}(\max)|$ and $C'_{ox}$ → $V_{FB}$ → $V_T$ (Example 11.4).
5. **Capacitance question?** Name the mode first, then pick $C'_{ox}$, Eq. (11.11), $C'_{\min}$, or $C'_{FB}$, and check whether the frequency is high or low if it's in inversion.

## Key formulas

**Fermi potential and threshold condition**

$$
\phi_{Fp} = -V_t\ln\frac{N_a}{n_i}, \qquad \phi_{Fn} = V_t\ln\frac{N_d}{n_i}, \qquad \phi_{sT} = 2|\phi_{Fp}| \tag{11.1–11.3}
$$

- $V_t = k_BT/e = 0.0259$ V at 300 K; $\phi_{Fp} < 0$, $\phi_{Fn} > 0$

**Inversion electron density**

$$
n_s = N_a\,e^{(\phi_s - \phi_{sT})/V_t} \tag{11.4}
$$

**Depletion width**

$$
x_d = \left[\frac{2\varepsilon_s\phi_s}{eN_a}\right]^{1/2}, \qquad x_{dT} = \left[\frac{4\varepsilon_s|\phi_{Fp}|}{eN_a}\right]^{1/2} \tag{11.5, 11.6}
$$

**Threshold voltage**

$$
V_{TN} = \frac{|Q'_{SD}(\max)|}{C'_{ox}} + V_{FB} + 2|\phi_{Fp}|, \qquad V_{TP} = -\frac{|Q'_{SD}(\max)|}{C'_{ox}} + V_{FB} - 2\phi_{Fn} \tag{11.7, 11.8}
$$

- $|Q'_{SD}(\max)| = eN_ax_{dT}$ (or $eN_dx_{dT}$); $V_{FB} = \phi_{ms} - Q'_{ss}/C'_{ox}$; $C'_{ox} = 3.9\varepsilon_0/t_{ox}$
- Enhancement: $V_{TN} > 0$, $V_{TP} < 0$. Depletion type: the opposite

**Surface charge**

$$
Q'_A = -C'_{ox}(V_{GS} - V_{FB}) \ (\text{acc.}), \qquad |Q'_n| = C'_{ox}(V_{GS} - V_T) \ (\text{inv.})
$$

**C–V**

$$
C'(\text{acc}) = C'_{ox}, \qquad C'(\text{depl}) = \frac{\varepsilon_{ox}}{t_{ox} + (\varepsilon_{ox}/\varepsilon_s)x_d}, \qquad C'_{\min}: x_d \to x_{dT} \tag{11.10–11.12}
$$

$$
C'(\text{inv}) = C'_{ox}\ (\text{LF}), \quad C'_{\min}\ (\text{HF}); \qquad x_{DB} = \left[\frac{(k_BT/e)\varepsilon_s}{eN_a}\right]^{1/2}, \quad C'_{FB}: x_d \to x_{DB} \tag{11.13, 11.14}
$$

## Common mistakes

- Dropping the sign of $\phi_{Fp}$. It's negative for p-type; formulas use $|\phi_{Fp}|$ (and $2|\phi_{Fp}|$ at threshold)
- Using $\phi_{sT} = |\phi_{Fp}|$ instead of $2|\phi_{Fp}|$. The surface has to bend past mid-gap by as much again
- Putting $2|\phi_{Fp}|$ in $x_{dT}$ and then doubling again: $x_{dT} = \sqrt{4\varepsilon_s|\phi_{Fp}|/eN_a}$ already includes it ($2 \times 2|\phi_{Fp}|$)
- Expecting $x_d$ to keep growing above threshold. It stops at $x_{dT}$
- Forgetting $V_{FB}$ in $V_T$, or adding $\phi_{ms}$ and $Q'_{ss}$ on top of $V_{FB}$ again (that double-counts them)
- Mixing units in $Q'/C'_{ox}$. Either use coulombs and F/cm throughout, or use $\varepsilon_0 = 5.52\times10^5$ $e$/(V·cm) with charges in $e$/cm²
- Using the NMOS signs for a PMOS threshold. $V_{TP}$ subtracts both the depletion term and $2\phi_{Fn}$
- Deciding enhancement or depletion type from $V_{FB}$. It's the sign of $V_T$ that matters
- Adding the oxide and depletion capacitances directly. In depletion they're in **series**
- Saying the high-frequency capacitance returns to $C'_{ox}$ in inversion. Only the low-frequency curve does
- Using $C'_{FB} = C'_{ox}$ at flat band. Use the Debye length, which puts $C'_{FB}$ somewhat below $C'_{ox}$
- Reading a C–V curve without checking which side accumulation is on. High capacitance at positive $V_G$ means an n substrate (PMOS)
