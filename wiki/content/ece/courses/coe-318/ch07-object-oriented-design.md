---
title: "7. Object-Oriented Design"
tags:
  - coe318
---
## Overview

> [!info] Readings Reference ch. 6 · weeks 12–13

**Design** is deciding how a program will work before writing it: what classes it needs, what each one stores and does, and how they're connected. The tool for drawing that is a **UML class diagram**. This chapter covers the notation, the relationships between classes, and how to get a diagram out of a written description.

## Notes

### The development life cycle

|Stage|Question|Parking system example|
|---|---|---|
|**Requirement analysis**|**What** must it do? (not how)|visitors may park only 9 AM to 11 PM|
|**Design**|**How** will it do it?|`User`, `Visitor` and `ParkingSpot` classes|
|**Implementation**|write the code|Java that enforces the rules|
|**Testing**|does it do what it should?|try allowed and disallowed times ([[ch08-testing-with-junit\|Ch 8]])|
|**Deployment and maintenance**|release it, fix and extend it|new parking rules|

The stages feed back into each other. You rarely go through them once.

### UML class diagrams

**UML** (Unified Modeling Language) is a standard notation for documenting object-oriented designs. A class is a box with three compartments: **name**, **attributes**, **operations**.

```mermaid
classDiagram
    class Customer {
        -customerID: int
        -name: String
        +Customer()
        +authenticateCustomer(license: String) void
    }
    class Car {
        -license: String
        -carType: String
        +rentCar() boolean
    }
```

*Figure 7.1: Two classes. UML puts the name before the type, the opposite of Java.*

|Symbol|Visibility|Who can access it|
|---|---|---|
|`+`|public|everything|
|`-`|private|only that class|
|`#`|protected|subclasses (and, in Java, the same package)|
|`~`|package-private|the same package|

By convention, `static` members are underlined and abstract names are in *italics*.

The diagram gives **signatures**, not method bodies:

```java
class Customer {
    private int customerID;
    private String name;
    public Customer() { }
    public void authenticateCustomer(String license) { }
}
```

### Relationships between classes

|Relationship|Question to ask|Drawn as|Java sign|
|---|---|---|---|
|**Generalization**|Is A a kind of B?|solid line, hollow triangle at B|`extends`|
|**Realization**|Does A implement B?|dashed line, hollow triangle at B|`implements`|
|**Aggregation**|Is B a part of A?|solid line, hollow diamond at A (the whole)|field holding parts|
|**Association**|Is there a lasting link?|solid line|field|
|**Dependency**|Does A just use B to do something?|dashed line, open arrow at B|parameter or local variable|

```mermaid
classDiagram
    Employee <|-- Lawyer : generalization
    Shape <|.. Circle : realization
    Course o-- Student : aggregation
    Department --> Office : association
    LibraryUser ..> Book : dependency
```

*Figure 7.2: The five arrows. Triangles point at the parent or interface; the diamond sits at the whole.*

- **Dependency:** `LibraryUser.borrow(Book b)` needs `Book`, but a user isn't a book and doesn't consist of books. If the user **keeps** the books in a field, an association describes it better.
- **Aggregation:** a `Course` groups `Student`s, but deleting the course doesn't delete the students. An array field alone doesn't prove aggregation; the meaning does.
- **Composition** (filled diamond) is the stronger version, where the part can't outlive the whole. It's beyond this course.

> [!tip] Remembering the arrows: a **triangle** means family (solid for `extends`, dashed for `implements`), a **diamond** means a collection and sits on the owner, and a **dashed** line means a weak or temporary link with no inherited code or stored field.

### Multiplicity

A number at one end of a line says how many objects can take part.

|Label|Means|
|---|---|
|`1`|exactly one|
|`0..1`|optional|
|`0..*`|zero or more|
|`1..*`|at least one|
|`1..3`|one to three|

Read the label at the **far** end from the class you start at. Don't invent numbers the description doesn't support.

### From a description to a diagram

