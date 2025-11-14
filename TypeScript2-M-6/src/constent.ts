//constent
const addStudent = <T extends { name: string; id: number }>(studentInfo: T) => {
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
const student3 = {
  name: "2",
  id: 202,
  age: 22,
};
console.log(addStudent(student3));
//type asd = myCondition;
