# PCS 224 Ch 8: Junction Capacitance & Optoelectronics — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/pcs-224/ch08-junction-capacitance-and-optoelectronics.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

---

## Session plan (2026-12-09): fast run through Ch 8–11 for the final

Rocky asked: "I need to learn everything after chapter 7 for pcs but i need to learn it fast."

Speed-run order (one concept per message, exam-focused, check question each time):

| # | Ch | Concept |
| --- | --- | --- |
| 1 | 8 | Junction capacitance, C' = ε_s/w, and 1/C'² doping plot |
| 2 | 8 | Absorption: hf ≥ E_g, direct vs indirect gap, where EHPs go |
| 3 | 8 | Photodetectors: photoconductor, photodiode, PIN |
| 4 | 8 | Solar cell: I = I_L − I_S(e^{V/V_t} − 1), I_SC, V_OC, load |
| 5 | 8 | LEDs and heterojunction windows |
| 6 | 9 | MOSFET structure and why it's off by default |
| 7 | 9 | Accumulation / depletion / inversion (charge + band pictures) |
| 8 | 9 | I–V: linear region, pinch-off, saturation, K_n(V_GS − V_T)² |
| 9 | 10 | CMOS inverter |
| 10 | 10 | Work function, φ_ms, oxide charge, flat-band voltage |
| 11 | 11 | Fermi potential, x_dT, threshold voltage V_TN |
| 12 | 11 | Enhancement vs depletion, NMOS vs PMOS signs |
| 13 | 11 | MOS C–V curve (low vs high frequency) |

---

## Concept 1: Junction capacitance — 🟡 in progress

### Explanation given
- **What it is:** a reverse-biased p-n junction acts like a capacitor. The two "plates" are the layers of exposed ions (+ donors on the n side, − acceptors on the p side); the depletion region between them is the insulating gap.
- **Variables:** C' = capacitance per area (F/cm²), C = C'A; w = depletion width (cm), plays the role of the plate gap d; ε_s = 11.7ε_0 = 1.04×10⁻¹² F/cm for Si; V_R = reverse bias; V_bi = built-in potential.
- **Key formula:** C' = ε_s/w. Same as a parallel plate, with w as the gap.
- **Why dQ/dV:** Q isn't proportional to V (the gap itself changes with voltage), so capacitance is defined as the slope C = dQ/dV_R.
- **Bias effect:** w ∝ √(V_bi + V_R), so C' ∝ 1/√(V_bi + V_R). More reverse bias → wider gap → smaller C. (Varactor.)
- **One-sided (p⁺n):** w ≈ x_n, and 1/C'² = 2(V_bi + V_R)/(eε_sN_d) is a straight line in V_R. Slope = 2/(eε_sN_d) → doping of the **light** side. Intercept at V_R = −V_bi.
- Visual: interactive slider showing w widening and C falling as V_R rises, plus the 1/C'² straight line.

### Rocky's questions
- "remind me what reverse bias is again" → Reverse bias = external voltage with **+ on the n side, − on the p side** (V_R > 0). It adds to the built-in potential, so the barrier becomes V_bi + V_R. The + terminal pulls electrons out of the n side and the − terminal pulls holes out of the p side, so more ions are uncovered and w widens. Only the tiny saturation current I_S flows. Forward bias is the opposite (+ on p): the barrier drops to V_bi − V_a, w shrinks, current flows exponentially. Memory hook: "P to Positive = forward".

### Check question
A p⁺n junction has C = 2.0 pF at V_R = 0. The reverse bias is raised until V_bi + V_R is **4×** its zero-bias value. What is C now?

**Rocky's answer:** "1 pF since C goes as 1/√" ✔ Correct: C ∝ 1/√(V_bi+V_R), so 4× the voltage → ½ the capacitance.

---

## Concept 2: Absorption, emission, direct vs indirect gap — ✅ merged into wiki

Rocky: "Clear, move on". Merged into the wiki: λ > λ_max ⇔ hf < E_g (why the inequality flips), all-or-nothing absorption (sub-gap photons can't add up; brighter doesn't help), excess energy above E_g lost as heat, photon = vertical arrow of length hf on the E–k plot.

