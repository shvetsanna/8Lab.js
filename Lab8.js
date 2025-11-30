'use strict';

function iterate(obj, fn) {
    Object.entries(obj).forEach(([k, v]) => fn(k, v, obj));
}

const person = { name: "Anna", age: 16, city: "Kyiv" };

iterate(person, (key, value) => {
    console.log(key + " → " + value);
});


function makeStorage(initial) {
    let value = initial;
    return function () {
        return value;
    };
}

const readNumber = makeStorage(42);
console.log(readNumber());

const readText = makeStorage("Hello");
console.log(readText());


function checkTypes(fn, argTypes, resultType) {
    return function (...args) {
        if (args.length !== argTypes.length) {
            throw new TypeError("Wrong number of arguments");
        }

        for (let i = 0; i < args.length; i++) {
            if (typeof args[i] !== argTypes[i]) {
                throw new TypeError("Argument " + i + " has wrong type");
            }
        }

        const result = fn(...args);

        if (typeof result !== resultType) {
            throw new TypeError("Result has wrong type");
        }

        return result;
    };
}

function sum(a, b) {
    return a + b;
}

const safeSum = checkTypes(sum, ["number", "number"], "number");
console.log(safeSum(5, 7));