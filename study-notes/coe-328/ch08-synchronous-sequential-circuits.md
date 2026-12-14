# COE 328 Ch 8: Synchronous Sequential Circuits — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/coe-328/ch08-synchronous-sequential-circuits.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

## Concept 1: State diagrams (the sequence detector) — ✅ merged into wiki

Merged: the "1 moves forward, 0 resets" pattern. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A state machine is a sequential circuit described by a finite set of states. State = what it remembers. Detector: z = 1 after two or more consecutive 1s. A (nothing), B (one 1), C (two or more, z = 1). Moore: output depends only on the state. Shown with an interactive state diagram.

### Check question
Start in A. w at six edges = 1 0 1 1 1 0. Give the state and z after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** B 0, A 0, B 0, C 1, C 1, A 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 2: State table and state assignment — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- State table: one row per present state, columns for next state at w = 0 and w = 1, and z. State assignment: binary codes A = 00, B = 01, C = 10; 11 unused and marked don't care. y = present state, Y = next state. Shown with step-by-step slides.

### Check question
(a) How many flip-flops for a 6-state machine, and how many codes go unused? (b) With y2y1 = 01 and w = 1, what is Y2Y1 and which state is that?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 3, 2 unused b) 10, state C
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 3: Deriving the logic — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- With D flip-flops D = next state. K-map each of Y1, Y2, z from the assigned table, using 11 as don't care: Y1 = w y1' y2', Y2 = w y1 + w y2, z = y2. Shown with step-by-step slides ending in the circuit.

### Check question
Using those equations, start at y2y1 = 00 with w = 1, 1, 0. Give y2y1 and z after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 01 0, 10 1, 00 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 4: Mealy vs Moore — ✅ merged into wiki

Merged: past versus present, and why Moore needs to store both 1s. Rocky confirmed with "Yes, move on"; the check question has not been answered.

### Explanation given
- Moore: z depends on state only (drawn in the circle). Mealy: z depends on state and input (on the arrow, input/output), reacts in the same cycle, often fewer states. Mealy detector: A, B; z = w y. Shown side by side with an interactive widget.

### Check question
Both reset to A. w during cycles 1 to 5 = 1 1 0 1 1. Give Mealy z and Moore z in each cycle.

**Rocky's answer:** *(pending)*

### Rocky's question: "what does it mean by moore 3 states while mealy 2"
**Answer given:** it is the number of circles each diagram needs for the same job. Moore's z lives in the state, so it needs a separate C state for "z = 1". Mealy computes z from state plus input, so B with w = 1 already gives z = 1 and C is not needed. 3 states need 2 flip-flops, 2 states need 1.

### Rocky's question: "so moore z depends on what state its in while mealy z depends on what state its in plus what w got it into that state?"
**Answer given:** Moore part right. Mealy uses the w present right now (the one that will pick the next arrow), not the w that got it there; the earlier w is already summed up by the state.

### Rocky's question: "why does it need last 2 ws for moore instead of just the last w"
**Answer given:** the two comes from the detector's job (two 1s in a row), not from Moore itself. Both need two values: Moore takes both from stored history; Mealy takes one from history and one live from the input. Checking only the last w would fire after a single 1.

### Rocky's question: "can you create a slide for this"
**Answer given:** step-by-step slides with w = 0, 1, 1, 0 showing Moore storing both 1s before z rises, and Mealy using the stored first 1 plus the live second 1.

### Rocky's question: "so mealy sees whats going to happen while moore can only see what happened?"
**Answer given:** almost: Mealy sees what is happening now (plus what happened), not the future; Moore sees only what has already been clocked in.

## Concept 5: Serial adder — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- One full adder plus a flip-flop adds two numbers one bit per cycle, LSB first. State = carry (G = 0, H = 1). Mealy because s = a xor b xor y uses the current inputs. Y = ab + ay + by. Shown with step-by-step slides for 7 + 5.

### Check question
A = 0011, B = 0110. For each of 4 cycles give s and the carry stored, then the final sum.

**Rocky's answer:** *(pending)*

**Rocky's answer:** s: 1 0 0 1, c: 0 1 1 0
**Feedback:** all correct; sum read MSB first is 1001 = 9. Waiting for Rocky to confirm before marking understood.

## Concept 6a: Counter design with D flip-flops — ✅ merged into wiki

Merged: the XOR form of D0, D1, D2. Rocky confirmed with "Yes, move on".

### Explanation given
- 3-bit counter with enable w as a Moore machine: 8 states, code = count, so no output logic. D = next state. K-map results are the same as hold/toggle: D0 = y0 xor w, D1 = y1 xor w y0, D2 = y2 xor w y0 y1. Shown with an interactive table. J-K version comes next (6b).

### Check question
(a) State 101, w = 1: give D2 D1 D0. (b) State 111, w = 0: next state? (c) State 111, w = 1: next state?

**Rocky's answer:** *(pending)*

