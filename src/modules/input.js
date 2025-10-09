import { display } from './display.js';

let userInputValue;

const takeInput = () => {
    const userForm = document.querySelector('form');
    const userInput = document.querySelector('#search');
    userForm.addEventListener('submit', (e) => {
        e.preventDefault();
        display(userInput.value);
        userInputValue = userInput.value;
        userInput.value = '';
    });
}

export { takeInput, userInputValue };