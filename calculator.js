const add = function (a, b){
    return a + b;
}

const subtract = function (a, b) {
    return a - b;
}

const multiply = function (a, b) {
    return a * b;
}

const divide = function (a, b) {
    return a / b;
}

const operate = function (buttonPressed) {
    let result = 0;

    if (firstNum == null || secondNum == null || operator == null){
        return;
    }

    firstNum = parseInt(firstNum);
    secondNum = parseInt(secondNum);
    
    switch (operator){
        case "+":
            result = add(firstNum, secondNum);
            break;
        case "-":
            result = subtract(firstNum, secondNum);
            break;
        case "x":
            result = multiply(firstNum, secondNum);
            break;
        case "/":
            if (secondNum = 0){
                result = "Cannot divide by zero";
            } else {
                result = divide(firstNum, secondNum);
            }
            break;
        default:    
            result = "Invalid Operator";
            break;
    }

    displayEquation(1);
    displayLine2.textContent = result;

    if (buttonPressed){
        firstNum = null;
        secondNum = null;
        operator = null;
        return;
    }

    firstNum = result;
    secondNum = null;
    operator = null;
}

const getButtonValue = function (btnValue){
    operatorArr = ["+", "-", "/", "x"];

    //The following functions have not been set up yet
    if (btnValue == "negate" || btnValue == "."){
        return;
    }

    if (operatorArr.includes(btnValue) && operator === null){
        operator = btnValue;
        displayEquation(2);
        return;    
    }

    if (operatorArr.includes(btnValue)) {
        operate(false);
        operator = btnValue;
        displayEquation(2);
        return;
    }


    // If the operator has not been chosen then
    // the first number is still being entered
    if (operator == null){
        if (firstNum === null){
            firstNum = btnValue;
        } else {
            firstNum += btnValue;
        }
    } else {
        if (secondNum === null){
            secondNum = btnValue;
        } else {
            secondNum += btnValue;
        }
    }

    displayEquation(2);

}

const displayEquation = function (line) {
    if (line == 1){
        displayLine1.textContent = `${firstNum ?? ''} ${operator ?? ''} ${secondNum ?? ''}`;
    } else {
        displayLine2.textContent = `${firstNum ?? ''} ${operator ?? ''} ${secondNum ?? ''}`;
    }
}

const clear = function () {
    displayLine1.textContent = "";
    displayLine2.textContent = "";
    firstNum = null;
    secondNum = null;
    operator = null;
}


let firstNum = null;
let operator = null;
let secondNum = null;
let displayLine1 = document.querySelector("#displayLine1");
let displayLine2 = document.querySelector("#displayLine2");

let buttons = document.querySelectorAll('button');

for (button of buttons){
    if (button.value == "="){
        button.addEventListener('click', (e) => {
            operate(true);
        });
    } else if (button.value == "clear"){
        button.addEventListener('click', (e) => {
            clear(e);
        });
    } else {    
        button.addEventListener('click', (e) => {
            getButtonValue(e.target.value);
        });
    }
}