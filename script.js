// Save nodes for buttons to use
const buttons = document.querySelectorAll('button');
const numbers = document.querySelectorAll('button[name="number"]');
const operators = document.querySelectorAll('button[name="operator"]');
const period = document.querySelector('#period');
const clear = document.querySelector('#clear');
const display = document.querySelector('#display');
const back = document.querySelector('#back');

// Set initial variables
let currentNumber = undefined;
let secondNumber = undefined;
let currentOperator = '';
let displayNumber = '';
let wasOperator = false;
let addPeriod = false;
let hasPeriod = false;

// Set valid keys for keyboard operations
const numberKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const operatorKeys = ['+', '-', '/', '*'];



// Operator functions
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

// Functions to enable or disable the period
function enable(button) {
    button.disabled = false;
    button.classList.remove('greyed');
}

function disable(button) {
    button.disabled = true;
    button.classList.add('greyed');
}

// The function that operates the calculation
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
        if (currentOperator === '/' && displayNumber === '0') {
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
                case '/':
                    result = divide(currentNumber, secondNumber);
                    break;
                case '*':
                    result = multiply(currentNumber, secondNumber);
                    break;
                case '+':
                    result = add(currentNumber, secondNumber);
                    break;
                case '-':
                    result = subtract(currentNumber, secondNumber);
                    break;
            }
            // Set the current number to the result and update the display
            currentNumber = result;
            updateDisplay(currentNumber);
            // If the user pressed equals, reset the operator, otherwise set the new one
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
        // If the period button was used, enable it again
        if (hasPeriod === true) {
            hasPeriod = false;
            enable(period);
        }
    }
    // If the user wants to add a period, do it now
    if (addPeriod === true) {
        displayNumber += '.';
        addPeriod = false;
        hasPeriod = true;
        disable(period);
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
        // If we now have a period at the end, remove it
        if (displayNumber[len(displayNumber) - 1] === '.') {
            displayNumber = displayNumber.slice(0, -1);
            hasPeriod = false;
            enable(period);
        }
        // If the display number is now empty, show a space, otherwise updateDisplay
        displayNumber !== '' ? updateDisplay(Number(displayNumber)) : display.textContent = '\u00A0';
    }
}

function clearInput() {
    currentNumber = undefined;
    secondNumber = undefined;
    displayNumber = '';
    currentOperator = '';
    wasOperator = false;
    addPeriod = false;
    hasPeriod = false;
    display.textContent = '\u00A0';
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
        if (hasPeriod === false) {
            addPeriod = true;
        }
    });
    back.addEventListener('click', () => {
        backspace();
    })
    // If the user presses clear, everything needs to be reset
    clear.addEventListener('click', () =>{
        clearInput();
    });
    // Add keyboard support: 
    document.addEventListener('keydown', (event) => {
        if (numberKeys.includes(event.key)) {
            typeNumber(event.key);
        } else if (operatorKeys.includes(event.key)) {
            operate(event.key);
        } else if (event.key === '.') {
            addPeriod = true;
        } else if (event.key === 'Backspace') {
            backspace();
        } else if (event.key === 'Delete') {
            clearInput();
        } else if (event.key === 'Enter') {
            operate('=');
        }
    });
});