---
title: "Ch 4: Optimization of Combinational Logic"
tags:
  - coe328
---
## Overview

> [!info] Readings Brown & Vranesic **§4.2–4.12** · week 4

A **Karnaugh map (K-map)** is a truth table rearranged so the terms that can be combined sit next to each other. Grouping the 1s gives you the **minimum SOP** expression and grouping the 0s gives you the **minimum POS**. This chapter covers 3- and 4-variable maps, the grouping rules, "don't care" conditions, and switching between SOP and POS on the map.

## Notes

### Why K-maps work

Simplifying with algebra ([[ch02-intro-to-logic-circuits|Ch 2]]) keeps coming back to one move. Two terms that differ in **only one variable** combine, and that variable drops out.

$$AB\overline{C} + ABC = AB(\overline{C} + C) = AB$$

A K-map lays out the cells so that any two **neighboring cells differ in exactly one variable**. Then every pair (or group of 4, 8, …) of neighboring 1s is a term you can combine just by looking at it.

### The map layout

- The number of cells is $2^n$, the same as the rows of the truth table: 8 for 3 variables, 16 for 4.
- Rows are labeled with $AB$ and columns with $C$ (3 variables) or $CD$ (4 variables).
- The labels go in **Gray code order: 00, 01, 11, 10**, *not* 00, 01, 10, 11. That's what makes neighbors differ by one bit.
- A cell's value is its row label followed by its column label. In a 4-variable map, the top-right cell is $0010$ and the bottom-right cell is $1010$.

**4-variable map, with each cell's minterm number:**

|$AB \backslash CD$|00|01|11|10|
|---|---|---|---|---|
|**00**|0|1|3|2|
|**01**|4|5|7|6|
|**11**|12|13|15|14|
|**10**|8|9|11|10|

**3-variable map:**

|$AB \backslash C$|0|1|
|---|---|---|
|**00**|0|1|
|**01**|2|3|
|**11**|6|7|
|**10**|4|5|

### Cell adjacency

- Cells that share a **side** are adjacent. Cells that only touch at a **corner** (diagonal) aren't.
- The map **wraps around**. The top row is adjacent to the bottom row, and the left column is adjacent to the right column (picture it rolled up into a cylinder). So in a 4-variable map, the four **corners** are all adjacent to each other.

For example, in the 3-variable map, cell 010 is adjacent to 000, 011 and 110, but not to 001, 111, 100 or 101.

#### Example 4.1: Locating cells and neighbours

On the 4-variable map, (a) which cell holds the minterm $A=1, B=0, C=1, D=1$? (b) Which cells are adjacent to cell 5?

**(a)** Row label $AB = 10$, column label $CD = 11$. That cell is minterm $8A + 4B + 2C + D = 8 + 0 + 2 + 1 = 11$ (bottom row, third column).

**(b)** Cell 5 is at row $01$, column $01$. Its four side neighbours are cell 1 above (row $00$), cell 13 below (row $11$), cell 4 to the left (column $00$) and cell 7 to the right (column $11$). Each differs from $0101$ in exactly one bit ($0001$, $1101$, $0100$, $0111$). Cells such as 2 or 14 only touch it diagonally, or not at all, and are not adjacent.

### Mapping an expression

**Standard SOP:** put a 1 in the cell for each minterm (the input that makes the term 1).

**Nonstandard SOP:** each term with missing variables covers **several** cells. A term missing one variable covers 2 cells, one missing two covers 4, and so on. You can expand it to standard form first, or just fill in every cell that matches the variables that are there. For example, with domain $A, B, C$:

$$\overline{A} \to 000, 001, 010, 011 \qquad A\overline{B} \to 100, 101 \qquad ABC \to 111$$

**Truth table:** put each output value straight into its cell. Watch the Gray-code order when you copy rows 2–3 and 6–7.

#### Example 4.2: Map a nonstandard SOP

Map and minimize $X = \overline{B}\,\overline{C} + AB + A\overline{B}C$ (domain $A, B, C$).

1. **Expand each term:**
   - $\overline{B}\,\overline{C}$ is missing $A$: cells $000$ and $100$ (0, 4)
   - $AB$ is missing $C$: cells $110$ and $111$ (6, 7)
   - $A\overline{B}C$ is standard: cell $101$ (5)
