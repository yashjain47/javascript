/*




*/


let myName = "Yash Jain"

// console.log(myName.length);
// console.log(myName.truelength);


const myhero = ["spiderman", "thor"]

const heros = {
    spiderman: "sling",
    thor: "hammer",

    getspiderpower: function () {
        console.log(`spidy power is ${this.spiderman}`);
    }
}

// heros.getspiderpower()

Object.prototype.yash = function () {
    console.log(`Yash is present in all Objects.`);
}


Array.prototype.heyyash = function(){
    console.log(`Yash says Hello`);
}

'Works for all types like string , array, fucntion because all are child of objects'
// heros.yash()
// myhero.yash()
// myName.yash()


// myhero.heyyash()

'Not work because we define function for array not for objects'
// heros.heyyash()




'::::::::::::::::::::::::::: INHERITANCE :::::::::::::::::::::::::::'

const user = {
    username: "yash",
    email: "abc@gmail.com"
}

const teacher = {
    makevideo: true
}

const teachingupport = {
    isavailable: true
}

const TASupport = {
    makeAssignment: "JS Assignment",
    isfulltime: false,

    __proto__: teachingupport
}

teacher.__proto__ = TASupport



'Modern Syntax'
// Object.setPrototypeOf(teachingupport, teacher)






let anotherusername = "abc addasd           "

String.prototype.trueLenght = function() {
    console.log(`${this}`);
    console.log(`True Lenght is ${this.trim().length}`);
}

// anotherusername.trueLenght()
// "yash".trueLenght()
// "asdadas  ".trueLenght()