const buttons = document.querySelectorAll('button');
const numbers = document.querySelectorAll('button[name="number"]');
const operators = document.querySelectorAll('button[name="operator"]');
const period = document.querySelector('#period');
const clear = document.querySelector('#clear');

document.addEventListener('DOMContentLoaded', () => {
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
            console.log(number.dataset.number);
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
        console.log('CLEAR');
    });
});