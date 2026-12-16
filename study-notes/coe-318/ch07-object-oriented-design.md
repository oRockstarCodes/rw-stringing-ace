# COE 318 · Ch 7 — Object-Oriented Design (study notes)

Syllabus: `wiki/content/ece/courses/coe-318/ch07-object-oriented-design.md`. First chapter of "everything after the midterm" (Ch 7–11).

## Concepts

| # | Concept | Status |
|---|---|---|
| 1 | What a UML class diagram is; the three-part class box and visibility symbols | 🟡 check question skipped |
| 2 | The five relationships (generalization, realization, aggregation, association, dependency) | 🟡 check question skipped |
| 3 | Multiplicity | 🟡 check question skipped |
| 4 | From a description to a diagram | 🟡 in progress |
| 5 | The development life cycle | ⬜ not started |

---

## Concept 1 — The class box

**Rocky asked (2026-12-15):** "teach me everything after the midterm"

**Explanation given:**
- A UML class diagram is a picture of a program's classes: what each one stores, what it can do, and how they connect. It is drawn before writing code.
- One class is a box with three parts: name, attributes (fields), operations (methods).
- Symbols: `+` public, `-` private, `#` protected, `~` package.
- UML writes `name: Type`, the reverse of Java's `Type name`. Operation: `+deposit(amount: double): void`.
- Shown with a Back/Next stepper building an `Account` box from Java code.

**Check question:** Write the three box sections for a class `Book` with a private `String title`, a protected `int pages`, and a public method `getTitle()` that returns a `String`.

**Rocky's answer:** _(skipped, said "next")_

---

## Concept 2 — The five relationships

**Rocky said (2026-12-15):** "next"

**Explanation given:**
- A relationship is a line between two class boxes saying how the classes are connected.
- Generalization (is a kind of, `extends`): solid line, hollow triangle at the parent.
- Realization (`implements`): dashed line, hollow triangle at the interface.
- Aggregation (has parts that can exist alone): solid line, hollow diamond at the whole.
- Association (lasting link, kept in a field): solid line.
- Dependency (only uses it, e.g. as a parameter): dashed line, open arrow at the class used.
- Shown with a Back/Next stepper, one relationship per step.

**Check question:** Which relationship, and which end gets the symbol? (a) `Car` and `Vehicle`, a car is a vehicle. (b) `Team` and `Player`, a team is made of players. (c) `Printer.print(Document d)`, with no field.

**Rocky's answer:** _(skipped, said "next")_

---

## Concept 3 — Multiplicity

**Rocky said (2026-12-15):** "next"

**Explanation given:**
- Multiplicity is the number at an end of a line: how many objects of that class can take part.
- `1` exactly one, `0..1` optional, `0..*` any number, `1..*` at least one, `1..3` one to three.
- To read it, start at one object of the class at one end and read the number at the far end.
- Only write numbers the description supports.
- Shown with an interactive diagram: pick a label and a count of professors, see whether it is allowed.

**Check question:** "A library member can borrow up to five books, or none. Each borrowed book is held by exactly one member." What goes at the Book end and at the Member end?

**Rocky's answer:** _(skipped, said "next")_

---

## Concept 4 — From a description to a diagram

**Rocky said (2026-12-15):** "next"

**Explanation given:**
- Textual analysis: reading a written description and picking out classes and connections from its words.
- Nouns are candidate classes or attributes; verbs are methods; "is a" means inheritance; "has a" / "consists of" means aggregation.
- Not every noun is a class: values like a number or plate are attributes.
- Shown with a Back/Next stepper on the parking garage description (nouns, filtering, generalization, aggregation, methods and attributes).

**Check question:** "A library has many books. A book has a title and can be a novel or a textbook. A member borrows books." List the classes, one attribute, one method and the relationships.

**Rocky's answer:** _(pending)_
