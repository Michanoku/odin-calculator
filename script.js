// Save nodes for buttons to use
const buttons = document.querySelectorAll('button');
const numbers = document.querySelectorAll('button[name="number"]');
const operators = document.querySelectorAll('button[name="operator"]');
const period = document.querySelector('#period');
const clear = document.querySelector('#clear');
const display = document.querySelector('#display');

let currentNumber = 0;
let displayNumber = '';
let currentOperator = '';
let wasOperator = false;

function operate(operator) {
    if (currentOperator !== '') {
        // If division and display number is 0, scold
        if (currentOperator === '÷' && displayNumber === '0') {
            display.textContent = 'I\'m calling the cops.';
            currentNumber = 0;
            currentOperator = '';
            wasOperator = true;
        } else {
            switch(currentOperator) {
                case '÷':
                    break;
                case '×':
                    break;
                case '+':
                    break;
                case '-':
                    break;
            } 
            if (operator !== '=') {
                currentOperator = operator;
            }
        }
    } else {
        // Save current number
        currentNumber = parseInt(displayNumber);
        currentOperator = operator;
        wasOperator = true;
    }
    // If the user sends an operator:
    // If there is no first number, store first number
    // else perform operation 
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
            console.log(operator.dataset.operator);
        });
    });
    period.addEventListener('click', () =>{
        console.log('.');
    });
    clear.addEventListener('click', () =>{
        currentNumber = 0;
        displayNumber = '0';
        currentOperator = '';
        wasOperator = false;
        updateDisplay(0);
    });
});