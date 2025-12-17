

interface User {
    name: string;
    age: number;
    isActive: boolean;
    email: string | number;
}

let loguser: User = {
    name: "Amit",
    age: 25,
    isActive: false,
    email: "suman@gmail.com"
}

console.log(loguser);