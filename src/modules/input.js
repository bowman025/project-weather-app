import { displayCurrent } from './display.js';

const takeInput = () => {
    const userForm = document.querySelector('form');
    const userInput = document.querySelector('#search');
    userForm.addEventListener('submit', (e) => {
        e.preventDefault();
        displayCurrent(userInput.value);
        userInput.value = '';
    });
}

export { takeInput };