**Rocky's answer:** 110, 111, 000
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 6b: Counter design with J-K flip-flops — ✅ merged into wiki

Merged: the "read the J-K table backwards" framing. The rest was already on the page. Rocky confirmed "Yes, that's clear".

### Explanation given
- Excitation table: 0 to 0: J=0 K=d; 0 to 1: J=1 K=d; 1 to 0: J=d K=1; 1 to 1: J=d K=0. K-maps give J0=K0=w, J1=K1=w y0, J2=K2=w y0 y1, so each acts as a T flip-flop. Shown with step-by-step slides.

### Check question
(a) J and K needed for 0 to 1, and for 1 to 1? (b) State 011 with w = 1: J2, J1, J0 and next state?

**Rocky's answer:** *(pending)*

**Rocky's answer:** (a) J=1 K=d, J=d K=0 (b) 1 1 1, 100
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Practice question revisited
Re-asked: both reset to A, w = 1 1 0 1 1, give Mealy z and Moore z per cycle.

**Rocky's answer:** mealy 0 1 0 0 1, moore 0 0 1 0 0
**Feedback:** all correct.

## Practice question 4: three-state Moore FSM with D flip-flops — 🟡 in progress

**Question (2026-12-13):** "Can you show me how to do 4."

**Explanation given:**

- A: x=0 stays A, x=1 goes to B. B: x=0 goes to C, x=1 stays B. C: x=0 goes to A, x=1 goes to B. z = 1 only in B.
- Codes y2y1: A = 00, B = 01, C = 10, 11 = don't care.
- D2 = y1 x', D1 = x, z = y1. Resetn clears both flip-flops (state A).
- Check question (reset, then x=1, x=0): Rocky answered "c, 0". Correct.

## Practice question 5: the same FSM with JK flip-flops — 🟡 in progress

**Questions (2026-12-13):**

- "Does a D flip-flop change state when D = 1?" No: it copies D at the clock edge (next Q = D). The T flip-flop is the one that toggles when its input is 1.
- "Show me how to do 5."

**Explanation given:**

- JK excitation: 0→0 is 0d, 0→1 is 1d, 1→0 is d1, 1→1 is d0.
- Same codes as question 4. J2 = y1 x', K2 = 1, J1 = x, K1 = x', z = y1.

## Practice question 6: analysing a JK circuit — 🟡 in progress

**Questions (2026-12-13):** "Show me how to do 6a" and "6b".

**Explanation given:**

- 6a: Moore, because z = y depends only on the present state.
- The printed diagram looks wrong (bottom XOR takes x2 twice, so K = 0). Assumed K = x1 XOR x2. To confirm with the professor.
- J = (y XOR x1) x2, z = y.
- A (y=0): 11 goes to B; 00, 01, 10 stay. B (y=1): 01, 10 go to A; 00, 11 stay.
- If K really is 0: A goes to B on 11, and B never leaves.

## Question from the Adam Szava final exam tutorial video (otaLmBEgiVs), first question

**Question (2026-12-13):** "Why are y1y2 outputs and Y1Y2 inputs?"

**Explanation given:**

- Named from the flip-flop's side: y is what it stores now and shows on Q (present state). Y is what waits at D (next state).
- At the clock edge each y takes the value of its Y.
- The gates take y (and x) and compute Y, so the circuit is a loop.

## Practice final Q7a: Moore 101 detector — 🟡 in progress

**Question (2026-12-13):** "Can you explain how to do 7a?"

**Explanation given (Back/Next slides):**

- A state remembers how much of 101 has been matched: A = nothing, B = got 1, C = got 10, D = got 101. Moore, so z is written in the state: 1 only in D.
- Success path: A →1→ B →0→ C →1→ D.
- Other inputs: keep the longest tail of the input that still starts 101. A on 0 stays in A, B on 1 stays in B, C on 0 goes to A.
- Check question (waiting): where do D's arrows go on 0 and on 1?
- **Question:** "Why is only D different (A, B, C are 0), or is this just the easiest way?" Answer: z means "the last three bits were 101", and only D stands for that, so it is forced by the problem, not a shortcut. A Mealy machine is the other option: 3 states, with z written on the arrows.
- **Question:** "Why does 0 on A go to A, 1 on B go to B, and 0 on C go to A?" Answer: after each new bit, ask what ending of the bits so far could still be the start of 101 (nothing, 1, or 10). 0 → nothing → A. 11 ends in 1 → B. 100 ends in nothing usable (0, 00, 100 are not starts of 101) → A.
- **Answered correctly:** D on 0 → C (1010 ends in 10), D on 1 → B (1011 ends in 1). Q7a state diagram complete.
- **Question:** "How did you do (e)?" (Mealy version). Answer: B and D have the same next states (0 → C, 1 → B) and differ only in z. Mealy puts z on the arrow, so C on 1 goes to B with z = 1 and D is removed. Table: A: A/0, B/0; B: C/0, B/0; C: A/0, B/1. 3 states still need 2 flip-flops, so none are saved.
