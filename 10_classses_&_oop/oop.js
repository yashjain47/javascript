// ************************************************************************************
// ************************************************************************************
// ************************************************************************************


// const user = {
//     username: "Yash",
//     logincount: 3,
//     signedIn: true,

//     getuserdetails: function(){
//         // console.log("Got user details from database");
//         // console.log(`Hello, ${this.username}`);
//         console.log(this);
        
        
//     }
// }



// console.log(user.username);
// console.log(user.getuserdetails());
// console.log(this);






function User(username, loginCount, isLoggedIn) {
    this.username = username
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn
    


    this.greetings = function () {
        console.log(`Welcomes ${this.username}`);
    }

    // return this
}

const userOne = new User("Yash", 4, false)
const userTwo = new User("ABC", 10, true)

// console.log(userOne);
// console.log(userTwo);
console.log(userOne.constructor);




/*
:::::::::::::::::::::::::: FLOW ::::::::::::::::::::::::::

STEP 1 : new > create an empty oobject called as instance.
STEP 2 : constructor function gets called due to new function.
STEP 3 : all arguments get injects in function.
STEP 4 : Gets in function.
*/

 