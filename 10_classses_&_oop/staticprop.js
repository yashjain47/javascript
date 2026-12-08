class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username : ${this.username}`);
    }

    static createID(){
        return `123`
    }
}

// const yash = new User("Yash")
// console.log(yash.createID());


class Teacher extends User{
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@fb.com")
console.log(iphone.logMe()) 
console.log(iphone.createID()) 