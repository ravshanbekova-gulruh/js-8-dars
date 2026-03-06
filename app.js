// numbers and number methods
let num = 1_000_000
// rounding - yaxlitlash
let myNum = 4.9
console.log(Math.floor(myNum)); //pastga qarab yaxlitlash

console.log(Math.round(myNum)); // normal yaxlitlash

console.log(Math.ceil(myNum)); //yuqoriga qarab yaxlitlash

console.log(Math.trunc(myNum)); //nuqtadan keyindgi qismni olib tashalaydi

let newNum = 12.34556789009987 //yaxlitlaydi va qirqib oladi
console.log(newNum.toFixed(1))

// NaN - Not a Number
// isNaN - son emasmi
console.log(NaN == NaN); // string, 1n, true 
console.log(isFinite(Infinity));

console.log(parseInt('100rem')); //butun songa ogirish
console.log(parseFloat('12.5em')); //qoldiqli | haqiqiy songa o'giradi

//max
console.log(Math.max(1, 2, 3, 4, 5, 6, 7, 8, 9,));
//min
console.log(Math.min(1, 2, 3, 4, 5, 6, 7, 8, 9, -1));
//pow-sonni darajaga ko'taradi
console.log(Math.pow(2, 10))
console.log(2 ** 10);
//abs - absolute qiymat
console.log(Math.abs(-345));

//Random
const randomNumberOne = Math.random() * 100
console.log(randomNumberOne);





let x = 9.656;
x.toFixed(0);
x.toFixed(2);
x.toFixed(4);
x.toFixed(6); 
