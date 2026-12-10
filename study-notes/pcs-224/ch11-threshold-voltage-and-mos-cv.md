# PCS 224 — Ch 11 study notes (threshold voltage, MOS C–V)

Speed-run session 2026-12-09. Rule: only formulas from Rocky's formula sheet. Status key: 🟡 in progress, 🟢 understood, ✅ merged into wiki.

## Concept 11: Fermi potential, x_dT, threshold voltage — ✅ merged (Rocky "Clear, continue"; wiki added: reading φ_Fp on the band diagram, E_Fi,bulk definition, two-stage 2|φ_Fp| bending)

Sheet formulas: eφ_Fp = E_F − E_Fi,bulk ≈ −k_BT ln(N_A/n_i); eφ_Fn ≈ +k_BT ln(N_d/n_i); φ_sT = 2|φ_Fp| = 2φ_Fn; x_d = √(2ε_s|φ_s|/(eN_a)) (or N_d); |Q_SD| = eN_a x_d A; V_TN = φ_ms + t_ox(|Q'_SD,max| − Q'_SS)/ε_ox + 2|φ_Fp|; V_TP = φ_ms − t_ox(|Q'_SD,max| + Q'_SS)/ε_ox − 2φ_Fn; n_0 = n_i e^{(E_F−E_Fi)/k_BT}.

### Part A: Fermi potential and the threshold condition (explanation given)
- Fermi potential φ_Fp = how far E_F sits from the intrinsic level E_Fi in the bulk, as a voltage. p-type: negative (E_F below E_Fi). Example N_a = 10¹⁶: φ_Fp = −0.026·ln(10¹⁶/1.5×10¹⁰) = −0.35 V.
- **Definition of threshold:** surface electron density n_s = bulk hole density (≈ N_a).
- Bands bend down by φ_s at the surface. Surface looks intrinsic (n = p = n_i) at φ_s = |φ_Fp|; to be as n-type as the bulk is p-type, E_F must sit |φ_Fp| ABOVE E_Fi at the surface (mirror of the bulk), so φ_sT = 2|φ_Fp|.
- Surface electron density: n_s = n_i exp((φ_s − |φ_Fp|)/0.026) → at φ_s = 2|φ_Fp|, n_s = N_a; each extra ~60 mV of bending is ×10 → why depletion width stops growing.
- Visual: φ_s slider, band diagram with E_Fi, E_F, surface n_s and p_s readouts; N_a presets.

- "what is E_FIbulk" → E_Fi = intrinsic Fermi level = where the Fermi level would sit if the silicon were undoped (≈ mid-gap, sheet: E_Fi = E_mid-gap + (3k_BT/4) ln(m*_p/m*_n)). "bulk" = deep in the substrate, far from the oxide, where the bands are flat and unaffected by the gate. So E_Fi,bulk = intrinsic level deep inside; E_Fi,surface = same level measured at the surface (bent down by φ_s). eφ_s = E_Fi,bulk − E_Fi,surface (sheet). E_F (the real Fermi level) is flat throughout. In p-type, E_F sits e|φ_Fp| below E_Fi,bulk.

