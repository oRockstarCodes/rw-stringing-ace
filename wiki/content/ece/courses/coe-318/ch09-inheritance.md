---
title: "9. Inheritance"
tags:
  - coe318
---
## Overview

> [!info] Readings Reference ch. 7, 9 · weeks 8–9

**Inheritance** lets one class reuse another. You write the shared code once in a **superclass**, and each **subclass** only writes what is new or different. This chapter covers `extends`, **overriding**, `super`, how constructors chain together, the `protected` modifier, and what does *not* behave the way you'd expect (`static` methods and fields).

## Notes

### The problem inheritance solves

A garage app needs cars and trucks. Written separately, the two classes are almost identical: both have a licence plate, a status, a number of wheels, a tank size, `getPlate()` and `getStatus()`. Only `reFuel()` really differs (gasoline vs diesel). Every shared fix has to be made twice, and adding a pickup truck means copying it all a third time.

The fix is to move the common parts into a `Vehicle` class and have the others **extend** it.

```java
public class Vehicle {
    String licensePlate;
    String status;
    int numWheels;
    int tankSize;
    public String getPlate()  { return licensePlate; }
    public String getStatus() { return status; }
    public void reFuel()      { System.out.println("Override this!"); }
}

public class Car extends Vehicle {
    @Override
    public void reFuel() { System.out.println("Fuel must be gasoline"); }
}

public class Truck extends Vehicle {
    @Override
    public void reFuel() { System.out.println("Fuel must be diesel"); }
}

public class SportsCar extends Car {
    @Override
    public void reFuel() { System.out.println("Only top-tier gasoline!"); }
}
```

```mermaid
classDiagram
    Vehicle <|-- Car
    Vehicle <|-- Truck
    Car <|-- SportsCar
    class Vehicle {
        +getPlate() String
        +reFuel() void
    }
    class Car {
        +reFuel() void
    }
    class Truck {
        +reFuel() void
    }
    class SportsCar {
        +reFuel() void
    }
```

*Figure 9.1: The arrow points from the subclass to the superclass. `SportsCar` gets everything from `Car`, which gets everything from `Vehicle`.*

|Word|Means|
|---|---|
|superclass / parent / base|the class being extended (`Vehicle`)|
|subclass / child / derived|the class doing the extending (`Car`)|
|inherits|gets the superclass's members without retyping them|

A class can `extends` **only one** class directly, but the chain can be as deep as you like.

### The is-a relationship

Only use inheritance when the subclass **is a** more specific kind of the superclass. A car *is a* vehicle, so `Car extends Vehicle` makes sense. A car has an engine, but it isn't one, so `Engine` should be an instance variable, not a superclass.

### Which method runs

The **most specific** version wins. Java looks in the object's own class first, then walks up to the parent, then the grandparent, until it finds the method.

```java
Vehicle v = new Vehicle();
Truck t = new Truck();
Car c = new Car();

v.reFuel();      // Override this!          (Vehicle's)
t.reFuel();      // Fuel must be diesel     (Truck's)
c.reFuel();      // Fuel must be gasoline   (Car's)
c.getPlate();    // Car has none, so Vehicle's runs
```

### Overriding and `@Override`

**Overriding** means the subclass replaces an inherited method with its own version. `@Override` is optional, but use it: it asks the compiler to check that you really are overriding something. Misspell the name or change a parameter type and you get a compile error instead of a silent second method.

|Rule for an override|Why|
|---|---|
|Same name|otherwise it's a different method|
|**Exactly** the same parameter list|otherwise it's an overload|
|Same return type (or a subtype of it)|`int g()` can't be overridden by `double g()`|
|Access **no more restrictive**|`public` can't become `protected` or `private`; widening is fine|
|Superclass method not `final`|`final` means "no overriding"|

```java
class Car     { protected void maxSpeed() { } }
class Ferrari extends Car { public void maxSpeed() { } }    // OK: wider access
// class Fiat extends Car { private void maxSpeed() { } }   // ERROR: narrower access
```

### Overriding vs overloading

