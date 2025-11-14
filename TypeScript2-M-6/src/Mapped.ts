const arrNum: number[] = [1, 2, 3, 4, 5];

const arrStr: string[] = arrNum.map((item) => item.toString());
console.log(arrStr);

type areaOfNumber = {
  height: number;
  width: number;
};

type areaOfStr = {
  [key in keyof areaOfNumber]: string;
};

type Area<T> = {
  [key in keyof T]: T[key];
};

const area1: Area<{ height: string; width: number }> = {
  height: "ee",
  width: 2,
};
