# ELE 302 Ch 13: Magnetically Coupled Circuits — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/ele-302/ch13-magnetically-coupled-circuits.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

Format reminder: short chunks, numbered steps, tables and diagrams. Explain inductors through fields and induced voltage (no flywheel analogy).

Context: started from the Lab 5 (Mutual Inductance) pre-lab. Rocky asked: "can you explain the theory behind this". The concept order follows the lab's theory, using the wiki page as the syllabus.

## Concept plan

1. Where the voltage in the second coil comes from (self vs mutual, M, X_M = ωM)
2. The dot convention: which sign the mutual voltage gets
3. The open-circuit test: reading R, L and M off the scope (Lab 5 Part I)
4. Series-aiding vs series-opposing: L_A, L_B and M = (L_A − L_B)/4 (Lab 5 Part II)
5. Coupling coefficient k and turns ratio (Lab 5 Step 5, post-lab Q2)
6. Reflected impedance (Lab 5 objective 4)

---

## Concept 1: Where the voltage in the second coil comes from — 🟡 in progress

### Rocky's question
"can you explain the theory behind this" (the Lab 5 pre-lab answers).

### Explanation given
- Chain: current i_p in the primary → magnetic flux (∝ N_p·i_p) → part of that flux also passes through the secondary's turns → when i_p changes, the flux through the secondary changes → Faraday's law induces v_s = N_s·dφ/dt = M·di_p/dt.
- The same changing flux also passes through the primary's own turns, which gives the self term L_p·di_p/dt. Self and mutual voltages come from the same flux; the only difference is whose turns it passes through.
- Each coil's voltage = its own wire resistance drop + self term + mutual term (driven by the *other* coil's current).
- Open secondary: i_s = 0, so no R_s·i_s drop, no L_s term, and no mutual voltage fed back into the primary. Only the mutual voltage v_s = M·di_p/dt is left.
- Phasors: d/dt → jω, so V_s = jωM·I_p. Magnitude |V_s| = ωM·|I_p|, and V_s leads I_p by 90°. X_M = ωM behaves like a reactance.
- Lab use: X_M = |V_s| / |I_p|, then M = X_M / (2πf).

### Check question
At f = 50 kHz the scope shows |I_p| = 10 mA and |V_s| = 150 mV (secondary open). Find X_M and M. If you raise f to 100 kHz with the same |I_p|, what is |V_s|?
(Expected: X_M = 15 Ω, M = 15 / (2π·50 000) ≈ 47.7 µH; |V_s| doubles to 300 mV because X_M = ωM doubles.)
