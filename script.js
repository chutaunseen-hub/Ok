const moneyElement = document.getElementById('money');
moneyElement.textContent = 'Money 0';

const buttonElement = document.getElementById('button');

function onClick() {
  alert('hello');
}

buttonElement.addEventListener('click', onClick);

let number = 0;
document.getElementById('number').textContent = number

const addElement = document.getElementById('add');

function onadd() {
  const numberElement = document.getElementById('number');
  number = number + 1;
  numberElement.textContent = number;
}

addElement.addEventListener('click', onadd);
