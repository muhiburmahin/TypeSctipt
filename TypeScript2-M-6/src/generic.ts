//generic

type Generic<T> = Array<T>;

const first: Generic<number> = [1, 2, 3, 4];
const second: Generic<string> = ["a", "b", "c", "d"];

type makeType<a, b> = [a, b];

const user1: makeType<number, number> = [2, 3];
const user2: makeType<string, number> = ["s", 2];
const user3: makeType<number, number> = [2, 2];

const people: Generic<{ name: string; age: number; city: string }> = [
  { name: "Alice", age: 25, city: "New York" },
  { name: "Bob", age: 30, city: "London" },
  { name: "Charlie", age: 22, city: "Paris" },
  { name: "Diana", age: 28, city: "Tokyo" },
  { name: "Ethan", age: 35, city: "Sydney" },
];

//generic with  interface
//generic with  interface
//generic with  interface

interface User<T> {
  id: number;
  name: {
    firstName: string;
    midName: string;
    lastName: string;
  };
  age: number;
  cetagori: T;
}

type foccinirwatch = {
  ceta: string;
  quantity: number;
};

const users1: User<foccinirwatch> = {
  id: 201,
  name: {
    firstName: "MD",
    midName: "Muhibur",
    lastName: "Mahin",
  },
  age: 22,
  cetagori: {
    ceta: "elsckteonic",
    quantity: 5,
  },
};

const users2: User<{
  ceta: string;
  quantity: number;
  isGood: boolean;
}> = {
  id: 201,
  name: {
    firstName: "MD",
    midName: "Muhibur",
    lastName: "Mahin",
  },
  age: 22,
  cetagori: {
    ceta: "elsckteonic",
    quantity: 5,
    isGood: true,
  },
};

//generic with  function
//generic with  function
//generic with  function

const genericWithFunction = <x, y>(param1: x, param2: y) => {
  return [param1, param2];
};

console.log(genericWithFunction(true, "asd"));
//[ true, 'asd' ]

const addStudent = <T>(studentInfo: T) => {
  return {
    course: "next level 2",
    ...studentInfo,
  };
};
const student1 = {
  name: "1",
  id: 201,
};
const student2 = {
  name: "2",
  id: 202,
};

console.log(addStudent(student1));

// [ true, 'asd' ]
// { course: 'next level 2', name: '1', id: 201 }
