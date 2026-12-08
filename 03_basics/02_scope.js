/*
::::::::::::::::::::::::::::: scope >> {} :::::::::::::::::::::::::::::

1.  local/block scope
2.  global scope
*/

'global scope'
let a = 10
const b = 20
var c = 30


if (true){
    'local/Block scope'
    var c = 1
    let a = 200
    console.log("Inner ", a);
    
}

'Thats why we dont use "var" because it work outside the local/block scope as well.'

console.log(a);
// console.log(b);
// console.log(c);


'NOTE : global scope via node and via console both are different'



' ::::::::::::::::::::::::::::: NESTED SCOPES ::::::::::::::::::::::::::::: '

'FUNCTIONS'
function one(){
    const username = "yash"
    function two(){
        const website = "youtube"
        console.log(username + " " + website);
    }
    'cant access (outside of the loop)'
    // console.log(website);
    two()
}
// one()




'LOOPS'
if (true){
    const username = "abc"
    if (username === "abc"){
        const website = "google"
        console.log(username + " " + website);
    }
    'cant access (outside of the loop)'
    // console.log(website);
}
'cant access (outside of the loop)'
// console.log(username);




' +++++++++++++++ Interesting case +++++++++++++++ '

'Here are twoo types of way to declare the funnction.'

'We can call the fucntion before declaring it in 1st approach'

console.log(addone(5));

function addone(num){
    return num+1
}



'here we cant call the fucntion before declaring'
const addtwo = function(num){
    return num+2
} 

console.log(addtwo(10));


'NOTE: Variable can hold anythhing in JS like object, fucntion, datatypes, etc.'

