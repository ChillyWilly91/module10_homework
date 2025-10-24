
let x;

switch (typeof x) {
    case 'number':
            console.log('x — число');
        break;
    case 'string':
        console.log('x — строка');
        break;
    case 'boolean':
        console.log('x — логический тип');
        break;
    case 'undefined':
        console.log('x — undefined');
        break;
    case 'object':
            console.log('x — объект');
        break;
    case 'function':
        console.log('x — функция');
        break;
    case 'bigint':
        console.log('x — bigint');
        break;
    case 'symbol':
        console.log('x — символ');
        break;
    default:
        console.log('x — неизвестный тип');
}


let x = 5;

switch (typeof x) {   
case 'number':     
    console.log('x - число');
    break;
    default:
    console.log('Тип x не определён');
}
// --------------------------------------------
let x = 5;

if (typeof x === 'number') {
console.log('x - число');
} else {
console.log('Тип x не определён');
};

// --------------------------------------------
let y = '7';
let x = Number(y);

if (x === 7) {
console.log('x - число');
} else {
console.log('Тип x не определён');
}






