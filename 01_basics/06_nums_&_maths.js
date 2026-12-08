'::::::::::::::::::::::::::::::::::::::: Numbers :::::::::::::::::::::::::::::::::::::::'

const score = 400
// console.log(score);

const balance = new Number(1000)
// console.log(balance, typeof balance);

const other = 121.829

// console.log(balance.toString().length)
// console.log(balance.toFixed(2))
// console.log(other.toPrecision(3))

const hund = 100000000
// console.log(hund.toLocaleString());
// console.log(hund.toLocaleString('en-IN'));

// console.log(hund.length);




'::::::::::::::::::::::::::::::::::::::: Maths :::::::::::::::::::::::::::::::::::::::'

// console.log(Math);
// console.log(Math.abs(-2));
// console.log(Math.abs(4));

// console.log(Math.round(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));

// console.log(Math.sqrt(25));
// console.log(Math.min(4,3,7,2));
// console.log(Math.max(4,3,7,2));

console.log(Math.random());             // random value between 0 to 1
console.log((Math.random()*10) + 1);             
 

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)