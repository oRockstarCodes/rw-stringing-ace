# PCS 224 — Ch 10 study notes (CMOS, work function, flat band)

Speed-run session 2026-12-09. Rule: only formulas from Rocky's formula sheet (`PCS224___Solid_State_Physics___Useful_Formulas___v42026.pdf`). Status key: 🟡 in progress, 🟢 understood, ✅ merged into wiki.

## Concept 9: CMOS inverter — ✅ merged (Rocky: "Clear, continue"; wiki CMOS section already covered the circuit, states, series current and VTC; added a sentence defining V_TN and V_TP with signs)

### Explanation given
- **Circuit:** PMOS on top (source at V_DD), NMOS on bottom (source at ground), gates tied = input V_I, drains tied = output V_O.
- NMOS: V_GSn = V_I, V_DSn = V_O, on if V_I > V_TN. PMOS: V_SGp = V_DD − V_I, V_SDp = V_DD − V_O, on if V_SG > |V_TP| i.e. V_I < V_DD − |V_TP|.
- **Input low:** NMOS off, PMOS on → output pulled up to V_DD (no current, no drop). **Input high:** PMOS off, NMOS on → V_O = 0. So it's a NOT gate. One transistor is always off in steady state → no V_DD-to-ground current → almost no static power (that's why billions of transistors fit on a chip).
- **Both on (V_TN < V_I < V_DD − |V_TP|):** series → same current I_Dn = I_Dp. Solve for V_O using the sheet's equations → the VTC (V_O vs V_I).
- Visual: V_I slider (V_DD = 5 V, V_TN = 1 V, V_TP = −1 V, K_n = K_p): circuit with the on/off transistor highlighted, V_O, current, regions, VTC with operating point.

- "what is VTP and VTN" → V_TN = threshold voltage of the NMOS (V_GS must exceed it for the channel to form, positive for enhancement mode, e.g. +1 V). V_TP = threshold voltage of the PMOS (V_GS must go below it, negative, e.g. −1 V; on when V_SG > |V_TP|). Threshold = the gate voltage where the surface just inverts (electrons = bulk holes for NMOS, holes = bulk electrons for PMOS). Sheet formulas: V_TN has the extra +2|φ_Fp| term; V_TP uses −2φ_Fn; sheet writes PMOS equations with V_SG + V_TP.

### Check question
CMOS inverter, V_DD = 5 V, V_TN = 1 V, V_TP = −1 V.
(a) V_I = 0.5 V: which transistors are on, and what is V_O?
(b) V_I = 4.5 V: which are on, and what is V_O?
(c) At V_I = 3.5 V both are on. Which is in saturation, and which is not?
(d) Why does the inverter use almost no power while V_I is held at 0 V or 5 V?

**Rocky's answer:** "1. both are on 2. nmos is on, pmos is off 3. pmos" → 1 ✗: V_I = 0.5 < V_TN so NMOS is OFF; PMOS on (V_SG = 4.5 > 1); V_O = 5 V. Rocky's 'both on' = mixed up with the switching zone (1 < V_I < 4). 2 ✔ (V_O = 0 V, not stated). 3 ✔ PMOS saturated (overdrive V_SG + V_TP = 1.5 − 1 = 0.5 V, V_SD large); NMOS (overdrive 2.5 V) is non-saturated with small V_DS = V_O ≈ 0.05 V. 4 not answered (one transistor always off, so no path V_DD → ground; power only while switching).

- "i thought it was between -1 and 1" → Misapplied thresholds: V_TN = +1 and V_TP = −1 are compared with each transistor's OWN gate–source voltage, not with V_I. NMOS source = 0 V so V_GSn = V_I (on if V_I > 1). PMOS source = V_DD = 5 V so V_GSp = V_I − 5 (on if V_I − 5 < −1, i.e. V_I < 4). Input can't be negative anyway (0 to 5 V), so "−1 to 1" never appears on the V_I axis. The −1 only shows up after shifting by the PMOS's source at 5 V. Key habit: always write V_GS (or V_SG) for each transistor first, then compare with its own threshold.

- "whats VGSn and VGSp" → V_GS = V_G − V_S (gate voltage minus source voltage) of one transistor. Trailing n / p = which transistor (NMOS / PMOS). V_GSn = V_I − 0 = V_I. V_GSp = V_I − V_DD (negative). Sheet's PMOS form V_SG = V_S − V_G = V_DD − V_I = −V_GSp (positive, easier). Similarly V_DSn = V_O, V_DSp = V_O − V_DD, V_SDp = V_DD − V_O.

Rocky: "Clear, continue" → Concept 9 closed (check answers corrected, V_GSn/V_GSp clarified; check Q4 never answered but understood after explanation).

---

## Concept 10: Work function, φ_ms, oxide charge, flat-band voltage — ✅ merged (Rocky "Clear, continue"; wiki added: Q'_ss = surface states + fixed; flat band looks like the pre-contact picture)

Sheet formulas: eφ_ms = E_F,semi − E_F,metal; V_G = φ_ms + V_ox + φ_s; V_FB = φ_ms − Q_SS/C_ox = φ_ms − Q'_SS t_ox/ε_ox; C'_ox = ε_ox/t_ox; ε_ox = 3.9 ε_0. (φ_ms read off the provided Fig. 6.21 chart.)