2. **Group of 4:** cells 4, 5, 6, 7 (the whole $A = 1$ half) → $A$.
3. **Cell 0** pairs with cell 4 → $\overline{B}\,\overline{C}$.

$$X = A + \overline{B}\,\overline{C}$$

<div class="melon-logic" data-view="kmap" data-vars="3" data-ones="0,4,5,6,7">Karnaugh map for Example 4.2 (open this page on the site to use it).</div>

### Grouping the 1s (SOP)

The goal is **the biggest groups you can make, using as few groups as possible**. I always start with the biggest group I can find and work down from there.

1. A group has to contain **1, 2, 4, 8, or 16** cells (a power of 2).
2. A group has to be a **rectangle** of adjacent cells (wrap-around counts).
3. Make every group **as large as possible**.
4. **Every 1** has to be in at least one group.
5. Groups can **overlap**, but only if each group has at least one 1 that no other group covers. Don't add a group that's already fully covered.

### Reading the product term from a group

In each group, **keep the variables that don't change** and drop the ones that show up both complemented and uncomplemented.

|Group size|3-variable map|4-variable map|
|---|---|---|
|1 cell|3 literals|4 literals|
|2 cells|2 literals|3 literals|
|4 cells|1 literal|2 literals|
|8 cells|whole map: $X = 1$|1 literal|
|16 cells|—|whole map: $X = 1$|

Every time the group size doubles, one variable drops out. The **minimum SOP** is the OR of all the group terms.

