---
title: "10. Polymorphism"
tags:
  - coe318
---
## Overview

> [!info] Readings Reference ch. 8 · weeks 9, 10 and 12–13

**Polymorphism** means the same line of code can work on many types of object and behave differently for each. A superclass or **interface** reference points at a subclass object, and the object decides which method runs. This chapter builds on [[ch09-inheritance\|inheritance]] and adds **interfaces**, **abstract classes** and `final` classes.

## Notes

### Reference type vs object type

A variable of type `T` can refer to an object of **any subclass of `T`**.

```java
Employee person = new Lawyer("John", 1111, 3);
System.out.println(person.getSalary());        // 65000.0
System.out.println(person.getVacationForm());  // pink
// person.sue();                               // ERROR: Employee has no sue()
```

Two separate decisions are made:

|Question|Decided by|When|
|---|---|---|
|**Can** I call this method?|the **declared** type of the reference|compile time|
|**Which version** runs?|the **actual** type of the object|runtime|

The second one is called **dynamic dispatch**. It applies to overridden **instance methods** only, not to fields or `static` methods.

The declared type works like a window onto the object. With `class Duck extends Animal implements Swimmer`, the same duck can be seen three ways:

|Declared as|`swim()`|`eat()` (from `Animal`)|
|---|---|---|
|`Duck d`|yes|yes|
|`Animal a`|no|yes|
|`Swimmer s`|yes|no|

`s.eat()` fails because not every `Swimmer` is an `Animal`: a `Submarine` could swim too. `((Duck) s).eat()` compiles.

**Why let the two types differ?** So one method works for many classes. `void race(Swimmer s) { s.swim(); }` accepts a duck, a fish or a submarine, and each swims its own way.

### Polymorphic parameters

A method that accepts the superclass accepts every subclass:

```java
public static void printInfo(Employee empl) {
    System.out.println("salary = " + empl.getSalary());
    System.out.println("days = " + empl.getVacationDays());
}

printInfo(new Lawyer("Lisa", 2222, 3));       // salary = 65000.0, days = 21
printInfo(new Secretary("Steve", 4444, 2));   // salary = 50000.0, days = 10
```

`printInfo` never has to ask which kind of employee it got. Adding a new subclass later needs no change to it.

### Polymorphic arrays and return types

An array of a superclass type can hold a mix of subclasses (see [[ch09-inheritance\|Example 9.1]]), and a method declared to return the superclass can return any subclass (here `Shape` is the abstract class from Example 10.2, where `Triangle` and `Rectangle` both extend it):

```java
public static Shape make(int i) {
    return i % 3 == 0 ? new Triangle() : new Rectangle();
}
```

`condition ? a : b` is the **conditional operator**: `a` if the condition is true, else `b`. Only the chosen side is evaluated.

### Casting back down

To use a subclass-only member, [[ch06-implementation-of-classes\|downcast]] first: `((Lawyer) person).sue();`. The cast creates no new object. If the object isn't really a `Lawyer`, you get a `ClassCastException`.

### Interfaces

An **interface** is a contract: a list of methods that a class promises to provide. It says *what*, not *how*.

```java
public interface Drivable {
    void drive();
}
class Car implements Drivable {
    @Override public void drive() { System.out.println("Car is driving"); }
}
class Truck implements Drivable {
    @Override public void drive() { System.out.println("Truck is driving"); }
}

static void move(Drivable vehicle) { vehicle.drive(); }

move(new Car());     // Car is driving
move(new Truck());   // Truck is driving
```

The classes don't need to be related in any other way. The interface gives them a **shared reference type**.

|Rule|Detail|
|---|---|
|No objects|`new Drivable()` is a compile error|
|Methods|implicitly `public abstract`|
|Implementing method|must be written `public`; leaving it off narrows access and fails|
|Fields|implicitly `public static final`, so they need a value at declaration|
|Top-level access|`public` or nothing (package-private); never `private` or `protected`|
|Many at once|`class B extends A implements I, J`|
|Interface from interface|`interface J extends I` (never `implements`)|

|From → to|Keyword|
|---|---|
|class → class|`extends`|
|class → interface|`implements`|
|interface → interface|`extends`|

||`extends` (a class)|`implements`|
|---|---|---|
|Meaning|"is a kind of, and gets its code"|"promises to write these methods"|
|You receive|fields and finished methods|method signatures and constants|
|You must write|only the abstract methods, if any|every method (unless the class is abstract)|
|How many|one|any number|

> [!note] Modern Java also allows `default` and `static` methods with bodies inside an interface. This course sticks to abstract methods.

### Fields through an interface reference

```java
interface Speaker { int i = 0; int j = 1000; void speak(); }

class Philosopher implements Speaker {
    int i = 10;
    int s = 16;
    public void speak()       { System.out.println("Philosopher speaks"); }
    public void pontificate() { System.out.println("Philosopher pontificates"); }
}

Speaker guest = new Philosopher();
guest.speak();                   // Philosopher speaks
System.out.println(guest.i);     // 0, the interface's constant
System.out.println(guest.j);     // 1000
// guest.pontificate();          // ERROR: not in Speaker
// System.out.println(guest.s);  // ERROR: not in Speaker

Philosopher ph = (Philosopher) guest;
System.out.println(ph.i);        // 10, the class's field
System.out.println(ph.s);        // 16
```

