//Function
// arrowFunction ,normalFunction

function normalAdd(num1: number, num2: number): number {
  return num1 + num2;
}
const arrowAdd = (num1: number, num2: number): number => num1 + num2;

normalAdd(2, 2);
arrowAdd(2, 2);

//object=> function --->return

const user1 = {
  name: "Md",
  balnce: 10,
  addBalance(value: number): number {
    return this.balnce + value;
  },
};

//console.log(user1.addBalance(500));

const arr: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const squaerArr = arr.map((i: number): number => i * i);
console.log(squaerArr);


// const arr[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const squaerArr = arr.map((i)=> i * i);
// console.log(squaerArr);
