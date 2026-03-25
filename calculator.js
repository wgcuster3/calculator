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

const operate = function (firstNum, secondNum, operator) {
    let result = 0;

    switch (operator){
        case "+":
            result = add(firstNum, secondNum);
            break;
        case "-":
            result = subtract(firstNum, secondNum);
            break;
        case "*":
            result = multiply(firstNum, secondNum);
            break;
        case "/":
            result = divide(firstNum, secondNum);
            break;
        default:    
            alert("Invalid Operator");
            return;
    }
    
    console.log(result);
}

let firstNum = 3;
let operator = "}"
let secondNum = 5;

operate(firstNum, secondNum, operator);

