'Arrow Functions : () => {} OR () => () '


'"this" keyword use to call/denote current context '


const user =  {
    username : "Yash",
    price: 999,

    welcomemessage: function(){
        console.log(`${this.username}, welcome to our website.`);
        console.log(this);
    } 
}

// console.log(user.welcomemessage());
// user.username = "Tushar"
// console.log(user.welcomemessage());

// console.log(this);


'NOTES: "this" is empty "{}" when we call via standalone engine (node, bun, deno), but when we call in browser it hold all global scope like window functions which we use in DOM (Document object model).'



// function chai(){
//     let username = "Yash"
//     console.log(this.username);
// }

// chai()



// const chai = function (){
//     let username = "Yash"
//     console.log(this.username);
// }

// chai()




// const chai = () => {
//     let username = "Yash"
//     console.log(this.username);
// }

// chai()




// const addtwo = function(num1, num2) {
//     return num1+num2
// }

// console.log(addtwo(3,4));


'Implicit return >> no need to use "return" keyword when we use "{}" curly braces.'

// const addtwo = (num1, num2) => num1 + num2

// const addtwo = (num1, num2) => (num1 + num2)

const addtwo = (num1, num2) => ({username: "Yash"})

// console.log(addtwo(3,4));








    