// Object => interface
// array & function => type Alice    use korbo

type User = {
  id: number;
  name: string;
};

type Role = {
  role: "admin" | "user";
};

type newType = User & Role;

const user1: newType = {
  id: 201,
  name: "MD",
  role: "admin",
};

const user2: User = {
  id: 202,
  name: "MD",
};
// console.log(user1);

//interface
interface IUser {
  name: string;
  age: number;
}

interface newInterface extends IUser {
  role: "admin" | "user";
}

const user11: newInterface = {
  name: "MD",
  age: 22,
  role: "user",
};

console.log(user11);
//{ name: 'MD', age: 22, role: 'user' }

//function using interface
interface Iadd {
  (num1: number, num2: number): number;
}

const add: Iadd = (num1, num2) => num1 + num2;

console.log(add(3, 5));
console.log(add(7, 5));

const sub: Iadd = (num1, num2) => num1 - num2;

console.log(sub(3, 5));

// { name: 'MD', age: 22, role: 'user' }
// 8
