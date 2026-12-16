---
title: "8. Testing with JUnit"
tags:
  - coe318
---
## Overview

> [!info] Readings Reference ch. 6 · week 8

**Testing** means running a program on chosen inputs and comparing what it does with what it should do. **JUnit** is the tool that does this for Java: you write small methods that call your code and check the answers, and JUnit finds them, runs them and reports which failed. It's built into NetBeans.

## Notes

### Where testing fits

Testing is one step of the [[ch07-object-oriented-design\|software development life cycle]]: requirements, design, implementation, **testing**, deployment, maintenance.

|Term|Meaning|
|---|---|
|**Test case**|checks one method's response to one set of inputs|
|**Unit test**|tests a single class|
|**Integration test**|tests two or more classes working together|

Unit testing always comes **before** integration testing. If the parts aren't known to work, a failure in the combination could be anywhere.

For a `sum(a, b)` method, check an ordinary case (`sum(1, 2)` is 3), a different kind of input (`sum(-5, 3)` is -2), then the **edge cases**: zero, very large values, empty or `null` input, and the boundaries of any allowed range.

### What a test looks like

The class under test:

```java
public class Counter {
    private int count = 0;
    public int increment() { return ++count; }
    public int decrement() { return --count; }
}
```

Its test class, in JUnit 4 (the version the lab projects use):

```java
import org.junit.*;
import static org.junit.Assert.*;

public class CounterTest {
    private Counter instance;

    @Before
    public void setUp() { instance = new Counter(); }

    @Test
    public void testIncrement() {
        assertEquals(1, instance.increment());
    }

    @Test
    public void testDecrement() {
        assertEquals(-1, instance.decrement());
    }
}
```

There's no `main`. A test is an ordinary method, and `@Test` is how JUnit finds it.

### What happens when you press Test

For **each** `@Test` method, JUnit:

1. makes a **brand-new** `CounterTest` object
2. runs `@Before`
3. runs the test method
4. runs `@After`
5. records the result

```text
BeforeClass                      once
  constructor → Before → test 1 → After
  constructor → Before → test 2 → After
  ...
AfterClass                       once
```

So the tests can't affect each other: `testDecrement` gets a fresh counter at 0, even if `testIncrement` ran first. **The order isn't guaranteed**, so never write a test that depends on another one having run.

|Outcome|When|
|---|---|
|**Pass**|the method reaches its end|
|**Failure**|an assert doesn't match, or `fail()` is called (`AssertionError`)|
|**Error**|some other exception escapes, such as a `NullPointerException`|

### Setup and teardown annotations

|JUnit 4|JUnit 5 (lecture slides)|Runs|Use it for|
|---|---|---|---|
|`@BeforeClass`|`@BeforeAll`|once, before everything (`static`)|expensive shared setup|
|`@Before`|`@BeforeEach`|before **each** test|creating fresh objects|
|`@After`|`@AfterEach`|after **each** test|releasing resources|
|`@AfterClass`|`@AfterAll`|once, at the end (`static`)|closing what `@BeforeClass` opened|

> [!warning] The two versions import different packages (`org.junit.*` vs `org.junit.jupiter.api.*`). Don't mix them in one test class. Match whichever your project generated.

### Asserts

An assert is how a test decides pass or fail. In JUnit 4 the **expected value goes first**.

|Assert|Passes when|
|---|---|
|`assertEquals(expected, actual)`|equal (uses `equals()` for objects)|
|`assertEquals(expected, actual, delta)`|two `double`s are within `delta`|
|`assertTrue(c)` / `assertFalse(c)`|`c` is true / false|
|`assertNull(x)` / `assertNotNull(x)`|`x` is / isn't `null`|
|`assertSame(a, b)`|both refer to the **same object**|
|`fail()`|never|

For `double`, always give a **delta**. `0.1 + 0.2` isn't exactly `0.3`, so compare with a tolerance:

```java
assertEquals(0.3, 0.1 + 0.2, 1e-9);
```

