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

## Mock final (2026-12-16)

Files: `COE318-Mock-Final.docx` and `COE318-Mock-Final-Answers.docx` in this folder. 38 multiple-choice (all chapters, about two-thirds from ch. 7-11), 5 short-answer, 1 long answer (library system). Code checked with `javac --release 26`.

## Printing an object (2026-12-16) 🟡

**Q: Does printing an object just run all of its methods?**

A: No. `System.out.println(obj)` calls only `obj.toString()` and prints the String it returns. Other methods run only if `toString()` calls them.

```java
class Employee {
    int pay() { return 100; }
    void work() { System.out.println("working"); }
    public String toString() { return "Employee " + pay(); }
}

Employee e = new Employee();
System.out.println(e);   // Employee 100  (toString, which calls pay)
e.work();                // working       (runs only because it is called)
```

- No `toString()` override: the inherited `Object` version prints `ClassName@hashcode`.
- The object's actual class picks which `toString()` runs, even through a superclass reference.

**Check question (waiting for answer):** `class Manager extends Employee` overrides only `pay()` to return `super.pay() + 50`. What does `Employee m = new Manager(); System.out.println(m);` print?

## Mock final Q31: which option compiles? (2026-12-16) 🟡

`Printable` (interface, `print()`), `Doc` (abstract, `pages()`), `Report extends Doc implements Printable`.

| Option | Compiles? | Why |
|---|---|---|
| a) `Doc d = new Doc();` | No | abstract class, cannot be instantiated |
| b) `Printable p = new Printable();` | No | interface, cannot be instantiated |
| c) `Printable p = new Report(); p.pages();` | No | `Printable` has no `pages()` |
| d) `Doc d = new Report(); d.pages();` | Yes | `Doc` declares `pages()`, `Report` supplies it |

Rule: the reference type decides which methods you may call; the object's class decides which version runs.

**Q: So interfaces and abstract classes cannot be object types, and for a method to be called it must exist in both the object and reference type?**

A: Yes, with two refinements.

- Interfaces and abstract classes cannot be the object type (`new`), but can be the reference type.
- Reference type: the compiler checks the method exists there (declared or inherited).
- Object type: supplies the version that runs. It always has the method if the code compiled, so only the reference type needs checking.
- Exception: static methods and fields are chosen by the reference type.

**Q: What's the difference between implementing, inheriting and extending?**

A: `extends` and `implements` are keywords that create the relationship. Inheriting is what you get from it.

| Term | Meaning | Between | How many |
|---|---|---|---|
| extends | builds on a parent | class to class, or interface to interface | a class: one; an interface: several |
| implements | promises to supply an interface's methods | class to interface | several |
| inherits | receives members from a parent without rewriting them | result of either | |

UML: extends = solid line, hollow triangle. implements = dashed line, hollow triangle.

**Q: So extending receives the methods defined, while implementing only receives the method name but doesn't define it?**

A: Mostly yes. Extending gives the parent's method bodies (abstract methods still have none; constructors are not inherited). Implementing gives the method signature only (name, parameters, return type), except `default` methods, which have bodies.

**Q: What's the difference between a normal and an abstract method?**

A: A normal (concrete) method has a body. An abstract method is declared with `abstract`, ends in `;` with no body, can only be in an abstract class or interface, and must be written by the first non-abstract subclass. It cannot be `private`, `static` or `final`.

**Q: So extending an abstract method is the same as implementing a normal method?**

A: Close. You extend classes, not methods. Writing an inherited abstract method is the same job as writing an interface method, because an interface method without a body is itself abstract (not a "normal" method). A normal method already has a body, so there is nothing to implement; you may only override it.

**Q: What about the default method part?**

A: A `default` method is an interface method with a body, so it behaves like a normal inherited method: implementing classes get it free and may override it. If two implemented interfaces have the same default method, the class must override it.

**Q: So implementing a class with a default method is the same as extending a normal class with a normal method?**