Fields are picked by the **reference** type. `Philosopher.i` doesn't override `Speaker.i`; they are two separate things with the same name.

### Abstract classes

An **abstract class** is a half-finished class meant only to be extended. An **abstract method** has a signature and no body; subclasses must supply it.

```java
abstract class Animal {
    public void eat() { System.out.println("Animal is eating"); }
    public abstract void sound();           // no body, just a semicolon
}
class Dog extends Animal {
    @Override public void sound() { System.out.println("Woof"); }
}

Animal obj = new Dog();
obj.eat();      // Animal is eating
obj.sound();    // Woof
// new Animal();   // ERROR: abstract
```

- A class with **any** abstract method must be declared `abstract`.
- An abstract class may still have fields, constructors and finished methods, or even no abstract methods at all.
- A subclass that leaves an abstract method unimplemented must be `abstract` too.
- `abstract final` is a contradiction (must override, can't override), so it doesn't compile.

|Feature|Interface|Abstract class|
|---|---|---|
|`new` it directly|No|No|
|Instance fields|No|Yes|
|Constructors|No|Yes|
|Finished methods|Only `default`, `static`, `private`|Yes|
|A class can have|many (`implements`)|one (`extends`)|

Use an interface for a shared **contract**, and an abstract class when related classes share **state or code**.

### `final` classes

A `final` class can't be extended.

```java
public final class A { }
public class B extends A { }   // ERROR
```

|`final` on a|Means|
|---|---|
|variable|can't be reassigned ([[ch06-implementation-of-classes\|Ch 6]])|
|method|can't be overridden ([[ch09-inheritance\|Ch 9]])|
|class|can't be extended|

### Putting it together: shapes

```java
public interface Shape { int area(); }

public abstract class Rectangle implements Shape {
    private int width, height;
    public Rectangle(int width, int height) { this.width = width; this.height = height; }
    public int area()        { return width * height; }
    public String toString() { return "rectangle"; }
}

public class Square extends Rectangle {
    public Square(int size)  { super(size, size); }
    @Override public String toString() { return "square"; }
}
```

```mermaid
classDiagram
    Shape <|.. Rectangle
    Rectangle <|-- Square
    class Shape {
        <<interface>>
        +area() int
    }
    class Rectangle {
        <<abstract>>
        -width int
        -height int
        +area() int
        +toString() String
    }
    class Square {
        +toString() String
    }
```

*Figure 10.1: `Rectangle` implements the contract but stays abstract. `Square` inherits `area()` and overrides `toString()`.*

`Square` can't see `width` and `height` (they're `private`), so it passes them up with `super(size, size)`. Because `Square` extends a class that implements `Shape`, a `Square` **is a** `Shape` without saying `implements` again.

## Examples

#### Example 10.1: The Foo / Bar / Baz / Mumble trace

```java
class Foo {
    public void method1()    { System.out.println("foo 1"); }
    public void method2()    { System.out.println("foo 2"); }
    public String toString() { return "foo"; }
}
class Bar extends Foo {
    public void method2()    { System.out.println("bar 2"); }
}
class Baz extends Foo {
    public void method1()    { System.out.println("baz 1"); }
    public String toString() { return "baz"; }
}
class Mumble extends Baz {
    public void method2()    { System.out.println("mumble 2"); }
}

Foo[] pity = { new Baz(), new Bar(), new Mumble(), new Foo() };
for (int i = 0; i < pity.length; i++) {
    System.out.println(pity[i]);
    pity[i].method1();
    pity[i].method2();
    System.out.println();
}
```

Don't trace this line by line yet. First make a table of classes and methods, filling each square with what that class would print, inherited or not:

|Method|`Foo`|`Bar`|`Baz`|`Mumble`|
|---|---|---|---|---|
|`method1`|foo 1|foo 1|baz 1|baz 1|
|`method2`|foo 2|bar 2|foo 2|mumble 2|
|`toString`|foo|foo|baz|baz|

Now read the columns in array order:

|`i`|Object|Output|
|---|---|---|
|0|`Baz`|`baz`, `baz 1`, `foo 2`|
|1|`Bar`|`foo`, `foo 1`, `bar 2`|
|2|`Mumble`|`baz`, `baz 1`, `mumble 2`|
|3|`Foo`|`foo`, `foo 1`, `foo 2`|

Each group is followed by a blank line.

#### Example 10.2: How many objects?

Here `Shape` is an abstract class with `area(a, b)`, where `Triangle` returns `0.5*a*b` and `Rectangle` returns `a*b`:

```java
Shape tri = new Triangle();
Shape rect = new Rectangle();
for (int i = 0; i < 5; i++) {
    Shape shp = i % 2 == 0 ? tri : rect;
    System.out.println(shp.area(5, 10));
}
```

Prints `25.0`, `50.0`, `25.0`, `50.0`, `25.0`. Only **two** objects exist: the loop just re-points `shp`.

