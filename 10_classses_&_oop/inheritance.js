class User {
    constructor(username){
        this.username = username
    }

    logme(){
        console.log("username :", this.username);
    }
}



class Teacher extends User {
    constructor(username, email, password){
        
        super(username)
        
        this.email = email
        this.password = password
    }

    addcourses(){
        console.log(`new course was added by ${this.username}`);
        
    }
}

const chai = new User("chai")
console.log(chai.logme());

const yash = new Teacher("Yash", "asdasd", 1234)
yash
yash.addcourses()
yash.logme()


console.log(chai instanceof User);
console.log(yash instanceof Teacher);