A: For that method, yes: inherited, optional to override. But you implement an interface, not a class. Differences: several interfaces allowed, interfaces have no instance fields, default methods are public, and a superclass method beats a default with the same signature.

## finally (2026-12-16) 🟡

**Q: When does finally run in try/catch?**

A: After the try block (and the matching catch, if any), however they exit: normally, by `return`, or by an exception, caught or not. It runs before control leaves the method. It does not run if `System.exit` is called or the JVM dies.

**Q: So once return happens the whole method ends?**

A: Yes, nothing after it in that method runs, except an enclosing `finally`, which runs first. Only that method ends; the caller continues.

**Q: A catch must be possible to occur for the code to compile?**

A: Only for checked exceptions. Catching a checked exception (e.g. `IOException`) that the try block cannot throw is a compile error. Unchecked exceptions, `Exception` and `Throwable` can always be caught. A catch placed after a catch of its superclass is also a compile error.

**Q: What do checked and unchecked mean? Also, what is throw?**

A:
- Checked: the compiler forces you to catch it or declare it with `throws`. Any `Exception` subclass outside `RuntimeException` (e.g. `IOException`). Usually outside problems.
- Unchecked: the compiler does not force anything. `RuntimeException` and its subclasses (and `Error`). Usually bugs.
- `throw`: statement that raises an exception object now. `throws`: in the method header, warns callers it may come out.

**Q: So throwing is like returning an error for another method to catch?**

A: Yes, with differences: the exception is not the return value, it passes up through every caller until a matching catch is found (the same method can catch it), and if none catches it the thread stops with a stack trace.

**Q: What happens when you compile an unchecked exception?**

A: It compiles with no error and no required handling. The exception happens only at run time, when that line executes; if nothing catches it, the thread stops with a stack trace.

**Q: So what would x be in that situation (`int x = 5 / 0;`)?**

A: Nothing. The exception is thrown while computing `5 / 0`, before any value is assigned. (Floating point differs: `5.0 / 0` is `Infinity`, no exception.)

**Q: What's the difference in result between throw and throws?**

A: `throw` actually raises an exception when that line runs. `throws` raises nothing and changes no output; it only tells the compiler and callers that a checked exception may come out, so they must catch or declare it.

**Q: So throws basically says: if this exception is thrown, run the rest of the program anyway and then throw it?**

A (misconception): No. `throws` delays nothing. When an exception is thrown, the rest of the method is skipped immediately and the exception goes to the caller. `throws` only declares that this may happen. Only `finally` runs code before the exception leaves.

**Q: So throws doesn't actually do anything?**

A: Nothing at run time. At compile time it matters: without it (or a try/catch), a method that can let a checked exception out does not compile.

**Q: For mock Q37, why does IllegalStateException throw without `throws` in the method line?**

A: It is unchecked (a subclass of `RuntimeException`), so no declaration is needed. Output: `cleanup`, then the uncaught exception is reported; `after` never prints.

**Q: How can I memorize which exceptions are checked and unchecked?**

A: Learn only the unchecked family: `RuntimeException` and its children (plus `Error`). Everything else is checked. Unchecked = your code's bug (null, bad index, bad cast, divide by zero, bad argument, bad state, bad number format). Checked = outside world (files, I/O).

## Constructor chaining (2026-12-16) 🟡

**Q: If a class requires a super() or this(), what would I do if I only wanted that constructor to run?** (read "compiler" as "constructor")

A: A subclass constructor can't run alone: a superclass constructor always runs first (implicit `super()` if neither `super(...)` nor `this(...)` is written). You can only choose which one. If the parent has no no-argument constructor, you must call `super(args)`. Only a class extending just `Object` runs no other visible constructor.

**Q: What if I only wanted to print C?**

A: The parent constructor still runs, so it must not print on that path: call a different parent constructor that prints nothing (`super(false)` or another overload), or remove the print from the parent. If the parent cannot be changed and only has a printing constructor, it is impossible while extending it.

## Drawing a UML class diagram (2026-12-16) 🟡