```java
for (int i = 0; i < 5; i++) {
    Shape shp = i % 3 == 0 ? new Triangle() : new Rectangle();
    System.out.println(shp.area(4, 12));
}
```

Prints `24.0`, `48.0`, `48.0`, `24.0`, `48.0`. This one creates **five** objects, one per pass. Count the `new`s that actually run, not the references.

#### Example 10.3: `super` chains in an array

```java
class A { public int getVal() { return 1; } }
class B extends A { public int getVal() { return 1 + super.getVal(); } }
class C extends B { public int getVal() { return 1 + super.getVal(); } }

A[] x = { new A(), new B(), new B(), new C() };
int sum = 0;
for (A a : x) sum += a.getVal();
System.out.println(sum);
```

|Object|`getVal()`|Running sum|
|---|---|---|
|`A`|1|1|
|`B`|1 + 1 = 2|3|
|`B`|2|5|
|`C`|1 + (1 + 1) = 3|8|

Prints `8`.

#### Example 10.4: Which statements compile?

With the shapes from Figure 10.1, treating each case separately:

```java
Rectangle r = new Rectangle(3, 3);   // 1
Shape p = new Shape(3, 3);           // 2
Shape q = new Square(3);             // 3
System.out.println(q.toString());
```

|Case|Result|Why|
|---|---|---|
|1|**Compile error**|`Rectangle` is abstract|
|2|**Compile error**|`Shape` is an interface|
|3|prints `square`|`Square` overrides `toString()`|

`q.toString()` is allowed even though `Shape` doesn't declare it, because every object has `Object`'s public methods. `q.area()` would give `9`.

#### Example 10.5: Fill in the blanks (smartphone)

The blanks are shown in the comments. The program must print `Price after 2 years:385.0`.

```java
interface SmartPhone {                       // interface
    String GPS = "Google Maps";
    public double Depreciate(int year);
}
abstract class AndroidPhone {                // abstract
    String IMEI;
    public AndroidPhone(String IMEI) { this.IMEI = IMEI; }
    public abstract String PressPowerButton();   // String, PressPowerButton()
}
class SamsungPhone extends AndroidPhone      // AndroidPhone
        implements SmartPhone {              // SmartPhone
    double price;
    public SamsungPhone(String IMEI, double price) {
        super(IMEI);                         // super(IMEI)
        this.price = price;                  // this.price
    }
    public String PressPowerButton() { return "shutting down"; }
    public double Depreciate(int year) {     // int
        return (price * 0.7) / year;         // 0.7, year
    }
}

SamsungPhone s = new SamsungPhone("111000", 1100);
System.out.println("Price after 2 years:" + s.Depreciate(2));
```

#### Example 10.6: Find the errors

```java
interface Device {
    void handleInput();
    protected void screenType();
    abstract double powerUsage() {}
}
class TouchDevice implements Device {
    protected double power;
    protected void handleInput() {}
    public int screenType() {}
}
class MobileDevice extends TouchDevice {
    public MobileDevice() { power = 30; }
    public void handleInput() {}
    public double powerUsage() { return power; }
}
```

|Where|Problem|
|---|---|
|`Device.screenType`|interface methods can't be `protected`|
|`Device.powerUsage`|an abstract method can't have a body|
|`TouchDevice.handleInput`|narrows `public` to `protected`|
|`TouchDevice.screenType`|returns `int` where the interface says `void` (and never returns)|
|`TouchDevice`|a concrete class that never implements `powerUsage`|

One fix, keeping `MobileDevice` as it is:

```java
interface Device {
    void handleInput();
    void screenType();
    double powerUsage();
}
abstract class TouchDevice implements Device {   // abstract: may leave powerUsage out
    protected double power;
    public void handleInput() {}
    public void screenType() {}
}
```

#### Example 10.7: Abstract and final together

```java
abstract class Demo {
    public int a;
    Demo() { a = 10; }
    abstract public void set();
    abstract final public void get();
}
class Test extends Demo {
    public void set(int a) { this.a = a; }
    final public void get() { System.out.println("a = " + a); }
}
```

It doesn't compile, for two reasons: `abstract final` is contradictory, and `set(int)` doesn't override `set()`. Change the declarations to `public abstract void set(int a);` and `public abstract void get();`. Then `set(20)` followed by `get()` prints `a = 20`. A concrete implementation is allowed to be `final`.

## Key syntax

```java
interface I { void f(); int LIMIT = 10; }
interface J extends I { void g(); }

abstract class B { abstract void h(); }

class C extends B implements J {
    void h() { }
    public void f() { }
    public void g() { }
}

final class D { }

I ref = new C();          // upcast
C c = (C) ref;            // downcast
```

## Common mistakes

- Thinking the **reference** type picks the method body (the object does)
- Calling a method the reference type doesn't declare
- `new` on an interface or abstract class
- Leaving `public` off a method that implements an interface
- Writing `interface J implements I`
- Trying to assign to an interface field (it's a constant)
- Expecting fields to be polymorphic
- Counting loop passes or variables as objects instead of counting `new`
- Trying to trace output for code that doesn't compile
