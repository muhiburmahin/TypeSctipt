// class Parent {
//   name: string;
//   age: number;
//   id: number;

//   constructor(name: string, age: number, id: number) {
//     (this.name = name), (this.age = age), (this.id = id);
//   }

//   olosh() {
//     console.log(
//       `${this.name} one of the most olosh student. his age ${this.age} & he sleep e.d`
//     );
//   }
// }

// class student extends Parent {}

// class Teacher extends Parent {
//   constructor(name: string, age: number, id: number) {
//     super(name, age, id);
//   }

//   takeClass(n: Number) {
//     console.log(`${this.name} ${n} hour take class every day `);
//   }
// }

// const universel = (param: Parent) => {
//   param.olosh();
// };

// const person1 = new Parent("person", 20, 200);
// const person2 = new student("asd", 30, 300);
// const person3 = new Teacher("fgh", 40, 400);

// universel(person3);

// class Car {
//   brand: string;
//   cc: number;

//   constructor(brand: string, cc: number) {
//     this.brand = brand;
//     this.cc = cc;
//   }
//   mejarCc() {
//     console.log(`${this.brand} er cc ${this.cc}`);
//   }
// }

// class Totyta extends Car {}

// const car1 = new Car("BMW", 250);
// const Totyta1 = new Car("T-200", 300);

// Totyta1.mejarCc();
// car1.mejarCc();

class Car {
  mejarCc() {
    return 0;
  }
}

class Totyta extends Car {
  cc: number;

  constructor(cc: number) {
    super();
    this.cc = cc;
  }

  mejarCc() {
    return this.cc;
  }
}

class BMW extends Car {
  cc: number;
  cc1: number;

  constructor(cc: number, cc1: number) {
    super();
    this.cc = cc;
    this.cc1 = cc1;
  }

  mejarCc() {
    return this.cc + this.cc1;
  }
}

const getCC = (item: Car) => {
  console.log(item.mejarCc());
};

const Car1 = new Car();
const Totyta1 = new Totyta(200);
const Totyta2 = new Totyta(2000);
const BMW1 = new BMW(100, 200);

getCC(BMW1);