**Q: Step by step, how do you draw a UML diagram, using the mock long answer (library system)?**

A (shown as a 6-slide walkthrough):
1. Classes from nouns: LibraryItem, Book, DVD, Magazine, Member, LibraryManagementSystem, ItemUnavailableException.
2. Attributes (what each stores): `- name : Type`; shared ones in the parent.
3. Methods (verbs): `+ name(p : Type) : Return`; italics = abstract (lateFee, loanPeriod).
4. Inheritance ("is a"): solid line, hollow triangle at the parent.
5. Aggregation ("has a", parts exist alone): hollow diamond at the owner, multiplicity 1 to 0..*.
6. Dependency ("uses, does not store"): dashed line, open arrow at what is used.

Assumed, not stated in the scenario: id/name/email fields and the getters.

**Q: What about the other lines?**

A: Not used in the library diagram:
- Realization (implements): dashed line, hollow triangle at the interface.
- Composition ("owns", part dies with the whole): filled diamond at the owner.
- Association ("knows about", stored as a field): plain solid line, or open arrow for one direction.

**Q: When do I use composition vs aggregation?**

A: Ask: if the whole is destroyed, does the part still make sense? Yes: aggregation (hollow diamond). No: composition (filled diamond). In code, composition usually creates the part inside the whole (`new` inside the class); aggregation receives it from outside.

**Q: How do multiplicities work?**

A: The number at one end says how many objects of THAT class go with ONE object at the other end. Read it in each direction. `1`, `0..1`, `*` or `0..*`, `1..*`, `2..5`.

**Q: How do I tell dependency apart from association?**

A: Is the other object stored in a field? Yes: association (solid line). No, only a parameter, local variable, return type or thrown exception: dependency (dashed, open arrow).

**Q: What about inheritance and realization?**

A: Both are "is a" with a hollow triangle at the parent. Inheritance (`extends`): solid line, parent is a class (or interface extending interface). Realization (`implements`): dashed line, parent is an interface.

## UML practice 2: Cinema system (2026-12-16) 🟡 (waiting for attempt)

A cinema has a name and consists of 1 or more screens; each screen has a number and consists of 1 or more seats (row, seat number). Screens and seats cannot exist without the cinema. The cinema offers a collection of movies (title, length in minutes), which exist independently of it. Staff members have a name and ID and can calculate weekly pay; they are ticket clerks (hourly rate, hours) or managers (salary). Customers have a name and email, can register, and keep a list of their bookings. A booking has a number, is for exactly one movie, and reserves 1 or more seats. To confirm a booking, a payment is supplied; every payment can process an amount. Payments are card payments (card number) or cash payments, which share no code. Confirming throws SeatTakenException if a seat is already reserved. The booking does not keep the payment.

1. Draw the UML class diagram (classes, attributes, methods).
2. Identify inheritance and realization.
3. Identify composition, aggregation, association and dependency, with multiplicities, and justify each.

**Answer (shown on request, no attempt first):**

- Inheritance: TicketClerk, Manager extend abstract StaffMember; SeatTakenException extends Exception.
- Realization: CardPayment, CashPayment implement interface Payment (share no code).
- Composition: Cinema 1 to 1..* Screen; Screen 1 to 1..* Seat.
- Aggregation: Cinema 1 to 0..* Movie.
- Association: Customer 1 to 0..* Booking; Booking 0..* to 1 Movie; Booking 0..1 to 1..* Seat.
- Dependency: Booking to Payment (parameter, not kept); Booking to SeatTakenException (thrown).
- StaffMember and Customer are not connected to Cinema: the scenario does not say the cinema keeps them.

**Q: What's a solid open arrow?**

A: A one-way association. The class at the tail stores the class at the head in a field; the reverse is not known. No arrowhead means direction is unspecified or two-way.

**Q: I don't fully understand dotted vs not dotted arrows.** 🟡

A: Read the arrowhead first (triangle = "is a", open = one class using another), then the line. Solid = permanent: built from the parent class, or kept in a field. Dashed = looser: only a promise (implements) or only temporary use (dependency).

