const buttons = document.querySelectorAll('button');
const numbers = document.querySelectorAll('button[name="number"]');
const operators = document.querySelectorAll('button[name="operator"]');
const period = document.querySelector('#period');
const cancel = document.querySelector('#cancel');

document.addEventListener('DOMContentLoaded', () => {
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.add("clicked");
            button.addEventListener('transitionend', () => {
                button.classList.remove("clicked");
            });
        });
    });

});