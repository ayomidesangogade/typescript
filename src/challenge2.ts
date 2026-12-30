interface Person {
    name: string;
};

interface DogOwner extends Person {
    dogName: string;
};

interface Manager extends Person {
    managePeople(): void;
    delegateTasks(): void;
};

const person: Person = {
    name: "john"
};

const dogOwner: DogOwner = {
    name: "susan",
    dogName: "rex"
};

const manager: Manager = {
    name: "bob",
    managePeople() {
        console.log("Managing People...");
    },
    delegateTasks() {
        console.log("Delegating Tasks...");
    },
};

function getEmployee(): Person | Manager | DogOwner {
    let randomNumber: number = Math.random();

    if (randomNumber < 0.33) {
        return person;
    } else if (randomNumber < 0.66) {
        return dogOwner;
    } else {
        return manager;
    }
};

const employee: Person | Manager | DogOwner = getEmployee();

function isManager(obj: Person | Manager | DogOwner): obj is Manager {
    return "managePeople" in obj;
};

if (isManager(employee)) {
    employee.delegateTasks();
}