/*
:::::::::::::::::::::::::: Objects ::::::::::::::::::::::::::

There are 2 ways to create Object.

1. from object literals
    const obj = new Object()
        OR
    Object.create()

2. from constructor/singleton
    const jsuser = {}

*/

'***************************************************************************'
'***************************************************************************'
'***************************************************************************'
'from Object literals >> non-singleton'


const mysym = Symbol("key1")

const jsuser = {
    name: "yash",
    email: "abc@gmail.com",
    [mysym]: "mykey1",
    age: 26,
    isloggedIn: false,
    location: "Jaipur",
    lastlogindays : ["Monday", "Saturday"],
    "full name": "Yash Jain"
}



// console.log(jsuser.name);
// console.log(jsuser["age"]);
// console.log(jsuser["full name"]);

// console.log(jsuser[mysym]);

jsuser.email = "yash@gmail.com"
// console.log(jsuser);

'To freeze the object (cant change anything in the object)'
// Object.freeze(jsuser)

// jsuser.name = "YASH J"
// console.log(jsuser);


jsuser.greeting = function(){
    console.log("Hello JS User");
}

jsuser.greetingtwo = function(){
    console.log(`Hello ${this["full name"]}`);    
} 


// console.log(jsuser.greeting);
// console.log(jsuser.greeting());
// console.log(jsuser.greetingtwo());





'***************************************************************************'
'***************************************************************************'
'***************************************************************************'
'From constructor'

const tinderuser = new Object()
tinderuser.id = "123"
tinderuser.name = "Yash"

// console.log(tinderuser, typeof tinderuser);


const regularuser = {
    email : "abc@gmail.com",
    fullname : {
        userfullname : {
            firstname : "Yash",
            lastname : "Jain"
        } 
    }
}

// console.log(regularuser.fullname);
// console.log(regularuser.fullname.userfullname.lastname);


'Merge/add two or more objects '

const obj1 = {1:'a', 2:'b'}
const obj2 = {3:'c', 4:'d'}
const obj3 = {5:'e', 6:'f'} 

// const obj4 = {obj1, obj2}                                    // { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }

// const obj4 = Object.assign({}, obj1, obj2, obj3)             // { '1': 'a', '2': 'b', '3': 'c', '4': 'd', '5': 'e', '6': 'f' }
// const obj4 = Object.assign(obj1, obj2, obj3)                 // { '1': 'a', '2': 'b', '3': 'c', '4': 'd', '5': 'e', '6': 'f' }
// const obj4 = {...obj1, ...obj2, ...obj3}                     // { '1': 'a', '2': 'b', '3': 'c', '4': 'd', '5': 'e', '6': 'f' }

// console.log(obj4);


'NOTE : ... >> known as rest or spread depending on the situation/usecase just like args and kwargs in python.'



'Get Keys and  values from an object'

// console.log(Object.keys(tinderuser));                           // [ 'id', 'name' ]
// console.log(Object.values(tinderuser));                         // [ '123', 'Yash' ]
// console.log(Object.entries(tinderuser));                        // [ [ 'id', '123' ], [ 'name', 'Yash' ] ]

// console.log(tinderuser.hasOwnProperty('id'));                   // true
// console.log(tinderuser.hasOwnProperty('name'));                 // false




'***************************************************************************'
'***************************************************************************'
'***************************************************************************'
'De-structuring'

const obj5 = {
    name: "Yash",
    id: 2,
    coursename: "js"
} 

// console.log(obj5.coursename);

// const {coursename} = obj5
// console.log(coursename);

// const {coursename: csname} = obj5
// console.log(csname);
