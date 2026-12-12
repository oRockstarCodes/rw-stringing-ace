# COE 328 Ch 7: Introduction to Sequential Circuits — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/coe-328/ch07-intro-to-sequential-circuits.md` and anything missing (alternate explanations, extra intuition) gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

## Post-midterm roadmap (weeks 8–13)

Ch 7: 1 Why memory? · 2 S-R latch · 3 Gated S-R and D latches · 4 D flip-flop and master-slave · 5 J-K and T · 6 Async preset/clear · 7 Registers and shift registers
Ch 7b (counters): ripple · synchronous · parallel load, BCD, Johnson
Ch 8: state diagram/table/assignment · deriving flip-flop logic · Mealy vs Moore · counter as state machine

---

## Concept 1: Why memory? Combinational vs sequential, feedback, bistable — ✅ merged into wiki

Merged: elevator-button example and the "are current inputs enough?" test. Rocky confirmed with "Yes, move on".

### Explanation given
- **Combinational** circuit: output depends only on the inputs *right now*. Change the inputs back and you get the same output back. No memory.
- **Sequential** circuit: output depends on the inputs *and* on what happened before. It needs to **store** something, called the **state**.
- How do you store a bit with just gates? **Feedback**: wire a gate's output back into an input. Two inverters in a loop is the simplest case: A drives B, B drives A. If A is 1, B is 0, which keeps A at 1. If A is 0, B is 1, which keeps A at 0. Both are stable, and the loop sits in either one forever. That is **bistable** (two stable states = one bit of memory).
- The catch: a plain inverter loop has no inputs, so you can never change what it stores. Replace the inverters with gates that have a spare input (NOR, NAND) and you get a way to *force* the loop into 0 or 1. That is the S-R latch (next concept).

### Rocky's questions
*(none yet)*

### Check question
Which of these is combinational and which is sequential, and why? (a) a 2-input AND gate, (b) a circuit whose output is 1 if the input has *ever* been 1 since power-on.

**Rocky's answer:** *(pending)*

### Session 2026-12-12
Resumed after finishing Ch 6. Re-explained Concept 1 (definition, goal, step-by-step two-inverter loop widget). Same check question re-asked.

**Rocky's answer:** a) combinational b) sequential
**Feedback:** both correct; the why was supplied (AND depends only on current inputs; "ever been 1" needs a stored bit). Waiting for Rocky to confirm.

---

## Concept 2: S-R latch — ✅ merged into wiki

Merged: the NOR rule that explains the truth table. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- Two cross-coupled NOR gates. S=1 sets Q to 1, R=1 resets Q to 0, both 0 holds, both 1 is invalid.
- Key NOR rule: any input 1 forces the output to 0. Shown with an interactive latch.

### Check question
Start with Q = 0. SR = 10, then 00, then 01, then 00. Give Q after each step.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1 1 0 0
**Feedback:** all correct. Waiting for Rocky to confirm.

---

## Concept 3: Gated latches (S-R and D) — ✅ merged into wiki

Merged: gate-level form R = EN D', S = EN D. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- Enable (EN): the latch listens only while EN = 1. EN = 0 holds.
- Gated D latch: one data input, S = D and R = D' inside, so S = R = 1 cannot happen. While EN = 1, Q follows D; when EN drops, Q keeps the last D. Shown with a clickable timing diagram.

### Check question
Gated D latch, Q starts 0. EN = 1 0 0 1 1, D = 1 0 1 0 1. Find Q in each interval.

**Rocky's answer:** *(pending)*

### Rocky's question: "wait sorry back to sr latches, can you show me how itd be fully wired"
**Answer given:** step-by-step slides building the circuit wire by wire: two NORs, R into top and S into bottom, outputs Q and Q', Q fed back to the bottom gate, Q' fed back to the top gate, then two AND gates with EN for the gated version. Gated D check question still pending.

### Rocky's question: "how can you have 2 outputs of the same bit"
**Answer given:** one bit, two wires. Q is the stored bit, Q' is its opposite, so Q' adds no new information. It comes free because the second NOR gate already makes it (and the loop needs that gate). Handy when other logic needs the inverse. They only agree (both 0) in the invalid S = R = 1 case.

