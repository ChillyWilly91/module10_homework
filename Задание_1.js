
let promPt = prompt('Введите значение');
let number = +promPt;

if (typeof number === 'number' && !isNaN(number)){
  if (number % 2 === 0) {
    console.log(`Число ${number} является чётным`);
  } else {
    console.log(`Число ${number} является нечётным`);
  }
} else {
  console.log("Упс, кажется, вы ошиблись");
}