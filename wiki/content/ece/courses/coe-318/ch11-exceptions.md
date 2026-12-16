---
title: "11. Exceptions"
tags:
  - coe318
---
## Overview

> [!info] Readings Reference ch. 11 · weeks 10 and 12–13

An **exception** is an object that represents something unusual going wrong while the program runs. It interrupts the normal flow. This chapter covers what happens when you ignore one, how `try`/`catch`/`finally` handles it, how it travels up through method calls, **checked vs unchecked** exceptions, and writing your own.

## Notes

### What goes wrong

|Situation|Exception|
|---|---|
|Integer divide by zero|`ArithmeticException`|
|Bad array index|`ArrayIndexOutOfBoundsException`|
|Calling an instance method on `null`|`NullPointerException`|
|`Integer.parseInt("abc")`|`NumberFormatException`|
|Bad downcast|`ClassCastException`|
|Opening a missing file to read|`FileNotFoundException`|

Floating-point division is different: `1.0/0` gives `Infinity` and `0.0/0` gives `NaN`, with no exception.

You have three choices:

1. **Don't handle it.**
2. **Handle it where it happens.**
3. **Let it travel up** and handle it somewhere else.

### Option 1: uncaught

```java
public static void main(String[] args) {
    int c = divide(100, 0);
    System.out.println("Answer is: " + c);
}
public static int divide(int i, int j) { return i / j; }
```

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at DivideByZeroTest.divide(...)
    at DivideByZeroTest.main(...)
```

It compiles fine and dies while running. The **stack trace** gives the exception type, the message, and the chain of calls, newest first. `Answer is:` never prints.

### Option 2: `try` and `catch`

```java
public static int divide(int i, int j) {
    int k = 0;
    try {
        k = i / j;
    } catch (ArithmeticException ex) {
        System.out.println("Caught exception.");
    }
    return k;
}
```

|Call|Output (with `main` printing the result)|
|---|---|
|`divide(100, 0)`|`Caught exception.` then `Answer is: 0`|
|`divide(100, 10)`|`Answer is: 10`|

When something is thrown inside `try`:

1. The **rest of the `try` block is skipped**. (`k` is never assigned, so it stays 0.)
2. The **first** `catch` whose type matches runs.
3. Execution continues **after** the whole `try` statement. It never goes back to the line that failed.

### `finally`

`finally` runs whether or not anything went wrong.

```java
try {
    System.out.println(Integer.parseInt(numString));
} catch (NumberFormatException e) {
    System.out.println("Caught an exception.");
} finally {
    System.out.println("Done");
}
```

|`numString`|Output|
|---|---|
|`"123"`|`123`, `Done`|
|`"abc"`|`Caught an exception.`, `Done`|

|Path|Order|
|---|---|
|No exception|`try` → `finally` → next line|
|Caught|`try` (partly) → `catch` → `finally` → next line|
|Not caught|`try` (partly) → `finally` → exception keeps going up|

`finally` even runs when the `try` block `return`s. It is the place for cleanup. It does **not** handle anything.

```mermaid
flowchart TD
    T["run the try block"] --> Q{"exception thrown?"}
    Q -- no --> F["finally"]
    Q -- "yes: skip the rest of try" --> M{"a catch matches?"}
    M -- yes --> C["run the first matching catch"]
    C --> F
    M -- no --> G["finally, then the exception travels up"]
    F --> N["continue after the statement"]
```

### The shape of a `try` statement

- A `catch` or `finally` needs a `try`.
- A `try` needs at least one `catch` **or** a `finally`.
- **Nothing** may sit between the closing brace of `try` and its `catch`.
- `finally` comes after all the `catch`es.

```java
void go() throws FooException {       // still has to declare it
    try {
        x.doStuff();                  // may throw FooException (checked)
    } finally {
        System.out.println("cleanup");
    }
}
```

### The exception class hierarchy

```mermaid
classDiagram
    Throwable <|-- Error
    Throwable <|-- Exception
    Exception <|-- IOException
    Exception <|-- RuntimeException
    IOException <|-- FileNotFoundException
    RuntimeException <|-- ArithmeticException
    RuntimeException <|-- NullPointerException
    RuntimeException <|-- ClassCastException
    RuntimeException <|-- IllegalArgumentException
    IllegalArgumentException <|-- NumberFormatException
    RuntimeException <|-- IndexOutOfBoundsException
    IndexOutOfBoundsException <|-- ArrayIndexOutOfBoundsException
