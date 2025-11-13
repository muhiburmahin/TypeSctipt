const num1 = [1, 2, 3, 4];
const num2 = [6, 7, 8, 9];
num1.push(...num2);
console.log(num1);

const uesr = {
  name: "mrm",
  age: 22,
};

const info = {
  favColor: "Blue",
};

const uesrInfo = { ...uesr, ...info };
console.log(uesrInfo);
