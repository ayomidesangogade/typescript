let person: [string, number] = ["john", 25];

let date: [number, number, number] = [12, 17, 2001];
date.push(34);

function getPerson(): [string, number] {
    return person;
};

let randomPerson = getPerson();
console.log(randomPerson[0]);
console.log(randomPerson[1]);

let susan: [string, number?] = ["susan"];
console.log(susan);