### Part A: why an unbiased MOS capacitor already has band bending (explanation given)
- Work function = energy from the Fermi level up to the vacuum level (e φ_m = E_vac − E_Fm; semiconductor's depends on doping; electron affinity χ = E_vac − E_c is fixed).
- Metal and semiconductor have different Fermi levels → φ_ms = (E_Fs − E_Fm)/e. Example (Al gate, p-Si 1e16): E_Fm = −4.1 eV, E_Fs = −4.95 eV → φ_ms ≈ −0.85 V.
- Connect them with a wire (V_G = 0): Fermi levels must line up, electrons flow metal → semi; the missing 0.85 eV shows up as voltage across the oxide plus band bending in the Si: 0 = φ_ms + V_ox + φ_s → V_ox + φ_s = +0.85 V. So the p-Si surface is already bent down = depleted at zero gate voltage.
- Flat band: apply V_G = φ_ms (−0.85 V) — that removes the bending; the diagram becomes the "before contact" picture again with the battery holding the Fermi-level difference.
- Visual: 3-step stepper (separate → wire connected → flat band) with energy diagram.

Rocky: "Clear, continue" → Part A understood.

### Part B: oxide charge and V_FB (explanation given)
- Fixed charge Q'_ss (usually positive) is trapped in the oxide near the Si interface; quoted in e/cm² (10¹¹ cm⁻² = 1.6×10⁻⁸ C/cm²).
- At flat band the Si holds no charge, so the gate charge must exactly balance it: Q'_m + Q'_ss = 0 → Q'_m = −Q'_ss (a negative sheet on the gate). Oxide voltage V_ox = Q'_m/C'_ox = −Q'_ss/C'_ox. With φ_s = 0 in V_G = φ_ms + V_ox + φ_s: **V_FB = φ_ms − Q'_ss/C'_ox = φ_ms − Q'_ss t_ox/ε_ox** (sheet).
- Sheet gives ε_0 = 552000 e/(V·cm) so Q' in e/cm² ÷ C' comes out in volts. ε_ox = 3.9 ε_0 = 2.15×10⁶ e/(V·cm).
- Effects: positive Q_ss → V_FB more negative; thinner oxide → larger C'_ox → smaller shift.
- Worked example (wiki 10.4): Al gate, t_ox = 20 nm, Q'_ss = 10¹¹ cm⁻², φ_ms = −0.94 V: Q'_ss t_ox/ε_ox = 10¹¹ × 2×10⁻⁶ / 2.15×10⁶ = 0.093 V → V_FB = −0.94 − 0.093 = −1.03 V.
- Visual: sliders for Q'_ss and t_ox → charge picture + V_FB readout.

- "what is Q'ss tho" → Q'_ss = fixed (trapped) charge per unit area in the gate oxide, sitting right next to the Si/SiO₂ interface. "ss" = surface states (the interface layer). Comes from fabrication defects at the interface (dangling bonds, ionic impurities such as Na⁺), usually positive; it's not something the circuit applies and it doesn't move when the gate voltage changes (fixed). Prime = per unit area (C/cm², quoted as e/cm²). Why it matters: its field has to be cancelled → shifts V_FB (V_FB = φ_ms − Q'_ss/C'_ox) and, later, V_TN (sheet: V_TN = φ_ms + t_ox(|Q'_SD,max| − Q'_SS)/ε_ox + 2|φ_Fp|).

### Check question
Al-gate NMOS, φ_ms = −0.90 V, t_ox = 10 nm, Q'_ss = 2×10¹¹ cm⁻². Use the sheet (ε_0 = 552000 e/(V·cm), ε_ox = 3.9 ε_0).
(a) Q'_ss t_ox / ε_ox in volts?
(b) V_FB?
(c) If the oxide were twice as thick, would V_FB get more or less negative, and why?
(d) At V_G = 0 is this p-type surface accumulated, depleted or inverted?

**Rocky's answer (partial):** "1. 2.15x10-3" → ✗. Correct: ε_ox = 3.9×552000 = 2.153×10⁶ e/(V·cm); t_ox = 10 nm = 10×10⁻⁷ cm = 1×10⁻⁶ cm; numerator Q'_ss t_ox = 2×10¹¹ × 1×10⁻⁶ = 2×10⁵ e/cm; ratio = 2×10⁵ / 2.153×10⁶ = 0.0929 V. Likely slip: 2.15 is the mantissa of ε_ox itself (2.15×10⁶), or a nm→cm error. (b)–(d) not answered yet: V_FB = −0.90 − 0.093 = −0.99 V; thicker oxide → bigger shift (more negative, −1.08 V), since the shift is ∝ t_ox (smaller C'_ox); at V_G = 0 > V_FB so depleted.

**Rocky's follow-up:** "2. -0.993  3. idk  4. idk" → (b) ✔ −0.993 V. (c) idk → explained: shift = Q'_ss t_ox/ε_ox ∝ t_ox; double t_ox → 0.186 V → V_FB = −1.086 V (more negative); reason: thicker oxide = smaller C'_ox, so the same trapped charge makes a bigger voltage. (d) idk → explained: modes are set relative to V_FB: V_G < V_FB accumulation, V_FB < V_G < V_T depletion, V_G > V_T inversion. V_G = 0 is above V_FB = −0.99 V and well below V_T → depleted (matches Part A: φ_ms < 0 means bands already bent down at V_G = 0). Awaiting whether clear.

Rocky: "Clear, continue" after the V_FB definition → Concept 10 fully closed.

- "what is VFB" → V_FB = flat-band voltage = the gate voltage at which the semiconductor bands are flat (no band bending, φ_s = 0, no space charge in the Si). Not 0 V because φ_ms and Q'_ss already bend the bands at V_G = 0. It's the gate voltage that cancels both: V_FB = φ_ms − Q'_ss/C'_ox. Use: reference point that sets the modes (accumulation below, depletion above up to V_T). Diode analogy: like the forward bias V_D = V_bi that removes the barrier in a p-n junction. Example (this session): V_FB = −0.99 V.