### Explanation given
- **Generation (absorption):** photon with hf ≥ E_g lifts an electron VB → CB, making an electron-hole pair (EHP). Below the gap: no allowed states to land in → photon passes through → material is **transparent** (not heated).
- **Cutoff:** λ_max = 1240/E_g (nm, E_g in eV). Si 1107 nm, GaAs 873 nm, GaN 365 nm.
- **Recombination (emission):** CB electron falls into a hole, releases ≈ E_g as a photon or heat. LED colour set by E_g.
- **Direct vs indirect:** need to conserve energy AND momentum; photon has almost no momentum (vertical arrow on E–k plot). Direct gap (GaAs): CB min above VB max at same k → efficient light. Indirect (Si, Ge): CB min at different k → need a phonon (lattice vibration) to supply momentum → unlikely, mostly heat. Si still absorbs fine (solar cells, cameras), just emits badly.
- **EHP in a depletion region:** field points n → p. Electron goes against field → **n side**; hole goes with field → **p side**. They separate, so they don't recombine → current in the **reverse** direction (n → p inside the device). Basis of every detector.
- Visual: E–k widget with photon-energy slider and Si/GaAs toggle.

### Rocky's questions
- "why do i recall reverse bias as not letting current through while forward bias lets current through" → His memory is right; that's the same thing. Forward bias lowers the barrier → huge numbers of majority carriers diffuse over → big current (∝ e^{V/V_t}). Reverse bias raises the barrier → majority carriers can't climb it; only the few minority carriers that wander into the depletion region get swept across by the field → tiny I_S ≈ "off". Link to optoelectronics: light creates extra minority carriers (EHPs) in/near the depletion region, so the reverse current grows from tiny I_S to a measurable photocurrent. That's why photodiodes are reverse biased: dark = ~0, light = signal.

- "so the up arrow is the amount of energy the photon gives?" → Yes. Arrow length = hf, the energy handed to one electron. It starts at the top of the valence band (where the electron sits). If the tip reaches the conduction band → absorbed (EHP). If it falls short (hf < E_g) → tip lands inside the gap, no allowed state there → photon not absorbed. It's vertical because a photon gives energy but ~no momentum; a sideways move (change in k) would need momentum, which is what the phonon supplies in Si. Extra energy above E_g → electron lands higher in the CB, then loses the excess as heat and settles to the band bottom.

- "remind me what valence and conduction bands are" → Valence band = the energies of electrons locked in the covalent bonds between atoms; at T = 0 it's completely full, so they can't move (no empty states to move into). Conduction band = the next allowed energies up, where an electron is free of its bond and can roam the crystal and carry current; normally almost empty. Band gap E_g = the forbidden energy range between them (no states). Promoting an electron VB → CB breaks a bond: the free electron conducts, and the empty spot left in the bond (the hole) also moves and conducts as a + charge. Analogy: full parking garage level (nobody can move) vs. empty level above (cars drive freely); lift one car up and both the car upstairs and the gap downstairs can move.

### Check question
GaN (E_g = 3.4 eV) layer under a 500 nm green light. Absorbed or transparent? And if an EHP is made in a junction's depletion region, which side does the hole go to?

**Rocky's answer:** "passes through since 2.48 eV < 3.4, hole goes to p" ✔ Both correct.

- Follow-up: "since the wavelength is more than the max wavelength, the photon goes through the material?" → Yes, the same test done with wavelength. GaN λ_max = 1240/3.4 = 365 nm; 500 nm > 365 nm → transparent. Since E = 1240/λ, longer λ = less energy, so the rules flip: absorbed if hf ≥ E_g ⇔ λ ≤ λ_max. (So GaN is transparent to all visible light, 400–700 nm.)
- "why is that the case" (why longer λ = less energy) → Photon energy E = hf (Planck, Ch 2). Light always travels at c, and c = fλ, so f = c/λ. Longer wave → fewer crests pass per second → lower f → less energy per photon. Combine: E = hc/λ, with hc = 1240 eV·nm. E and λ are inversely proportional, so "big enough energy" (E ≥ E_g) becomes "short enough wavelength" (λ ≤ λ_max). Examples: blue 400 nm = 3.1 eV, red 700 nm = 1.77 eV, IR 1500 nm = 0.83 eV.

---

