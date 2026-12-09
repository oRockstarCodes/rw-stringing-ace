# ELE 302 Ch 13: Magnetically Coupled Circuits — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/ele-302/ch13-magnetically-coupled-circuits.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

Format reminder: short chunks, numbered steps, tables and diagrams. Explain inductors through fields and induced voltage (no flywheel analogy).

Context: started from the Lab 5 (Mutual Inductance) pre-lab. Rocky asked: "can you explain the theory behind this". The concept order follows the lab's theory, using the wiki page as the syllabus.

## Concept plan

0. Self-inductance from scratch: current → flux → Faraday → L = N²/ℛ (added session 2, when Rocky asked to start from the beginning)
1. Where the voltage in the second coil comes from (self vs mutual, M, X_M = ωM)
2. The dot convention: which sign the mutual voltage gets
3. The open-circuit test: reading R, L and M off the scope (Lab 5 Part I)
4. Series-aiding vs series-opposing: L_A, L_B and M = (L_A − L_B)/4 (Lab 5 Part II)
5. Coupling coefficient k and turns ratio (Lab 5 Step 5, post-lab Q2)
6. Reflected impedance (Lab 5 objective 4)
7. Energy stored in coupled coils, and why M ≤ √(L1L2) (added session 2, after the lab-based plan was done)
8. The T-equivalent
9. The ideal transformer

---

## Practice: mesh equation for the left loop with coupled coils (screenshot problem) — 🟡 in progress (2026-12-08)

### Rocky's question
"(i) Write the mesh current equation for the left hand side loop." Circuit: 8 V source → 8 Ω → j8 Ω coil (dot on top) → 5 Ω (shared) back to the source. Right loop: j3 Ω coil (dot on top) → −j3 Ω → 7 Ω → back through 5 Ω. Coil bottoms joined; ωM = j2 Ω. Both mesh currents clockwise.

### Explanation given
- Self terms in mesh 1: 8 + j8 + 5.
- Shared 5 Ω: I₁ goes down through it and I₂ goes up, so the voltage is 5(I₁ − I₂).
- Mutual term: I₁ enters L₁'s dot (it flows down from the top). I₂ flows **up** through L₂, so it leaves L₂'s dot. One current enters a dot and the other leaves one, so the mutual term is negative: −j2·I₂.
- KVL: −8 + 8I₁ + j8I₁ − j2I₂ + 5(I₁ − I₂) = 0 → (13 + j8)I₁ − (5 + j2)I₂ = 8.
- Rocky: "What if the right dot was at the bottom?" Then I₂ (flowing up through L₂) enters L₂'s dot. Both currents enter dots, so the mutual term flips to +j2I₂: −8 + (13 + j8)I₁ + j2I₂ − 5I₂ = 0 → (13 + j8)I₁ − (5 − j2)I₂ = 8. Only the mutual sign changes; the self terms and the 5 Ω term stay the same. Moving either dot flips the sign; moving both leaves it unchanged.
- Rocky: "Can you go over these dots with the interactive diagram one more time?" Built an interactive version of the circuit: click a dot to move it, or flip I₂'s direction. It shows whether each current enters or leaves its dot, the +/− rule, the mutual-voltage polarity on L₁ (+ at L₁'s dot when I₂ enters L₂'s dot), and the live mesh 1 equation. Why the rule works: current entering one coil's dot makes the other coil's dot the + end of the induced voltage. Then it's ordinary KVL: if I₁ walks from + to −, that's a drop (+ term). Flipping I₂ also changes the 5 Ω term to 5(I₁ + I₂) and the 5 in the I₂ coefficient to +5.

---

## Concept 1: Where the voltage in the second coil comes from — ✅ merged into wiki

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

### Session 2 (2026-12-03)
- Rocky: "can we continue ele learning with chapter 13. this includes mutual inductance right?"
- Confirmed: Ch 13 = magnetically coupled circuits, i.e. mutual inductance (plus dots, energy, linear and ideal transformers). Recapped Concept 1 in a table (self vs mutual term, open secondary, X_M = ωM) and re-asked the check question above, since it was never answered.
- Rocky: "where are you currently getting your information for this chapter". Answer: the wiki Ch 13 page (syllabus, built from Alexander & Sadiku Ch 13 and Notes 5), this log (concept order set from the Lab 5 pre-lab last session), and general circuit theory for the explanations themselves.
- Rocky: "ok lets start from the beginning then". Restarted at a new Concept 0 (self-inductance), below. Concept 1 resumes after it.

## Concept 0: Self-inductance from scratch — ✅ merged into wiki

### Rocky's question
"ok lets start from the beginning then"

### Explanation given
- Step 1, current makes flux: N turns carrying i push flux around the core. The push is the ampere-turns N·i; the core resists with reluctance ℛ (magnetic "resistance", set by material and shape). φ = N·i/ℛ. Table comparing this to Ohm's law: N·i ↔ V, φ ↔ I, ℛ ↔ R.
- Step 2, changing flux makes voltage (Faraday): each turn that the changing flux passes through gets dφ/dt volts; N turns in series give v = N·dφ/dt.
- Step 3, combine: v = N·d/dt(N·i/ℛ) = (N²/ℛ)·di/dt, so L = N²/ℛ.
- Why N²: N appears twice, once making the flux (more turns push more flux) and once picking up the voltage (more turns, each adds dφ/dt). Doubling N → 2× flux × 2× turns = 4× L.
- Constant current → constant flux → dφ/dt = 0 → no voltage (inductor is a short at DC). Only a changing current induces voltage, and Lenz's law makes it oppose the change.
- Bridge to Concept 1: mutual inductance is the same flux passing through a *second* coil's turns.

### Check question
A coil has N = 100 turns on a core with ℛ = 2×10⁶ A·turn/Wb.
(a) Find L. (b) Rewind it with 200 turns on the same core: new L? (c) The current is i(t) = 0.5 sin(1000t) A in the original coil: what is v(t)?
(Expected: (a) L = 100²/2×10⁶ = 5 mH. (b) 20 mH (4×). (c) v = L·di/dt = 0.005 × 500 cos(1000t) = 2.5 cos(1000t) V.)

- Rocky: "can you create actual images and even animated diagrams where possible when explaining these instead of the images your making right now". Replaced the ASCII sketch with an animated interactive widget: coil on an iron core, flux loop whose thickness/direction tracks φ, a v meter with polarity, live i/φ/v traces, a turns slider (L = N²/ℛ readout), and a "Ramp then hold" mode showing v = 0 whenever i is constant.
- Rocky: "so what is flux". Explanation:
  - Field drawn as lines, denser = stronger B. Flux = how much field passes *through* a loop (hoop in the wind analogy: how much air goes through the hoop).
  - φ = B·A·cosθ, unit weber (T·m²). θ = 0 face-on → full B·A; θ = 90° edge-on → 0. Interactive widget: B slider + tilt slider, lines through the loop highlighted and counted.
  - Faraday reacts to *change* in φ; three ways to change it: B (inductors/transformers), A, θ (generators).
  - In an iron core the field is trapped (like a pipe guides water), so every turn sees the same φ → v = N·dφ/dt. φ = Ni/ℛ says how much flux the current pushes. A second coil on the same core sees that same flux → mutual inductance.
  - Check: 0.02 m² loop, B = 0.5 T. (a) θ = 0 → 0.01 Wb. (b) θ = 60° → 0.005 Wb. (c) static → v = 0, since φ isn't changing.
  - Rocky answered: "a) 0.01 Wb b) 0.005 Wb c) 0 V, flux isn't changing". All correct. Emphasised: 0.01 Wb of flux and still 0 V, so voltage depends on the rate of change, not the amount. Moved on to the Concept 0 check (L for 100/200 turns, v(t)).
- Rocky answered the Concept 0 check: "a) 5 mH b) 20 mH c) 2.5cos(1000t) V". All correct. Asked whether he fully understands Concept 0 before marking it 🟢 and merging into the wiki.
- Rocky: "Got it, move on". Merged into the wiki's Self-Inductance section: a "First: what is flux?" callout (φ = B·A·cosθ, field lines, iron core traps flux, static-loop 0 V example), the magnetic-Ohm's-law table after (13.1), and a "Rate of change, not amount" tip (DC → v = 0; 5 mH example with v = 2.5cos(1000t) leading i by 90°).

