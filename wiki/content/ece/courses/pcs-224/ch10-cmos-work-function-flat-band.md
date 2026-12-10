---
title: "10. CMOS, Work Function & Flat-Band Voltage"
tags:
  - pcs224
---
## Overview

> [!info] Readings Neamen **10.5, 10.1.4–10.1.5** · week 11

This chapter does two things. First it puts an NMOS and a PMOS together into the **CMOS inverter**, the basic logic gate that every digital chip is built from. Then it goes back inside the MOS capacitor to fix a simplification from [[ch09-mosfet-operation|Chapter 9]]: the gate and the substrate are different materials, and that alone bends the bands before any voltage is applied.

The chapter comes down to five ideas:

1. A **CMOS inverter** stacks a PMOS above an NMOS with their gates tied together. A low input turns the PMOS on and the NMOS off (output high); a high input does the reverse. In either logic state one transistor is off, so **no current flows** and almost no power is used.
2. Only in the middle, $V_{TN} < V_I < V_{DD} - |V_{TP}|$, are both on; there the output follows from setting the two drain currents equal.
3. The **work function** $e\phi$ is the energy from the Fermi level up to the vacuum level. The gate and the substrate usually have different work functions, $e\phi_{ms} = E_{Fs} - E_{Fm}$, so an unbiased MOS already has band bending, just like the built-in potential of a p-n junction.
4. The oxide traps some fixed **positive charge** $Q'_{ss}$ near the interface.
5. The **flat-band voltage** $V_{FB} = \phi_{ms} - Q'_{ss}/C'_{ox}$ is the gate voltage that undoes both effects and makes the semiconductor's bands flat. It's the real boundary between accumulation and depletion.

## Notes

### CMOS

> [!info] What you're learning
> - **About:** The complementary MOS (CMOS) inverter.
> - **Goal:** Decide which transistor is on for a given input, find the output, and identify each transistor's region.
> - **Connects to:** NMOS and PMOS I–V rules from Ch 9.

**The circuit.** A CMOS inverter uses one of each kind of MOSFET in series between the supply $V_{DD}$ and ground:

- the **PMOS** on top, source at $V_{DD}$;
- the **NMOS** on the bottom, source at ground;
- both **gates** tied together to the input $V_I$;
- both **drains** tied together to the output $V_O$.

Reading off each transistor's voltages:

