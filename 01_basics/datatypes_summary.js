/* 

1. Primitive Datatypes

Number      => number
String      => string
Boolean     => boolean
null        => object
undefined   =>  undefined
Symbol      =>  symbol
BigInt      =>  bigint


2. Non-primitive Datatypes [Referenece]

Arrays      =>  object
Object      =>  object
Function    =>  function or object function


NOTES : 
Javascript is dynamic typed language because in this we don't need to specify the type of variable like string , boolean, number.
typescript is static typed language because we define the variable datatype.
python is dynamic typed language.  


*/



const score = 100
const scorevalue = 100.5
const name = "Yash"
const islogged = false
const bignumber = 7222222222777n

// let email = undefined
let email;

let temp = null

// console.log(typeof(score), typeof(scorevalue), typeof(name), typeof(islogged), typeof(email), typeof(bignumber));


let id = Symbol("123")
let anotherid = Symbol("123")

// console.log(typeof id);
// console.log(id === anotherid);
// console.log(id == anotherid);


const arr = ["yash", "tushar", "rakhi"]
let obj = {name: "Yash", agee: 26}

let myfucn = function(){
    console.log("hello World");
}



// console.log(typeof myfucn);
// console.log(typeof temp);
// console.log(typeof em);








/*

::::::::::::::::::::::::::::::::::: Memory :::::::::::::::::::::::::::::::::::

Stack   [primitive]
Heap    [non-primitive]

in stack we get copy.
in heap we get reference.


*/

'Example of Stack >> we change other variable but it doesnt change the oroiginal one becassue stack share copy of original one.'
let firstname = "Yash"
let anothername = firstname

console.log(anothername, firstname);
anothername = "Raj"
console.log(anothername, firstname);


'Example of Heap >> we change other variable but it change the original one also because heap share the reference of original one.'
let userone = {email: "user@google.com", upi: "user@ybl"}
let usertwo = userone

console.log(userone, usertwo);
usertwo.email = "yash@google.com"
console.log(userone, usertwo);