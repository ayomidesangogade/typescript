// Interface - Fundamentals

// allow to setup shape for objects (only objects)
interface Book {
    readonly isbn: number;
    title: string;
    author: string;
    genre?: string;
    printAuthor(): void;
    printTitle(message: string): string;
    printSomething: (someValue: number) => number;
};

const deepWork: Book & { price: number } = {
    isbn: 9781455586691,
    title: "Deep Work",
    author: "Cal Newport",
    genre: "Self-help",
    price: 100,
    printAuthor() {
        console.log(this.author);
    },
    printTitle(message) {
        return `${this.title} ${message}`
    },
    // first option
    // printSomething: function (someValue) {
    //     return someValue;
    // }
    // second option
    // printSomething: (someValue) => {
    //     return someValue;
    // }
    // third option
    printSomething(someValue) {
        return someValue;
    }
};

deepWork.printAuthor();
const result = deepWork.printTitle("is an awesome book.");
console.log(result);
console.log(deepWork.printSomething(34));

interface Person {
    name: string;
    getDetails(): string;
};

interface DogOwner {
    dogName: string;
    getDogDetails(): string;
};

interface Person {
    age: number
}

const person: Person = {
    name: "john",
    age: 30,
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
};

interface Employee extends Person {
    employeeId: number;
};

const employee: Employee = {
    name: "jane",
    age: 28,
    employeeId: 123,
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, EmployeeId: ${this.employeeId}`;
    },
};

console.log(person, employee);

interface Manager extends Person, DogOwner {
    managePeople(): void;
}

const manager: Manager = {
    name: "john",
    age: 30,
    dogName: "rex",
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}`;
    },
    getDogDetails() {
        return `Name: ${this.dogName}`;
    },
    managePeople() {
        console.log("Managing people...");
    }
};

manager.managePeople();