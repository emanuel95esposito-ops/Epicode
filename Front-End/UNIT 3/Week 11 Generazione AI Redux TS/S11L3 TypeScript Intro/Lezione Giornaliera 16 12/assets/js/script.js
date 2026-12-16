"use strict";
let myName = 'Pippo'; // tipo esplicito (con o senza valore iniziale)
console.log(myName);
let userName; // tipo non esplicitato, quindi any
userName = 'Paperino';
console.log(userName);
userName = 15;
console.log(userName);
let userEmail = 'pippo@pippo.com'; // inferenza di tipo: con il valore assegnato la variabile diventa del tipo del valore
console.log(userEmail);
userEmail = 12; // ERRORE (in sviluppo, non in produzione): il tipo number non è assegnabile al tipo string. Se non corretto, tsc compila comunque un JS valido
console.log(userEmail);
const nowDate = '16/12/2026'; // Con le costanti è inutile l'annotazione di tipo perché la costante deve essere subito definita, di conseguenza si sfrutta la type inference di TS
console.log(nowDate);
const title = document.querySelector('#title');
const PAGE_TITLE = 'Introduzione a TypeScript';
title.textContent = PAGE_TITLE;
let userSearch = 'Zio Paperone';
console.log(userSearch);
userSearch = 22;
console.log(userSearch);
let userDate = new Date();
console.log(userDate);
userDate = '16/12/2026';
console.log(userDate);
let fetchState = 'loading';
console.log(fetchState);
fetchState = 'compiled'; // ERRORE (in sviluppo, non in produzione): il tipo "compiled" non è assegnabile al tipo RequestState. Se non corretto, tsc compila comunque un JS valido);
console.log(fetchState);
// ARRAY
const numberArray = [];
numberArray.push(1, 2, 3, 4, 5);
console.log(numberArray);
numberArray.push('Pippo');
console.log(numberArray);
// Tipo misto: union type che "spegne" i controlli
const mixedArray = [];
mixedArray.push('Pippo', 'Pluto', 12, 'Paperino', false);
console.log(mixedArray);
mixedArray.push([1, 2, 3]); // Il tipo dovrebbe essere any[]
// TUPLA: array con lunghezza e tipo fissati per ogni posizione
const myTuple = ['Mario', 12, true];
myTuple.push(24); // Possibile, ma mai utilizzata: la tupla serve per vincolare un array a quantità e tipo di valori
myTuple[1] = 'Nicola'; // ERRORE: in quella posizione DEVE andarci un number
// OGGETTI
const newUser = {
    userName: 'Mario',
    userEmail: 'mario@rossi.com',
    userAge: 25,
    registered: false,
};
const firstObject = document.querySelector('#firstObject');
firstObject.textContent = `Nome: ${newUser.userName}, email: ${newUser.userEmail}`;
const myBooks = [
    {
        id: 1,
        title: 'Il nome della rosa',
        read: true,
    },
    {
        id: 2,
        title: 'Oceano Mare',
        year: 1997,
        read: true,
    },
    {
        id: 3,
        title: 'Francesco',
        year: 2026,
        read: false,
    },
];
const myLibrary = document.querySelector('#myLibrary');
for (let i = 0; i < myBooks.length; i++) {
    const newLi = document.createElement('li');
    let bookString = `${myBooks[i]?.title}`;
    switch (true) {
        case myBooks[i]?.year && myBooks[i]?.read === true:
            bookString += `, anno: ${myBooks[i]?.year}, da leggere`;
            break;
        case myBooks[i]?.year && myBooks[i]?.read === false:
            bookString += `, anno: ${myBooks[i]?.year}, letto`;
            break;
        case myBooks[i]?.read === true:
            bookString += ', letto';
            break;
        case myBooks[i]?.read === false:
            bookString += ', da leggere';
            break;
    }
    newLi.textContent = bookString;
    myLibrary?.appendChild(newLi);
}
const digitalBook = {
    id: 4,
    title: 'Kitchen',
    year: 1995,
    read: true,
    size: 25,
};
console.log(digitalBook);
const bookFromForm = {
    title: 'Francesco',
    year: 2025,
    read: true,
};
const modifiedBook = {
    year: 2021,
    read: false,
};
const textBook = {
    title: 'Seta',
    year: 2021,
};
// ENUM: se il primo elemento è un numero, gli altri si numerano da soli
var Months;
(function (Months) {
    Months[Months["Gennaio"] = 0] = "Gennaio";
    Months[Months["Febbraio"] = 1] = "Febbraio";
    Months[Months["Marzo"] = 2] = "Marzo";
    Months[Months["Aprile"] = 3] = "Aprile";
    Months[Months["Maggio"] = 4] = "Maggio";
    Months[Months["Giugno"] = 5] = "Giugno";
    Months[Months["Luglio"] = 6] = "Luglio";
    Months[Months["Agosto"] = 7] = "Agosto";
    Months[Months["Settembre"] = 8] = "Settembre";
    Months[Months["Ottobre"] = 9] = "Ottobre";
    Months[Months["Novembre"] = 10] = "Novembre";
    Months[Months["Dicembre"] = 11] = "Dicembre";
})(Months || (Months = {}));
console.log(Months);
// FETCH CON INTERFACE
const postComments = document.querySelector('#postComments');
const fetchError = document.querySelector('#fetchError');
const getComments = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        if (!response.ok)
            throw new Error(`HTTP ${response.status}`);
        // response.json è any; con l'interfaccia si indica come devono essere raccolti i dati
        const data = await response.json();
        printComments(data.slice(0, 50));
    }
    catch (err) {
        // nel catch err è unknown: prima di leggerne le proprietà va vincolato al tipo Error
        err instanceof Error
            ? (fetchError.textContent = err.message)
            : (fetchError.textContent = 'Errore sconosciuto');
    }
};
function printComments(commentsList) {
    commentsList.forEach((comment) => {
        const newP = document.createElement('p');
        newP.textContent = `Commento di ${comment.email}: ${comment.body}`;
        postComments?.appendChild(newP);
    });
}
getComments();
// FUNZIONI
const mySum = (num1, num2, num3) => {
    return num1 + num2 + (num3 ?? 0);
};
console.log(mySum(4, 9));
console.log(mySum(3, 5, 7));
// GENERICS: il tipo viene fissato quando l'elemento contrassegnato con il generic si utilizza
function myGenericList(list) {
    return list.at(0);
}
const numbersList = myGenericList([1, 2, 3]);
const stringList = myGenericList(['Pippo', 'Pluto', 'Paperino']);
console.log(numbersList, stringList);
const employees = [
    {
        name: 'Mario Rossi',
        office: 'Amministrazione',
        area: 'Napoli',
    },
    {
        name: 'Aldo Bianchi',
        office: 'Ragioneria',
        area: {
            city: 'Milano',
            prefix: '02',
        },
    },
    {
        name: 'Giovanna Neri',
        office: 'Risorse umane',
        area: 'Roma',
    },
];
console.log(employees);
