// ?: tetnary operator

const ternary = (age: number) => {
  return age >= 21 ? "Yes" : "NO";
};

console.log(ternary(100));

const ternaryy = (num: number) => {
  const res = num % 2 == 0 ? "even" : "odd";
  return res;
};

console.log(ternaryy(101));

// Yes
// odd

//??: lalish operator

const value = undefined;

const asd = value ?? "null or undefinde";

console.log(asd);
//null or undefinde

// ?. optional chining

const user: {
  firstName: "MD"; // value => litaral type
  midName?: string; //optional type
  lastName: string;
  age: number;
} = {
  firstName: "MD",
  midName: "Muhibur",
  lastName: "Mahin",
  age: 22,
};

const option = user?.midName;
console.log(option);
//Muhibur
