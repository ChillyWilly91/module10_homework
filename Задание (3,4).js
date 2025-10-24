

// Модуль 10.4 - задание 3  'Hello' - > 'olleH'



let string = 'Hello';
let newStr;

if (string.includes('Hello')) {
    newStr = string.slice(5);
}

console.log(`${newStr}olleH`);


// Модуль 10.4 - задание 4 - вывести число от 0 до 100

const clickBtn = document.getElementById('btnClk');
const numberBlcok = document.getElementById('numberBlock');


clickBtn.addEventListener('click', function() {
    const min = 0;
    const max = 100;
    numberBlcok.textContent = 
        Math.floor(Math.random() * (max - min + 1)) + min;
});