- "remind of of what fermi level is again" → Fermi level E_F = the energy where the probability of a state being filled is exactly ½ (sheet: f_F(E) = 1/(1 + e^{(E−E_F)/k_BT})); a bookkeeping level for how filled the bands are, no electron needs to be AT it (it's usually in the gap). Position ⇒ doping: intrinsic E_F ≈ mid-gap (E_Fi); n-type E_F closer to E_C (n_0 = N_C e^{−(E_C−E_F)/k_BT}); p-type closer to E_V (p_0 = N_V e^{−(E_F−E_V)/k_BT}). Equilibrium: E_F flat everywhere (that's why p-n junction and MOS bands bend: different E_F's must line up, flat across the whole structure). Applying a voltage splits E_F (E_Fm − E_Fs = −eV_G).

Rocky: "Clear, continue" → Part A understood.

### Part B: x_dT and V_TN (explanation given)
- At threshold φ_s = 2|φ_Fp|. Depletion is one-sided: x_dT = √(2ε_s φ_sT/(eN_a)) (sheet x_d with |φ_s| = 2|φ_Fp|). Depletion charge per area |Q'_SD,max| = e N_a x_dT (sheet |Q_SD| = eN_a x_d A, divide by A).
- Build V_TN from V_G = φ_ms + V_ox + φ_s: φ_s = 2|φ_Fp|; V_ox = Q'_m/C'_ox, where charge balance at threshold gives Q'_m = |Q'_SD,max| − Q'_ss → **V_TN = φ_ms + t_ox(|Q'_SD,max| − Q'_SS)/ε_ox + 2|φ_Fp|** (sheet). Equivalent: V_TN = V_FB + |Q'_SD,max|/C'_ox + 2|φ_Fp| → two steps up from flat band: (1) bend the bands 2|φ_Fp|, (2) put enough voltage across the oxide to hold the depletion charge. So V_TN > V_FB always.
- PMOS (sheet): V_TP = φ_ms − t_ox(|Q'_SD,max| + Q'_SS)/ε_ox − 2φ_Fn (mirror, V_TP < V_FB).
- Units: ε_0 = 552000 e/(V·cm) → Q' in e/cm² / C'_ox gives volts directly.
- Visual: waterfall chart from 0 → φ_ms → V_FB → +2|φ_Fp| → +depletion-charge term → V_TN, with sliders N_a, t_ox, Q'_ss, φ_ms.

- "wait so phiFP is the distance between the EFi ad EF" → Yes: eφ_Fp = E_F − E_Fi,bulk is the energy gap between E_F and E_Fi deep in the bulk (in eV); dividing by e gives φ_Fp in volts (same number: 0.35 eV ↔ 0.35 V). Signed: negative for p-type (E_F below E_Fi), positive for n-type (φ_Fn). Size = k_BT ln(N_A/n_i). Threshold bending 2|φ_Fp| = twice that distance: the first |φ_Fp| of bending brings E_Fi,s up to E_F (surface intrinsic), the second |φ_Fp| carries it that far below E_F (mirror of the bulk).

Rocky: "Clear, continue" → Part B understood.

### Check question
p-type silicon NMOS: N_a = 10¹⁶ cm⁻³, n_i = 1.5×10¹⁰ cm⁻³, t_ox = 10 nm, Q'_ss = 0, φ_ms = −0.60 V. Sheet constants (k_BT = 0.026 eV, ε_0 = 552000 e/(V·cm), ε_s = 11.7 ε_0, ε_ox = 3.9 ε_0).
(a) |φ_Fp|?
(b) x_dT (maximum depletion width)?
(c) |Q'_SD,max| in e/cm²?
(d) V_TN? Enhancement or depletion?

**Rocky's answer:** "1. 0.349  2. 2.784  3. 2.78e10  4. 0.0830" → 1 ✔. 2 ✗: x_dT = √(2 ε_s φ_sT / N_a) = √(2·6.458×10⁶·0.697/10¹⁶) = 3.0×10⁻⁵ cm = 0.30 µm (his 2.784 presumably 2.784×10⁻⁶ cm: ~10.8× too small, probably an ε_s slip: ε_s = 11.7 × 552000 = 6.46×10⁶ e/(V·cm)). 3 ✗ but consistent with his x_dT (N_a·x_dT = 10¹⁶ × 2.78×10⁻⁶ = 2.78×10¹⁰); correct 3.0×10¹¹ e/cm². 4 ✗: correct V_TN = −0.60 + 0.139 + 0.697 = +0.236 V (enhancement); with his Q' the same formula gives +0.11 V, so his 0.0830 has a second slip somewhere. Awaiting retry/walkthrough.
(Answers: 0.349 V; 3.0×10⁻⁵ cm = 0.30 µm; 3.0×10¹¹ e/cm²; V_TN = −0.60 + 0.139 + 0.697 = +0.24 V, enhancement.)

- "what is A for xdT" → x_dT itself has no A (x_d = √(2ε_s|φ_s|/(eN_a)), length in cm). The A is from the sheet's |Q_SD| = eN_a x_d A: total depletion charge = (charge per volume eN_a) × (depth x_d) × (area A of the gate). A = MOS capacitor (gate) area in cm². Dividing by A gives charge per unit area: |Q'_SD| = eN_a x_d (prime = per area), which is what V_TN uses (so A never appears in the threshold calculation). Likewise Q' = Q/A (sheet), C' = C/A.

Rocky: "Clear, continue" (check Q2–4 corrected in notes; he didn't redo them but moved on).

---

## Concept 12: Enhancement vs depletion, NMOS vs PMOS — ✅ wiki already covers it (Rocky "Clear, continue"; nothing new to merge)

### Explanation given
- Enhancement type = OFF at V_GS = 0 (NMOS: V_TN > 0; PMOS: V_TP < 0). Depletion type = already ON at V_GS = 0 (NMOS: V_TN < 0; PMOS: V_TP > 0). Logic (CMOS) uses enhancement devices.
- Telling NMOS from PMOS from V_T and V_FB: NMOS V_TN > V_FB (axis order: accumulation | V_FB | depletion | V_TN | inversion). PMOS V_TP < V_FB (inversion | V_TP | depletion | V_FB | accumulation). The three modes come in opposite order.
- Surface charge: accumulation (NMOS, V_GS < V_FB) Q'_A = −C'_ox(V_GS − V_FB) (positive holes); depletion Q'_SD = −eN_a x_d; inversion = fixed depletion charge + |Q'_n| = C'_ox(V_GS − V_T) (sheet: |Q'_inv| = C'_ox(V_GS − V_TN) or C'_ox(V_SG + V_TP)).
- Visual: V_GS axis with the three mode bands for chosen V_T and V_FB, V_GS = 0 marker and ON/OFF + NMOS/PMOS + enhancement/depletion readout.

Rocky: "Clear, continue" → Concept 12 closed.

---

## Concept 13: MOS capacitance–voltage (C–V) curve — ✅ wiki already covers it (Rocky "Clear, continue"; check Q1–3 ✔, Q4 corrected: t_ox = ε_ox/C'_ox = 34.5 nm)

Sheet formulas: C = Q/ΔV = dQ/dV = ε_s A/W; C' = C/A; C'_ox = ε_ox/t_ox; C'(depl) = ε_ox/(t_ox + (ε_ox/ε_s) x_d); x_DB = √(ε_s k_BT/(e²N_a)) (flat band: C'_FB uses x_DB in place of x_d); ε_ox = 3.9 ε_0.