### Rocky's question: "how would i implement an SR latch in real life/simulation then"
**Answer given:** breadboard with a 74HC02 quad NOR (R to pin 2, S to pin 5, pin 1 to pin 6, pin 4 to pin 3, VCC pin 14, GND pin 7, 10k pull-downs on S and R, LED + 330 ohm on Q and Q', unused inputs to GND). Simulation in Quartus: two VHDL lines Q = R nor Qn and Qn = S nor Q, or a .bdf schematic, then a waveform that sets or resets first. Code not run.

Rocky confirmed "No, that covers it". Implementation section added to the wiki (code not run).

**Rocky's answer (gated D latch):** 1 1 1 0 1
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "can you show me what the circuit diagram would look like for this"
**Answer given:** interactive gate-level gated D latch: NOT on D, two AND gates with EN (R = EN D' into the top NOR, S = EN D into the bottom), cross-coupled NORs.

---

## Concept 4a: D flip-flop — ✅ merged into wiki

Merged: the open door versus camera snapshot picture. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A D flip-flop takes D only at the clock edge (rising, for positive edge-triggered) and holds it until the next edge. A latch follows D the whole time its enable is 1. Shown with a clickable latch-vs-flip-flop timing diagram. Master-slave construction comes next (4b).

### Check question
Positive edge-triggered D flip-flop, Q starts 0. CLK = 0 1 1 0 1 1, D = 1 1 0 0 0 1. Find Q in each interval.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 0 1 1 1 0 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

---

## Concept 4b: Master-slave D flip-flop — ✅ merged into wiki

Merged: airlock picture, positive-edge version, and why it is not a latch. Rocky confirmed with "Yes, move on".

### Explanation given
- Two D latches in a row. Master enabled while CLK = 1, slave enabled by the inverted clock. Never both open, so Q only changes at the falling edge. Shown with step-by-step slides.

### Check question
Q starts 0. D during the HIGH half: cycle 1 goes 0 to 1, cycle 2 goes 1 to 0, cycle 3 goes 0 to 1 to 0. Give Q after each falling edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1 0 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "so this is a negative d latch?"
**Answer given:** no, it is a negative edge-triggered D flip-flop built from two latches. A negative (active-low) D latch would follow D the whole time CLK = 0; the flip-flop only takes D at the instant CLK falls.

### Rocky's question: "what does a positive d flip flop diagram look like then"
**Answer given:** same master-slave pair with the NOT moved to the master: master enabled by CLK', slave by CLK, so Q updates on the rising edge. Schematic symbol: box with triangle on the clock and no bubble (bubble = negative edge).

---

## Concept 5a: J-K flip-flop — ✅ merged into wiki

Merged: gate-level construction from a D flip-flop. The truth table was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- At each clock edge: JK = 00 hold, 10 set, 01 reset, 11 toggle. Like S-R but 11 is useful instead of invalid. Shown with an interactive clock-pulse widget. T flip-flop comes next (5b).

### Check question
Positive edge J-K, Q starts 0. At five rising edges JK = 10, 00, 11, 11, 01. Give Q after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1 1 0 1 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "can you show me the circuit diagram for this one" (J-K)
**Answer given:** J-K built from a D flip-flop: D = J Q' + K' Q (two ANDs, a NOT on K, an OR, feedback from Q and Q'). Interactive diagram.

---

## Concept 5b: T flip-flop — ✅ merged into wiki

Merged: XOR form as a switchable inverter. The rest was already on the page. Rocky said "No, move on".

### Explanation given
- One input T: 0 holds, 1 toggles. Same as J-K with J = K = T. D = T xor Q. T tied to 1 gives an output at half the clock frequency. Shown with a clickable timing diagram.

### Check question
Q starts 0. T at five rising edges = 1 1 0 1 0. Give Q after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1 0 0 1 1
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "so it basically only changes when both t=1 and clock is rising"
**Answer given:** yes (positive edge-triggered): Q flips only at a rising edge where T = 1. "Rising" is the instant of 0 to 1, not the time CLK is high. Changing T between edges does nothing.

### Rocky's question: "can you show me the circuit diagram for this one too" (T)
**Answer given:** an XOR of T and Q feeding the D input of a D flip-flop, with Q fed back. Interactive diagram. Equivalent to a 2-to-1 MUX choosing Q or Q', or a J-K with J = K = T.

---

## Concept 6: Asynchronous preset and clear — ✅ merged into wiki

Merged: applies to any flip-flop type, and active-low does not reverse the action. Rocky said "No, move on".

### Explanation given
- Active-low PRE' and CLR' force Q to 1 or 0 immediately, overriding the clock. Both rest at 1 for normal operation; both 0 is not used. Shown with an interactive flip-flop.

### Check question
D flip-flop, Q starts 0. Intervals 1-6: rising edge at start = n n y y n y; D = 1 1 0 0 1 1; PRE' = 0 1 1 0 1 1; CLR' = 1 1 1 1 0 1. Give Q.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1 1 0 1 0 1
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "so clear' sets q to 1 and preset/ sets q to 0"
**Answer given:** other way round. PRE' = 0 sets Q to 1; CLR' = 0 sets Q to 0. The name says what it does (preset = set, clear = erase); the prime only says that a 0 triggers it, not that it does the opposite.

### Rocky's question: "is this only on d flip flops or with any of the flip flops"
**Answer given:** any type (D, J-K, T) can have them. They are optional extra pins that bypass the data inputs and clock; whether a part has them depends on the chip, so check the symbol.

---

## Concept 7: Registers and shift registers — ✅ merged into wiki

Merged: the MUX-based shift register with parallel load. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A register is a group of flip-flops sharing one clock (4 flip-flops = 4 bits), loading all bits on one edge. A shift register chains Q to the next D so bits move one place per edge (serial in). Shown with a clickable 4-bit shift register.

### Check question
4-bit right-shift register starts 0000. In = 1, 0, 1, 1 on four edges. Give Q1Q2Q3Q4 after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1000 0100 1010 1101
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "what about parallel registers or is that the next concept"
**Answer given:** part of this concept. A parallel register gives each flip-flop its own D input, shares the clock, and loads all bits on one edge; no wires between stages. Shown with an interactive 4-bit parallel register.
