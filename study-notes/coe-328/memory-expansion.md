# COE 328: Memory expansion (practice question 2)

No wiki page covers memory yet.

## Concept 1: what a memory is, and building 2³ × 4 from two 2² × 4 chips — 🟡 in progress

**Question (2026-12-13):** "Can you show me how to do 2, I don't know how memory works."

**Explanation given:**

- A memory is a table of stored bits. Each row has a number (its address). Give it an address and it returns that row's bits.
- Size is rows × bits per row. 2² × 4 = 4 rows, 2 address bits. 2³ × 4 = 8 rows, 3 address bits.
- Each chip's front end is a 2-to-4 decoder with enable: it turns on exactly one row.
- Two chips share a1 a0. a2 drives a 1-to-2 decoder whose outputs go to the two En pins (a2 = 0 picks chip 0, a2 = 1 picks chip 1).
- Both chips share data wires d3 to d0; only the enabled chip drives them.
- Shown as a step-by-step Back/Next diagram with clickable address bits.

**Check question (waiting):** For address a2 a1 a0 = 110, which chip is enabled, and which of its y outputs is on?