|Clue in the text|Likely means|Example|
|---|---|---|
|Noun|class or attribute|toy, name|
|Adjective, descriptive phrase|attribute or constraint|"3 years old"|
|Action verb|method|enters, parks|
|"is a", "kind of", "either ... or"|inheritance|a resident is a user|
|"has a", "consists of"|aggregation or attribute|a floor has spots|

The steps:

1. Read the whole description.
2. List the nouns as candidate classes.
3. Throw out the ones that are **redundant, irrelevant, vague**, or really **attributes, operations or roles**.
4. Find the relationships.
5. Give each method to the class responsible for the action.
6. Add attributes, types and visibility.
7. Add multiplicities that the text supports.
8. Check it is **necessary and sufficient**: nothing missing, nothing extra.

> [!tip] Not every noun is a class. `name`, `year` and `licence plate` are usually attributes. There is often more than one good answer, so state any assumption you make.

## Examples

#### Example 7.1: Parking garage

> Each floor in a parking garage can have multiple parking spots. A parking spot is identified by a number. A user can park or unpark. Reserved parking spots can be used by residents any time of the day. Visitor parking spots can be used by visitors from 9 AM to 11 PM. A user will have a license plate number for identification.

|Text|In the model|
|---|---|
|floor has multiple spots|`Floor` aggregates `ParkingSpot`|
|identified by a number|`number` attribute, `identify()`|
|park or unpark|`User.park()`, `User.unpark()`, which use a spot|
|residents, visitors|subclasses of `User`|
|reserved, visitor spots|subclasses of `ParkingSpot`|
|license plate|`plate` attribute, not a class|
|9 AM to 11 PM|a rule to enforce, not a class|

```mermaid
classDiagram
    Floor o-- "0..*" ParkingSpot
    User <|-- Resident
    User <|-- Visitor
    ParkingSpot <|-- ReservedSpot
    ParkingSpot <|-- VisitorSpot
    User ..> ParkingSpot
    class User {
        -plate: String
        +park() void
        +unpark() void
    }
    class Resident {
        +park() void
        +unpark() void
    }
    class Visitor {
        +park() void
        +unpark() void
    }
    class ParkingSpot {
        -number: String
        +identify() void
    }
```

*Figure 7.3: The garage. `0..*` assumes a floor may start with no spots.*

A matching Java skeleton:

```java
class Floor { private ParkingSpot[] spots; }

abstract class User {
    private String plate;
    public abstract void park();
    public abstract void unpark();
}
```

#### Example 7.2: Soccer league

> A soccer league, which has a name and year, is made up of at least 8 teams, where each team is composed of 11 players. A team has a name and is directed by one or more coaches. Players and coaches have a name and address. In addition, players have positions, while coaches have salaries. Soccer teams play games against each other. Each game has a score, a location and a time.

```mermaid
classDiagram
    SoccerLeague o-- "8..*" Team
    Team o-- "11" Player
    Team --> "1..*" Coach : directed by
    Team "2" -- "0..*" Game : plays
    LeagueMember <|-- Player
    LeagueMember <|-- Coach
    class SoccerLeague {
        -name: String
        -year: int
    }
    class Team {
        -name: String
        +play(game: Game) void
    }
    class LeagueMember {
        -name: String
        -address: String
    }
    class Player {
        -position: String
    }
    class Coach {
        -salary: double
    }
    class Game {
        -score: String
        -location: String
        -time: String
    }
```

*Figure 7.4: `LeagueMember` isn't in the text. It's an optional superclass so `name` and `address` are written once; repeating them in `Player` and `Coach` is also acceptable.*

#### Example 7.3: Education system

> The system keeps information about users and courses. For users, name, address, phone number and email address are saved. A user can be a student or a professor. A student has a student ID, and a professor has a salary. A course has a name and a number. When a student is enrolled in a course, the marks and the date of enrollment are recorded. Each course has at least one and at most three teachers.

```mermaid
classDiagram
    User <|-- Student
    User <|-- Professor
    Student "1" --> "0..*" Enrollment
    Enrollment "0..*" --> "1" Course
    Course "0..*" --> "1..3" Professor : taught by
    class User {
        -name: String
        -address: String
        -phoneNumber: String
        -emailAddress: String
    }
    class Student {
        -studentId: String
        +enroll(course: Course) void
    }
    class Professor {
        -salary: double
    }
    class Course {
        -name: String
        -number: String
    }
    class Enrollment {
        -marks: double[]
        -enrollmentDate: Date
    }
```

