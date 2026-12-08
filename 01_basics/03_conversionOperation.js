':::::::::::::::::::::::::::::::::::::::: Conversions ::::::::::::::::::::::::::::::::::::::::'

let score = "33"
// console.log(typeof score);

let value_in_number = Number(score)
// console.log(value_in_number, typeof(value_in_number));


// if any value unable to convert then shows NaN Like

let a = "33asna"
// let a = true
// let a = null
// let a = undefined

a = Number(a)
// console.log(typeof a, a);
// NaN number


// "33"         >>  33
// "33abc"      >>  NaN
// null         >>  0
// true         >>  1
// false        >>  0   
// undefined    >>  NaN

// 1            >>  true
// 0            >>  false
// ""           >>  false
// "asasas"     >>  true









':::::::::::::::::::::::::::::::::::::::: Operations ::::::::::::::::::::::::::::::::::::::::'


let value = 3
let negval = -value
// console.log(negval, typeof negval);

console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**3);
console.log(2/4);
console.log(2%3);


console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 2);
console.log(1 + 2 + "2");


console.log(true);
console.log(+true);     // not prefer
console.log(+"");       // not prefer

let num1, num2, num3

num1 = num2 = num3 = 4


let counter = 1
++counter       //prefix
counter++       //postfix
console.log(counter);
