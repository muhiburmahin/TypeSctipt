//union
type userRole = "admin" | "user" | "pass";

const userData = (role: userRole) => {
  if (role === "admin") {
    return "admin Deshbord";
  } else if (role === "user") {
    return "user Deshbord";
  } else if (role === "pass") {
    return "pass Deshbord";
  } else {
    return "gest Deshbord";
  }
};

console.log(userData("pass"));
// pass Deshbord

//intersection

type empolyy = {
  name: string;
  age: Number;
};

type manager = {
  dep: string;
  id: number;
};

type employeeMenager = empolyy & manager;

const myInfo: employeeMenager = {
  name: "Md",
  age: 22,
  dep: "cse",
  id: 202,
};
console.log(myInfo);

// pass Deshbord
// { name: 'Md', age: 22, dep: 'cse', id: 202 }