| | NMOS | PMOS (easy way, [[ch09-mosfet-operation#I–V behaviour and saturation|Chapter 9]]) |
| --- | --- | --- |
| Gate-source | $V_{GSn} = V_I$ | $V_{SGp} = V_{DD} - V_I$ |
| Drain-source | $V_{DSn} = V_O$ | $V_{SDp} = V_{DD} - V_O$ |
| On when | $V_I > V_{TN}$ | $V_{DD} - V_I > \lvert V_{TP}\rvert$, i.e. $V_I < V_{DD} - \lvert V_{TP}\rvert$ |

(In terms of the PMOS's own $V_{GS}$ and $V_{DS}$: $V_{GSp} = V_I - V_{DD}$ and $V_{DSp} = V_O - V_{DD}$, both negative.)

$V_{TN}$ and $V_{TP}$ are the two transistors' **threshold voltages**, the gate voltage at which the surface just inverts and a channel forms. $V_{TN}$ is **positive** (the NMOS needs a positive gate to pull electrons up) and $V_{TP}$ is **negative** (the PMOS needs a negative gate to pull holes up). That's why the PMOS turn-on condition is written with $\lvert V_{TP}\rvert$.

**The two logic states.**

- **Input low** ($0 < V_I < V_{TN}$): the NMOS is **off**. The PMOS is on and connects the output to $V_{DD}$. No current can flow (the NMOS blocks the path to ground), so the PMOS has no voltage drop and $V_O = V_{DD}$. Logic 0 in, logic 1 out.
- **Input high** ($V_{DD} - |V_{TP}| < V_I < V_{DD}$): the PMOS is **off**, the NMOS is on, and $V_O = 0$. Logic 1 in, logic 0 out.

So it's an **inverter** (a NOT gate). The big win: in *both* steady states one transistor is off, so there's **no current** from $V_{DD}$ to ground, and the gate uses almost no power while holding a value. Power is only used while switching. That's why CMOS can pack billions of transistors on one chip without melting it.

#### Example 10.1: Which transistor is on?

A CMOS inverter has $V_{TN} = 1$ V, $V_{TP} = -1$ V and $V_{DD} = 5$ V. The PMOS is on when $V_I < 5 - 1 = 4$ V, and the NMOS when $V_I > 1$ V.

| $V_I$ | NMOS | PMOS | $V_O$ |
| --- | --- | --- | --- |
| $0.5$ V | off ($0.5 < 1$) | on ($V_{SG} = 4.5 > 1$) | $5$ V |
| $1.5$ V | on | on | in between (Example 10.2) |
| $4.5$ V | on | off ($V_{SG} = 0.5 < 1$) | $0$ V |

<span class="answer-ends"></span>

**When both are on.** For $V_{TN} < V_I < V_{DD} - |V_{TP}|$ both transistors conduct, and current flows straight from $V_{DD}$ to ground. They're in series, so they carry the **same** current:

$$
I_{Dn} = I_{Dp} \tag{10.1}
$$

For a given $V_I$, write each current with the Chapter 9 equations as a function of $V_O$, set them equal, and solve for $V_O$. Graphically, it's where the NMOS curve (at $V_{GS} = V_I$) crosses the PMOS curve (at $V_{SG} = V_{DD} - V_I$). Doing this for every $V_I$ traces out the **voltage transfer characteristic** (VTC), $V_O$ against $V_I$.

![[pcs-224-cmos-vtc.svg]]
*Figure 10.1: The CMOS inverter's voltage transfer characteristic, computed from Eqs. (9.8)–(9.9) for $V_{DD} = 5$ V, $V_{TN} = 1$ V, $V_{TP} = -1$ V and matched transistors ($K_n = K_p$). Left of $V_{TN}$ the NMOS is off and $V_O = V_{DD}$; right of $V_{DD} - |V_{TP}|$ the PMOS is off and $V_O = 0$. Only in the shaded band are both on and does current flow. The dots are the two points worked out in Example 10.2. At exactly $V_I = 2.5$ V both are saturated and the ideal curve drops vertically.*

#### Example 10.2: Regions when both are on

Same inverter, with $K_n = K_p$. Find each transistor's region and $V_O$ for $V_I = 1.5$, $3.5$ and $2.5$ V.

**$V_I = 1.5$ V.** The NMOS has $V_{GS} - V_{TN} = 0.5$ V of overdrive, and the PMOS has $V_{SG} + V_{TP} = 3.5 - 1 = 2.5$ V. The NMOS is barely on, so it carries little current, and the output stays near $V_{DD}$. Guess: NMOS saturated (large $V_{DS} = V_O$), PMOS non-saturated (small $V_{SD}$). Set the currents equal:

$$
K_n(0.5)^2 = K_p\left[2(2.5)V_{SD} - V_{SD}^2\right] \quad\Rightarrow\quad V_{SD}^2 - 5V_{SD} + 0.25 = 0 \quad\Rightarrow\quad V_{SD} = 0.05\ \text{V}
$$

So $V_O = 5 - 0.05 = 4.95$ V. Check the guess: NMOS $V_{DS} = 4.95 > V_{DS}(sat) = 0.5$ ✓ saturated; PMOS $V_{SD} = 0.05 < V_{SD}(sat) = 2.5$ ✓ non-saturated. **PMOS non-saturation, NMOS saturation.**

**$V_I = 3.5$ V.** It's the mirror image: NMOS overdrive $2.5$ V, PMOS overdrive $0.5$ V. Now the PMOS is barely on and the output sits near $0$:

$$
K_n\left[2(2.5)V_O - V_O^2\right] = K_p(0.5)^2 \quad\Rightarrow\quad V_O = 0.05\ \text{V}
$$

Check: NMOS $V_{DS} = 0.05 < 2.5$ ✓ non-saturated; PMOS $V_{SD} = 4.95 > 0.5$ ✓ saturated. **PMOS saturation, NMOS non-saturation.**

**$V_I = 2.5$ V.** Both have $1.5$ V of overdrive and the same $K$, so both are **saturated** with the same current $K(1.5)^2$ for any $V_O$ between $1.5$ V (NMOS edge of saturation) and $3.5$ V (PMOS edge). The ideal curve is vertical there. In a real inverter the drop is extremely steep but not perfectly vertical, and this steep middle section is exactly what makes CMOS a clean digital switch.

<span class="answer-ends"></span>

> [!tip] A quick way to guess the regions: the transistor that is *more* strongly on has the *smaller* voltage across it, so it's the one in non-saturation. The weakly-on one takes most of $V_{DD}$ and saturates.

<div class="melon-semi" data-view="cmos">Interactive CMOS inverter diagram (open this page on the site to use it).</div>

*Figure 10.2: The inverter of Examples 10.1 and 10.2 ($V_{DD} = 5$ V, $V_{TN} = 1$ V, $V_{TP} = -1$ V, $K_n = K_p$). Slide $V_I$. Left, which transistor is on and in which region, and the current from $V_{DD}$ to ground. Top right, the point on the transfer characteristic of Figure 10.1. Bottom right, the NMOS and PMOS currents against $V_O$ at this input: the output sits where they cross, because the two transistors carry the same current.*

### Metal–semiconductor work function

> [!info] What you're learning
> - **About:** Why an unbiased MOS capacitor already has band bending.
> - **Goal:** Define work function and electron affinity, compute $\phi_{ms}$, and read it off the chart.
> - **Connects to:** The work function from Ch 2, and the built-in potential from Ch 7.

**The problem.** In Chapter 9 the threshold condition was stated in terms of the surface potential $\phi_s$ (the band bending, [[ch09-mosfet-operation#Charge and energy diagrams|Eq. 9.2]]), not the gate voltage. They aren't the same thing. Even an **unbiased** MOS capacitor ($V_G = 0$) has some band bending, exactly as an unbiased p-n junction has a nonzero barrier $V_{bi}$ ([[ch07-pn-junction#Fermi levels and the built-in potential|Chapter 7]]). The cause is the same: the two sides start with **different Fermi levels**.

**Work function and electron affinity.** Measure every energy down from the **vacuum level** $E_{vac}$, the energy of an electron at rest just outside the material:

- **Work function of the metal:** $e\phi_m = E_{vac} - E_{Fm}$. It's the least energy needed to free an electron from the metal, the same $\phi$ as in the [[ch02-photoelectric-effect#Einstein's photon picture (1905)|photoelectric effect]].
- **Work function of the semiconductor:** $e\phi_{semi} = E_{vac} - E_{Fs}$. This one depends on the **doping**, because doping moves $E_{Fs}$ around in the gap.
- **Electron affinity:** $e\chi = E_{vac} - E_c$, the energy from the conduction-band edge up to vacuum. It's a fixed property of the material and doesn't depend on doping.

![[pcs-224-work-functions.svg]]
*Figure 10.3: A metal and a p-type semiconductor before contact, on a shared vacuum level. The metal's Fermi level is $e\phi_m$ below vacuum; the semiconductor's conduction band is $e\chi$ below vacuum and its Fermi level $e\phi_{semi}$ below. The difference between the two Fermi levels is the work-function difference $e\phi_{ms}$.*

**Work-function difference:**

$$
e\phi_{ms} = e\phi_m - e\phi_{semi} = (E_{vac} - E_{Fm}) - (E_{vac} - E_{Fs}) = E_{Fs} - E_{Fm} \tag{10.2}
$$

$\phi_{ms}$ is in volts. When the gate and substrate are joined through the circuit, the Fermi levels must line up, so this difference has to show up somewhere as band bending and a voltage across the oxide. For the whole MOS structure, the gate voltage splits into three parts:

$$
V_{GS} = V_{ox} + \phi_s + \phi_{ms} \tag{10.3}
$$

where $V_{ox}$ is the voltage across the oxide and $\phi_s$ the surface potential. At $V_{GS} = 0$, a nonzero $\phi_{ms}$ forces $V_{ox}$ and $\phi_s$ to be nonzero too.

#### Example 10.3: Work-function checks

**(a)** An ideal MOS structure has $V_G = 0$, but the gate and semiconductor work functions differ. Is the semiconductor at flat band? <span class="answer-starts"></span>**No.** By Eq. (10.3), $V_{ox} + \phi_s = -\phi_{ms} \ne 0$, so $\phi_s$ and $V_{ox}$ can **both** be nonzero, there's a field in the oxide, and the threshold voltage isn't zero either.

**(b)** $E_{Fs}$ sits $0.30$ eV above $E_{Fm}$. <span class="answer-starts"></span>Then $e\phi_{ms} = E_{Fs} - E_{Fm} = +0.30$ eV, so $\phi_{ms} = +0.30$ V.

**The chart.** In practice you read $\phi_{ms}$ off a chart (Neamen Figure 10.16) unless told otherwise. It plots $\phi_{ms}$ against the substrate doping $N_B$ (log scale, $10^{14}$ to $10^{18}$ cm⁻³), with one line for each **gate (substrate)** combination. For example, "p⁺ poly (p-Si)" means a p⁺ polysilicon gate on a p-type substrate.

- $N_B$ is the **substrate** doping: $N_B = N_a$ for an NMOS, $N_B = N_d$ for a PMOS.
- Gates that hold electrons at a high energy (Al, n⁺ poly) on **p-Si** give the most **negative** values, roughly $-0.8$ to $-1.2$ V.
- A p⁺ poly gate on **n-Si** gives the most **positive** values, roughly $+0.9$ to $+1.15$ V.
- The mixed cases sit in between: Al or n⁺ poly on n-Si is slightly negative ($-0.2$ to $-0.5$ V), and p⁺ poly on p-Si slightly positive (about $+0.3$ V at $10^{16}$ cm⁻³).
- Lines for p-type substrates fall as $N_B$ grows, and lines for n-type substrates rise. Heavier p doping lowers $E_{Fs}$, which makes $E_{Fs} - E_{Fm}$ more negative; heavier n doping raises it.

> [!note] An n⁺ poly gate has its Fermi level at about $E_c$ and a p⁺ poly gate at about $E_v$, which is why those two gates give values about one band gap apart on the same substrate.

### Oxide charge

> [!info] What you're learning
> - **About:** The fixed charge trapped in the gate oxide.
> - **Goal:** Convert $Q'_{ss}$ from a number per cm² into a voltage.
> - **Connects to:** The oxide capacitance $C'_{ox}$ from Ch 9.

Manufacturing leaves some **fixed charge** trapped in the oxide close to the oxide-semiconductor interface. It's usually **positive**. We treat it as a sheet of charge per unit area, $Q'_{ss}$, at the interface.

The "ss" stands for **surface states**, the defect-ridden layer at the silicon-oxide interface (dangling bonds, trapped ionic impurities such as Na⁺). The charge is **fixed**: nobody applies it, and it doesn't move when the gate voltage changes. The prime means per unit area, like $Q' = Q/A$.

$Q'_{ss}$ is normally quoted as a number of electronic charges per cm². "$Q'_{ss} = 10^{11}$ cm⁻²" means $Q'_{ss} = 10^{11}\,e$ cm⁻² $= 1.6\times10^{-8}$ C/cm². Remember to put the $e$ back in when you calculate.

**The unit trick.** Dividing a charge by a capacitance gives a voltage. If you write the permittivity as

$$
\varepsilon_0 = 5.52\times10^{5}\ \frac{e}{\text{V}\cdot\text{cm}}
$$

then a charge given in "$e$ per cm²" divided by $C'_{ox} = 3.9\varepsilon_0/t_{ox}$ comes out in volts directly, and the $e$ cancels:

$$
\frac{Q'_{ss}}{C'_{ox}} = \frac{Q'_{ss}\,t_{ox}}{3.9\times5.52\times10^{5}} \quad (Q'_{ss} \text{ in } e/\text{cm}^2,\ t_{ox} \text{ in cm}) \tag{10.4}
$$

### Flat-band voltage

> [!info] What you're learning
> - **About:** The gate voltage that undoes the built-in band bending.
> - **Goal:** Compute $V_{FB}$ and use it to place the three MOS modes correctly.
> - **Connects to:** Eq. (10.3) and the oxide charge above.

**Definition.** The **flat-band voltage** $V_{FB}$ is the gate voltage at which there's **no band bending in the semiconductor**:

1. $E = 0$ in the semiconductor,
2. $\phi_s = 0$,
3. no space-charge region in the semiconductor.

There can still be a field **in the oxide**, caused by $Q'_{ss}$. Flat band is about the semiconductor only.

On the energy diagram, flat band looks just like the picture of the metal and the semiconductor **before contact** (Figure 10.3): flat bands, with the two Fermi levels $e\phi_{ms}$ apart. The gate voltage $V_{FB}$ is the battery that holds them that far apart. When you join the two with a wire instead ($V_G = 0$), the Fermi levels line up, and that same $e\phi_{ms}$ has to show up as a step $V_{ox}$ across the oxide plus band bending $\phi_s$ in the silicon.

> [!tip] The diode version: a p-n junction is at flat band when a forward bias $V_D = V_{bi}$ removes the barrier completely. There's no potential step, no net charge and no depletion region. The applied voltage needed is not zero; it's whatever cancels the built-in step. $V_{FB}$ plays the same role for the MOS capacitor.

**Deriving $V_{FB}$.** At flat band the semiconductor holds no charge, so the gate charge must balance the oxide charge alone: $Q'_m + Q'_{ss} = 0$. The oxide is a capacitor, so its voltage is $V_{ox} = Q'_m/C'_{ox} = -Q'_{ss}/C'_{ox}$. Put that and $\phi_s = 0$ into Eq. (10.3):

$$
V_{FB} = \phi_{ms} - \frac{Q'_{ss}}{C'_{ox}}, \qquad C'_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}, \qquad \varepsilon_{ox} = 3.9\varepsilon_0 \tag{10.5}
$$

- The **work-function** part $\phi_{ms}$ is usually negative for an NMOS with an Al or n⁺ poly gate.
- **Positive** oxide charge makes $V_{FB}$ **more negative**: the trapped positive charge already does part of a positive gate's job, so a more negative gate voltage is needed to cancel it.
- A **thinner** oxide has a larger $C'_{ox}$, so the same $Q'_{ss}$ shifts $V_{FB}$ **less**.

#### Example 10.4: Computing $V_{FB}$

An Al-gate NMOS has a $20$ nm oxide, $Q'_{ss} = 10^{11}$ cm⁻², and $\phi_{ms} = -0.94$ V (read off the chart for $N_a = 10^{16}$ cm⁻³). Find $V_{FB}$.

**Oxide charge term**, with Eq. (10.4) and $t_{ox} = 20\times10^{-7}$ cm:

$$
\frac{Q'_{ss}}{C'_{ox}} = \frac{(10^{11})(2.0\times10^{-6})}{(3.9)(5.52\times10^{5})} = \frac{2.0\times10^{5}}{2.15\times10^{6}} = 0.093\ \text{V}
$$

(The long way: $C'_{ox} = 3.9(8.85\times10^{-14})/(2\times10^{-6}) = 1.73\times10^{-7}$ F/cm², and $(1.6\times10^{-8})/(1.73\times10^{-7}) = 0.093$ V. Same answer.)

**Flat band**, Eq. (10.5):

$$
V_{FB} = -0.94 - 0.093 = -1.03\ \text{V}
$$

The work function dominates. With a $40$ nm oxide the charge term would double to $0.19$ V.

#### Example 10.5: Flat-band concept checks

**(a) Positive $Q'_{ss}$**, everything else fixed: <span class="answer-starts"></span>$V_{FB}$ becomes **more negative** (Eq. 10.5 subtracts $Q'_{ss}/C'_{ox}$).

**(b) What's true at $V_G = V_{FB}$?** The semiconductor bands are flat, $\phi_s = 0$, and there's no space-charge region in the semiconductor, but a field can still exist **in the oxide** if $Q'_{ss} \ne 0$. It's not inversion, the depletion width isn't at its maximum (it's zero), and the work functions don't have to match.

**(c) Thinner oxide**, same $\phi_{ms}$ and $Q'_{ss}$: <span class="answer-starts"></span>the thinner device has the **larger** $C'_{ox}$ and therefore the **smaller** flat-band shift from $Q'_{ss}$.

**The modes, corrected.** With $V_{FB}$ in hand, the [[ch09-mosfet-operation#Modes of operation|Chapter 9 table]] becomes, for an NMOS:

| Mode | Gate voltage |
| --- | --- |
| Accumulation | $V_{GS} < V_{FB}$ |
| Depletion | $V_{FB} < V_{GS} < V_{TN}$ |
| Inversion (on) | $V_{GS} > V_{TN}$ |

and for a PMOS the order flips: inversion for $V_{GS} < V_{TP}$, depletion for $V_{TP} < V_{GS} < V_{FB}$, accumulation for $V_{GS} > V_{FB}$. The flat-band voltage separates accumulation from depletion, and [[ch11-threshold-voltage-and-mos-cv|Chapter 11]] builds $V_T$ on top of $V_{FB}$.

## Key formulas

**CMOS inverter**

$$
V_{GSn} = V_I,\ V_{DSn} = V_O, \qquad V_{SGp} = V_{DD} - V_I,\ V_{SDp} = V_{DD} - V_O, \qquad I_{Dn} = I_{Dp} \tag{10.1}
$$

- NMOS on for $V_I > V_{TN}$; PMOS on for $V_I < V_{DD} - |V_{TP}|$; both on (current flows) only in between

**Work functions**

$$
e\phi_m = E_{vac} - E_{Fm}, \qquad e\phi_{semi} = E_{vac} - E_{Fs}, \qquad e\chi = E_{vac} - E_c, \qquad e\phi_{ms} = E_{Fs} - E_{Fm} \tag{10.2}
$$

**Gate voltage split**

$$
V_{GS} = V_{ox} + \phi_s + \phi_{ms} \tag{10.3}
$$

**Flat-band voltage**

$$
V_{FB} = \phi_{ms} - \frac{Q'_{ss}}{C'_{ox}}, \qquad C'_{ox} = \frac{3.9\varepsilon_0}{t_{ox}} \tag{10.5}
$$

- $Q'_{ss}$ in $e$/cm² with $\varepsilon_0 = 5.52\times10^5$ $e$/(V·cm) gives volts directly (Eq. 10.4)
- NMOS: accumulation $V_{GS} < V_{FB}$, depletion $V_{FB} < V_{GS} < V_{TN}$, inversion $V_{GS} > V_{TN}$

## Common mistakes

- Thinking a CMOS inverter draws current in its logic states. In each steady state one transistor is off; current flows only while $V_{TN} < V_I < V_{DD} - |V_{TP}|$
- Using $V_{GS} = V_I$ for the PMOS. Its source is at $V_{DD}$, so $V_{SGp} = V_{DD} - V_I$ and $V_{SDp} = V_{DD} - V_O$
- Assigning the regions backwards in the transition. The strongly-on transistor has the small voltage across it (non-saturation); the weakly-on one saturates
- Treating the semiconductor work function as a constant like $\chi$. It depends on doping through $E_{Fs}$
- Getting the sign of $\phi_{ms}$ backwards. $e\phi_{ms} = E_{Fs} - E_{Fm}$ (semiconductor minus metal Fermi level)
- Using the wrong $N_B$ on the chart. It's the **substrate** doping: $N_a$ for an NMOS, $N_d$ for a PMOS
- Plugging "$Q'_{ss} = 10^{11}$ cm⁻²" in as $10^{11}$ coulombs. It means $10^{11}$ electronic charges, so multiply by $e$ (or use $\varepsilon_0$ in $e$/(V·cm))
- Thinking positive oxide charge makes $V_{FB}$ more positive. It makes it **more negative**
- Saying there's no field anywhere at flat band. The semiconductor is field-free, but the oxide can still have a field from $Q'_{ss}$
- Still using $0$ V as the accumulation/depletion boundary. It's $V_{FB}$
