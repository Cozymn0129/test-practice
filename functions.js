const { reverse } = require("dns");

function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function reverseString(string) {
    return string.split('').reverse().join('');
}

const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => a / b,
    multiply: (a, b) => a * b,
};

function caesarCipher(str, shift) {
  return str.split('').map(char => {
    if (/[a-z]/.test(char)) {
      return String.fromCharCode((char.charCodeAt(0) - 97 + shift) % 26 + 97);
    } else if (/[A-Z]/.test(char)) {
      return String.fromCharCode((char.charCodeAt(0) - 65 + shift) % 26 + 65);
    } else {
      return char;
    }
  }).join('');
}

function analyzeArray(arr) {
    const average = arr.reduce((sum, n) => sum + n, 0) / arr.length;
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const length = arr.length;
    return { average, min, max, length };
}

module.exports = {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
};
