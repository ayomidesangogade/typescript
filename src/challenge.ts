// Challenge 1
let firstVariable: string = "Walk";
firstVariable = firstVariable.toLowerCase();
console.log(firstVariable);

let secondVariable: number = 2;
secondVariable = secondVariable + 3;
console.log(secondVariable);

let thirdVariable: boolean = true;
thirdVariable = true && false;
console.log(thirdVariable);

let orderStatus: 'processing' | 'shipped' | 'delivered';
orderStatus = 'processing';

let discount: number | string = 20;
discount = "20%";

let temperatures: number[] = [20, 25, 30];

let colours: string[] = ['red', 'yellow', 'blue'];

let mixedArray: (number | string)[] = [1, 'two', 3];

let bike: { brand: string; cost: number } = { brand: "yamaha", cost: 10 };

let laptop: { brand: string; cost: number } = { brand: "Dell", cost: 10 };
let laptop2: { brand: string; cost?: number } = { brand: "HP" };

let product1: {title: string; price: number} = { title: 'shirt', price: 20 };
let product2: {title: string} = { title: 'pants' };
let products: { title: string; price?: number }[] = [ product1, product2 ];
products.push({ title: "shoes", price: 12 });

const sayHi = (name: string) => {
    console.log("Hello there", name.toUpperCase());
}

sayHi("Ayomide");

let names: string[] = ["Ayomide", "Timi", "Enoch", "John"];

const nameChecker = (name: string): boolean => {
    return names.includes(name)
}

const nameToCheck = "Peter";

console.log(nameChecker(nameToCheck) ? `${nameToCheck} is in the list` : `${nameToCheck} is not in the list`);

function processInput(value: (string | number)): void {
    if (typeof value === "number") {
        console.log(`${value * 2}`);
    } else if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
}

processInput(24);
processInput("Ayomide");