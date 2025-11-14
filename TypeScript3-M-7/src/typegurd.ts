type xyz = number | string;

const add = (num1: xyz, num2: xyz) => {
  if (typeof num1 === "number" && typeof num2 === "number") {
    return num1 + num2;
  } else {
    return num1.toString() + num2.toString();
  }
};

// console.log(add(3, "3"));
// console.log(add(3, 5));

//in gured
class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  getSleep(n: number) {
    console.log(`${this.name} sleep everyday ${n} hour.`);
  }
}

class Student extends Person {
  constructor(name: string) {
    super(name);
  }
  Study(n: number) {
    console.log(`${this.name} study everyday ${n} hour.`);
  }
}

class Teacher extends Person {
  constructor(name: string) {
    super(name);
  }
  takeClass(n: number) {
    console.log(`${this.name} take class everyday ${n} hour.`);
  }
}

const userInfo = (user: Person) => {
  if (user instanceof Student) {
    user.Study(12);
  } else if (user instanceof Teacher) {
    user.takeClass(6);
  } else {
    user.getSleep(8);
  }
};

//const user1 = new Student("Mahin");
const user1 = new Student("MRM");
const Teacher1 = new Teacher("super Teacher");
const Person1 = new Person("xyz");

userInfo(Person1);

// Teacher1.getSleep(8);
// Teacher1.takeClass(6);

// // console.log(user1);
// user1.Study(4);
// user1.getSleep(6);
