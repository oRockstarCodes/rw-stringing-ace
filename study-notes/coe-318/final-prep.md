# COE 318 · Final exam prep (study notes)

Source: `Final-Practice2.docx` (practice exam, not stored in the repo).

**Rocky asked (2026-12-15):** "here is an practice exam. with that in mind. help me study for the final"

## Plan, in order of weight on the practice exam

| # | Topic | Status |
|---|---|---|
| 1 | Reference type vs object type (methods, fields, static) | ✅ merged into wiki |
| 2 | Constructors, `super(...)`, `this(...)` | ✅ merged into wiki |
| 3 | Interfaces, abstract classes, access modifiers | ✅ merged into wiki |
| 4 | Exceptions | ✅ merged into wiki |
| 5 | UML from a description (long answer) | ✅ merged into wiki |

## Answer key problems found

- Fill-in-the-blank question: blank 1 must be `super.extVal`, not `super`. With `super` the output is 400, 25, 250; with `super.extVal` it is 800, 50, 250 (run in Java).
- Long answer: the sample `requestRental` has no return for the unavailable case and does not compile (run in Java).
- Some multiple-choice explanations sit under the wrong question.

## Topic 1 — Reference type vs object type

**Explanation given:** The declared type decides what you may call, which field you read, and which `static` method runs. The object decides which overridden instance method runs.

**Check question:** `A x = new B();` with field `n` (A: 1, B: 2), instance method `f()` and static method `g()` in both, each printing its class name. What do `x.n`, `x.f()`, `x.g()` give?

**Rocky asked:** "whats the difference between an isntance method and static method"

**Explanation given:** An instance method belongs to an object, is called on an object and can use its fields. A static method belongs to the class, needs no object and can't use instance fields. Calling a static method through a variable uses only the declared type. Example: `Dog.bark()` (instance) vs `Dog.count()` (static).

**Rocky:** "Yes, got it" (instance vs static 🟢).

**Rocky's answers:**
- `x.n, x.f(), x.g()`: "A f, B f, A g". Calls right; `x.n` is the number 1.
- `y.n, ((A) y).n, ((A) y).f()` with `B y`: "1, 1, B f". `y.n` is 2.
- `p.n, q.n, r.n` with `A r = q`: "1, 2, 2". `r.n` is 1, `r` is declared `A`.
- `P m = new Q(); m.v, m.get()`: "5, 9" ✅ both correct.

**Method given:** field or static: use the variable's declared type. Instance method: use the class after `new`.

**Rocky asked:** "so a field uses the refrence type while a method uses the object"

**Explanation given:** Yes for instance methods; static methods use the reference type like fields. The reference type also decides whether the call is allowed.

**Rocky:** "Got it, next topic" (topic 1 🟢).

## Topic 2 — Constructors, `super`, `this`

**Explanation given:** A constructor's first line is `this(...)` (another constructor of the same class) or `super(...)` (the parent's); if neither is written, Java adds `super()`. So the parent's body always finishes before the child's. Shown with a stepper on `new Y()` where `Y()` calls `this(5)`.

**Check question:** `class P { P() { print "P " } }`, `class Q extends P { Q() { this(1); print "Q " } Q(int n) { print "Qn " } }`. What does `new Q()` print?

**Rocky's answer:** _(pending)_

**Rocky asked:** "what does this() do. also why does it call y(int ) and X()"

**Explanation given:** `this(...)` runs another constructor of the same class, chosen by the arguments, so `this(5)` runs `Y(int)`. `Y(int)` has no `this`/`super`, so Java adds `super()`, which runs `X()`.

**Rocky asked:** "what does super() do"

**Explanation given:** `super(...)` runs a constructor of the parent class, to set up the inherited part first. Arguments pick which one. Added automatically as `super()` if neither is written; must be written by hand when the parent has no no-argument constructor.

**Rocky:** "got it" to super(). Check answer for `new Q()`: "P Qn Q" ✅ correct.

