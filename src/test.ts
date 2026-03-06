// Test basic TypeScript syntax (native TS only)
interface Person {
  name: string;
  age: number;
}

const person: Person = { 
  name: "test-user", 
  age: 20 
};

console.log("Native TS test result:", person);