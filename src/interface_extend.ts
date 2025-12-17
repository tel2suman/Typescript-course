//import { name } from "./export";

interface Person  {
    name: string;
    age: number;
}

interface Employee extends Person {
    employeeId: number;
}

let employee1: Employee = {
    name: "john",
    age: 30,
    employeeId: 1234
}

console.log(employee1);