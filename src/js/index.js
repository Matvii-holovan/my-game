import { startGame, chooseyes, chooseno, showimg, changeImg } from './game.js';

document.addEventListener('DOMContentLoaded', () => {
  startGame();
});

const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');

yesButton.addEventListener('click', chooseyes);
noButton.addEventListener('click', chooseno);
