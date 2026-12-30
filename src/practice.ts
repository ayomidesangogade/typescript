let name: string = "Ayomide";
let age: number = 12;
let work: number | string = 12;
let isTrue: boolean = false;
let requestStatus: "pending" | "approved" | "confirmed" = "pending";
let arr: (number | string)[] = [1, "win", 2];
let car: {brand: string; year: number; colour: string} = {brand: "Toyota", year: 1212, colour: "blue"};
let walk: {side: string} = {side: "left"};
let arr2: ({brand: string; year: number; colour: string} | {side: string})[] = [car, walk];

type Book = {
    id: number;
    name: string;
    price: number;
};

const book1: Book = {
    id: 1,
    name: "how to cook a dragon",
    price: 15
};
const book2: Book  = {
    id: 2,
    name: "the secret life of unicorns",
    price: 15
};
const discountedBook: Book & { discount: number } = {
    id: 3,
    name: "Gnomes vs. Goblins: The Ultimate Guide",
    price: 15,
    discount: 0.15
};