**Try it:** click cells to cycle 0 → 1 → X (don't care) → 0. The map finds the minimum expression and draws its groups. Switch to POS to group the 0s instead.

<div class="melon-logic" data-view="kmap" data-vars="4" data-ones="0,2,5,7,8,10,13,15">Interactive Karnaugh map (open this page on the site to use it).</div>

#### Example 4.3: Reading a term from a group

On a 4-variable map, write the product term for each group: (a) cells 12, 13, 15, 14, (b) cells 5 and 13, (c) cells 0, 1, 4, 5.

Keep the variables that stay the same across the group, and drop any that take both values.

- **(a)** Row $11$ throughout, all four columns. $A = 1$ and $B = 1$ stay fixed while $C$, $D$ change → $AB$ (2 literals, as Eq. 4.2 says for a group of 4).
- **(b)** Rows $01$ and $11$ in column $01$. $B = 1$, $C = 0$, $D = 1$ stay fixed while $A$ changes → $B\overline{C}D$ (3 literals for a group of 2).
- **(c)** Rows $00$ and $01$, columns $00$ and $01$. $A = 0$ and $C = 0$ stay fixed while $B$ and $D$ change → $\overline{A}\,\overline{C}$.

#### Example 4.4: Minimize a standard SOP

Minimize $X = \overline{A}\,\overline{B}\,\overline{C} + \overline{A}\,\overline{B}C + A\overline{B}\,\overline{C} + A\overline{B}C + AB\overline{C}$.

1. **Binary values:** $000, 001, 100, 101, 110$ → cells 0, 1, 4, 5, 6.
2. **Group of 4:** cells 0, 1, 4, 5 are rows $00$ and $10$, which are adjacent by wrap-around. $B = 0$ throughout, and $A$, $C$ both change → $\overline{B}$.
3. **Group of 2 for cell 6:** pair it with cell 4 (row $10$, column 0) → $A = 1$, $C = 0$ → $A\overline{C}$.

$$X = \overline{B} + A\overline{C}$$

<div class="melon-logic" data-view="kmap" data-vars="3" data-ones="0,1,4,5,6">Karnaugh map for Example 4.4 (open this page on the site to use it).</div>

#### Example 4.5: Wrap-around and corners

Minimize $X = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$.

1. **The four corners** (0, 2, 8, 10) are all adjacent by wrap-around. $B = 0$, $D = 0$ in all of them → $\overline{B}\,\overline{D}$.
2. **The middle square** (5, 7, 13, 15): $B = 1$, $D = 1$ → $BD$.

$$X = BD + \overline{B}\,\overline{D}$$

This is the map loaded in the interactive above. It's also $\overline{B \oplus D}$, so the output only depends on whether $B$ and $D$ match.

<div class="melon-logic" data-view="kmap" data-vars="4" data-ones="0,2,5,7,8,10,13,15">Karnaugh map for Example 4.5 (open this page on the site to use it).</div>

#### Example 4.6: Overlapping groups

Minimize $X = \sum m(0, 1, 2, 3, 4, 6, 8, 9, 10, 11)$.

1. **Group of 8:** rows $00$ and $10$ (cells 0–3 and 8–11) are adjacent by wrap-around. Only $B = 0$ stays fixed → $\overline{B}$.
2. **Cells 4 and 6** are left. Group them with 0 and 2 (they're the left and right columns of the top two rows, adjacent by wrap-around): $A = 0$, $D = 0$ → $\overline{A}\,\overline{D}$.

$$X = \overline{B} + \overline{A}\,\overline{D}$$

> [!tip] Reusing cells 0 and 2 is fine because the new group also covers cells (4 and 6) that nothing else does. A group of 4 beats two separate pairs.

<div class="melon-logic" data-view="kmap" data-vars="4" data-ones="0,1,2,3,4,6,8,9,10,11">Karnaugh map for Example 4.6 (open this page on the site to use it).</div>

### Textbook terms

Brown & Vranesic have names for the pieces of this process:

- **Implicant:** any valid group of 1s (a product term that's 1 only where $f$ is 1 or don't care).
- **Prime implicant:** a group that can't be made any bigger.
- **Essential prime implicant:** a prime implicant that covers some 1 that no other prime implicant covers. It **has to** be in the answer.

So the method is to find the essential prime implicants first, then add as few other prime implicants as you need to cover the remaining 1s.

#### Implicants are for SOP, implicates are for POS

An **implicant** is a *product* term that **implies** $f$: whenever the product is 1, $f$ is guaranteed to be 1. On the map, that's a rectangle of 1s (X cells allowed). A single 1-cell is a minterm, which is the smallest implicant. Grouping 1s makes bigger and bigger implicants.

An **implicate** is the mirror image: a *sum* term that $f$ **implies**, meaning whenever the sum is 0, $f$ is guaranteed to be 0. On the map, that's a rectangle of 0s (X cells allowed). A single 0-cell is a maxterm, which is the smallest implicate. Grouping 0s makes bigger implicates.

|Implicants (SOP)|Implicates (POS)|
|---|---|
|Group the **1s**|Group the **0s**|
|Each group is a **product** term|Each group is a **sum** term|
|The term is 1 only on cells where $f = 1$|The term is 0 only on cells where $f = 0$|
|Smallest one is a **minterm**|Smallest one is a **maxterm**|
|**Prime implicant:** can't be enlarged|**Prime implicate:** can't be enlarged|
|**Essential:** covers a 1 nothing else does|**Essential:** covers a 0 nothing else does|
|**Minimum SOP** = OR of the chosen prime implicants|**Minimum POS** = AND of the chosen prime implicates|

The reason the two go with different forms comes down to how each form is built:

- An SOP is an OR of products, so $f = 1$ whenever **any** product is 1. Each product has to be an implicant (never 1 where $f = 0$), and together they have to cover every 1 of $f$.
- A POS is an AND of sums, so $f = 0$ whenever **any** sum is 0. Each sum has to be an implicate (never 0 where $f = 1$), and together they have to cover every 0 of $f$.

So the minimization is the same problem done twice. For SOP you pick the fewest, biggest prime implicants that cover all the 1s. For POS you pick the fewest, biggest prime implicates that cover all the 0s.

**Example:** for $X = \prod M(0, 2, 3, 8, 10, 11)$ from Examples 4.9 and 4.10:

- Prime implicants (from the 1s): $B$ and $\overline{C}D$. Both are essential, since $B$ is the only one covering cell 6 and $\overline{C}D$ is the only one covering cell 1. $X = B + \overline{C}D$.
- Prime implicates (from the 0s): $(B + D)$ and $(B + \overline{C})$. Both are essential, since $(B + D)$ is the only one covering cell 0 and $(B + \overline{C})$ is the only one covering cell 3. $X = (B + D)(B + \overline{C})$.

Same function, two different covers of the map.

### Don't care conditions

Sometimes certain input combinations **can never happen**, so it doesn't matter what the output is for them. The classic case is BCD. Codes $1010$ to $1111$ are never used, so a circuit reading BCD digits doesn't care what it outputs for them.

- Mark these cells with an **X**.
- When grouping, treat an X as a **1 if it makes a group bigger** and as a **0 if it doesn't**.
- You never *need* to cover an X, and you should never make a group of only Xs.

#### Example 4.7: Don't cares with BCD inputs

A circuit reads a BCD digit $ABCD$ and outputs $X = 1$ when the digit is **5 or more**. Minimize it, using don't cares for the invalid codes.

1. **1s:** digits 5, 6, 7, 8, 9. **Don't cares:** 10–15 (invalid BCD).
2. **Treat the Xs as 1s where they help:**
   - Cells 8–15 (bottom two rows) are 8, 9 plus six Xs → group of 8 → $A$
   - Cells 5, 7, 13, 15 → $BD$
   - Cells 6, 7, 14, 15 → $BC$

$$X = A + BD + BC$$

**Without** the don't cares, the best you could do is $A\overline{B}\,\overline{C} + \overline{A}BD + \overline{A}BC$. That's three 3-literal terms instead of one literal and two 2-literal terms.

<div class="melon-logic" data-view="kmap" data-vars="4" data-ones="5,6,7,8,9" data-dc="10,11,12,13,14,15">Karnaugh map for Example 4.7 (open this page on the site to use it).</div>

### POS minimization (grouping the 0s)

It's the same map, used the other way around:

1. Put **0s** in the cells where the output is 0 (for a standard POS expression, the cell for each sum term is the input that makes it 0).
2. **Group the 0s** using exactly the same rules.
3. Each group gives a **sum term**. Keep the variables that don't change, and write a variable **uncomplemented if it's 0** in the group and **complemented if it's 1**.
4. The **minimum POS** is the AND of the sum terms.

#### Example 4.8: POS minimization

Minimize $X = \prod M(0, 2, 4, 5)$ as a POS expression.

1. **0s** go in cells 0, 2, 4, 5.
2. **Group cells 0 and 2** (rows $00$ and $01$, column 0): $A = 0$, $C = 0$. Both are 0, so both stay uncomplemented → $(A + C)$.
3. **Group cells 4 and 5** (row $10$): $A = 1$, $B = 0$ → $(\overline{A} + B)$.

$$X = (A + C)(\overline{A} + B)$$

This is the same function as Example 2.12 in [[ch02-intro-to-logic-circuits|Ch 2]]. Its minimum SOP, from the 1s, is $\overline{A}C + AB$.

<div class="melon-logic" data-view="kmap" data-vars="3" data-ones="1,3,6,7" data-mode="pos">Karnaugh map for Example 4.8 (open this page on the site to use it).</div>

#### Example 4.9: 4-variable POS

Minimize $X = \prod M(0, 2, 3, 8, 10, 11)$.

1. **The four corners** (0, 2, 8, 10): $B = 0$, $D = 0$ → $(B + D)$.
2. **Cells 2, 3, 10, 11** (columns $11$ and $10$ of rows $00$ and $10$; the rows are adjacent by wrap-around): $B = 0$, $C = 1$ → $(B + \overline{C})$.

$$X = (B + D)(B + \overline{C})$$

<div class="melon-logic" data-view="kmap" data-vars="4" data-ones="1,4,5,6,7,9,12,13,14,15" data-mode="pos">Karnaugh map for Example 4.9 (open this page on the site to use it).</div>

### Converting between SOP and POS on the map

Every cell that isn't a 1 is a 0, and the other way around. So once a function is on the map:

- Group the **1s** for the minimum SOP.
- Group the **0s** for the minimum POS.

Compare the two and build whichever one needs fewer gates.

#### Example 4.10: SOP and POS from the same map

For the function in Example 4.9, find the standard SOP and the minimum SOP. Which form is cheaper?

1. **Standard SOP:** every cell that isn't a 0 is a 1:
   $$X = \sum m(1, 4, 5, 6, 7, 9, 12, 13, 14, 15)$$
2. **Group the 1s:**
   - Rows $01$ and $11$ (cells 4–7 and 12–15) → $B$
   - Column $01$ (cells 1, 5, 9, 13) → $\overline{C}D$
3. **Minimum SOP:**
   $$X = B + \overline{C}D$$

<div class="melon-logic" data-view="kmap" data-vars="4" data-ones="1,4,5,6,7,9,12,13,14,15">Karnaugh map for Example 4.10 (open this page on the site to use it).</div>

The SOP is cheaper. It needs one AND and one OR (plus an inverter for $\overline{C}$), while the POS from Example 4.9 needs two ORs and an AND (plus the same inverter). Both are the same function, since the distributive law gives $(B + D)(B + \overline{C}) = B + \overline{C}D$.

### Five-variable maps

> [!info] What you're learning
> - **About:** Extending the K-map to five variables, which the labs use.
> - **Goal:** Group 1s across two 4-variable maps and read the product term.
> - **Connects to:** Cell adjacency and grouping above.

A 5-variable function has $2^5 = 32$ cells, so it is drawn as **two 4-variable maps** side by side: one for $A = 0$ (minterms 0 to 15) and one for $A = 1$ (minterms 16 to 31). Each half is an ordinary 4-variable map of $B, C, D, E$, with the usual Gray-code order and wrap-around. The new rule is about the two halves:

- **Cells in the same position in the two maps are adjacent.** They differ only in $A$, so they can be combined and $A$ drops out of the product term.
- A group can be 1, 2, 4, 8 or 16 cells. A group that sits in only one half keeps $A$ or $\overline{A}$ in its term. A group that covers the **same cells in both halves** loses $A$.

The reading rule is unchanged: a variable stays in the term only if it has the same value in every cell of the group.

#### Example 4.11: A group of eight across both maps

Minimize $f(A,B,C,D,E) = \sum m(5, 7, 13, 15, 21, 23, 29, 31)$.

1. **Locate the cells.** Write each minterm as $ABCDE$: $5 = 00101$, $7 = 00111$, $13 = 01101$, $15 = 01111$ in the $A = 0$ map, and $21 = 10101$, $23 = 10111$, $29 = 11101$, $31 = 11111$ in the $A = 1$ map.
2. **Group.** The four cells in the $A = 0$ map (5, 7, 13, 15) occupy the same positions as the four in the $A = 1$ map (21, 23, 29, 31), because each pair differs by 16. So all eight form **one group**.
3. **Read the term.** Across all eight cells $A$, $B$ and $D$ take both values, so they drop out. $C = 1$ and $E = 1$ in every cell:
   $$f = CE$$

(Check one cell: minterm 13 is $ABCDE = 01101$, where $C = 1$ and $E = 1$, so $f = 1$ ✓. Minterm 12 is $01100$, where $E = 0$, so it isn't in the group.)

## Key formulas

**Number of cells**

$$
\text{cells} = 2^n \tag{4.1}
$$

- $n$: number of variables (3 → 8 cells, 4 → 16 cells)

**Literals in a group's term**

$$
\text{literals} = n - \log_2(\text{group size}) \tag{4.2}
$$

- Group sizes are always $1, 2, 4, 8, 16$.

**Combining adjacent terms**

$$
PX + P\overline{X} = P, \qquad (S + X)(S + \overline{X}) = S \tag{4.3}
$$

- $P$: the rest of a product term (SOP)
- $S$: the rest of a sum term (POS)
- $X$: the one variable that differs between the two cells

**Cell numbering** (4 variables, $A$ = MSB)

$$
\text{minterm number} = 8A + 4B + 2C + D \tag{4.4}
$$

## Common mistakes

- Labeling rows or columns **00, 01, 10, 11** when it has to be **00, 01, 11, 10** (Gray code).
- Grouping **diagonal** cells, or making a group of 3 or 6. Groups have to be rectangles of 1, 2, 4, 8, or 16 cells.
- Forgetting **wrap-around**. The edges (and the four corners) are adjacent.
- Stopping at small groups when a bigger one is possible.
- Adding a group whose cells are **all already covered**. Every group needs at least one 1 of its own.
- Covering a don't care for no reason, or making a group of **only** don't cares.
- Writing the sum-term literals the SOP way in POS. In POS a **0 → uncomplemented** and a **1 → complemented**.
