// let a:number=12
import { name } from './export';

// console.log(a)

// let a:number[]=[1,2,3,4,5]

// console.log(a)

// let a: { name: string; address: string } = {
//   name: "nill",
//   address: "malda",
// };

// let a: number | string | number[] = [1, 2, 3, 4, 5, 6];

// console.log(a);

// let a: (number | string)[] = ["h", "o", 2, 7];
// console.log(a)


// type objectType={
//     name:string
//     address:string
// }

// let a:objectType={
//     name:"nill",
//     address:"malda"
// }

// type personType = {
//     name: string,
//     age: number
// }
// const person: personType = {
//     name: "saswata",
//     age: 25
// }
// let a = ((item: personType) => {
//     return `hello,My name is ${item.name} & age is ${item.age}`
// })
// console.log(a(person));


// type NameList = string[];

// let names: NameList = ["Alice", "Bob", "Charlie"];

//let NameList: (number | string)[] = ["h", "Bob", "Charlie", 2, 7];

// type Employee = {
//     id: number;
//     name: string;
//     department?: string; // optional
// };

// const emp: Employee = {
//     id: 1,
//     name: "Alice"
// };

// console.log(emp);

// interface objType {
//     name: string,
//     age: number
// }
// const obj: objType[] = [
//     {
//         name: "saswata",
//         age: 12
//     },
//     {
//         name: "apple",
//         age: 33
//     }
// ]
// console.log(obj);

// interface emp {
//     name: string,
//     age: number,
//     address: string
// }
// class manager implements emp {
//     constructor(
//         public name: string,
//         public age: number,
//         public address: string
//     )
//     {

//     }
// }
// let b = new manager("saswata", 32, "krish");
// console.log(b.name);

interface ContactInfo {
    email: string;
    phone: string;
}

interface Address {
    city: string;
    country: string;
}

interface Customer extends ContactInfo, Address {
    name: string;
}

const customer: Customer = {
    name: "Bob",
    email: "bob@example.com",
    phone: "123-456-7890",
    city: "Kolkata",
    country: "India",
};

console.log(customer);

class Animal {

    protected name:string
    
    constructor(name: string) {
        this.name = name;
    }

    protected speak(): void {
        console.log(`${this.name} makes a sound.`);
    }
}

class Cat extends Animal {
    meow(): void {
        this.speak();
        console.log(`${this.name} says meow`);
    }
}

const cat = new Cat("Whiskers");
cat.meow();
