// const user: {
//   firstName: "MD"; // value => litaral type
//   midName?: string; //optional type
//   lastName: string;
//   age: number;
// } = {
//   firstName: "MD",
//   midName: "Muhibur",
//   lastName: "Mahin",
//   age: 22,
// };

// user.age = 33;

// console.log(user);

const user: {
  readonly firstName: string; // acces modifier
  midName?: string; //optional type
  lastName: string;
  age: number;
} = {
  firstName: "MD",
  midName: "Muhibur",
  lastName: "Mahin",
  age: 22,
};
// const{firstName,lastName,age} =user ;

user.age = 33;
// user.firstName = "MD"

console.log(user);
