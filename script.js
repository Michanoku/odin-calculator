// Save nodes for buttons to use
const buttons = document.querySelectorAll('button');
const numbers = document.querySelectorAll('button[name="number"]');
const operators = document.querySelectorAll('button[name="operator"]');
const period = document.querySelector('#period');
const clear = document.querySelector('#clear');
const display = document.querySelector('#display');
const back = document.querySelector('#back');

let currentNumber = undefined;
let secondNumber = undefined;
let currentOperator = '';

let displayNumber = '';
let wasOperator = false;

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


// IF WE PRESS AN OPERATOR WHAT NEEDS TO HAPPEN:
// IF There is no current number, save the number and the operator, otherwise do nothing.
// IF there is a current number, perform the previous calculation and save the new operator
// WHEN to NOT allow operator operations: When there is no first number / when the previous button was also an operator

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
            currentNumber = parseInt(displayNumber);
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
            secondNumber = parseInt(displayNumber);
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
    updateDisplay(parseInt(displayNumber))
}

// When typing a number: 
// if previous operation was operator: start over
// else: add to number

// When to update currentNumber: On press of operator

function updateDisplay(number) {
    //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
    display.textContent = number.toLocaleString();
    // This function needs to show the correct numbers etc to the display 
    // What this function needs to do:
    // When a user enters a number: 
        // If the display is clear, or the user has just used an operator, just show the number
        // Else, add the number to the already displayed number
        // Add comma after every third number
    // When the user enters an operator:
        // If the user is entering a second number (i.e. another number had been entered before, followed by an operator, perform that calculation first and show the result)   

    // 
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
    clear.addEventListener('click', () =>{
        currentNumber = undefined;
        displayNumber = '';
        currentOperator = '';
        wasOperator = false;
        display.textContent = '\u00A0';
    });
});