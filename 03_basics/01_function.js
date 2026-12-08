/* 
::::::::::::::::::::::::: Functions ::::::::::::::::::::::::: 

Syntax >>
function functionname(parameter){
    code
}

Calling/execution >> 
functionname()

*/


function hello(){
    console.log("Hello Yash");
}

// hello()



function addition(num1, num2){
    c = num1 + num2
    console.log(c);
    return c
}

// addition(3, 5)
// const ans = addition(2, 3)
// console.log(ans, typeof ans);



function loginuser(username = "Default"){
    
    // if(username === undefined){
    //     return `Please enter a username...`
    // }

    // if (!username){
    //     return `Please enter a username...`
    // }

    return `${username} just Logged In...`
}

// console.log(loginuser());
// console.log(loginuser("Yash"));



function calculatecartvalue(val1, val2, ...num){
    console.log(">>", val1, val2);
    return num
}

// console.log(calculatecartvalue(200, 400, 1000, 2000));
// console.log(calculatecartvalue(200, 400));




   