`assertEquals` vs `assertSame` is the same difference as [[ch04-using-classes-and-objects\|`equals()` vs `==`]].

### Writing a good test

Three steps: **arrange, act, assert**.

```java
@Test
public void testToSpice() {
    Resistor r = new Resistor(2, 3, 5.2);   // arrange
    String line = r.toSpice(4);             // act
    assertEquals("R4 2 3 5.2", line);       // assert
}
```

Work out the expected value **yourself**, from the specification. If you copy whatever the code currently returns, the test can only confirm that the code does what it does.

- Test one behaviour per method, and name the method after it (`testZeroResistance`).
- A `void` method returns nothing, so check the **state it changed** through a getter.
- For an [[ch09-inheritance\|inheritance]] family, test what each subclass **overrides**, and also that it gets the inherited behaviour right.

### Testing that an exception is thrown

Bad input should be rejected, so the test **passes** only if the [[ch11-exceptions\|exception]] appears:

```java
@Test(expected = IllegalArgumentException.class)
public void testZeroResistance() {
    new Resistor(1, 2, 0);
}
```

(JUnit 5 uses `assertThrows(IllegalArgumentException.class, () -> ...)`.)

## Examples

#### Example 8.1: The Lab 8 circuit tests

A `void` method (`add`) checked through `size()` and the list it changed:

```java
@Test
public void testAddAndSize() {
    Circuit c = new Circuit();
    Resistor r = new Resistor(1, 2, 0.25);
    VoltageSource v = new VoltageSource(1, 0, 2.0);
    c.add(v);
    c.add(r);
    assertEquals(2, c.size());
    assertSame(v, c.getComponents().get(0));   // the same object, in order added
    assertSame(r, c.getComponents().get(1));
}
```

And a check that callers can't edit the circuit behind its back:

```java
@Test(expected = UnsupportedOperationException.class)
public void testGetComponentsIsReadOnly() {
    Circuit c = new Circuit();
    c.getComponents().add(new Resistor(1, 0, 1.0));
}
```

Lab 8's `CircuitTest` and `ResistorTest` hold 12 tests between them, and all pass: `OK (12 tests)`.

#### Example 8.2: Pass, failure or error?

```java
@Test public void a() { assertEquals(5, new Counter().increment()); }
@Test public void b() { Counter c = null; c.increment(); }
@Test public void d() { new Counter().decrement(); }
```

|Test|Result|Why|
|---|---|---|
|`a`|**Failure**|`expected:<5> but was:<1>`|
|`b`|**Error**|`NullPointerException`, not an assert|
|`d`|**Pass**|nothing threw, even though it checks nothing|

`d` is the trap: a test with no assert passes and proves almost nothing.

> [!note] The console runner (`JUnitCore`) lumps errors in with failures (`Failures: 2`). The exception type in the report tells you which kind it was.

#### Example 8.3: Do tests share state?

In the `CounterTest` from the Notes, suppose `testA` calls `instance.increment()`, then `testB` expects `instance.increment()` to return 1. Does `testB` pass?

**Yes.** `testB` runs on a new test object, and `@Before` makes a new `Counter`. The exception is a `static` field: it belongs to the class, so changes to it **do** carry over between tests.

## Key syntax

```java
import org.junit.*;
import static org.junit.Assert.*;

public class ThingTest {
    @Before public void setUp() { ... }

    @Test public void testSomething() {
        assertEquals(expected, actual);
    }

    @Test(expected = IllegalArgumentException.class)
    public void testBadInput() { ... }
}
```

## Common mistakes

- Swapping expected and actual (the failure message then reads backwards)
- Comparing `double`s with no delta
- Using `assertSame` when you meant `assertEquals`
- A test with no assert
- Relying on the order tests run in
- Making `@BeforeClass` / `@AfterClass` methods non-`static`
- Mixing JUnit 4 and JUnit 5 annotations
- Testing only the normal case and skipping the boundaries
