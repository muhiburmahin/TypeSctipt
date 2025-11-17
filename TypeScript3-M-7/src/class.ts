//Class
class myInfo {
  name: string;
  age: number;
  id: number;

  constructor(name: string, age: number, id: number) {
    (this.name = name), (this.age = age), (this.id = id);
  }

  findElement() {
    console.log("this is my info");
  }
}

const mahin = new myInfo("Md", 22, 202);

const nahid = new myInfo("nahid", 17, 22);

console.log(mahin.age, mahin.id);
mahin.findElement();
console.log(nahid.age);

//Class
// class myInfo {
//   constructor(public name: string, public age: number, public id: number) {}

//   findElement() {
//     console.log("this is my info");
//   }
// }

// const mahin = new myInfo("Md", 22, 202);

// console.log(mahin.age, mahin.id);
// mahin.findElement();
