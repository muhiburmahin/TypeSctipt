type student = {
  name: string;
  id: number;
  age: number;
};

type newType1 = "name" | "id" | "age";
type newType2 = keyof student;

const myType: newType2 = "name";

type User = {
  id: number;
  name: {
    firstName: string;
    midName: string;
    lastName: string;
  };
  age: number;
};

const user1: User = {
  id: 201,
  name: {
    firstName: "MD",
    midName: "Muhibur",
    lastName: "Mahin",
  },
  age: 22,
};

const keyofUser = (obj: User, key: keyof User) => {
  return obj[key];
};

const result = keyofUser(user1, "age");
// console.log(result);

const getPoor = <x>(obj: x, key: keyof x) => {
  return obj[key];
};

// const result1 = getPoor(user1, "name");

// console.log(result1);

const product = {
  brand: "hp",
};

const students = {
  name: "Alvi",
  id: 5530,
  class: "Eight",
};

const result2 = getPoor(product, "brand");
const result3 = getPoor(students, "class");
console.log(result2, result3);
// hp Eight

//enam
//enam

enum userRole {
  Admin = "Admin",
  Editor = "Editor",
  Viewer = "Viewer",
}
const canEdi = (role: userRole) => {
  if (role === userRole.Admin || role === userRole.Editor) {
    return true;
  }
  return false;
};

//console.log(canEdit(userRole.Admin));

//asConstent
const userRolee = {
  Admin: "Admin",
  Editor: "Editor",
  Viewer: "Viewer",
} as const;

var canEdit = function (role: userRole) {
  if (role === userRole.Admin || role === userRole.Editor) {
    return true;
  }
  return false;
};

console.log(canEdit(userRole.Admin));