```

*Figure 11.1: Selected exception classes. `Throwable` itself extends `Object`.*

An `Error` is a serious problem, usually from the JVM, that you aren't expected to catch or recover from. An `Exception` is something your program can reasonably handle.

### Catch order

A `catch` matches its type **and every subclass**, so `catch (Exception e)` catches any `RuntimeException` too. Put the **most specific type first**.

```java
try { ... }
catch (ArithmeticException e) { ... }
catch (Exception e)           { ... }   // everything else
```

Reversing those two is a **compile error**: the second `catch` could never be reached.

If two sibling types need the same handling, one `catch` can name both: `catch (AgeRestrictionException | HeightRestrictionException e)`. The two types can't be parent and child.

### `throw` and `throws`

These are two different keywords.

||`throw`|`throws`|
|---|---|---|
|Where|inside a method body|in the method header|
|Does|actually throws an exception object|warns callers what may escape|

```java
public void setRadius(double newRadius) throws IllegalArgumentException {
    if (newRadius >= 0)
        radius = newRadius;
    else
        throw new IllegalArgumentException("Radius cannot be negative");
}
```

Declaring several is allowed: `throws IOException, OutOfRangeException`. So is one common parent, `throws Exception`, though it tells the caller less.

### Checked vs unchecked

||Checked|Unchecked|
|---|---|---|
|Which|every `Throwable` that isn't one of the unchecked ones|`RuntimeException`, `Error` and their subclasses|
|Compiler makes you|**catch or declare** it|nothing|
|Examples|`IOException`, `IllegalAccessException`, your own `extends Exception`|`ArithmeticException`, `NullPointerException`|

Both kinds happen at **runtime**. "Checked" only means the compiler checks that you dealt with it.

If `p2()` declares `throws IOException`, the caller `p1()` has two legal options:

```java
void p1() {                              // (a) handle it here
    try { p2(); }
    catch (IOException ex) { ... }
}

void p1() throws IOException { p2(); }   // (b) pass it up
```

### Option 3: propagation

An uncaught exception leaves the method immediately and is offered to the caller, then the caller's caller, until a `catch` matches or it leaves `main`.

```java
class ExceptionScope {
    public void level1() {
        try { level2(); }
        catch (ArithmeticException problem) {
            System.out.println("The exception message");
        }
    }
    public void level2() { level3(); }
    public void level3() {
        int result = 10 / 0;
    }
}

new ExceptionScope().level1();     // The exception message
```

`level3` throws, `level2` has no handler, `level1` catches.

### Rethrowing

A `catch` can do some work (log it, clean up) and then `throw` the **same object** onward.

```java
catch (SomeException ex) {
    // local work
    throw ex;
}
```

If it's checked, the method must declare it.

### Writing your own exception

Extend `Exception` for a checked one, or `RuntimeException` for an unchecked one.

```java
class InvalidRadiusException extends Exception {
    private double r;
    public InvalidRadiusException(double radius) { r = radius; }
    public void printError() {
        System.out.println("Radius [" + r + "] is not valid");
    }
}

class Circle {
    double x, y, r;
    public Circle(double cx, double cy, double radius) throws InvalidRadiusException {
        if (radius <= 0)
            throw new InvalidRadiusException(radius);
        x = cx;  y = cy;  r = radius;
    }
}

try {
    Circle c1 = new Circle(10, 10, -1);
    System.out.println("Circle created");
} catch (InvalidRadiusException e) {
    e.printError();                    // Radius [-1.0] is not valid
}
```

The constructor never finishes, so no `Circle` is assigned and `Circle created` is skipped.

> [!warning] Test the **parameter** `radius`, not the field `r`. The field is still `0.0` at that point, so `if (r <= 0)` would reject every circle.

Calling `super(message)` stores a message that `getMessage()` returns:

|Method|Prints for `new AgeRestrictionException("age too low")`|
|---|---|
|`e.getMessage()`|`age too low`|
|`e` or `e.toString()`|`AgeRestrictionException: age too low`|

(The class name includes the package if there is one.)

## Examples

#### Example 11.1: A family of exceptions

```java
class RideRestrictionException extends Exception {
    RideRestrictionException(String m) { super(m); }
}
class AgeRestrictionException extends RideRestrictionException {
    AgeRestrictionException(String m) { super(m); }
}
class HeightRestrictionException extends RideRestrictionException {
    HeightRestrictionException(String m) { super(m); }
}

