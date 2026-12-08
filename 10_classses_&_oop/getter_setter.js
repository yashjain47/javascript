class User{
    constructor(email, password){
        this.email = email
        this.password = password
        // this._password
    }

    get password(){
        return this._password.toUpperCase()
    }

    set password(value){
        this._password = value
    }
}

const yash = new User("yash@fb.com", "12345")
// console.log(yash);
console.log(yash.password);