Check (`Car.refuel(GasStation s)`, not stored): answered "dashed, open arrow". Correct.

**Q: So a customer is a solid arrow with booking?**

A: Yes. Customer keeps a list of bookings, so solid open arrow from Customer to Booking, 1 to 0..*.

**Q: But why is payment dotted?**

A: Booking to Payment: the payment is only a parameter of confirm() and is not kept (dependency). CardPayment/CashPayment to Payment: dashed because they implement an interface (realization).

**Q: A way to memorize the terms, arrows and meanings?**

A: Head: triangle = I AM, diamond = I HAVE, open arrow = I KNOW/USE. Style: dashed = "only" (only a promise, only a visit); filled diamond = full ownership, hollow = borrowed.

**Q: Are there dotted diamonds?**

A: No. Aggregation and composition are always solid lines, since a "has a" is a stored field. Only triangles (realization) and open arrows (dependency) can be dashed.

**Q: Why is Booking an arrow to Seat? Must a booking have a seat?**

A: Booking stores which seats it reserved (field), so it is a one-way association; the seat need not know its booking. Yes, it must have at least one: "reserves one or more seats" gives 1..* at the Seat end.

**Q: So if it's two ways then it's a diamond?** (misconception) 🟡

A: No. A diamond means whole-part ("has a"), with the diamond at the whole. Two-way is a plain solid line with no arrowhead. Multiplicity numbers at both ends do not make a link two-way.

**Q: What about the terms?**

A: One way: unidirectional (directed) association. Two ways: bidirectional association. Whole-part, part survives: aggregation. Whole-part, part dies: composition.

## MCQ quiz, one at a time (2026-12-16) 🟡

Plan: 20 questions, chapter 1 upward; 6 from ch. 1-6, 14 from ch. 7-11.

- Q1 (ch. 1): after `javac Hello.java`, which command runs it? Answer key: `java Hello`. Waiting.
- Q1 result: answered d. Wrong (c). javac compiles to Hello.class; `java Hello` runs it, no extension.
- Q2 (ch. 2): loop summing 1..4, skipping 3 with continue. Answer key: 7. Waiting.
- Q2 result: answered a. Wrong (b, 7). continue skips only that pass: 1+2+4.
- Q3 (ch. 3): String s = "Java"; s.toUpperCase(); println(s). Answer key: Java (immutable). Waiting.
- Q3 result: answered b. Wrong (a). Strings are immutable; toUpperCase returns a new String that must be assigned.
- Q4 (ch. 4): Dog b = a; b.name = "Max"; print a.name. Answer key: Max. Waiting.
- Q4 result: answered b. Correct.
- Q5 (ch. 5): int[] a = new int[3]; a[1] = 4; println(a[0] + a[1] + a.length). Answer key: 7. Waiting.
- Q5 result: answered c. Wrong (a, 7). int + int adds; concatenation needs a String operand.
- Q6 (ch. 6): static n and instance m incremented in constructor, three objects; print C.n and x.m. Answer key: 3 1. Waiting.
- Q6 result: answered c. Correct.
- Q7 (ch. 7): University has Professors who survive it; which UML? Answer key: hollow diamond at University. Waiting.
- Q7 result: answered b. Correct.
- Q8 (ch. 8): assertEquals(4, add(2, 3)) with a second passing test; what happens? Answer key: first fails, second still runs and passes. Waiting.
- Q8 result: answered d. Wrong (b). add(0,0) returns 1, so assertTrue passes; tests run independently.
- Q9 (ch. 9): Animal a = new Dog(); a.sound() overridden. Answer key: Woof. Waiting.
- Q9 result: answered b. Correct.
- Q10 (ch. 9): A has v = 1, B extends A has v = 2; A a = new B(); print a.v. Answer key: 1. Waiting.
- Q10 result: answered a. Correct.
- Q11 (ch. 10): concrete Square extends abstract Shape without area(). Answer key: compile error. Waiting.
- Q11 result: answered b. Correct.
- Q12 (ch. 10): class implements interface with only a default method and overrides nothing; print hi(). Answer key: Hi. Waiting.
- Q12 result: answered c. Wrong (a, Hi). default methods have a body and need not be implemented.
- Q13 (ch. 11): print A, divide by zero, catch prints C, finally D, then E. Answer key: ACDE. Waiting.
- Q13 result: answered c. Correct.
- Q14 (ch. 11): which exception must a method declare or catch? Answer key: IOException. Waiting.
- Q14 result: answered c. Correct.
- Q15 (ch. 11): exception propagates b -> a -> main try/catch; then print Z. Answer key: YZ. Waiting.
- Q15 result: answered c. Wrong (b, ZW). The exception passes through a(), so X is skipped.
- Q16 (ch. 11): return 1 in try, finally prints F; println(test()). Answer key: F1. Waiting.
- Q16 result: answered b. Correct.
- Q17 (ch. 9): constructors A, B extends A, C extends B each print their letter; new C(). Answer key: ABC. Waiting.
- Q17 result: answered c. Correct.
- Q18 (ch. 7): Car creates its own private Engine in a field. Answer key: composition. Waiting.
- Q18 result: answered a. Wrong (c). Engine is a field, so not a dependency; created and held only by Car, so composition.
- Q19 (ch. 7): Order.print(Printer p), Printer not stored. Answer key: dependency. Waiting.
- Q19 result: answered a. Wrong (d). Printer is only a parameter; not stored, so dependency. Composition needs a field.
- Q20 (ch. 10): Flyer f = new Duck(); f.swim() where swim is only in Duck. Answer key: compile error. Waiting.
- Q20 result: answered b. Correct. Final score 11/20.
- Weak spots: dependency vs composition (Q18, Q19); string immutability, continue, int +, java command (Q1-3, Q5); default methods (Q12); exception propagation across methods (Q15); tracing JUnit asserts (Q8).

