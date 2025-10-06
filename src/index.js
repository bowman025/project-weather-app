import './style.css';

import { displayCurrent } from './modules/display.js';

const userForm = document.querySelector('form');
const userInput = document.querySelector('#search');

userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    displayCurrent(userInput.value);
});