// object destructur
const myInfo = {
  name: "Md Mahin",
  age: 22,
  uniInfo: {
    id: 202,
    dep: "CSE",
    batch: 60,
  },
};

const { age: myAge, name } = myInfo;

const {
  uniInfo: { id, dep: myDep },
} = myInfo;

// console.log(myInfo.uniInfo.batch);
// console.log(myAge);
// console.log(name);
// console.log(id);
// console.log(myDep);

// 60
// 22
// Md Mahin
// 202
// CSE

//array destructer

const arr = [1, 2, 3, 4];
const [xyz, myArr, , asd] = arr;

console.log(myArr);
console.log(xyz);
console.log(asd);

// 2
// 1
// 4