void checkRestriction(int age, double height)
        throws AgeRestrictionException, HeightRestrictionException {
    if (age < 6)      throw new AgeRestrictionException("age too low");
    if (height < 3.2) throw new HeightRestrictionException("height too low");
}
```

|Call|Thrown|
|---|---|
|`(3, 5.0)`|age|
|`(8, 2.0)`|height|
|`(3, 2.0)`|age only: the method has already exited before the height test|
|`(6, 3.2)`|nothing|

One `catch (RideRestrictionException e)` handles both. Use two `catch`es when they need different handling. Putting the parent `catch` **above** either child is a compile error.

#### Example 11.2: A `try` inside a loop

```java
int[] numer = { 4, 8, 16, 32, 64, 128, 256, 512 };
int[] denom = { 2, 0, 4, 4, 0, 8 };            // two shorter!
for (int i = 0; i < numer.length; i++) {
    try {
        System.out.println(numer[i] + "/" + denom[i] + " is " + numer[i] / denom[i]);
    } catch (ArithmeticException e) {
        System.out.println("cannot divide by zero");
    } catch (ArrayIndexOutOfBoundsException e) {
        System.out.println("No matching element found");
    }
}
```

```text
4/2 is 2
cannot divide by zero
16/4 is 4
32/4 is 8
cannot divide by zero
128/8 is 16
No matching element found
No matching element found
```

The `try` is **inside** the loop, so the loop carries on after each catch. No partial line prints, because the whole argument is built before `println` runs.

#### Example 11.3: An exception from another method

```java
static void change(int[] stds) {
    System.out.println("Start Change");
    stds[10] = 1;
    System.out.println("End Change");
}

int[] students = new int[5];
try {
    System.out.println("Start Try");
    change(students);
    System.out.println("After call");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("OutOfBounds");
} finally {
    System.out.println("In Final Block");
}
System.out.println("After try");
```

```text
Start Try
Start Change
OutOfBounds
In Final Block
After try
```

`End Change` and `After call` are both skipped. `change` needs no `throws` because the exception is unchecked.

#### Example 11.4: Rethrow

```java
static void demoProc() {
    try {
        throw new NullPointerException("demo");
    } catch (NullPointerException e) {
        System.out.println("Caught inside demoProc.");
        throw e;
    }
}

try { demoProc(); }
catch (NullPointerException e) { System.out.println("Recaught: " + e); }
```

```text
Caught inside demoProc.
Recaught: java.lang.NullPointerException: demo
```

#### Example 11.5: Does it compile?

```java
static void throwOne() {
    System.out.println("Inside throwOne.");
    throw new IllegalAccessException("demo");
}
public static void main(String[] args) { throwOne(); }
```

**No.** `IllegalAccessException` is checked. Adding `throws` to `throwOne` isn't enough on its own: `main` then has to deal with it too.

```java
static void throwOne() throws IllegalAccessException { ... }

public static void main(String[] args) {
    try { throwOne(); }
    catch (IllegalAccessException e) { System.out.println("Caught " + e); }
}
```

```text
Inside throwOne.
Caught java.lang.IllegalAccessException: demo
```

#### Example 11.6: `print` order

```java
class MyException extends Exception {
    private int a;
    MyException(int i) { a = i; }
    public String toString() { return ": " + a; }
}

static void compute(int a) throws MyException {
    if (a > 10) throw new MyException(a);
    System.out.print("Normal Exit; ");
}

try {
    compute(1);
    compute(20);
} catch (MyException e) {
    System.out.println("Caught " + e + "; ");
}
```

Output, all on one line: `Normal Exit; Caught : 20; `

`compute(1)` prints with `print`, so there's no newline. `compute(20)` throws before reaching its print.

#### Example 11.7: An empty `catch`

```java
public void test(int j) throws OutOfRangeException {
    if (j < 1 || j > 15) throw new OutOfRangeException("Out of range");
    System.out.println(j + " is in range.");
}
public void testRange(int k) {
    try { test(k); }
    catch (OutOfRangeException e) { }
}
```

`testRange(10)` prints `10 is in range.` and `testRange(20)` prints **nothing**. The exception was caught and then ignored, which hides the failure. 1 and 15 are in range; 0 and 16 aren't.

## Key syntax

```java
try {
    risky();
} catch (SpecificException e) {
    ...
} catch (Exception e) {
    ...
} finally {
    ...
}

class MyException extends Exception {
    MyException(String message) { super(message); }
}

void method() throws MyException {
    throw new MyException("why");
}
```

## Common mistakes

- Confusing `throw` and `throws`
- Catching the parent before the child
- Thinking "checked" means it happens at compile time
- Thinking execution goes back to the failed line after a `catch`
- Running the lines left in a `try` block after the throw
- Believing `finally` catches the exception
- Forgetting that a caught exception prints nothing unless you print it
- Fixing `throws` in one method and forgetting the caller
- Testing a field instead of the parameter in a validating constructor
- Writing an empty `catch`