[[ch03-variables\|Overloading]] is several methods with the same name and **different parameter lists**. Overriding is a subclass redoing the **same** signature.

```java
class Car     { public void maxSpeed(int s)   { System.out.println("Car int " + s); } }
class Ferrari extends Car {
    public void maxSpeed(float s) { System.out.println("Ferrari float " + s); }  // overload, not override
}

Car c = new Ferrari();
c.maxSpeed(5);                  // Car int 5
new Ferrari().maxSpeed(5.0f);   // Ferrari float 5.0
```

No error here: Java just treats them as two different methods.

||Overloading|Overriding|
|---|---|---|
|Where|same class (or inherited)|subclass vs superclass|
|Parameter list|must differ|must match|
|Chosen by|compiler, from the declared argument types|runtime, from the actual object|

### `private`, `public` and `protected`

A subclass object contains the superclass's `private` fields, but the subclass's code **can't name them**. Making them `public` lets everyone in. `protected` is the middle option: subclasses can use the member.

|Modifier|Same class|Same package|Subclass in another package|Everywhere|
|---|---|---|---|---|
|`private`|yes|no|no|no|
|*(none)*|yes|yes|no|no|
|`protected`|yes|**yes**|yes|no|
|`public`|yes|yes|yes|yes|

> [!warning] `protected` is not "subclasses only". Every class in the **same package** can use it too.

### Constructors and `super`

Constructors are **not** inherited. Instead, every subclass constructor runs a superclass constructor first, so the inherited part of the object is set up before the new part.

If you don't write a `super(...)` call, Java inserts `super()` (no arguments) for you:

```java
class A { A() { System.out.print("A is created; "); } }
class B extends A { B() { System.out.print("B is created; "); } }

new B();    // A is created; B is created;
```

If the superclass has **no** no-argument constructor, that hidden `super()` has nothing to call. You must write `super(...)` yourself, as the **first statement** (the course rule), or it won't compile. This is also how a subclass fills a `private` field it can't touch:

```java
public class Vehicle {
    private String licensePlate;
    protected int numWheels;
    protected int tankSize;

    public Vehicle(String licensePlate) { this.licensePlate = licensePlate; }
    public String getPlate() { return licensePlate; }
}

public class Car extends Vehicle {
    public Car(String licensePlate) {
        super(licensePlate);          // first line
        numWheels = 4;
        tankSize  = 65;
    }
}
```

> [!warning] Don't **redeclare** `int numWheels = 4;` inside `Car`. That creates a second field that hides the first one. Declare it once in `Vehicle` as `protected` and only **assign** it in the subclass.

`this(...)` is the same idea within one class: it calls another constructor of the **same** class, and also goes first.

### Tracing a constructor chain

The first line of a constructor is `this(...)`, `super(...)`, or the hidden `super()`. Calls go **up** first; bodies run on the way back **down**.

```java
class X { X() { System.out.print("X "); } }
class Y extends X {
    Y()      { this(5); System.out.print("Y "); }
    Y(int n) { System.out.print("Y" + n + " "); }
}

new Y();    // X Y5 Y
```

```mermaid
flowchart LR
    A["Y()"] -- "this(5)" --> B["Y(int n)"]
    B -- "hidden super()" --> C["X()"]
    C -. "1. prints X" .-> B
    B -. "2. prints Y5, then returns" .-> A
    A -. "3. prints Y" .-> D["done"]
```

`Y()` gets no hidden `super()` because its first line is already `this(5)`.

### `super.method()`

`super` also reaches the superclass's version of an overridden method, so you can add to it instead of copying it.

```java
@Override
public String getPlate() {
    return "The car's plate: " + super.getPlate();
}
```

`super` goes **one level up only**. There is no `super.super`.

### `final` methods

`final` on a method means subclasses can't override it. They still inherit and call it.

```java
class A { public final void f() { System.out.print("A f"); } }
class B extends A {
    // public void f() { }    // ERROR: f() is final
}
```

`final` on a whole class (no subclasses at all) is in [[ch10-polymorphism\|Ch 10]].

### Instance vs `static` methods