## Concept 1 (session 2 restart)
- Restarted Concept 1 with an intro block and an animated two-coil widget: primary on the left leg, open secondary on the right, a "shared flux" slider (leakage lines curl back around coil 1 without reaching coil 2), a frequency slider, live i_p and v_s traces, and readouts for M, X_M = ωM and |V_s|. L1 = L2 = 100 µH, |I_p| = 10 mA. Default 48% shared → M = 48 µH, so at 50 kHz |V_s| ≈ 151 mV (matches the earlier check question).
- Re-asked the Concept 1 check question (50 kHz, 10 mA, 150 mV → X_M, M, |V_s| at 100 kHz).
- Rocky: "so coil one has a current source while coil 2 is only measuring voltage? expplain whats going on in each diagram when t eaching"
  - Yes in effect. Coil 1 is driven by an AC source (in the lab: function generator); what matters is that it forces a *changing* i1. Coil 2 has nothing connected but a voltmeter/scope probe, whose very high input resistance draws ~no current, so i2 ≈ 0. Coil 2 is a passive "listener": the only thing that can put voltage on it is coil 1's changing flux.
  - Why a voltmeter doesn't disturb it: no i2 → coil 2 makes no flux of its own → nothing fed back into coil 1. Clean one-way measurement of M.
  - Walked through the two-coil widget part by part (source, primary, gray core, purple shared flux, gray leakage, secondary, v2 meter, traces, sliders) and what to watch in each.
  - Rocky: "so it creates the flux which gets carried through a material and then gets picked up by a secondary coil which makes voltage?" Yes, with three refinements: (1) only the *changing* part matters — steady flux through coil 2 gives 0 V; (2) no current/charge crosses over, the two circuits are electrically isolated, only the magnetic field links them; (3) the core isn't required — air works too, just with more leakage (smaller M). Restated as a 4-step chain.
  - Rocky: "what does it mean secondaruy open". Open = coil 2's terminals connect to nothing that completes a loop (only a voltmeter, ~infinite resistance) → no path → i2 = 0. Contrast with loaded (closed through R_L): i2 flows, makes its own flux opposing coil 1's (Lenz), which changes coil 1's voltage/current → that's the reflected impedance of Concept 6. Open removes that complication so V2 = jωM·I1 exactly. Widget: switch toggle open/closed showing i2 path and opposing (orange) flux appear only when closed. Analogy given: open circuit = a broken loop, like a disconnected battery terminal.
  - Rocky answered the Concept 1 check: "a) 15 Ω b) 47.7 µH c) 300 mV, ωM doubles". All correct. Added: M is a property of the coils + core (geometry, turns, material), so it doesn't change with f; only X_M = ωM does. Asked if Concept 1 is fully understood before merging.
  - Rocky: "why do we need to divide by 2pi". Two ways of counting the same rotation: f = cycles per second (what the generator dial and scope show), ω = radians per second (what the math uses). One full cycle = one full turn = 2π rad, so ω = 2πf. The formula X_M = ωM needs ω because d/dt sin(ωt) = ω·cos(ωt): the rate that comes out of the derivative is in rad/s. So M = X_M/ω = X_M/(2πf). Forgetting 2π makes M 6.28× too big (300 µH instead of 47.7 µH). Widget: rotating phasor tracing a sine, counters for cycles vs radians.
  - Check (f = 1 kHz, X_M = 6.28 Ω): Rocky answered "a) 6283 rad/s b) 1 mH". Correct. Re-asked whether Concept 1 is fully understood.
  - Rocky: "Yes, move on". Merged into the wiki under Mutual Inductance as "Measuring M: the open-secondary test": driver/listener table, isolation + core note, open-vs-loaded table, X_M = |V2|/|I1| → M = X_M/(2πf) with the 50 kHz example, and a warning box (divide by 2πf not f; M independent of f).

## Concept 2: The dot convention — ✅ merged into wiki

### Explanation given
- Intro: the mutual voltage can come out + or − depending on which way each coil is wound; a schematic can't show winding, so dots encode it.
- What a dot means physically: the dotted terminals go positive at the same instant (they "move together"). Rule: current increasing into one coil's dot → the other coil's dot is + (and the first coil's own dot is + too, from its self voltage).
- Widget: physical core with coil 2's winding sense toggle (same / opposite), polarity signs at all four terminals updating with time, plus a matching schematic with dots. Flipping coil 2's winding moves its dot to the other end; the + still always appears at the dot.

### Check question
Both coils dotted at top. (a) i1 entering the top of coil 1 and increasing: which end of coil 2 is +? (b) Same, but coil 2's dot is at the bottom. (c) Back to both dots on top, i1 entering the top but decreasing: which end of coil 2 is +?
(Expected: (a) top; (b) bottom; (c) bottom — decreasing current flips the sign of di/dt, so the dot goes −.)
- Rocky answered: "a) top b) bottom c) bottom". All correct.

### Part 2: using dots in KVL / the coil equations
- Phasor form never says "increasing"; it uses the assumed current directions. Each coil's V is defined + where its own current enters (passive convention), so the self term is always +jωL·I. The mutual term's sign: compare the two currents — both enter their dots or both leave → +jωM; one enters, one leaves → −jωM.
- Why: if I2 enters its dot, the voltage it induces in coil 1 is + at coil 1's dot. If I1 also enters coil 1's dot, coil 1's + reference is at that dot too, so the mutual voltage adds (+). If I1 leaves its dot, coil 1's + reference is at the undotted end, so the induced voltage counts as −.
- Widget: schematic with buttons to move each dot and flip each current; shows enters/leaves for each coil, the sign verdict, and the two coil equations.

### Check question (part 2)
Coil 1: dot at top, I1 enters at the top. Coil 2: dot at bottom, I2 enters at the top.
(a) Write V1 and V2. (b) Flip I2 so it enters at the bottom: rewrite them.
(Expected: (a) I2 leaves its dot → different → V1 = jωL1·I1 − jωM·I2, V2 = −jωM·I1 + jωL2·I2. (b) both enter → V1 = jωL1·I1 + jωM·I2, V2 = jωM·I1 + jωL2·I2.)
- Rocky answered: "a) V1 = jwL1*I1 - jwM*I2, V2 = -jwM*I1 + jwL*I2 / b) V1 = jwL1*I1 + jwM*I2, V2 = jwM*I1 + jwL*I2". Signs all correct; only note: the self term in V2 is jωL2 (subscript dropped). Pointed out that the mutual sign is always the same in both equations (one comparison per pair of coils). Asked if Concept 2 is fully understood.
- Rocky: "Yes, move on". Merged into the wiki's Dot Convention section: "What a dot means physically" callout (dotted ends go + together; rewinding moves the dot; decreasing current flips both), step 5 in the how-to tip (same mutual sign in both equations), and a "Why the rule works" paragraph with the worked example.

## Concept 3: The open-circuit test (Lab 5 Part I) — ✅ merged into wiki

Source: Rocky's own Lab 5 pre-lab and post-lab PDFs in `wiki/content/ece/courses/ele-302/labs/Lab 5/` (read this session). His data at 50 kHz: φ = 71.4°, |Vi| = 431.5 mV, |Ip| = 6.45 mA, Z_i(NL) = 66.90∠71.4° Ω, Xp = 63.40 Ω, Rp = 1.34 Ω; |Vs| = 216.0 mV at 89.2°, XM = 33.49 Ω. Swapped: φ = 43.6°, |Vi| = 243.5 mV, |Is| = 8.325 mA, Xs = 20.17 Ω, Rs = 1.18 Ω, |Vp| = 281.0 mV at 89.1°, XM = 33.75 Ω.

### Part A: the circuit, and getting Rp and Lp from Z = Vi/Ip
- Circuit (Figure 1.0) walked through part by part: FG with its internal 50 Ω (inside the box, before the terminals, so not in Z); vi measured at the FG terminals (CH2); 20 Ω current-sampling resistor (CH1) because a scope only measures voltage: Ip = V20/20, and it gives the current's phase reference (trigger on CH1); primary = Rp in series with Lp; secondary open.
- Z_i(NL) = Vi/Ip = |Vi|/|Ip| ∠φ = 20 + Rp + jXp. Split with cos/sin: Re = |Z|cosφ = 20 + Rp, Im = |Z|sinφ = Xp. Then Lp = Xp/(2πf).
- With his data: 66.90cos71.4° = 21.34 → Rp = 1.34 Ω; 66.90sin71.4° = 63.40 Ω → Lp = 63.40/(2π·50k) ≈ 202 µH.
- Key insight (interactive phase slider): Rp is the small leftover after subtracting 20 Ω, so it's extremely sensitive to φ. φ = 70° → Rp ≈ 2.9 Ω; φ = 73° → Rp ≈ −0.4 Ω (impossible). Xp barely moves (62.9–64.0). This backs up his post-lab Q1 answer (Part I's XM avoids φ, Rp, Rs).
- Widget: animated scope traces (CH1 current via 20 Ω, CH2 vi leading by φ) + impedance triangle splitting Re into 20 Ω and Rp, with a φ slider and live Rp, Xp, Lp readouts.

