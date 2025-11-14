type myInfo = {
  name: string;
  age: number;
  id: number;
  dep: string;
  isGood: boolean;
};

type pickType = Pick<myInfo, "age" | "dep">;

type omitType = Omit<myInfo, "age">;

type requare = Required<myInfo>;

type partial = Partial<myInfo>;

type readonly = Readonly<myInfo>

const user1: pickType = {
  age: 22,
  dep: "fghgh",
};
// const user2: omitType ={

//     dep:"fghgh"

// }
