const clearBtn = document.querySelector("#clear-btn");
const equalBtn = document.querySelector("#equal-btn");
const numberBtns = document.querySelectorAll(".number-btn");
const operatorBtns = document.querySelectorAll(".operator-btn");
const display = document.querySelector("#display");


let currentInput = "";
let currentOperation = "";
let previousInput = "";


function appendNumber(number) {
    currentInput += number;
    display.value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function appendOperation(operation) {
    if (currentInput === "") return;
    if (previousInput !== "") {
        calculate(); 
    }
    currentOperation = operation;
    previousInput = currentInput;
    currentInput = "";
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
            result = prev / current;
            break;
        case "%":
            result = (prev / current) * 100;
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
    document.getElementById('display').value = currentInput;
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    currentOperation = "";
    display.value = "";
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