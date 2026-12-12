# COE 328 Ch 7 (cont.): Counters — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/coe-328/ch07b-counters.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

## Concept 1: Ripple (asynchronous) up-counter — ✅ merged into wiki

Merged: the remainder rule for the count after N pulses. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A counter is a group of flip-flops that steps through a fixed binary sequence, one step per clock pulse.
- Three T flip-flops with T = 1, falling-edge triggered; CLK drives QA, QA drives B, QB drives C. Each stage halves the frequency. Count 0 to 7, then wraps. Shown with a pulse-by-pulse timing diagram.

### Check question
Starting at 000: (a) QC QB QA after 5 pulses? (b) after 10 pulses? (c) which flip-flops toggle on pulse 4?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 101 b) 010 c) all of them
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 2: Ripple glitches and the down-counter — ✅ merged into wiki

Merged: the up/down toggle rule and which output clocks the next stage for each edge type. Rocky confirmed with "Yes, move on".

### Explanation given
- Stages toggle one after another, so 011 to 100 briefly shows 010 and 000. Shown with step-by-step slides.
- Down-counter: a stage flips when the previous one goes 0 to 1. With falling-edge flip-flops take the next clock from Q'; with rising-edge ones (B&V Fig 7.21) from Q.

### Check question
(a) Going from 001 to 010 in the up-counter, what wrong value appears briefly? (b) A 3-bit down-counter starts at 000: what is it after 3 pulses?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 000 b) 101
**Feedback:** both correct. Waiting for Rocky to confirm before marking understood.

## Concept 3: Synchronous counters — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- All flip-flops share one clock. A bit flips only when all lower bits are 1, so T0 = 1, T1 = Q0, T2 = Q1Q0, T3 = Q2Q1Q0. Shown with an interactive 4-bit counter.

### Check question
Counter holds Q3Q2Q1Q0 = 1011. Give T3 T2 T1 T0 and the next count.

**Rocky's answer:** *(pending)*

**Rocky's answer:** T3 T2 T1 T0 = 0111, next count 1100
**Feedback:** correct. Waiting for Rocky to confirm before marking understood.

## Concept 4: Output carry and cascading — ✅ merged into wiki

Merged: the odometer picture. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- Carry = Enable Q3 Q2 Q1 Q0, 1 only when enabled and at 1111. It drives the Enable of the next 4-bit counter, making an 8-bit counter on one shared clock. Shown with an interactive two-counter widget.

### Check question
Upper = 0010, lower = 1111, counting enabled. (a) What is the lower carry? (b) What are upper and lower after one edge? (c) With lower = 1110, what does the upper counter do on the next edge?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 1 b) 0011 0000 c) holds
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 5: Counters with parallel load — ✅ merged into wiki

Merged: one 2-to-1 MUX per bit sharing Load, and wrapping goes to 0000. Rocky confirmed with "Yes, move on".

### Explanation given
- A 2-to-1 MUX in front of each D: Load = 0 picks the counting logic, Load = 1 picks the external data. Loading happens on the clock edge. Shown with a block diagram widget (4 bits drawn as one path).

### Check question
Enable = 1, D3D2D1D0 = 1101. Load = 1 for edge 1, then 0. Give Q after each of edges 1 to 5.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 1101 1110 1111 0000 0001
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Rocky's question: "so the multiplexer is a 1 to 2 multiplexer that just chooses more than 1 data?"
**Answer given:** it is 2-to-1 (two inputs, one output); 1-to-2 would be a demultiplexer. Each bit has its own 2-to-1 MUX choosing between its count value and its data bit; four of them share the Load select, so together they pick one 4-bit word over another.

## Concept 6: BCD counter — ✅ merged into wiki

Merged: why two bits are enough, and that 9 lasts a full cycle. Rocky confirmed with "Yes, move on".

### Explanation given
- Counts 0 to 9 then back to 0: data inputs wired to 0000, AND of Q3 and Q0 (true first at 9 = 1001) drives Load, so the next edge loads 0. For two digits, the tens counter is enabled only when the ones digit is 9. Shown with an interactive diagram.

### Check question
(a) Why is checking only Q3 and Q0 enough to detect 9? (b) Two-digit BCD counter at 39: what does it show after one edge, and after two?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) cuz 9 happens when both are on b) 40, 41
**Feedback:** b correct. a right but incomplete: 9 is the first count with Q3 = Q0 = 1; 11, 13, 15 also have them but are never reached. Waiting for Rocky to confirm.

## Concept 7: Johnson counter — ✅ merged into wiki

Merged: the "takes in 1s, then 0s" summary. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A shift register with the inverted last output fed back: D0 = Q3'. Fills with 1s then empties: 8 states for 4 flip-flops (2n), one bit changes per edge. Shown with an interactive diagram.

### Check question
(a) 4-bit Johnson counter at 0111: what are the next two states? (b) How many states does a 5-bit Johnson counter have?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 1111 1110 b) 10
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 8: Synchronous counter timing limit — ✅ merged into wiki

Nothing new to add; the formula and explanation are already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- The clock period must cover the slowest path: flip-flop clock-to-Q, then n-1 AND gates, one XOR, and setup time. T_min = t_cq + (n-1) t_AND + t_XOR + t_su, f_max = 1/T_min. Shown with step-by-step slides on the 4-bit counter (3, 2, 2, 1 ns gives 12 ns, about 83 MHz).

### Check question
t_cq = 2 ns, t_AND = 1 ns, t_XOR = 2 ns, t_su = 1 ns. (a) T_min and f_max for 4 bits. (b) T_min for 8 bits.

**Rocky's answer:** *(pending)*

**Rocky's answer:** (a) 8 ns, 125 MHz (b) 12 ns
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.
