'::::::::::::::::::::::::::::: arrays :::::::::::::::::::::::::::::'


const myarray = [0, 1, 2, 3, true, "yash", -1]
// console.log(myarray, typeof myarray);
// console.log(myarray[5]);

/*
shallow copy     >>  same reference points. [same Object]
deep copy        >>  Do not share the same reference points. [Different object]
*/

const myarr2 = new Array(1, 2, 3, 4, 5, 6, 7)
// console.log(myarr2.length);

// myarr2.push(10)
// myarr2.pop()

// myarr2.unshift(9)
// myarr2.shift()

// console.log(myarr2.includes(1));
// console.log(myarr2.indexOf(2));

// const newa = myarr2.join()
// console.log(myarr2, typeof myarr2);
// console.log(newa, typeof newa);



'slice    >>  copy the original and then perform actions in duplicate one'
'splice    >>  perform actions in original one'

// console.log("A", myarr2);
// console.log(myarr2.slice(1,3))

// console.log("B", myarr2);
// console.log(myarr2.splice(1,3))

// console.log("C", myarr2);




const a = [1, 2, 3]
const b = [4, 5, 6]

'push [add]'
// a.push(b)
// console.log(a);                 // '[ 1, 2, 3, [ 4, 5, 6 ] ]'
// console.log(a[3]);                 

'concat'
// const c = a.concat(b)
// console.log(c);                     // [ 1, 2, 3, 4, 5, 6 ]

'spread operator'
// const c = [...a, ...b] 
// console.log(c);

'flat'
// const anotherar = [1, 2, 3, [4, 5, 6, [7, 8, [9]]]]
// const realarr = anotherar.flat(Infinity)
// console.log(realarr);


'check if array'
console.log(Array.isArray("yash"))

'convert to array'
let s1 = 100
let s2 = 200
let s3 = 300

console.log(Array.of(s1, s2, s3));
console.log(Array.from("yash"))

'cant convert dict to array'
console.log(Array.from({name: "yash"}))           // interesting case [dict] 

