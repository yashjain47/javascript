// const promiseOne = new Promise(function(resolve, reject){
//     // De an async task
//     // DB Calls, cryptography, network
//     setTimeout(() =>{
//         console.log("Async task is completed");
//         resolve()
//     }, 1000);
// })

// ***************************************************************************************

// promiseOne.then(function () {
//     console.log("promise consumed");
// })


// new Promise(function(resolve, reject){
    //     setTimeout(function(){
        //         console.log("Async task 2 ");
        //         resolve()
        //     }, 1000)
        // }).then(function(){
            //     console.log("task 2 Done");
            // })
            
            
            
// ***************************************************************************************


// const promiseThree =  new Promise(function(resolve, reject){
    //     setTimeout(function () {
        //         console.log("Task 3");
        //         resolve({username: "Yash", email: "abc@gmail.com"})
        //     })
        // })
        
        // promiseThree.then(function(user){
            //     console.log(user);
            // })
            
            
// ***************************************************************************************

const promiseFour =  new Promise(function(resolve, reject){
    setTimeout(function () {
        let error = false 
        if (!error) {
            user = {username: "YJAIN", password: "12345"}
            resolve(user)
        }else{
            user = {message: "Not Found"}
            reject(user)
        }
    })
})

promiseFour.then(function(user){
    console.log("PASS : ",user);
    return user.username
}).then((username) => {
    console.log("!!!!",username);
    
}).catch(function(user){
    console.log("FAIL : ",user);
}).finally(function(){
    console.log("ALL DONE...");
})



// ***************************************************************************************


const promiseFive = new Promise(function(resolve, reject){
    
    setTimeout(function () {
        let error = true 
        if (!error) {
            user = {username: "YJAIN", password: "12345"}
            resolve(user)
        }else{
            user = {message: "ERROR FOOUND"}
            reject(user)
        }
    })
})

async function ConsumePromiseFive() {
    try {
        const response = await promiseFive
        console.log(":::::::::",response);
    } catch (error) {
        console.log("Error Found");
    }
}

ConsumePromiseFive()

// ***************************************************************************************

async function getalluser() {
    
    try {
        
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        console.log("respppp", response);
        const data = await response.json()
        console.log("><><", data);
        
    } catch (error) {
        console.log(error, "Not Found");
    }
}

// getalluser()



// ***************************************************************************************

fetch("https://jsonplaceholder.typicode.com/users")
.then((response) => {
    console.log("All OK Found");
    return response.json()
})
.then((res) => {
    console.log(res);
})
.catch((error) => {
    console.log("Found some error", error);
})




// ***************************************************************************************