### Check question (Part A)
In the swapped test (secondary driven, primary open): |Vi| = 243.5 mV, |Is| = 8.325 mA, φ = 43.6°, f = 50 kHz. Find |Z|, Rs, Xs and Ls.
(Expected: |Z| = 29.25 Ω; Re = 29.25cos43.6° = 21.18 → Rs = 1.18 Ω; Xs = 29.25sin43.6° = 20.17 Ω; Ls = 20.17/(2π·50k) ≈ 64.2 µH.)

- Rocky: "whats the point of this concept". Answer: every textbook problem *gives* L1, L2, M; in reality coils come unlabelled, and this is how you get those numbers from the only thing you can measure (scope voltages + phase). The numbers feed the equivalent circuit (Step 5), k and the turns ratio (post-lab Q2), and any KVL prediction. Exam relevance: polar→rectangular split of Z (Re = R, Im = X) and X → L via 2πf show up in every phasor question; the lab-procedure details (which channel, triggering) matter for the lab/report, less for the exam. Flowchart widget: unknown coils → scope readings → coil numbers → model → k / turns ratio / circuit predictions. Offered to skip the check and move to Concept 4.

- Rocky: "ok can you define each variable first before explaining how to calculate it". Gave a variable table (symbol, meaning, unit, measured/calculated, his value): f, ω, vi/Vi, ip/Ip, v20Ω, φ, Z, |Z|, Rp, Lp, Xp, vs/Vs, M, XM, and the swapped-test versions (Is, Rs, Ls, Xs, Vp). Lowercase = time signal, uppercase = phasor, |·| = peak size. Then re-stated the Part A method using only defined symbols, and re-posed the check.

- Rocky: "mutual inductance is the combined inductance of the primary and secondary right?" Misconception, corrected:
  - M is the *cross link*, not a total: how many volts appear in one coil per A/s of change in the *other* coil's current. L1 = coil 1 on itself, L2 = coil 2 on itself, M = each coil on the other (same M both ways).
  - With his data: Lp ≈ 202 µH, Ls ≈ 64 µH, M ≈ 107 µH. M is not Lp + Ls (266 µH); it can't exceed √(LpLs) ≈ 114 µH (k ≤ 1); his k = 107/114 = 0.94.
  - The "combined" inductance he's thinking of is the series connection (Concept 4): L_A = Lp + Ls + 2M (aiding), L_B = Lp + Ls − 2M (opposing). M appears inside it, but isn't it. His Part II: XA = 149.70 Ω → L_A ≈ 476 µH.
  - Widget: who-affects-whom diagram (blue self loops L1, L2; purple cross arrows M both ways).
  - Check: which of L1, L2, M sets (a) the voltage across coil 2 when only coil 1 carries changing current, (b) coil 1's own opposing voltage, (c) does M have to be bigger than L1 or L2? (Expected: M; L1; no, M ≤ √(L1L2), so it's at most the geometric mean.)
  - Rocky answered: "a) M b) L1 c) no, M ≤ √(L1L2)". All correct. Note: M can exceed the *smaller* coil's L (e.g. L1 = 100, L2 = 400 µH → M up to 200 µH > L1), but never √(L1L2). Swapped-test check left unanswered; asked whether Concept 3 is fully understood.
- Rocky: "so M is the inductance of one coil on another and theyre equal to each other?" Yes. Defined M21 (coil 1's current → voltage in coil 2) and M12 (coil 2's current → voltage in coil 1); M12 = M21 = M always.
  - Why 1 (flux picture): with full coupling M = N1·N2/ℛ — same core path ℛ both ways, and N1·N2 = N2·N1. (Driving coil 2 makes fewer ampere-turns per amp, but coil 1 picks up with more turns — the two effects cancel exactly.)
  - Why 2 (energy, wiki): switch the currents on in either order; the final stored energy can't depend on the order, so M12 = M21.
  - Proof from his own lab: XM with coil 1 driving = 33.49 Ω, coil 2 driving = 33.75 Ω, series test = 33.34 Ω — all within ~1%. Bar widget.
  - Caveat: equal M does not mean equal voltages — V2 = jωM·I1 vs V1 = jωM·I2; with different drive currents (6.45 vs 8.325 mA) he got 216 vs 281 mV.
  - Rocky: "can we go over the earlier check question for this concept". Worked the swapped-test check step by step (variables first): |Z| = 243.5/8.325 = 29.25 Ω; 29.25cos43.6° = 21.18 → Rs = 1.18 Ω; Xs = 29.25sin43.6° = 20.17 Ω; Ls = 20.17/314159 ≈ 64.2 µH — matches his Table 3.0. Static impedance-triangle widget. Gave a fresh practice: |Vi| = 300 mV, |I| = 10 mA, φ = 45°, f = 50 kHz (expected |Z| = 30 Ω, R = 1.21 Ω, X = 21.21 Ω, L ≈ 67.5 µH).
  - Rocky: "Z and X are different?" Yes. Z = total opposition (impedance) = R + jX, a complex number with a size |Z| and angle φ. R = resistance part (wire + resistors; turns energy to heat; same at every f; V and I in phase). X = reactance part (from the inductance; stores and returns energy; X = ωL grows with f; shifts V 90° ahead of I). Triangle: R horizontal, X vertical, Z diagonal, |Z| = √(R² + X²), φ = atan(X/R). Lab check: √(21.34² + 63.40²) = 66.90 = |Z| ✓. Only when R ≈ 0 does |Z| ≈ X. Interactive triangle with f and R sliders (L = 202 µH). Re-posed the 300 mV / 10 mA / 45° practice.
  - Rocky's practice answer: "|Z| = 30V, R=15.76ohms, X=15.76ohms, L=2.51H". Diagnosed four slips: (1) unit: |Z| is 30 Ω, not V (V ÷ A = Ω); (2) calculator in radians: 30·cos(45 rad) = 15.76 — in degrees cos45° = 0.707 → 21.21; (3) forgot to subtract the 20 Ω: R = 21.21 − 20 = 1.21 Ω; (4) L divided by 2π only, not 2πf: 15.76/2π = 2.51; correct L = 21.21/(2π·50 000) ≈ 67.5 µH. Sanity checks given: a lab coil in H is absurd (µH–mH range); at 45° R_total and X must be equal; R must be small (a few Ω). Gave a retry: |Vi| = 200 mV, |I| = 5 mA, φ = 55°, f = 50 kHz (expected |Z| = 40 Ω, R = 40cos55° − 20 = 22.94 − 20 = 2.94 Ω, X = 40sin55° = 32.77 Ω, L = 32.77/314159 ≈ 104 µH).
  - Rocky's retry: "|Z| = 40Ω, R = 2.94Ω, X = 32.77Ω, L = 104µH". All correct, units right, all four slips fixed. Asked again whether Concept 3 is fully understood.

- Rocky: "Yes, move on" (Concept 3 understood). Merged into the wiki as "Finding each coil's R and L (Lab 5 Part I)" under Mutual Inductance: setup explanation, variable table incl. Z vs R vs X, triangle + |Z| = √(R² + X²), formulas with both lab data sets, "Rp is fragile" warning, M12 = M21 with the three XM values. Four new Common-mistakes bullets (M ≠ combined, radians, forgetting 20 Ω, 2π vs 2πf).

## Concept 4: Series-aiding vs series-opposing — ✅ merged into wiki

