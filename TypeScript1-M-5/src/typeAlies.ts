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

const user2: User = {
  id: 202,
  name: {
    firstName: "MD",
    midName: "Muhibur",
    lastName: "Nahid",
  },
  age: 17,
};

const user3: User = {
  id: 203,
  name: {
    firstName: "MD",
    midName: "Muhibur",
    lastName: "Nahid",
  },
  age: 20,
};

console.log(user1, user2, user3);
// console.log(user2);

// output {
//   id: 201,
//   name: { firstName: 'MD', midName: 'Muhibur', lastName: 'Mahin' },
//   age: 22
// } {
//   id: 202,
//   name: { firstName: 'MD', midName: 'Muhibur', lastName: 'Nahid' },
//   age: 17
// } {
//   id: 203,
//   name: { firstName: 'MD', midName: 'Muhibur', lastName: 'Nahid' },
//   age: 20
// }