## MCQ quiz 2, one at a time (2026-12-16) 🟡

Mix of 20: SDLC 3, OOP principles 4, UML relationships 4, basics 4, default methods 2, exception propagation 2, JUnit 1.

- Q1 (SDLC): which phase decides what classes exist and how they talk? Answer key: design. Waiting.
- Q1 result: b. Correct.
- Q2 (SDLC): which model does each phase once, in order? Answer key: waterfall. Waiting.
- Q2 result: c. Correct.
- Q3 (SDLC): when is a design change cheapest? Answer key: during design. Waiting.
- Q3 result: a. Correct.
- Q4 (OOP): private balance with deposit() that rejects negatives; which principle? Answer key: encapsulation. Waiting.
- Q4 result: c. Correct.
- Q5 (OOP): same call s.area() runs different code per object; which principle? Answer key: polymorphism. Waiting.
- Q5 result: d. Wrong (a). Composition is a UML relationship; same call with different behaviour is polymorphism.
- Q6 (OOP): a user calls list.add without knowing how it stores items; which principle? Answer key: abstraction. Waiting.
- Q6 result: c. Wrong (d). Using something without knowing how it works inside is abstraction; realization is the implements line.
- Q7 (UML): Teacher.grade(Exam e), not stored. Answer key: dependency. Waiting.
- Q7 result: c. Wrong (b). Third miss on parameter-only = dependency; needs the "list the fields first" drill.
- Q8 (UML): Team has List<Player> passed in via add(Player p) and stored. Answer key: aggregation. Waiting.
- Q8 result: b. Wrong (c). `new ArrayList<>()` creates the list, not the players; players come from outside, so aggregation.
- Q9 (UML): Book's constructor does pages.add(new Page()), pages private. Answer key: composition. Waiting.
- Q9 result: b. Wrong (c). new Page() inside Book, pages private: composition. Contrast with Q8 add(Player p).
- Q10 (UML): line for `class Circle implements Drawable`. Answer key: dashed, hollow triangle. Waiting.
