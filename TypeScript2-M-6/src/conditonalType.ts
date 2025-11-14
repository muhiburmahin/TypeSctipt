// conditonal type

type createType = {
  name: string;
  nickName: string;
  age: number;
};

type myCondition<T> = T extends keyof createType ? true : false;

type asd = myCondition<"age">;