**Practice exam, short-answer Q1:** all four parts worked through.
- Part 1 ✅ after hints (first try left out the constructor output).
- Part 2: said "A; A2". `label2` is declared only in `A`, so `B` overwrote it: "A; Updated in B".
- Part 3: third line said "B(): B". After `this("B-Arg")`, `label` is already `B-Arg`. Fourth line ✅.
- Part 4 ✅.

**Review later:** inherited field (one copy) vs redeclared field (two copies).

**Rocky:** "Next topic"

## Topic 3 — Interfaces, abstract classes, access modifiers

**Explanation given:** An abstract class is a half-finished class; an abstract method has no body. An interface is a list of methods a class promises to have; its variables are `public static final`. Neither can be created with `new`. A class extends one class and implements many interfaces. `protected` is visible in the same package and in subclasses.

**Check question:** `interface I { int x = 10; void f(); }` / `abstract class B { abstract void g(); void h() {} }` / `class C extends B implements I { ... }`. Which compile: `new B()`, `x = 20` inside C, `I r = new C(); r.f();`, `r.h();`?

**Rocky's answer:** _(pending)_

**Note:** the check question was replaced in chat by a `Duck extends Animal implements Swimmer` one (which of 5 lines compile). Rocky answered "2, 3" ✅ all correct.

**Rocky asked:** "whats the difference between implements and extends"

**Explanation given:** `extends` inherits code and fields from a parent class (only one). `implements` promises to write the methods an interface lists (many allowed). Interface to interface uses `extends`.

**Rocky asked:** "wait so why didnt .eat() wqork with s when duck extends animal" and "why do reference type and object type differ"

**Explanation given:** The compiler checks only the declared type (`Swimmer` has no `eat()`). Types differ so one method such as `race(Swimmer s)` works for many classes: the reference type says what is allowed, the object says which version runs.

**Rocky:** "It clicks, next topic" (topic 3 🟢).

## Topic 4 — Exceptions

**Explanation given:** An exception is an object thrown when something goes wrong. The rest of `try` is skipped, the first matching `catch` runs, `finally` always runs, then the program continues. `RuntimeException`s are unchecked; other exceptions must be caught or declared.

**Check question:** try prints "A", parses "x" with `Integer.parseInt`, prints "B"; `catch (ArithmeticException)` prints "C"; `catch (Exception)` prints "D"; `finally` prints "E"; then print "F".

**Rocky's answer:** _(pending)_

**Check answer:** "A D E F" ✅ correct (topic 4).

**Rocky:** "Start UML" (topic 4 🟢).

## Topic 5 — UML long answer (car rental)

**Method given:** 1. classes (nouns) 2. attributes and methods 3. inheritance 4. aggregation and dependency, with the Java that implements each.

**Step 1 question:** which classes does the car rental description need?

**Rocky's answer:** _(pending)_

**Step 1 answer:** "Car sedan suv truck customer profile request". First five ✅. Profile is data in Customer, request is a method. Missing: CarRentalManagementSystem.

**Step 2 answer:** Car: availability status, calculateRentalPrice, markRented. Sedan: numOfDoors. SUV: isAllWheel. Truck: towingCapacity. Customer: register, updateProfile, request. ✅ mostly right. To add: types, isRented() to check status, subclasses override calculateRentalPrice().

**Step 3 answer:** "Sedan, SUV and Truck inherit from Car, triangle at Car" ✅ correct.

**Step 4 answer:** "the system aggregates Car and Customer, Customer depends on Car" ✅ correct. Java shown: `ArrayList` fields for aggregation, `requestRental(Car c)` parameter for dependency. All five topics covered.

**Rocky:** "Merge and push" (2026-12-15). Added to the wiki: ch07 arrow tip and Example 7.5 (car rental); ch09 constructor chain trace, instance vs static table, redeclared vs inherited field; ch10 reference-type window table, extends vs implements table; ch11 try/catch flowchart. Topics 1-5 ✅ merged.
