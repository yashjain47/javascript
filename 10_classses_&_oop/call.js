function SetUserName(username) {

    // complex db calls
    this.username = username
    console.log("called");
}

function CreateUser(username, email, password) {
    
    // SetUserName(username)
    // this.username = username

    SetUserName.call(this, username)
    this.email = email
    this.password = password
}

const chai = new CreateUser("chai", "abc@gmail.com", "1234")
console.log(chai);