||Instance method|`static` method|
|---|---|---|
|Belongs to|an object|the class|
|Called on|an object: `d.bark()`|the class: `Dog.count()`|
|Needs `new` first|yes|no|
|Can use instance fields|yes|no, there's no particular object|

### `static` methods are hidden, not overridden

A `static` method belongs to the class, so the **declared type** of the reference picks it, not the object.

```java
class A { static void f() { System.out.print("A f is called; "); } }
class B extends A { static void f() { System.out.print("B f is called; "); } }

A a1 = new B();
a1.f();          // A f is called;     a1 is declared as A
B a2 = new B();
a2.f();          // B f is called;     a2 is declared as B
```

Mixing the two is an error: an instance method can't override a `static` one.

### Fields are never overridden

If a subclass declares a field with the same name, the object holds **both**, and the reference type decides which one you see.

```java
class A { int i = 10; }
class B extends A { int i = 20; }

A a = new B();
System.out.println(a.i);           // 10
System.out.println(((B) a).i);     // 20
```

A field is only duplicated when the subclass **declares** it again, with a type in front:

```java
class A { String label = "A"; String note = "A-note"; }
class B extends A {
    String label = "B";                 // second field, hides A's
    B() { note = "set by B"; }          // no type: changes the one inherited field
}

A ref = new B();
System.out.println(ref.label);          // A
System.out.println(ref.note);           // set by B
```

Inside a method, a plain field name means the field of the class the method is **written in**, or the one that class inherits.

### The `Object` class and `toString()`

A class with no `extends` still extends [[ch06-implementation-of-classes\|`Object`]]. So every class inherits `toString()`, which by default returns the class name, `@` and a hex number (something like `Loan@15037e5`). That's rarely useful, so override it:

```java
@Override
public String toString() { return "Loan of $" + amount; }
```

`println(obj)` calls `obj.toString()` for you.

### Worked design: the law firm

|Employee type|Rule|
|---|---|
|Every employee|40 hours, $50,000, 10 vacation days + 2 per year worked, yellow form|
|Lawyer|+$5,000 per year worked, +5 vacation days, pink form, can sue|
|Marketer|+$10,000, can advertise|
|Secretary|no seniority vacation, can take dictation|
|Legal secretary|a secretary with +$5,000, can file legal briefs|

```mermaid
classDiagram
    Employee <|-- Lawyer
    Employee <|-- Secretary
    Employee <|-- Marketer
    Secretary <|-- LegalSecretary
```

*Figure 9.2: `LegalSecretary` extends `Secretary` because a legal secretary **is a** secretary, and should get dictation for free.*

```java
public class Employee {
    private String name;
    private int id, years;
    public Employee(String name, int id, int years) {
        this.name = name; this.id = id; this.years = years;
    }
    public int getYears()           { return years; }
    public int getHours()           { return 40; }
    public double getSalary()       { return 50000.0; }
    public int getSeniorityBonus()  { return 2 * years; }
    public int getVacationDays()    { return 10 + getSeniorityBonus(); }
    public String getVacationForm() { return "yellow"; }
}

public class Lawyer extends Employee {
    public Lawyer(String name, int id, int years) { super(name, id, years); }
    @Override public double getSalary()       { return super.getSalary() + 5000 * getYears(); }
    @Override public int getVacationDays()    { return super.getVacationDays() + 5; }
    @Override public String getVacationForm() { return "pink"; }
    public void sue() { System.out.println("In court!"); }
}

public class Secretary extends Employee {
    public Secretary(String name, int id, int years) { super(name, id, years); }
    public Secretary(String name, int id)            { this(name, id, 0); }
    @Override public int getSeniorityBonus()         { return 0; }
    public void takeDictation(String text) { System.out.println("Dictation: " + text); }
}

public class Marketer extends Employee {
    public Marketer(String name, int id, int years) { super(name, id, years); }
    @Override public double getSalary() { return super.getSalary() + 10000.0; }
    public void advertise() { System.out.println("Advertising!"); }
}

public class LegalSecretary extends Secretary {
    public LegalSecretary(String name, int id) { super(name, id); }
    @Override public double getSalary() { return super.getSalary() + 5000.0; }
    public void fileLegalBriefs() { System.out.println("Brief filed!"); }
}
```

