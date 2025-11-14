import type { Generic } from "./generic";

let anything: any;
anything = "Nahid";

const kgToGMConverter = (input: string | number): string | undefined => {
  if (typeof input === "number") {
    try {
      return;
    } catch (error) {}
    input * 1000;
  } else if (typeof input === "string") {
    const [value] = input.split(" ");
    return `Converted output is: ${Number(value) * 1000}`;
  }
};

const result1 = kgToGMConverter(2) as unknown as number;

console.log({ result1 });

const result2 = kgToGMConverter("2 kg") as string;

console.log({ result2 });
const people: Generic<{ name: string; age: number; city: string }> = [
  { name: "Alice", age: 25, city: "New York" },
  { name: "Bob", age: 30, city: "London" },
  { name: "Charlie", age: 22, city: "Paris" },
  { name: "Diana", age: 28, city: "Tokyo" },
  { name: "Ethan", age: 35, city: "Sydney" },
];
