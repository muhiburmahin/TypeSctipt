//Class
// class student {
//   name: string;
//   age: number;
//   id: number;

//   constructor(name: string, age: number, id: number) {
//     (this.name = name), (this.age = age), (this.id = id);
//   }

//   olosh(p: number) {
//     console.log(
//       `${this.name} one of the most olosh student. his age ${this.age} & he sleep e.d ${p}`
//     );
//   }
// }

// const student1 = new student("Md", 22, 202);
// const student2 = new student("XYz", 222, 20);
// student2.olosh(10);

// class Teacher {
//   name: string;
//   age: number;
//   id: number;
//   dep: string;

//   constructor(name: string, age: number, id: number, dep: string) {
//     (this.name = name), (this.age = age), (this.id = id), (this.dep = dep);
//   }

//   olosh(p: number) {
//     console.log(
//       `${this.name} one of the most olosh student. his age ${this.age} & he sleep e.d ${p}`
//     );
//   }

//   takeClass(n: Number) {
//     console.log(`${this.name} ${n} hour take class every day `);
//   }
// }

// const Teacher1 = new Teacher("Smaet Teacher", 44, 2, "CSE");
// Teacher1.takeClass(4);
// Teacher1.olosh(22);

class Parent {
  name: string;
  age: number;
  id: number;

  constructor(name: string, age: number, id: number) {
    (this.name = name), (this.age = age), (this.id = id);
  }

  olosh(p: number) {
    console.log(
      `${this.name} one of the most olosh student. his age ${this.age} & he sleep e.d ${p}`
    );
  }
}

class student extends Parent {}

const student1 = new student("Md", 22, 202);
const student2 = new student("XYz", 222, 20);
student2.olosh(10);

class Teacher extends Parent {
  dep: string;

  constructor(name: string, age: number, id: number, dep: string) {
    super(name, age, id);

    this.dep = dep;
  }

  takeClass(n: Number) {
    console.log(`${this.name} ${n} hour take class every day `);
  }
}

const Teacher1 = new Teacher("Smaet Teacher", 44, 2, "CSE");
Teacher1.takeClass(4);
Teacher1.olosh(22);
