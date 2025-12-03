const clearBtn = document.querySelector("#clear-btn");
const equalBtn = document.querySelector("#equal-btn");
const deleteBtn = document.querySelector("#delete");
const numberBtns = document.querySelectorAll(".number-btn");
const operatorBtns = document.querySelectorAll(".operator-btn");
const display = document.querySelector("#display");

let currentInput = "";
let currentOperation = "";
let previousInput = "";
let justCalculated = false;


   function appendNumber(number) {
    // If result was shown and user starts typing digits → start fresh
    if (justCalculated) {
        currentInput = "";
        previousInput = "";
        currentOperation = "";
        justCalculated = false;
    }

    // Prevent multiple decimals
    if (number === "." && currentInput.includes(".")) return;

    if (number === "." && currentInput === "") {
        currentInput = "0.";
    } else {
        currentInput += number;
    }

    display.value = `${previousInput} ${currentOperation} ${currentInput}`;
}


function appendOperation(operation) {

    // Allow operator right after a result
    if (justCalculated) {
        previousInput = currentInput;  // use result as first operand
        currentInput = "";
        currentOperation = operation;
        display.value = `${previousInput} ${currentOperation}`;
        justCalculated = false;
        return;
    }

    // Prevent operator when nothing is entered
    if (currentInput === "" && previousInput === "") return;

    // Allow replacing an operator
    if (currentInput === "" && previousInput !== "") {
        currentOperation = operation;
        display.value = `${previousInput} ${currentOperation}`;
        return;
    }

    if (previousInput !== "") {
        calculate();
        previousInput = currentInput;
        currentInput = "";
        currentOperation = operation;
        display.value = `${previousInput} ${currentOperation}`;
        return;
    }

    previousInput = currentInput;
    currentInput = "";
    currentOperation = operation;
    display.value = `${previousInput} ${currentOperation}`;
}



function calculate() {
    if (previousInput === "" || currentInput === "") return;
    let result;
    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);

    switch (currentOperation) {
        case "+":
            result = prev + current;
            break;
        case "-":
            result = prev - current;
            break;
        case "*":
            result = prev * current;
            break;
        case "/":
            if (current === 0) {
                alert("Cannot divide by zero");
                return;
            }
            result = (prev / current).toFixed(4);
            break;
        case "%":
            result = prev  * (current / 100);
            break;
        case "^":
            result = prev ** current;
            break;    
        default:
            return;
    }

    currentInput = result.toString();
    currentOperation = "";
    previousInput = "";
    display.value = currentInput;
    justCalculated = true;
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    currentOperation = "";
    display.value = "";
}

function deleteInput() {
    if(currentInput.length !== 0) {
        currentInput = currentInput.slice(0, -1);
    } else if(currentInput.length === 0 && currentOperation.length !== 0) {
        currentOperation = "";
    } else if(currentOperation.length === 0 && previousInput.length !== 0) {
        previousInput = previousInput.slice(0, -1);
    } 
    display.value = `${previousInput} ${currentOperation} ${currentInput}`;
}

numberBtns.forEach(numberBtn => {
    numberBtn.addEventListener("click", (e) => {
        appendNumber(e.target.value)
    })
})

operatorBtns.forEach(operatorBtn => {
    operatorBtn.addEventListener("click", (e) => {
        appendOperation(e.target.value)
    })
})

equalBtn.addEventListener("click", calculate);
clearBtn.addEventListener("click", clearDisplay);
deleteBtn.addEventListener("click", deleteInput)