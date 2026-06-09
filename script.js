const passwordEl = document.getElementById('password');
const copyEl = document.getElementById('copy');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const toastEl = document.getElementById('toast');

const symbolCharacters = '!@#$%^&*(){}[]=<>/,.';

const getRandomLowercase = () => String.fromCharCode(Math.floor(Math.random() * 26) + 97);
const getRandomUppercase = () => String.fromCharCode(Math.floor(Math.random() * 26) + 65);
const getRandomNumber = () => String.fromCharCode(Math.floor(Math.random() * 10) + 48);
const getRandomSymbol = () => symbolCharacters[Math.floor(Math.random() * symbolCharacters.length)];

const randomGenerators = {
  lowercase: getRandomLowercase,
  uppercase: getRandomUppercase,
  numbers: getRandomNumber,
  symbols: getRandomSymbol,
};

const showToast = (message) => {
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toastEl.classList.remove('visible');
  }, 1600);
};

const generatePassword = () => {
  const length = Math.min(20, Math.max(6, Number(lengthEl.value) || 0));
  lengthEl.value = length;

  const types = [];

  if (uppercaseEl.checked) {
    types.push(randomGenerators.uppercase);
  }
  if (lowercaseEl.checked) {
    types.push(randomGenerators.lowercase);
  }
  if (numbersEl.checked) {
    types.push(randomGenerators.numbers);
  }
  if (symbolsEl.checked) {
    types.push(randomGenerators.symbols);
  }

  const activeCount = types.length;

  if (!activeCount) {
    passwordEl.textContent = '';
    return '';
  }

  let generatedPassword = '';

  for (let index = 0; index < length; index += activeCount) {
    types.forEach((type) => {
      generatedPassword += type();
    });
  }

  const finalPassword = generatedPassword.slice(0, length);
  passwordEl.textContent = finalPassword;
  return finalPassword;
};

const copyPassword = async () => {
  const value = passwordEl.textContent || '';

  if (!value) {
    showToast('Nothing to copy');
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    showToast('Password copied to clipboard');
  } catch (error) {
    showToast('Copy failed');
  }
};

generateEl.addEventListener('click', generatePassword);
copyEl.addEventListener('click', copyPassword);

generatePassword();