- "so if the wavelength is too large, the energy is too small which means it cant move an electron from valence to conductance and therefore goes past the atom?" → Yes, chain is right. Two wording fixes: "conduction band" (not conductance); and it passes through the whole **material/crystal**, not one atom (bands belong to the whole crystal, the electron isn't tied to one atom). Extra point: it's all-or-nothing, one photon gives all its energy to one electron or none. Two small photons can't add up, because after the first the electron would have to sit in the gap, where no states exist. So brighter sub-gap light still isn't absorbed (same idea as the photoelectric threshold in Ch 2).

> Pacing note: Rocky asked to make sure he understands the current topic before moving on. Concept 3 was introduced too early (he was still asking about Concept 2 basics: E_g, bands, wavelength vs energy). Paused Concept 3; back on Concept 2 until he says it's clear.

## Concept 3: Photodetectors (photoconductor, photodiode, PIN) — ✅ merged into wiki

Rocky: "Move on". Merged into the wiki (Photodetectors section): why the neutral regions have no field (ions paired with carriers; applied voltage drops across depletion), and why reverse bias rather than forward (signal buried + w shrinks). Acceptor-ion sign is already in Ch 7, not duplicated.

### Explanation given
- **Photodetector** = device that turns light into an electrical signal.
- **Photoconductor:** no junction, just a slab + 2 contacts. Light makes EHPs → σ = e(nμ_n + pμ_p) rises → more current at fixed voltage. A light-controlled resistor (LDR). Makes no voltage of its own.
- **Photodiode:** p-n junction in **reverse bias**. Dark: only tiny I_S. Light: photocurrent ≫ I_S, in the reverse direction.
  - **Prompt** photocurrent: EHP made **in the depletion region** → field sweeps it out immediately → fast.
  - **Delayed** photocurrent: EHP made in a **neutral region** (no field) → minority carrier must **diffuse** randomly to the depletion edge → slow, and some recombine on the way (lost).
- **PIN:** wide undoped intrinsic (i) layer between p and n. Lightly doped → depletes completely under reverse bias → very wide depletion region → most photons absorbed where there's a field → mostly prompt current → fast.
- Visual: animated cross-section, "fire photons" button, PIN toggle, counters for fast / slow / lost.

### Rocky's questions
- "what is Eg" → E_g = band gap energy = the energy distance from the top of the valence band (E_v) to the bottom of the conduction band (E_c): E_g = E_c − E_v. It's the minimum energy needed to free one electron from its bond (make one EHP). Unit eV. Fixed property of the material: Si 1.12, GaAs 1.42, GaN 3.4, Ge 0.66 eV. Sets which photons are absorbed (hf ≥ E_g) and the colour an LED emits (≈ E_g).

- "what do you mean p and n are neutral/no field in the visual" → Away from the junction, every ion has its free carrier right next to it (p side: each − acceptor ion has a + hole; n side: each + donor has a − electron). Net charge = 0 in every chunk → no source of field (Gauss: E only changes where there's net charge). Only in the depletion region are the carriers gone, leaving bare ions (− on p side, + on n side), so that's the only place with a field. Also: the neutral regions are full of free carriers → good conductors → the applied reverse voltage drops almost entirely across the depletion region (like a wire vs. a resistor in series). So a carrier born in a neutral region feels no push; it can only wander by diffusion (random thermal motion). Diagram: static SVG of paired ions/carriers vs bare ions, field arrow only in the middle.

- "arent acceptor ions positive?" → No, **negative**. Acceptor (e.g. boron, group III) has 3 valence electrons, needs 4 for the bonds, so it *accepts* one electron from a neighbouring bond → it now carries an extra electron → fixed − ion. The bond it took the electron from is missing one → that's the hole (+), which is free to move. So p-type = fixed − ions + mobile + holes (net 0). Donor (e.g. phosphorus, group V) has 5, *donates* the 5th → fixed + ion + mobile − electron. Mix-up is common because p-type is "positive type", but that refers to the mobile carriers (holes), not the ions. Hook: acceptor **accepts** an electron → gains − charge; donor **donates** an electron → left +. Ions always have the opposite sign to their region's majority carrier.

### Check question
A photodiode must detect very short light pulses. (a) Where should the photons be absorbed? (b) Why would forward-biasing it be a bad idea?

**Rocky's answer:** "depletion region, and forward bias would flood it with current" ✔ Both right. Added to (b): the photocurrent would be a tiny change on top of a huge exponential forward current (signal buried), and forward bias also shrinks w, so fewer photons land in the field region and the response gets slower too.

---

## Concept 4: Solar cell — ✅ merged into wiki (after "More light": "How an open cell reaches V_OC" time story, leak = I_L definition, why doubling adds V_t ln 2, I_SC as the opposite extreme)

Rocky: "Clear, continue" (2026-12-09). Items to merge into the wiki Solar cells section: the open-circuit time story (charge piles up → forward bias → leak grows exponentially → stops when leak = I_L), "V_OC = the forward voltage at which the diode leaks exactly I_L", the physical reason doubling light adds only V_t ln 2, and the energy-hill framing of the leak.

### Explanation given
- **Solar cell** = p-n junction + light + load resistor R, no battery. Turns light into electrical power.
- Chain: light → EHPs in/near depletion → field sweeps them apart → photocurrent I_L (reverse direction) → flows through R → voltage V = IR across the load → that voltage has p side + → **forward-biases** the junction → forward diode current flows the opposite way and eats into I_L.
- Net: I = I_L − I_S(e^{V/V_t} − 1) (photocurrent direction positive).
- Variables: I_L (photocurrent, set by light: I_L = e × photons/s collected), I_S (reverse saturation current), V_t = kT/e = 0.02586 V, V (voltage across cell = across R), R (load).
- Limits: short circuit R = 0 → V = 0 → I_SC = I_L. Open circuit R = ∞ → I = 0 → V_OC = V_t ln(I_L/I_S + 1).
- Power P = IV = rectangle under operating point; zero at both ends, max in between (max power point).
- More light: I_SC ∝ light (doubles); V_OC only + V_t ln 2 ≈ 18 mV per doubling (log).
- Visual: interactive I–V curve, light slider and R slider, load line, power rectangle.

### Rocky's questions
- "what is Isc" → I_SC = **short-circuit current**: the current when the cell's two terminals are joined by a plain wire (R = 0). Wire → V = 0 across the cell → no forward bias → forward diode current I_S(e^0 − 1) = 0 → nothing eats into the photocurrent → I_SC = I_L, the largest current the cell can ever give. It's the left end of the I–V curve (where it meets the I axis). Measured with an ammeter across the terminals (ammeter ≈ 0 Ω). Delivers no power (V = 0). Grows in direct proportion to light intensity. Partner quantity: V_OC = open-circuit voltage (no wire, R = ∞, I = 0, max voltage; measured with a voltmeter).

- "can you make an animated diagram that shows the process in action" → Built animated solar-cell circuit: photons (yellow) hit the depletion region → EHP; field sends electron right (n), hole left (p); each electron either goes out the n contact, round the wire through R, and back into p to recombine with a hole (useful current, blue), or turns around and leaks back across the junction (gray) = forward diode current. Fraction leaking = I_S(e^{V/V_t}−1)/I_L from the real model. Buttons: short circuit (V = 0, nothing leaks, all I_L through the wire = I_SC), load 1.27 kΩ (~28% leaks, Example 8.8), open circuit (wire cut, everything leaks back, V = V_OC). Key point: V across the cell is created by the current through R; it's the cell's own forward bias.

- "can you add this diagram to the wiki and then create a same [diagram] showing how reverse bias pn junction works" + "i mean build the diagram here for reverse bias" → Reverse-bias animation built in chat: battery with + on n, − on p. The battery pulls holes out of p and electrons out of n toward the contacts, uncovering more ions → depletion widens (w ∝ √(V_bi + V_R)), barrier = V_bi + V_R. Majority carriers can't cross. Only occasional thermally generated pairs in/near the depletion region get swept across (electron → n, hole → p) = tiny leakage I_S (reverse direction, ~pA, independent of V_R). Slider into forward bias for contrast: barrier drops, w shrinks, many carriers cross and recombine, current grows exponentially. Solar-cell animation being added to the wiki (Ch 8) as a new MelonSemi view.

- "can you explain whats going on in the reverse bias diagram" → Walkthrough: squares = fixed ions (− acceptors in p, + donors in n), each paired with its free carrier outside the depletion region. Battery reversed: − terminal on p pulls holes toward the left contact, + terminal on n pulls electrons toward the right contact. Carriers slide away from the junction for a moment → more ions left bare (filled squares) → depletion box widens → taller barrier (V_bi + V_R). Then it stops: the extra ion charge balances the battery; no steady flow of majority carriers. Orange pairs = rare thermally generated EHPs in the depletion region, swept across (electron → n, hole → p) → the tiny reverse current I_S (~pA), same size at 1 V or 8 V. Slide to forward: barrier drops, box shrinks, many carriers cross and recombine, current jumps to mA.

- "what is the barrier made of" → Not a physical wall/material. It's an **electric potential difference** (voltage step) made by the bare ions in the depletion region: + donors on the n side, − acceptors on the p side → field pointing n → p → voltage V_bi across the region (n side higher). A carrier trying to cross is pushed back by that field: a hole from p heading into n runs into the field pointing back at it (uphill); an electron from n heading to p is pulled back toward the + ions. Height in energy = eV_bi (≈0.7 eV in Si); only carriers with enough thermal energy make it over. Band picture: the bands bend across the depletion region; electrons must climb the step in E_c to go n → p. Bias changes the height because it changes how many ions are bare: reverse uncovers more → V_bi + V_R; forward covers some back → V_bi − V_a. Analogy: a hill the ions build, not a fence.

- Rocky's summary: "the p and n type materials are connected and the holes in the p type and electrons in the n type want to go to the other side. however, due to the charges of the materials a field is formed between the two that pushes the electrons and holes back to their respective side?" → Right overall. One fix: both materials start **neutral**, so the field isn't from "the materials' charges". It comes from the bare ions left behind **after** some carriers already crossed. Order: (1) join → carriers diffuse across (more holes on p side, more electrons on n side: they spread out like gas, not attraction); (2) crossers recombine and vanish; (3) they leave bare ions near the junction (− on p, + on n) → depletion region; (4) those ions make the field n → p, which pushes later carriers back; (5) more crossing → more ions → stronger field, until the push back balances the urge to diffuse → equilibrium, barrier = V_bi. Self-limiting process.

- "what about the materials inside the barrier" → The depletion region is the same silicon crystal as the rest; nothing is added. Contents: (1) Si lattice atoms, neutral; (2) dopant ions (B⁻ on the p half, P⁺ on the n half) locked into lattice sites, can't move; (3) almost no free carriers, any that wander in are swept out by the field (hence "depleted"); (4) a strong electric field. Half p-type, half n-type, split at the junction. No free carriers → acts as an insulator → why it's the gap of the junction capacitor (Concept 1), and why reverse-bias current is tiny. Changing bias doesn't change the material, just how far the carrier-free zone extends into each side.

- "can you create a slow motion diagram when the p and n type materials first connect. also where do the batteries play in this" → Built 6-step slow-motion stepper: separate neutral blocks → touch → diffusion (spread from crowded to empty) → recombination flashes leave bare ions (depletion) → field n → p shoves the next hole/electron back → equilibrium with voltage profile step V_bi. Battery answer: **no battery in formation**; the junction builds V_bi by itself. V_bi can't be read with a voltmeter or used to drive current (contact potentials at the metal leads cancel it; otherwise a diode would be a free battery). Batteries come in only **afterwards**, to tilt the existing barrier: reverse (+ on n) adds → V_bi + V_R, wider; forward (+ on p) subtracts → V_bi − V_a, narrower, current flows. Solar cell: no battery either; light makes the carriers and the cell biases itself.

- "so inside the barrier theres positive and negative charged plates?" → Close: two **slabs** of fixed charge, not thin plates. p half = a layer of bare − acceptor ions, n half = a layer of bare + donor ions, charge spread through the volume (each ion is an atom in the lattice; nothing was inserted). Acts like a capacitor's two plates (Concept 1) but thick. Total charge on each side is equal and opposite: eN_a·x_p = eN_d·x_n. So the lightly doped side's slab is thicker (fewer ions per volume → must reach further to match) → why the depletion region extends mostly into the light side (p⁺n: almost all in n). Field is strongest at the junction where the slabs meet, zero at the outer edges.

- "i dont think I fully understand how each part was neutral" → Key: doping adds **neutral atoms**; charges only get rearranged locally, never added. Boron (5 p⁺, 5 e⁻, neutral) has 3 outer electrons, bonds need 4 → borrows one from a neighbouring Si–Si bond → B⁻ (fixed, −1) + the gap left in the neighbour bond = hole (+1, mobile) → −1 + 1 = 0. Phosphorus (15 p⁺, 15 e⁻) has 5 outer electrons, 4 bond, 5th loosely held → wanders off → P⁺ (fixed, +1) + free electron (−1) → 0. So a p-type block = N_a B⁻ ions + N_a holes = 0; n-type = N_d P⁺ + N_d electrons = 0. "p" names the mobile carrier, not net charge. Junction breaks neutrality only locally: carriers leave their ions behind → bare ions. Visual: Boron/Phosphorus 3-step lattice stepper with a charge-count panel.

- "so the ion can have a full valence electron and be charged" → Yes. Two separate questions: (1) full bonds? = is the outer shell / are all 4 bonds complete (chemistry, stability); (2) charge? = protons − electrons (counting). B⁻: all 4 bonds full, but 5 p⁺ vs 6 e⁻ → −1. P⁺: 4 bonds full, 15 p⁺ vs 14 e⁻ → +1. Filling the bonds is exactly *why* they end up charged: stable and charged at the same time. Same as table salt: Na⁺ and Cl⁻ both have full shells and are charged. Neutral ≠ full shell; neutral atom B had an incomplete bond.

> ✅ Side-topic (junction formation, barrier, neutrality, ion charge) — Rocky: "Clear, continue". Merged: Ch 4 (doped Si still neutral table; full bonds yet charged), Ch 7 ("What the barrier is made of": same crystal, two slabs, voltage step, self-built, battery only tilts it). Ch 7 already had: V_bi not a battery/voltmeter, whole-sample neutrality, walls-of-ions picture. Back to the solar cell.

- "wait before we continue can you show visually how batteries play a role in this" → Built "energy hill" widget: top = junction + battery with polarity; bottom = electron energy vs position (n side = bottom, p side = top of hill, height e(V_bi − V_a)). Blue n-side electrons jiggle with random thermal energy and try to climb; only those with enough energy get over (counter). Orange = minority electrons on the p side rolling *downhill* = leakage I_S, same rate regardless of battery. Battery only changes the hill: reverse adds (taller, uphill count → 0, only the leak remains → −I_S); forward subtracts (shorter, climbers grow exponentially → e^{V/V_t}). That's the whole diode equation I = I_S(e^{V/V_t} − 1): first term = uphill climbers, −1 = downhill leak. Solar cell = no battery; the cell's own voltage plays the battery's role (forward). Thermal energies exaggerated in the widget.

- "so adding a battery brings more electrons from the p side to the n side creating a bigger barrier?" → Not quite (misconception). Nothing crosses the junction. Reverse battery pulls carriers **out through the wires**, away from the junction, on each side: + terminal (on n) pulls n-side electrons out to the right contact; − terminal (on p) pulls p-side holes out to the left contact (= sends electrons in that fill them). Carriers leaving uncover more ions at the edges of the depletion region → wider region, more bare charge in each slab → bigger voltage step. It's a brief one-time flow (charging a capacitor), then stops. Forward = opposite: battery pushes carriers *toward* the junction, re-covering ions → narrower, smaller step. Also: the p side barely has free electrons to send anyway.

> Battery role: Rocky "ok this is clear". Asked to add all session diagrams to the wiki in the background (8 new views: jcap, E–k, photodiode/PIN, neutral regions, reverse bias, formation stepper, dopant neutrality, energy hill) — background worker started; wiki merges of these explanations wait until it finishes to avoid editing the same pages.

### Check question
A solar cell in sunlight: I_L = 3.0 mA, I_S = 1.0×10⁻⁹ A, V_t = 0.0259 V.
(a) What current flows if you short the terminals with a wire?
(b) What voltage do you read with a voltmeter across the open terminals?
(c) Double the sunlight. What happens to each?

**Rocky's answer:** "3 mA, and Voc is about 0.386 V, the answer doubles?" → (a) ✔ 3.0 mA. (b) ✔ 0.0259·ln(3×10⁶) = 0.386 V. (c) Half right: I_SC doubles to 6.0 mA (∝ photons). V_OC does **not** double: it's inside a log. 0.0259·ln(6×10⁶) = 0.404 V, only +V_t ln 2 ≈ +18 mV. Why physically: to cancel twice the photocurrent the forward diode current must double, and since it grows as e^{V/V_t}, that only needs V_t ln 2 more volts. Explained; awaiting whether it's clear.
- "can you explain VOC again" → V_OC = open-circuit voltage = voltage across a lit cell with nothing connected (R = ∞, I = 0), what a voltmeter reads; the max voltage the cell can make. How it gets there (time story): light on → photocurrent pushes electrons to n and holes to p, but with the wire cut they can't leave → pile up → voltage builds with p side + → that's forward bias → hill lowers → leak back across junction grows (exponentially) → when leak = I_L, nothing more piles up → V stops = V_OC. Formula from setting I = 0: I_L = I_S(e^{V_OC/V_t} − 1) → V_OC = V_t ln(I_L/I_S + 1). Read it as "the forward voltage at which the diode leaks exactly I_L". Visual: plot of V(t) rising and levelling at 0.386 V, leak current rising to meet the 3 mA photocurrent line (time slider + play).

---

## Concept 5: LEDs — ✅ wiki already covers it (Rocky: "LEDs are clear"; compared notes vs LEDs section: forward-bias recombination, direct gap, colour from E_g, light ∝ current, heterojunction window all present — nothing new to merge)

### Explanation given
- **LED** (light-emitting diode) = a p-n junction run in **forward bias** that turns current into light. A solar cell run backwards.
- Forward bias lowers the hill → electrons from n and holes from p flood across → meet near the junction → recombine → each recombination releases ≈ E_g → in a **direct-gap** material that comes out as a photon (Concept 2). Indirect (Si) → mostly heat.
- Colour set by the gap: λ ≈ 1240/E_g nm. GaAs 1.42 eV → 873 nm (infrared); ~1.9 eV → red; InGaN ~2.7 eV → blue.
- Brightness ∝ forward current (each electron recombines at most once → at most one photon).
- **Reabsorption problem:** a photon of energy E_g can be absorbed again by the same material (hf = E_g is exactly enough). **Heterojunction fix:** emitting "active" layer has a narrow gap, surrounded by wider-gap layers → photon energy < their gap → they're transparent windows (Concept 2 rule) → light escapes. Same window trick as heterojunction solar cells.
- Visual: vertical stack (p cladding / active / n cladding), forward battery, current slider, material chips for colour, homo vs hetero toggle showing photons absorbed vs escaping.

### Check question (end of Ch 8)
An LED made of a material with E_g = 2.0 eV. (a) Roughly what wavelength/colour? (b) It's run at 10 mA, then 20 mA: what changes, the colour or the brightness? (c) Why is it built with wider-gap layers around the active layer?

**Rocky's answer:** "620 nm red, brightness doubles, so photons aren't reabsorbed" ✔ All three. 1240/2.0 = 620 nm (orange-red); colour fixed by E_g, brightness ∝ current; wide-gap layers are transparent to the E_g photons. Ch 8 complete.

---

## Concept 1 revisited (2026-12-09, after Ch 8 finished): "wait actually can you reexplain capacitance with diagrams first"

Asked right as Ch 9 Concept 6 started (MOSFET structure widget shown; paused). Re-explained junction capacitance from scratch with a 6-step stepper:
1. Ordinary capacitor: two plates + insulating gap; battery puts +Q/−Q on them; field in the gap. C = Q/V = charge stored per volt (farads).
2. Closer plates hold more charge at the same voltage → C = εA/d.
3. Junction: plates = the two slabs of bare ions (− acceptors on p, + donors on n), gap = depletion region (no free carriers), w plays d.
4. Raise V_R 1 → 2 V: battery pulls more carriers away → a thin new layer of ions uncovered at each edge (sliver) = ΔQ. C = ΔQ/ΔV (= dQ/dV) — that's why the slope definition.
5. Same 1 V at high bias (8 → 9 V) uncovers a thinner sliver → less charge per volt → smaller C (wider gap, like step 2).
6. C′ = ε_s/w; w ∝ √(V_bi + V_R) → C′ ∝ 1/√(V_bi + V_R).
Status: ✅ Rocky "yes clear, please add this to the wiki". Merged into Ch 8 "Junction capacitance" after Eq. (8.3): "The sliver picture" (ΔQ sliver per ΔV, thinner sliver at high bias → smaller C, why Q/V fails) + new Figure 8.1 stepper (view "capsteps", being built by the batch-2 worker); later figures renumbered 8.2–8.7.
