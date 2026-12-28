let awesomeName:string = 'shakeAndBake'
awesomeName = 'something'
awesomeName = awesomeName.toUpperCase();
console.log(awesomeName);

let amount: number = 20;
amount = 12 - 1;

let isAwesome: boolean = true;
isAwesome = false;

console.log(2 + '1')

// union
let tax:number | string = 10;
tax = 100
tax = '$10'

let requestStatus: 'pending' | 'success' | 'error' = 'pending';
requestStatus = 'success'

let notSure:any = 4;
console.log(notSure);

const books = ['1984', 'Brave New World', 'Farenheit 451'];

let foundBook: string | undefined;

for (let book of books) {
    if (book === '1984') {
        foundBook = book;

        foundBook = foundBook.toUpperCase();
        break;
    }
}

console.log(foundBook?.length);

// arrays
let prices: number[] = [100, 75, 42];
// prices.push("hello");

let fruit: string[] = ['apple', 'orange'];

// let randomValues:[] = [] empty array
let names = ['peter', 'susan', 1];
let array:(number | string)[] = ['peter', 'susan', 1];

// objects
let car: { brand: string; year: number; colour: string } = { brand: 'toyota', year: 2020, colour: "yellow" };
car.brand = "ford";

let car1: { brand: string; year: number } = { brand: "audi", year: 2022 }

let book = { title: 'book', cost: 20 };
let pen = { title: 'pen', cost: 10 };
let notebook = { title: 'notebook' };

let items: { readonly title: string; cost?: number }[] = [book, pen, notebook];

const calculateDiscount = (price: number): number => {
    return price * 0.9;
}

const finalPrice = calculateDiscount(200);
console.log(finalPrice);

function calculatePrice(price: number, discount?: number): number {
    return price - (discount || 0);
}

let priceAfterDiscount = calculatePrice(100, 20);

function calculateScore(initialScore: number, penaltyPoints: number = 0): number {
    return initialScore - penaltyPoints;
}

let scoreAfterPenalty = calculateScore(100, 20);
let scoreWithoutPenalty = calculateScore(300);

function sum(message: string, ...numbers: number[]): string {
    const doubled = numbers.map((num) => num * 2);
    console.log(doubled);

    let total = numbers.reduce((previous, current) => {
        return previous + current;
    }, 0);
    return `${message}${total}`;
}

let result = sum("The total is : ", 1,2,3,4,5);
console.log(result);