Two things worth noticing:

- Writing `super.getSalary() + 10000.0` instead of a fixed number means a company-wide raise is a **one-line** change in `Employee`.
- `Secretary` overrides only `getSeniorityBonus()`. The inherited `getVacationDays()` calls it, and Java runs the secretary's version, so the vacation days change without touching that method.

## Examples

#### Example 9.1: What does the law firm print?

```java
Employee[] staff = {
    new Lawyer("Lisa", 2222, 3),
    new Secretary("Al", 1111),
    new Marketer("Jack", 4444, 1),
    new LegalSecretary("Sara", 6666)
};
for (Employee e : staff)
    System.out.println(e.getSalary() + " " + e.getVacationDays() + " " + e.getVacationForm());
```

|Object|Salary|Vacation days|Form|
|---|---|---|---|
|`Lawyer`, 3 years|50000 + 3·5000 = `65000.0`|10 + 6 + 5 = `21`|`pink`|
|`Secretary`, 0 years|`50000.0`|10 + 0 = `10`|`yellow`|
|`Marketer`, 1 year|50000 + 10000 = `60000.0`|10 + 2 = `12`|`yellow`|
|`LegalSecretary`, 0 years|50000 + 5000 = `55000.0`|10 + 0 = `10`|`yellow`|

#### Example 9.2: A field with the same name, plus an overridden method

```java
class A {
    int i = 10;
    public void setI() { i = 0; }
}
class B extends A {
    int i = 20;
    @Override public void setI() { i = 10; }
}

A a = new B();
System.out.print(a.i + "; ");
a.setI();
System.out.print(a.i + "; ");
```

1. `a.i` is a **field**, so the declared type `A` picks it: `10`.
2. `a.setI()` is a **method**, so the object (`B`) picks it. `B.setI()` sets `B`'s own `i` to 10.
3. `a.i` still reads `A`'s field, which nobody touched: `10`.

Output: `10; 10;`

If `B` had **no** `setI()`, `A.setI()` would set `A`'s field, and the output would be `10; 0;`.

#### Example 9.3: Which lines compile?

```java
class Animal { }
class Horse extends Animal {
    public void eat()         { System.out.println("Horse eating hay"); }
    public void eat(String s) { System.out.println("Horse eating " + s); }
}

Animal h = new Horse();
h.eat();               // 1
h.eat("some thing");   // 2
```

**Neither.** The compiler only looks at the declared type, and `Animal` has no `eat` method at all. Add `public void eat()` to `Animal` and line 1 compiles (and prints `Horse eating hay`), but line 2 still doesn't.

#### Example 9.4: Does `final` stop the call?

```java
class A { public final void f() { System.out.print("A f is called; "); } }
class B extends A { public void f() { System.out.print("B f is called; "); } }

A a = new B();
a.f();
```

**Compile error** in `B`, so nothing prints. Always check that the code compiles before tracing it.

## Key syntax

```java
public class Child extends Parent {
    public Child(int x) {
        super(x);                 // superclass constructor, first statement
    }
    @Override
    public String toString() {
        return "Child " + super.toString();
    }
}
```

|Keyword|Meaning|
|---|---|
|`extends`|inherit from one superclass|
|`super(...)`|call a superclass constructor|
|`this(...)`|call another constructor of this class|
|`super.m()`|call the superclass's version of `m`|
|`protected`|same package and subclasses|
|`final` method|can't be overridden|

## Common mistakes

- Using inheritance for a **has-a** relationship
- Forgetting `super(...)` when the superclass has no no-argument constructor
- Putting `super(...)` anywhere but the first line
- Redeclaring an inherited field in the subclass instead of assigning it
- Trying to reach a `private` superclass field directly
- Changing the parameter list and thinking you overrode the method (leaving off `@Override` hides the mistake)
- Making an overriding method less accessible than the original
- Expecting fields or `static` methods to follow the object's type
- Writing `super.super`