### Explanation given
- Variables first: L_A (total inductance, series-aiding: current enters both dots), L_B (series-opposing: enters one dot, leaves the other), X_A = ωL_A, X_B = ωL_B, i (the one current through both coils).
- Same current through both coils → each coil has self + mutual voltage. Aiding: v1 = Lp·di/dt + M·di/dt, v2 = Ls·di/dt + M·di/dt → total (Lp + Ls + 2M)·di/dt. Opposing: the mutual terms flip → Lp + Ls − 2M.
- Why 2M: two mutual terms, one in each coil (coil 1 on coil 2 AND coil 2 on coil 1).
- L_A − L_B = 4M → M = (L_A − L_B)/4. Lp and Ls cancel, so no need to know them.
- His data: X_A = 149.70 Ω → L_A ≈ 476.5 µH; X_B = 16.35 Ω → L_B ≈ 52.0 µH; X_M = (149.70 − 16.35)/4 = 33.34 Ω → M ≈ 106 µH. Prediction from Part I numbers: 202 + 64 ± 214 → 480 / 52 µH ✓.
- Widget: two coils in series on a core with an aiding/opposing toggle (swaps coil 2's connections), coil 1 and coil 2 fluxes animated same/opposite direction, and a stacked bar Lp + Ls ± M ± M with the total marked.

### Check question
Two coupled coils in series. At f = 10 kHz you measure X_A = 100 Ω (aiding) and X_B = 20 Ω (opposing).
(a) Find L_A and L_B. (b) Find M. (c) If L1 = 800 µH, what is L2?
(Expected: (a) L_A = 100/62 832 ≈ 1.59 mH, L_B ≈ 0.318 mH; (b) M = (1.59 − 0.318)/4 ≈ 0.318 mH (or X_M = 80/4 = 20 Ω → 20/62 832 ≈ 318 µH); (c) L1 + L2 = L_A − 2M = 1.59 − 0.637 = 0.955 mH → L2 ≈ 155 µH.)
- Rocky: "how do i find L_A and L_B". Same step as Concept 3 (X → L): L = X/ω with ω = 2πf. Defined X_A, X_B, ω, L_A, L_B again; computed ω = 2π·10 000 = 62 832 rad/s and worked L_A = 100/62 832 ≈ 1.59 mH as the example; left L_B, M and L2 for him (hints: same division for L_B; M = (L_A − L_B)/4; L_A = L1 + L2 + 2M → solve for L2). Units tip: Ω ÷ (rad/s) = H.
- Rocky answered: "L_B = 0.318 mH, M = 0.318 mH, L2 = 155 µH". All correct. Noted L_B = M here is a coincidence of the numbers (X_B = 20 Ω and X_M = 80/4 = 20 Ω), not a rule. Sanity check: L1 + L2 − 2M = 800 + 155 − 637 = 318 µH = L_B ✓. Asked if Concept 4 is fully understood.
- Rocky: "so L is the inductance which is noted in F?" Corrected: inductance (L, and M) is in henries (H); farads (F) are for capacitance (C). Meaning of 1 H: 1 V induced per 1 A/s of current change (v = L·di/dt). Units table: L, M → H; C → F; R, X, Z → Ω; φ (flux) → Wb; f → Hz; ω → rad/s. Prefixes: mH = 10⁻³, µH = 10⁻⁶. Quick check: units of (a) 1/(ωC), (b) ωM, (c) the 0.318 from the last answer.
  - Rocky answered: "a) Ω b) Ω c) mH". All correct. Asked again whether Concept 4 is fully understood.
- Rocky: "Yes, move on". Merged into the wiki's Series coils subsection: per-coil voltage table (where 2M comes from), flux add/cancel sentence, M = (L_A − L_B)/4 derivation with his Part II data and the Part I prediction, and a "Check with the other formula" tip with the 10 kHz example. Common mistakes: inductance in H, not F.

## Concept 5: Coupling coefficient k and turns ratio — ✅ merged into wiki

### Explanation given
- Variables first: k (fraction-like measure of how much flux is shared, 0 to 1), M, L1, L2, N1, N2, n = N2/N1 (turns ratio).
- k = M/√(L1L2). √(L1L2) is the biggest M the coils could ever have (all flux shared); k says what fraction of that maximum you actually got. Reactance version k = X_M/√(X1X2): ω cancels top and bottom.
- Turns ratio from inductances: L = N²/ℛ (Concept 0), so L2/L1 = N2²/N1² when both coils share the same core path → N2/N1 = √(L2/L1) = √(X2/X1). Exact for a shared core path; the post-lab says "k ≈ 1" because with heavy leakage each coil's own path differs and the relation is only approximate.
- His data: k = 33.62/√(63.40·20.17) = 0.940 (tightly coupled); n = √(20.17/63.40) = 0.564 → Np:Ns ≈ 1.77:1.
- Widget: core with N1, N2 turn sliders and a k slider; shared flux thickness ∝ k, leakage loops ∝ (1 − k); live L1, L2, M, k, √(L2/L1) vs N2/N1.

### Check question
L1 = 400 µH, L2 = 100 µH, M = 180 µH. (a) Find k. Loosely or tightly coupled? (b) Assuming the coils share one core, find N1 : N2. (c) What's the largest M these coils could have?
(Expected: (a) √(400·100) = 200 µH → k = 0.9, tightly coupled; (b) √(400/100) = 2 → N1 : N2 = 2 : 1; (c) 200 µH.)
- Rocky answered: "a) k = 0.9, tightly coupled b) 2:1 c) 200 µH". All correct. Pointed out L ratio 4:1 → turns ratio 2:1 (square root, because L ∝ N²). Asked if Concept 5 is fully understood.
- Rocky: "Yes, move on". Merged into the wiki's coupling-coefficient subsection: √(L1L2) = biggest possible M, reactance form k = X_M/√(X1X2) with Lab 5 k = 0.940, turns ratio √(L2/L1) with the 4:1 → 2:1 note, Lab 5 1.77:1, and why it needs k ≈ 1.

## Concept 6: Reflected impedance — ✅ merged into wiki

### Explanation given
- Intro: close the switch from Concept 1 (load R_L on the secondary). i2 now flows, makes opposing flux, and the primary "feels" the secondary loop as an extra impedance Z_R in series with itself.
- Variables first: Z1 (everything else in the primary loop), Z22 = Rs + jωLs + Z_L (the whole secondary loop), Z_R (reflected impedance), Z_in = V/I1 (what the source sees), ω²M² = X_M².
- Derivation: Loop 2: ±jωM·I1 + Z22·I2 = 0 → I2 = ∓jωM·I1/Z22. Loop 1: V = (Z1 + jωL1)I1 ± jωM·I2 → substitute: the two ± multiply to + and j·j = −1 → V = (Z1 + jωL1 + ω²M²/Z22)·I1. So Z_R = ω²M²/Z22. Dots don't matter (M²).
- Extremes: open (R_L → ∞) → Z22 → ∞ → Z_R = 0 (Concept 1 case). Short (R_L = 0) → Z_R = ω²M²/(Rs + jXs): mostly −j, i.e. it cancels much of the primary's own inductance (opposing flux).
- With his coils at 50 kHz: X_M = 33.62 → ω²M² = 1130 Ω²; Xs = 20.17, Rs = 1.18. Short: Z_R ≈ 3.3 − j55.9 Ω → primary's effective X drops from 63.4 to ~7.5 Ω.
- Widget: real circuit vs "what the primary sees" schematic, R_L slider (log) with short/open buttons, Z_R locus (a semicircle) in the complex plane with the current point, readouts Z22, Z_R, Z_in, |I2|/|I1|.

### Check question
X_M = 10 Ω, secondary loop Z22 = 12 + j16 Ω (that's Rs + jXs + R_L together). (a) Find Z_R. (b) The primary alone is Z1 + jX1 = −j12 + j20 = j8 Ω. Find Z_in. (c) Open the secondary: what is Z_in now?
(Expected: (a) 100/(12 + j16) = 100(12 − j16)/400 = 3 − j4 Ω; (b) Z_in = j8 + 3 − j4 = 3 + j4 Ω (= wiki Example 13.2); (c) Z_R = 0 → Z_in = j8 Ω.)
- Rocky: "where do the equations in the derivation come from". They're KVL (mesh analysis) around each loop, with each coil's voltage written as self + mutual (Concept 2). Drew a concrete two-mesh circuit: both dots at the top, clockwise I1 and I2. I1 enters coil 1's dot (top); clockwise I2 goes *up* through coil 2 (it's on the left side of loop 2), entering at the bottom → leaves coil 2's dot → different → mutual terms are −. Term-by-term tables:
  - Loop 1: Z1·I1 + (jωL1·I1 − jωM·I2) = V.
  - Loop 2 (no source, sums to 0): coil 2 walked upward: jωL2·I2 − jωM·I1; plus (Rs + Z_L)·I2 → −jωM·I1 + Z22·I2 = 0.
  - Solve loop 2: I2 = jωM·I1/Z22. Substitute: V = (Z1 + jωL1)I1 − jωM·(jωM/Z22)I1; −j·j = +1 → +ω²M²/Z22.
  - Other dot placement → mutual terms +, I2 flips sign, but −jωM·(−jωM) still gives +ω²M²: same Z_R. That's what the ± / ∓ in the general version mean.
- Rocky: "how do i solve a without given a frequency". The frequency is already inside the reactances: X_M = ωM = 10 Ω, so ω²M² = (ωM)² = X_M² = 100 Ω²; the j16 in Z22 is already ωL2. You only need ω separately when you're given L or M in henries. Set up Z_R = 100/(12 + j16) and walked through dividing by a complex number with the conjugate (12 − j16): bottom becomes 12² + 16² = 400. Left the arithmetic to him.
- Rocky answered (a): "3-j4". Correct (Ω). Noted the −j4: the secondary loop is inductive, but it reflects as *capacitive-looking* (negative reactance) — it cancels some of the primary's inductance, matching the opposing-flux picture. Prompted for (b) and (c).
- Rocky answered: "b) 3+j4 Ω c) j8 Ω". Both correct. Pointed out these are the numbers of wiki Example 13.2 (Z_in = 3 + j4 = 5∠53.13°), so he's effectively solved that example's hardest step. Asked if Concept 6 is fully understood; mentioned the chapter topics not in the lab-based plan (energy, T-equivalent, ideal transformer) as possible next steps.
- Rocky: "Yes, move on". Merged into the wiki's Linear Transformers section: KVL term tables for both loops, ± cancellation, "No frequency needed if X_M is given" tip with conjugate division, and "What Z_R does" (negative reactance, open/short with Lab 5 numbers, semicircle). Extended the concept plan with 7 energy, 8 T-equivalent, 9 ideal transformer, following the wiki's order.

## Concept 7: Energy stored in coupled coils — ✅ merged into wiki

### Explanation given
- Intro: a coil stores energy in its field (½Li²); two coupled coils share field, so there's an extra cross term. Also explains why k can't exceed 1.
- Variables first: w (total stored energy, J), i1, i2 (instantaneous currents at one moment, A, can be negative), L1, L2, M (H).
- Build one current at a time (wiki): raise i1 with i2 = 0 → ½L1i1². Hold i1, raise i2 → ½L2i2² plus extra work M·i1·i2 because the changing i2 induces M·di2/dt in coil 1 and the source holding i1 must push against it. Total w = ½L1i1² + ½L2i2² ± M·i1·i2; sign: same enter/leave comparison as KVL.
- Instantaneous currents, not phasors (energy at an instant).
- Why M ≤ √(L1L2): stored energy can't be negative. With the − sign, pick the worst-case ratio of currents; the total stays ≥ 0 only if M ≤ √(L1L2), i.e. k ≤ 1.
- Widget: L1 = 5 H, L2 = 4 H (Example 13.2 coils); sliders for i1, i2 (−5..5 A), M (0..6 H); aiding/opposing toggle; stacked bar of the three terms and total; flags total < 0 as impossible when M > √20 ≈ 4.47 H.

### Check question
L1 = 5 H, L2 = 4 H, M = 2.5 H, at one instant i1 = 4 A and i2 = 3 A.
(a) Both currents enter their dots: find w. (b) i1 enters its dot, i2 leaves its dot: find w. (c) What's the largest M these coils could have?
(Expected: (a) 40 + 18 + 30 = 88 J; (b) 40 + 18 − 30 = 28 J; (c) √20 ≈ 4.47 H.)
- Rocky: "how many more concepts are there". Answer: 7 of 10 done counting from Concept 0 (0–6 ✅), on 7 now; 2 after it (8 T-equivalent, 9 ideal transformer). Then the chapter is covered.
- Rocky answered: "a) 88 J b) 28 J c) 4.47 H". All correct. Reminded: with phasor problems (wiki Examples 13.2–13.4), convert to instantaneous values at the given t first, calculator in the right mode. Asked if Concept 7 is fully understood.
- Rocky: "Yes, move on". Merged into the wiki's Energy section: the 88 J / 28 J / 4.47 H worked example and a "What 'M too big' would mean" callout (M = 6 H, i1 = i2 = 4.5 A → −30.4 J).

## Concept 8: The T-equivalent — ✅ merged into wiki

### Explanation given
- Intro: when two coupled coils share a common terminal (bottoms joined), you can replace them with three ordinary, uncoupled inductors in a T. No dots, no mutual terms → ordinary mesh/nodal analysis.
- Variables first: La (left arm), Lb (right arm), Lc (middle leg to the common line); I1, I2 entering the top terminals; V1, V2 port voltages.
- Why it works: Lc carries I1 + I2, so its voltage jωLc(I1 + I2) shows up in *both* ports — exactly what M does (a current in one port making voltage in the other). Match: V1 = jω(La + Lc)I1 + jωLc·I2 must equal jωL1·I1 + jωM·I2 → Lc = M, La = L1 − M; same for port 2 → Lb = L2 − M.
- Opposite-end dots: replace M with −M → Lc = −M, La = L1 + M, Lb = L2 + M. Negative inductance is fine on paper: just a reactance −jωM.
- Requirement: the two coils must share a terminal; otherwise no T.
- Widget: coupled coils vs T side by side, L1/L2/M sliders, same/opposite dot toggle, live La/Lb/Lc and the port-1 equation for both circuits shown matching; middle leg highlighted with I1 + I2.

### Check question
L1 = 6 H, L2 = 10 H, M = 4 H, bottoms joined.
(a) Dots on the same end: find La, Lb, Lc. (b) Dots on opposite ends: find them. (c) In (b), Lc is negative. Why is that allowed?
(Expected: (a) La = 2 H, Lb = 6 H, Lc = 4 H; (b) La = 10 H, Lb = 14 H, Lc = −4 H; (c) it's a model, not a real part: −4 H at ω is just a reactance −j4ω, and only the totals seen at the ports must match the real coils.)
- Rocky answered: "a)La=2H, Lb=6H, Lc=4H / b)10H, 14H, -4H / c)opposite direction". (a), (b) correct. (c) partly: right that it comes from the opposite dot direction flipping M's sign, but not why it's *allowed*. Completed it: the T is a math model, not parts you'd buy; only what each port sees has to match. What each port sees is still positive (La + Lc = 10 − 4 = 6 H = L1; Lb + Lc = 14 − 4 = 10 H = L2). −4 H just means a reactance of −j4ω Ω in the middle leg. Follow-up check: in (b) at ω = 2 rad/s, what impedance is the middle leg, and what does port 1 see in total with port 2 open?
  - (Expected: −j8 Ω; port 2 open → I2 = 0 → port 1 sees La + Lc = 6 H → j12 Ω.)
  - Rocky: "how do i solve aa" (part a). Any inductor's impedance is Z = jωL; plug in the negative value as-is: Z_c = j(2)(−4) = −j8 Ω. Same rule as every inductor; the minus just comes along. Hint for (b): with port 2 open, no current in Lb, so port 1's current goes through La then Lc in series → add their impedances (or add La + Lc first, then × jω).
  - Rocky answered (b): "j12 Ω". Correct: j20 + (−j8) = j12 Ω = jω·L1, i.e. exactly what the real coil 1 shows with coil 2 open. Asked if Concept 8 is fully understood.
- Rocky: "Yes, move on". Merged into the wiki's T-equivalent section: "Why the T works" paragraph + match table, the 6/10/4 H example (both dot cases), and a "Why a negative Lc is allowed" note with the j12 Ω check.

## Concept 9: The ideal transformer — ✅ merged into wiki

Taught in parts: A = what "ideal" means + voltage/current ratios + power; B = signs from the dots; C = impedance transfer + the two wiki examples.

### Part A: ratios and power
- Intro: push the linear transformer to the limit — k = 1, L → ∞, no losses. L1, L2, M drop out; only the turns ratio is left. Real iron-core power transformers come close.
- Variables first: N1, N2, n = N2/N1 (turns ratio), V1, V2, I1, I2 (magnitudes for now), R_L / Z_L, step-up (n > 1) vs step-down (n < 1).
- Voltage: both coils see the same dφ/dt (k = 1), and each turn gets dφ/dt volts → V/N is the same for both coils → V2/V1 = N2/N1 = n.
- Current: from power conservation (nothing stored, nothing lost) V1·I1 = V2·I2 → I2/I1 = N1/N2 = 1/n. Equivalent: ampere-turns balance N1·I1 = N2·I2 (zero reluctance).
- "Voltage goes up by n, current goes down by n; power the same."
- Widget: core with N1/N2 turn sliders and an R_L slider; V1 = 10 V; animated flux; live v1/v2 and i1/i2 traces; cards for n, V2, I2, I1, P1, P2 (always equal).

### Check question (Part A)
N1 : N2 = 1 : 4, V1 = 120 V, load R_L = 960 Ω on the secondary.
(a) Find n and V2. (b) Find I2. (c) Find I1. (d) Check power in = power out.
(Expected: (a) n = 4, V2 = 480 V; (b) I2 = 480/960 = 0.5 A; (c) I1 = n·I2 = 2 A; (d) 120 × 2 = 240 W = 480 × 0.5 ✓.)

Rocky's answer: "4, 480V, 0.5A, 2A," — (a)–(c) correct; (d) left blank. Gave him the power check: P1 = 120 × 2 = 240 W, P2 = 480 × 0.5 = 240 W ✓. Noted the extra check I2²R_L = 0.25 × 960 = 240 W, and that from the source the load looks like 120 V / 2 A = 60 Ω (= 960/16), a preview of Part C.
Rocky: "Yes, move on" → Part B.

### Part B: signs from the dots
- Intro: (13.12)/(13.13) are magnitudes. On a real diagram the + marks and current arrows are reference choices, so V2 and I2 can come out negative. The dots decide the sign.
- Variables: dotted end, the "+" reference mark on each coil, the current arrow direction (enters or leaves the dot).
- Voltage rule: V1 and V2 both + at their dots (or both + at undotted ends) → V2/V1 = +n; otherwise −n. Same idea as Concept 2: dotted ends go positive together.
- Current rule (opposite): one current enters its dot and the other leaves its dot → I2/I1 = +1/n; both enter or both leave → −1/n. Physically, current into the primary's dot pushes current out of the secondary's dot.
- Tip: to decide enter/leave for I2, follow the arrow into the coil terminal: an arrow leaving the top terminal means current flows bottom→top inside the coil, so it enters at the bottom.
- A minus sign is not a different physical circuit: it means the real wave is 180° from the way you drew the reference.
- Widget: primary fixed (dot top, + top, I1 into dot), toggles for secondary dot (top/bottom), V2 "+" mark (top/bottom), I2 arrow (out of top / into top); shows which rule fires and V2, I2 values for V1 = 10 V, n = 2, R_L = 20 Ω.

### Check question (Part B)
N1 : N2 = 1 : 3, V1 = 50∠0° V (+ at primary dot), I1 = 6∠0° A entering the primary dot. Secondary dot at the BOTTOM. V2 marked + at the TOP. I2 drawn LEAVING the top terminal of the secondary.
(a) Sign rule and V2. (b) Does I2 enter or leave the dot? Sign and I2. (c) Move the secondary dot to the top: new V2 and I2.
(Expected: (a) + at undotted end → −, V2 = −150 V; (b) leaving top = entering bottom = enters dot; both enter → −, I2 = −2 A; (c) V2 = +150 V, I2 = +2 A.)

Rocky's answer: "a) negative, -150V / b) enter, 2A / c) 150V, 2A". (a) ✓, (c) ✓. (b) enter/leave correct, but the value missed the sign: I1 and I2 both enter → current rule gives −, so I2 = −2 A (2∠180°). Explained: decide enter/leave, THEN apply the current rule; the current rule is the opposite of the voltage rule, so "both enter" is the minus case (like "different ends" for voltage). In (c) the arrow out of the top with the dot on top = leaves → one in, one out → + → +2 A, which is why it flipped back to positive.
Rocky: "Yes, move on" → Part C.

### Part C: impedance transfer
- Intro: put a load Z_L on the secondary; what does the source see? Z_in = V1/I1 = (V2/n)/(n·I2) = Z_L/n². Same job as Z_R in Concept 6, but with only the turns ratio.
- Step-up (n > 1) makes the load look smaller; step-down (n < 1) makes it look bigger.
- Signs don't matter for Z_in: if a dot flips, V2 and I2 both flip, and the two minus signs cancel in V2/I2.
- Why it's useful: impedance matching. Max power when the reflected load equals the source resistance: Z_L/n² = R_s → n = √(R_L/R_s). Example: 800 Ω amplifier, 8 Ω speaker → n = 0.1 (10:1 step-down) makes the speaker look like 800 Ω.
- Method for a circuit: (1) reflect the secondary load into the primary, (2) solve the primary as a simple series circuit for I1, (3) get I2 from the current rule with the dot sign, (4) check power. If a resistor is shared by both sides (Example 13.7), you can't reflect: keep V1, V2 as unknowns with the two transformer equations + KVL.
- Widget: V_s = 10 V rms, R_s = 800 Ω, R_L slider, n slider; shows Z_in, I1, P_load, and a P-vs-n curve peaking at n = √(R_L/R_s).

### Check question (Part C)
V_s = 60∠0° V, in series with R1 = 4 Ω and a capacitor of −j6 Ω, driving the primary. N1 : N2 = 1 : 3. R2 = 36 Ω across the secondary. I1 enters the primary dot; I2 is drawn entering the secondary dot.
(a) Reflected R2 and Z_in. (b) I1. (c) I2 (sign from dots). (d) Power check: S from the source vs power in R1 and R2.
(Expected: (a) 36/9 = 4 Ω, Z_in = 8 − j6 Ω; (b) I1 = 60/(8 − j6) = 4.8 + j3.6 = 6∠36.87° A; (c) both enter → −, I2 = −(1/3)I1 = −1.6 − j1.2 A (|I2| = 2 A); (d) S = 60(4.8 − j3.6) = 288 − j216 VA; R1: 36 × 4 = 144 W, R2: 4 × 36 = 144 W, total 288 W ✓.)

Rocky's answer: "a) 4Ω, 8-j6 b) 6∠36.87° A c) -2 A d) 288 W". (a) ✓ (b) ✓ (d) ✓ real power (full S = 288 − j216 VA; R1 144 W + R2 144 W). (c) sign right, but dropped the angle: I2 = −(1/3)·6∠36.87° = −2∠36.87° = −1.6 − j1.2 A (= 2∠−143.13°), not −2 A. Explained: the current rule scales a phasor, so I2 keeps I1's angle (then the minus adds 180°). Only for a purely real I1 would −2 A be the whole answer. Also: the −j216 VAR is all the capacitor's: |I1|²(−6) = 36 × −6 = −216 ✓.

Rocky: "Yes, merge it" → 🟢 understood → ✅ merged. Added to the wiki's Ideal Transformers section: the ×n / ÷n / ×1 scaling table + step-up/step-down, the 1:4 / 120 V / 960 Ω quick example (with the 60 Ω preview), a "Deciding enters or leaves for I2" tip, a "What a minus sign means" note with the 1:3 dot example, the step-up/down impedance table, an impedance-matching example (n = √(R_L/R_s), 800 Ω amp → 8 Ω speaker), a 4-step method tip (incl. I2 keeps I1's angle), and a common mistake about dropping I2's angle.

All Ch 13 concepts (0–9) merged.

---

## Review session (2026-12-08)

- Rocky: "can you remind me of the relationship of magnetically couples inductors". Gave a one-page recap: self + mutual terms (time and phasor), M = k√(L1L2) with the k table, the dot-rule sign table, and a consequences table (series ±2M, energy, Z_R, T-equivalent, ideal transformer ratios).
- Rocky sent a circuit fragment (cropped; only the coupled pair visible): left coil j6 Ω with dot at the TOP, right coil j4 Ω with dot at the BOTTOM, coupling j1 Ω. A resistor feeds the left coil from the left; a wire leaves the right coil to the right. Rest of circuit not shown.
  - Read off: ωL1 = 6 Ω, ωL2 = 4 Ω, ωM = 1 Ω (all reactances, so no ω needed). Dots on opposite ends.
  - Assuming clockwise mesh currents: I1 flows down through the left coil (right side of mesh 1) → enters the top = its dot. I2 flows up through the right coil (left side of mesh 2) → enters the bottom = its dot. Both enter → mutual terms +j1.
  - Loop 1: (Z_left + j6)I1 + j1·I2 = V. Loop 2: j1·I1 + (j4 + Z_right)I2 = 0.
  - If I2 is drawn the other way, both mutual terms become −j1. Sign is the same in both equations.
  - Extras: k = 1/√(6·4) = 0.204 (loose); Z_R = 1/(j4 + Z_right) since X_M² = 1; T-equivalent with opposite-end dots: Lc → −j1, La → j7, Lb → j5.
  - Check question: if I2 were drawn counter-clockwise, write loop 2. (Expected: −j1·I1 + (j4 + Z_right)I2 = 0, and loop 1's mutual term also −j1·I2.)
- Rocky: "can you show me how to find Vo this is question 13.7 in the textbook". Then shared the textbook PDF; copied to `wiki/content/private/textbooks/` (gitignored + Quartz-ignored, since the repo is public). Prob 13.7 = PDF page 620 (book p. 597), Fig. 13.76.
  - Circuit: 24∠0° V, 2 Ω, coil j6 (dot top) | j1 coupling | coil j4 (dot bottom), then 1 Ω, −j1 Ω, and Vo across a 1 Ω load (+ at top).
  - Clockwise I1, I2: both enter their dots → +j1.
  - Loop 1: (2 + j6)I1 + j1·I2 = 24. Loop 2: j1·I1 + (j4 + 1 − j1 + 1)I2 = 0 → j·I1 + (2 + j3)I2 = 0.
  - Z_R = 1/(2 + j3) = (2 − j3)/13; Z_in = (28 + j75)/13 = 2.154 + j5.769 Ω.
  - I1 = 312/(28 + j75) = 1.363 − j3.651 A = 3.897∠−69.53° A.
  - I2 = −j·I1/(2 + j3) = (−432 + j312)/493 = −0.876 + j0.633 A.
  - Vo = 1 Ω × I2 (I2 flows down through the load, into its + end) = 1.081∠144.16° V.
  - Power check: P_source = 24 × 1.363 = 32.71 W; resistors 2|I1|² + 2|I2|² = 30.38 + 2.34 = 32.71 W ✓.
  - Rocky: "what did you do in step 4". Step 4 = eliminate I2: put I2 = −j·I1/(2 + j3) from loop 2 into loop 1 → j1·I2 becomes (−j·j)·I1/(2 + j3) = +1·I1/(2 + j3). So loop 1 = (2 + j6 + 1/(2 + j3))·I1 = 24. The extra term is Z_R (Concept 6 shortcut ω²M²/Z22 = X_M²/Z22 = 1²/(2 + j3)). Divided by the conjugate: (2 − j3)/(4 + 9) = 0.154 − j0.231. Meaning: the source "sees" the whole right loop as an extra 0.154 − j0.231 Ω in series with its own 2 + j6. Its −j part: the secondary's opposing flux cancels a bit of the primary's inductance.
  - Rocky: "why can ti just divide 23 by Zin to get I1" (meant 24). Because after substituting, loop 1 is literally Z_in·I1 = 24 — one equation, one unknown, so I1 = 24/Z_in. Same as Ohm's law V = I·Z: the source only sees its two terminals, and everything past them (2 Ω, coil, and the whole coupled right loop) acts like one impedance Z_in = V/I1. I2 isn't lost: it's folded into Z_R, and you get it back afterwards from loop 2. Only valid because loop 2 has no source (it sums to 0); with a source in loop 2 you'd have to solve both equations together.
  - Rocky: "do i look at phase angles for this chapter". Yes: every V and I is a phasor (size + angle); the angle comes along automatically if you do the complex arithmetic. Where it matters: (1) final answers in polar form (Vo = 1.081∠144.16°, not 1.081 V); (2) energy questions: convert to cos(ωt + θ) at the given t; (3) ideal transformer: I2 keeps I1's angle, a dot minus adds 180°; (4) dot sign = a 180° flip of the mutual voltage; (5) jωM: mutual voltage is 90° ahead of the other coil's current; (6) Lab 5: the scope phase φ splits Z into R and X. Tips: calculator in degrees; check the quadrant (−0.876 + j0.633 is Q2 → 144.16°, not −35.84°).
  - Rocky: "do i use it in KVL and KCL". Yes: KVL/KCL hold for phasors, so you add complex numbers (angles included), never just magnitudes. Add in rectangular form (real + real, imag + imag); multiply/divide is easier in polar. Demo with 13.7 loop 2: coil 2 voltage = j1·I1 + j4·I2 = 1.119 − j2.141 (2.416∠−62.4°); the rest (2 − j1)·I2 = −1.119 + j2.142 (2.416∠117.6°). Complex sum = 0 ✓; magnitudes would give 4.83 ≠ 0 ✗. In KVL you don't need to write angles: keep the j's and they carry the phase. Mutual term is just one more complex voltage in the KVL sum.
  - Rocky: "2<0 is equivilent to just 2 right". Yes: 2∠0° = 2cos0° + j2sin0° = 2 + j0 = 2. That's why 24∠0° V was used as plain 24 in 13.7. Related: 2∠180° = −2, 2∠90° = j2, 2∠−90° = −j2. In time, 2∠0° is 2cos(ωt): the 0° source is the phase reference everything else is measured from.
- Rocky: "can you show me how to do 13.9". Fig. 13.78 (PDF p. 620, rendered at 300 dpi to read the dots).
  - Circuit: 8∠30° V, 2 Ω, coil j4 (dot BOTTOM) | j1 | coil j4 (dot BOTTOM), then 2 Ω on top (Vx: + left, − right), −j1 Ω cap to ground, 2∠0° A current source (arrow up) in parallel with the cap.
  - Step 1, deal with the current source: source-transform the 2 A ∥ −j1 into a −j2 V source (+ at top) in series with −j1 (V = I·Z = 2·(−j1)). Equivalent: mesh 3 = −2 A, cap current = I2 + 2.
  - Step 2, dots (clockwise I1, I2): I1 flows down through coil 1 → leaves at the bottom = leaves its dot. I2 flows up through coil 2 → enters at the bottom = enters its dot. Different → −j1.
  - Loop 1: (2 + j4)I1 − j1·I2 = 8∠30° = 6.928 + j4.
  - Loop 2: −j1·I1 + (j4 + 2 − j1)I2 − j2 = 0 → −j·I1 + (2 + j3)I2 = j2.
  - Loop 2 has a source now, so Z_in/reflection shortcut doesn't apply; solved by substitution: I1 = (8∠30° + j·I2)/(2 + j4) → (−7 + j14)I2 = −12 + j10.928 → I2 = 0.967 + j0.373 A.
  - Vx = 2·I2 = 1.935 + j0.747 = 2.074∠21.12° V. I1 = 1.649 − j0.814 A.
  - Checks: loop 2 residual ≈ 0 ✓; power: V source 8.167 W + current source 0.747 W = 8.914 W = 2|I1|² + 2|I2|² = 6.764 + 2.150 ✓.
  - Rocky: "why is it -j1 for loop 2 even though it enters the dot". Misconception: thought the sign is set by the current in the loop's own coil. Clarified: the mutual sign is a *comparison of both currents*, not one coil's current alone. I2 enters coil 2's dot, but the mutual term in loop 2 is caused by I1, and I1 leaves coil 1's dot → different → −. Physical version: I1 leaving its dot makes coil 2's dot the − end of the induced voltage; I2 enters at that dot, so coil 2's + reference is at the dot → induced voltage counts as −j1·I1. Same comparison gives −j1·I2 in loop 1 (one sign per pair). Table of the 4 combinations given.
  - Rocky: "why do i get I2=0.3167,-80.36". Diagnosed by solving all four sign combos of (mutual sign a, current-source term sign b) in (−7 + j14)I2 = b(−8 + j4) − a·jV: only a = −1 (mutual −j1, correct), b = −1 (loop 2 RHS = −j2, wrong) gives 0.3167∠−80.36°. So his dot sign was right; the current-source sign was flipped. Cause: the 2 A arrow points UP, but clockwise mesh 3 goes DOWN through that branch → I3 = −2 A (not +2). Cap current down = I2 − I3 = I2 + 2 → cap voltage −j1(I2 + 2) = −j1·I2 − j2 → moving −j2 across gives +j2. Same as source transform with + at the top. Tip: write I3 = −2 explicitly before KVL.
  - Rocky: "can i turn a curret ciurce parallel with a resistor to a voltage in series with a resistor". Yes: source transformation (Ch 4/10 tool). V = I·Z, same Z moved to series; + at the terminal the current arrow points toward. Reverse: I = V/Z, arrow toward +. Works for impedances (13.9: 2 A ∥ −j1 → −j2 V in series with −j1). Limits: Z must be directly in parallel (series for the reverse); a lone ideal source can't be transformed; the outside is unchanged, but the current inside Z isn't (it's not the original element's current anymore), so don't ask for quantities of the transformed Z itself; a dependent source is fine unless its controlling variable is inside the transformed part.
  - Rocky: "how do i convert cos to phasor". A·cos(ωt + θ) → A∠θ; keep ω aside (needed for jωL, 1/(jωC)). sin → cos first: sin(x) = cos(x − 90°). Negative amplitude: −A·cos(x) = A·cos(x ± 180°). Back: A∠θ → A·cos(ωt + θ). Examples: 10cos(4t + 30°) → 10∠30°; 5sin(100t) → 5∠−90°; −3cos(2t) → 3∠180°; Prob 13.8's 2cos(10t) → 2∠0°, ω = 10 → 10 H = j100, 5 H = j50, M = 5 H → j50. Tips: one ω per circuit (all sources same ω); peak vs rms: textbook problems default to rms (footnote p. 597), but a written cos(·) gives the peak.
- Rocky: "an you show me how to do 13.11". Fig. 13.80 (PDF p. 621, book p. 598), rendered at 400 dpi.
  - Circuit: i_s = 4cos(600t) A (arrow up) ∥ 200 Ω on the left; 800 mH along the top (dot at LEFT end); 1200 mH down the middle (dot at BOTTOM), i_x downward through it; M = 600 mH; then 12 µF and 150 Ω along the top to v_s = 110cos(600t + 30°) (+ at top) on the right.
  - Phasors, ω = 600: i_s → 4∠0°, v_s → 110∠30° = 95.26 + j55; 800 mH → j480, 1200 mH → j720, M → j360, 12 µF → −j138.89.
  - Source transform: 4 A ∥ 200 Ω → 800∠0° V (+ top) in series with 200 Ω.
  - Dots: in loop 1 the current through the 800 mH (I1, left→right) enters its dot; through the 1200 mH (I1 − I2, down) leaves its dot → −j360. Loop 2 walking up the 1200 mH: (I2 − I1) enters its dot, I1 enters the 800 mH dot → +j360·I1. Collected, both off-diagonals come out −j360 (symmetry check).
  - Loop 1: (200 + j480)I1 − j360·I2 = 800 (check: I1 alone sees series-opposing 480 + 720 − 2·360 = 480 ✓).
  - Loop 2: −j360·I1 + (150 + j581.11)I2 = −110∠30°.
  - Cramer: Δ = −119 333 + j188 222. I1 = 1.296 − j1.564, I2 = 0.859 − j0.584. i_x = I1 − I2 = 0.437 − j0.981 = 1.074∠−65.97° A → i_x(t) = 1.074cos(600t − 65.97°) A.
  - Checks: both KVL residuals ≈ 0; T-equivalent (common node = junction, both dots on the far ends → +M: j120, j360, Lc = j360) gives identical mesh equations.
  - Rocky: "can you create the visual slides showing how you set up the mesh equations". Built a 10-step Back/Next widget on the transformed circuit (highlighted elements + active mesh per step): phasors → source transform → mesh currents (shared branch I1 − I2) → loop 1 dot check → loop 1 term table → collect (+ series-opposing check) → loop 2 dot check (only one mutual term, since the 800 mH isn't in loop 2) → loop 2 term table → collect (+ symmetry check) → solve for i_x.
  - Rocky: "shouldnt vs oppose the current since it goes from positive to negative". Yes, and the equation already says so. Convention: sum of drops around the loop = 0. Walking + → − through a source is a drop → +vs on the left side (like a resistor's IR drop). Moving it to the right gives −110∠30°: that minus IS the opposition (v_s pushes counter-clockwise, against I2). Compare the 800 V source in loop 1: walked − → + = a rise → −800 on the left → +800 on the right (it pushes I1 along). Rule: right side = + if the source pushes the mesh current along (exit at +), − if it opposes (enter at +).
  - Rocky: "should it be negative on the left side though". Only if every drop is negative too. Two valid conventions: (A) drops +, rises − (used here): +150·I2 … + 110∠30° = 0; (B) rises +, drops −: −150·I2 … − 110∠30° = 0. B is A × (−1), same solution. What matters: the source's sign matches the resistors' signs when walking the same way through them (+ → − is a drop for both). Mixing (resistors +, v_s −) gives a wrong equation. Showed both versions reducing to −j360·I1 + (150 + j581.11)I2 = −110∠30°.
- Rocky: "in 13.13 what does it mean by impedance seen by the source". Fig. 13.82: 80∠0° V, 4 Ω, coil j5 (dot bottom) | j2 | coil j5 (dot top), 4 Ω, −j1 Ω, j2 Ω in the secondary loop.
  - Meaning: Z_in = V/I1 — replace everything connected to the source's two terminals with the one impedance that would draw the same current. The 80 V value doesn't matter (Z_in is a property of the circuit, not the source).
  - Method: Z_in = Z1 + jX1 + X_M²/Z22 (reflected impedance, same as 13.7 Step 4). Z1 = 4, jX1 = j5, X_M = 2, Z22 = j5 + 4 − j1 + j2 = 4 + j6. Dots don't matter (M²).
  - Z_R = 4/(4 + j6) = 0.308 − j0.462; Z_in = 4.308 + j4.538 Ω = 6.257∠46.49° Ω. Then I1 = 80/Z_in if needed.
- Rocky: "is ti the same for 13.33". Yes. Fig. 13.102 (PDF p. 624, book p. 601): no source drawn, just open terminals with a Z_in arrow (same meaning: what a source connected there would see). 10 Ω, j12 (dot top) | j15 | j40 (dot bottom), 20 Ω, −j5 Ω.
  - Z22 = j40 + 20 − j5 = 20 + j35; X_M² = 225; Z_R = 225(20 − j35)/1625 = 2.769 − j4.846.
  - Z_in = 10 + j12 + Z_R = 12.769 + j7.154 Ω = 14.64∠29.26° Ω. Dots irrelevant again.

## Review session (2026-12-09): linear vs ideal transformers — 🟡 in progress

### Rocky's question
"can you explain linear and ideal transformers"

### Explanation given
- Both are covered already (Concepts 6 and 9 ✅); this was a side-by-side review of how they relate.
- Linear: finite L1, L2, M, any k < 1. Method = two KVL equations, or Z_in = Z1 + jωL1 + ω²M²/(jωL2 + Z_L). Needs ω and the dots for I2's sign.
- Ideal: k = 1, L → ∞, no losses. Only n = N2/N1 survives. V2 = ±nV1, I2 = ±I1/n, Z_in = Z_L/n².
- New link: the ideal is literally the limit of the linear formula. With k = 1 (M² = L1L2), Z_in (no Z1) simplifies to jωL1·Z_L/(jωL2 + Z_L). Divide top and bottom by jωL2 and let L2 → ∞ with L1/L2 = 1/n² fixed → Z_L/n².
- Extra intuition: at k = 1 but finite L, that same expression = jωL1 in parallel with Z_L/n². So a real (tightly coupled) transformer = ideal transformer + a "magnetizing" inductance L1 across the primary. Making L1 huge makes that parallel branch disappear.
- When to use which: problem gives L1, L2, M (or ωL, ωM in Ω) → linear. Problem gives a turns ratio (N1 : N2, iron-core double line) → ideal.

### Check question
L1 = 2 mH, L2 = 8 mH, M = 2 mH, load Z_L = 10 Ω on the secondary.
(a) Find k. (b) Can you use the ideal model here? Why or why not? (c) A different transformer is ideal with N1 : N2 = 1 : 2 and the same 10 Ω load. What impedance does the source see?
(Expected: (a) k = 2/√16 = 0.5; (b) no: k = 0.5 is far from 1 (lots of leakage) and L is finite, so use the linear model / reflected impedance; (c) n = 2 → 10/4 = 2.5 Ω.)
- Rocky answered: "a) 0.5 b) no, k isn't 1 c) 2.5 Ω". All correct. Added to (b): k = 1 is only half the requirement; the L's also have to be huge compared with the load. Asked whether the linear-vs-ideal link is fully understood before merging.
