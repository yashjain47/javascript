/*
Immediately Invoked Function Expression (IIFE)

>> To remove global scope pollution, we use IIFE.
>> Use when we need to call the fucntion immediately after declaration.

()();

first () >> declaration, second () >> calling, ; >> to end
*/

// function chai(){
//     console.log("DB CONNECTED");
// }
// chai()



// 'LIKE THAT'
// 'NAMED IIFE because function has some name'
(function chai(){
    console.log("DB CONNECTED");
})();


// Normal IIFE
( (name) => {
    console.log(`DN CONNECTED TWO : ${name}`);
})("Yash")