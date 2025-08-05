// Save nodes for buttons to use
const buttons = document.querySelectorAll('button');
const numbers = document.querySelectorAll('button[name="number"]');
const operators = document.querySelectorAll('button[name="operator"]');
const period = document.querySelector('#period');
const clear = document.querySelector('#clear');
const display = document.querySelector('#display');
const back = document.querySelector('#back');
const period = document.querySelector('#period');

let currentNumber = undefined;
let secondNumber = undefined;
let currentOperator = '';
let displayNumber = '';
let wasOperator = false;
let hasPeriod = false;

const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    return a / b;
};

function operate(operator) {
    // If the previous button was also an operator, store the new one and keep going
    if (wasOperator) {
        // Ignore this if the user pressed equal
        if (operator !== '=') {
            currentOperator = operator;
        }
    // If no currentNumber is set yet, set it to the display number and save the operator
    } else if (currentNumber === undefined) {
        // Don't do this if the user has not entered ANY numbers
        if (displayNumber !== '') {
            currentNumber = Number(displayNumber);
            currentOperator = operator;
            wasOperator = true;
        }
    // The previous action was not an operator and the currentNumber is defined
    } else {
        // If division and display number is 0, scold
        if (currentOperator === '÷' && displayNumber === '0') {
            display.textContent = 'Calling the cops.';
            currentNumber = undefined;
            currentOperator = '';
            wasOperator = true;
        } else {
            // Initialize result
            let result;
            // Get the second number from the display number
            secondNumber = Number(displayNumber);
            switch(currentOperator) {
                case '÷':
                    result = divide(currentNumber, secondNumber);
                    break;
                case '×':
                    result = multiply(currentNumber, secondNumber);
                    break;
                case '+':
                    result = add(currentNumber, secondNumber);
                    break;
                case '-':
                    result = subtract(currentNumber, secondNumber);
                    break;
            }
            currentNumber = result;
            updateDisplay(currentNumber);
            if (operator !== '=') {
                currentOperator = operator;
            } else {
                currentOperator = '';
            }
            wasOperator = true;
        }
    }
}

function typeNumber(number) {
    // If the last input was an operator, reset the display number first
    if (wasOperator) {
        displayNumber = '';
        wasOperator = false;
    }
    // Add the string of the new number to the display number and update
    displayNumber += number;
    updateDisplay(Number(displayNumber))
}

function updateDisplay(number) {
    //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
    display.textContent = Number(number.toFixed(2)).toLocaleString();
}

function backspace() {
    // If the display number is not empty
    if (displayNumber !== '') {
        // Slice off the last number 
        displayNumber = displayNumber.slice(0, -1);
        // If the display number is now empty, show a space, otherwise updateDisplay
        displayNumber !== '' ? updateDisplay(Number(displayNumber)) : display.textContent = '\u00A0';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // All buttons get an event listener to have some click transition
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.add("clicked");
            button.addEventListener('transitionend', () => {
                button.classList.remove("clicked");
            });
        });
    });
    numbers.forEach(number => {
        number.addEventListener('click', () =>{
            typeNumber(number.dataset.number);
        });
    });
    operators.forEach(operator => {
        operator.addEventListener('click', () =>{
            operate(operator.dataset.operator);
        });
    });
    period.addEventListener('click', () =>{
        console.log('.');
    });
    back.addEventListener('click', () => {
        backspace();
    })
    clear.addEventListener('click', () =>{
        currentNumber = undefined;
        displayNumber = '';
        currentOperator = '';
        wasOperator = false;
        display.textContent = '\u00A0';
    });
});