*Figure 7.5: `Enrollment` is its own class.*

Marks and enrollment date belong to a **student and course pair**. A student has different marks in different courses, and a course has different marks for different students, so neither class can hold them alone.

#### Example 7.4: Company

> A company consists of departments. Departments are located in one or more offices. One office acts as headquarters. Each department has a manager recruited from the set of employees.

This one has no worked solution from class, so treat it as one reasonable answer.

```mermaid
classDiagram
    Company o-- "1..*" Department
    Company o-- "0..*" Employee
    Department "0..*" --> "1..*" Office : located in
    Company --> "1" Office : headquarters
    Department --> "1" Employee : manager
```

*Figure 7.6: **Manager** and **headquarters** are roles, not classes. No attributes are given, so none are made up.*

Two rules the arrows can't show: the manager must be one of the company's employees, and headquarters must be one of its offices.

#### Example 7.5: Car rental system

> A rental system keeps a collection of cars and customers. A car is a sedan, SUV or truck, knows whether it is rented and can calculate its rental price. A sedan stores its number of doors, an SUV whether it is all-wheel drive, a truck its towing capacity. Customers register, update their profiles and request rentals. The system can search for a car or a customer.

Work in four passes:

|Step|Do this|Result here|
|---|---|---|
|1|classes (nouns)|`CarRentalManagementSystem`, `Car`, `Sedan`, `SUV`, `Truck`, `Customer`|
|2|attributes and methods|"profile" is data in `Customer`; "request a rental" is a method|
|3|inheritance|the three car types extend an abstract `Car`|
|4|aggregation and dependency|the system keeps lists; `Customer` only uses a `Car`|

```mermaid
classDiagram
    class Car {
        <<abstract>>
        -boolean rented
        +isRented() boolean
        +markRented()
        +calculateRentalPrice()* double
    }
    class Sedan {
        -int numDoors
        +calculateRentalPrice() double
    }
    class SUV {
        -boolean allWheelDrive
        +calculateRentalPrice() double
    }
    class Truck {
        -double towingCapacity
        +calculateRentalPrice() double
    }
    class Customer {
        -String name
        -String id
        +register()
        +updateProfile()
        +requestRental(Car c) double
    }
    class CarRentalManagementSystem {
        +searchCar(String id) Car
        +searchCustomer(String id) Customer
    }
    Car <|-- Sedan
    Car <|-- SUV
    Car <|-- Truck
    CarRentalManagementSystem o-- "0..*" Car
    CarRentalManagementSystem o-- "0..*" Customer
    Customer ..> Car
```

How the last two relationships look in Java:

```java
class CarRentalManagementSystem {
    private ArrayList<Car> cars = new ArrayList<>();             // aggregation: a field
    private ArrayList<Customer> customers = new ArrayList<>();
}

class Customer {
    public double requestRental(Car c) {                         // dependency: a parameter
        if (c.isRented()) return -1;                             // every path must return
        return c.calculateRentalPrice();
    }
}
```

`name` and `id` aren't in the description. They are an assumption, added so there is something to update and search by.

## Key syntax

```text
+ public    - private    # protected    ~ package

attribute:   visibility name: Type
operation:   visibility name(param: Type): ReturnType
```

|Relationship|Mermaid|
|---|---|
|B extends A|`A <\|-- B`|
|B implements A|`A <\|.. B`|
|whole has parts|`Whole o-- Part`|
|association|`A --> B`|
|dependency|`A ..> B`|

## Common mistakes

- Pointing the triangle at the child instead of the parent
- Putting the diamond at the part instead of the whole
- Turning every noun into a class
- Making a **role** (manager, headquarters) into a subclass for no reason
- Adding classes, attributes or methods the description never asked for
- Putting marks in `Student` or `Course` instead of the enrollment
- Leaving out visibility symbols or types
- Inventing multiplicities