### Part A: the curve shape (explanation given)
- MOS capacitance is small-signal: DC bias + small AC; C = dQ/dV: "where does the charge wiggle when the gate voltage wiggles?"
- **Accumulation** (V_G < V_FB): wiggling charge = holes at the oxide surface → plates either side of the oxide only → C' = C'_ox.
- **Depletion** (V_FB < V_G < V_T): charge wiggles at the edge of the depletion region, depth x_d → oxide capacitor in SERIES with depletion capacitor ε_s/x_d → C'(depl) = ε_ox/(t_ox + (ε_ox/ε_s) x_d). More V_G → wider x_d → smaller C. Minimum at threshold (x_d = x_dT): C'_min.
- **Flat band:** not exactly C'_ox: Debye length x_DB → C'_FB slightly below C'_ox (~0.72 C'_ox for the wiki device).
- **Inversion:** depletion width frozen. Low frequency: inversion electrons follow the signal (supplied by diffusion/thermal generation) → C = C'_ox. High frequency: they can't keep up → charge still wiggles at the depletion edge → C stays at C'_min.
- Visual: V_G slider + LF/HF toggle; cross-section marking where the charge wiggles; series-capacitor readout; C–V curve with moving point (Example 11.4 device).

Rocky: "Clear, continue" → Part A understood (wiki already uses the same "where does the charge change" framing and has the interactive `mosc` view + Examples 11.9–11.12; nothing new to merge).

### Part B: reading a C–V curve (explanation given)
- Which side is the high plateau (accumulation)? Positive-gate plateau → electrons attracted → n-type substrate → PMOS; negative-gate plateau → p-type → NMOS.
- Plateau height = C_ox → t_ox = ε_ox/C'_ox (C'_ox = C/A). Flat-band point → V_FB; Q'_ss/C'_ox = φ_ms − V_FB. Bottom corner of the dip (high freq) = V_T. Low plateau = C'_min → x_dT.
- At V_G = 0: on the accumulation side/plateau → off (enhancement); in inversion → on (depletion-type).

### Check question
(a) A high-frequency C–V curve has its high plateau at NEGATIVE gate voltages and a low plateau on the right. NMOS or PMOS? 
(b) Where is V_T on that curve?
(c) At low frequency, what changes on the right-hand plateau, and why?
(d) The high plateau is 200 pF on a gate of area 2×10⁻³ cm². Find t_ox (sheet: ε_ox = 3.9 ε_0, ε_0 = 8.85×10⁻¹² F/m).

**Rocky's answer:** "1. nmos 2. bottom 3. the c goes up after vt as the charges are on the oxides surface 4. 2897291" → 1 ✔ 2 ✔ (bottom corner where the dip meets the low plateau) 3 ✔ (low freq: electrons follow the signal, charge wiggles at the oxide surface → C back up to C'_ox; high freq stays at C'_min) 4 ✗: 2897291 ≈ 2.9×10⁶ looks like C'_ox/ε_ox (= 1/t_ox, units m⁻¹) instead of ε_ox/C'_ox. Correct: A = 2×10⁻³ cm² = 2×10⁻⁷ m²; C'_ox = 200 pF/2×10⁻⁷ m² = 1×10⁻³ F/m²; ε_ox = 3.9·8.85×10⁻¹² = 3.45×10⁻¹¹ F/m; t_ox = ε_ox/C'_ox = 3.45×10⁻⁸ m = 34.5 nm.
(Answers: NMOS (p substrate, accumulation at negative V_G); V_T = bottom corner where the dip meets the low plateau; low freq: the plateau climbs back up to C'_ox because inversion electrons follow the signal; t_ox = 3.9·8.85×10⁻¹²/(10⁻³ F/m²) = 34.5 nm.)
