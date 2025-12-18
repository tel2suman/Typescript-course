"use strict";
// let a:number=12
Object.defineProperty(exports, "__esModule", { value: true });
const person = {
    name: "saswata",
    age: 25
};
let a = ((item) => {
    return `hello,My name is ${item.name} & age is ${item.age}`;
});
console.log(a(person));
let names = ["Alice", "Bob", "Charlie"];
const emp = {
    id: 1,
    name: "Alice"
};
console.log(emp);
