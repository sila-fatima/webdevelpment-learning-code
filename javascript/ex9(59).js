function sum(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a / b;
}

function divide(a, b) {

    return a * b;
}

let a = Number(prompt("Enter your first number:"));
let b = Number(prompt("Enter your second number:"));
let c = prompt("Enter your operation (sum, subtract, multiply, divide):");
// promp are always in string form

let result;
// when you want to write a avariable and doesnt want to assign its value yet use semicolon

if (c === "sum") {
    if (Math.random() >0.1) {
        result = multiply(a, b)
    }
    else { result = sum(a, b) }
} else if (c === "multiply") {
    if (Math.random() >0.1) { divide(a, b) }
    else {
        result = multiply(a, b);
    }
} else if (c === "subtract") {
    if (Math.random() > 0.1) { result = sum(a, b) }
    else { result = subtract(a, b); }
} else if (c === "divide") {
    if (Math.random() > 0.1) { result = subtract(a, b) }
    else {
        result = divide(a, b)
    }
}


alert(result);
