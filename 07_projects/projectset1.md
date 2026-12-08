# Projects related to DOM

## Project Link

[Click here]()


## Solutions

#### Project 1 : Color Changer

``` javascript
console.log("Color Changer")

const buttons = document.querySelectorAll(".button")
console.log(buttons);

const body = document.querySelector("body")
console.log(body);

buttons.forEach(function (button) {
    console.log(button);

    button.addEventListener('click', function(event) {
        console.log("event: ", event);
        console.log("event target: ", event.target);

        'By IF '
        // if (event.target.id == "grey"){
        //     // console.log("Grey Found..");
        //     body.style.backgroundColor = event.target.id
        // }
        // if (event.target.id == "white"){
        //     // console.log("white Found..");
        //     body.style.backgroundColor = event.target.id
        // }
        // if (event.target.id == "yellow"){
        //     // console.log("Yellow Found..");
        //     body.style.backgroundColor = event.target.id
        // }
        // if (event.target.id == "blue"){
        //     // console.log("blue Found..");
        //     body.style.backgroundColor = event.target.id
        // }


        'By SWITCH'
        // switch (event.target.id) {
        //     case "grey":
        //         body.style.backgroundColor = event.target.id
        //         break;
        
        //     case "yellow":
        //         body.style.backgroundColor = event.target.id
        //         break;
        
        //     case "blue":
        //         body.style.backgroundColor = event.target.id
        //         break;
        
        //     case "white":
        //         body.style.backgroundColor = event.target.id
        //         break;
        
        //     default:
        //         console.log("Color Not Found");
        //         break;
        // }
   
        if (event.target.id){
            body.style.backgroundColor = event.target.id 
        }
    })
})
```



#### Project 2 :  BMI Calculator

``` javascript
console.log("BMI Calculator");

const form = document.querySelector("form")

form.addEventListener('submit', function(event) {
    event.preventDefault()
    
    const height = parseInt(document.querySelector("#height").value)
    const weight = parseInt(document.querySelector("#weight").value)
    const results = document.querySelector("#results")

    console.log(height, "::", weight, "::", results);
    

    if (height < 0 || height === '' || isNaN(height)){
        results.innerHTML = "Please give valid height!!!"

    }else if (weight < 0 || weight === '' || isNaN(weight)){
        results.innerHTML = "Please give valid weight!!!"
    
    }else {
        bmi = (weight / ((height*height)/10000)).toFixed(2) 
        // results.innerHTML = bmi

        if (bmi < 18.6){
            results.innerHTML = `${bmi}, You are Underweight!!!`
        }else if(bmi > 24.9){
            results.innerHTML = `${bmi}, You are Overweight!!!`
        }else{
            results.innerHTML = `${bmi}, You are in Normal Range.`
        }
    }
})
```


#### Project 3 : Local Clock

``` javascript
console.log("Local Clock");

const clock = document.getElementById('clock')
// const clock = document.querySelector('#clock')

setInterval(function() {
    let date = new Date()
    // console.log(date.toLocaleTimeString());
    clock.innerHTML = date.toLocaleTimeString()
}, 100)
```


#### Project 4 : Guess the Number

``` javascript
console.log("Guess the Number");

// Generating random number from 1 to 100
let randomnum = parseInt(Math.random()*100 + 1)
console.log("::",randomnum);

const submit = document.getElementById('subt')
const userInput = document.getElementById('guessField')
const guessSlot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHi = document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')
const p = document.createElement('p')

let prevGuess = []
let numGuess = 1

let playGame = true

if (playGame){

    submit.addEventListener('click', function(event) {
        event.preventDefault()

        const guess = parseInt(userInput.value)
        console.log(">>>",guess);
        validateGuess(guess)
    })
}

function validateGuess(guess) {
    if (guess === '' || isNaN(guess)){
        alert(`Please enter a valid number, ${guess}`)
    } else if (guess<1){
        alert(`Number is Less than 1, ${guess}`)
    } else if (guess > 100){
        alert(`Number is Greater than 100, ${guess}`)
    }else {
        prevGuess.push(guess)
    }

    if(numGuess === 11) {
        displayGuess(guess)
        displayMessage(`Game Over. Random number was ${randomnum}`)
        endGame()
    }else {
        displayGuess(guess)
        checkGuess(guess)
    }
}

function checkGuess(guess) {
    if (guess === randomnum){
        displayMessage(`You Guessed it Right.`)
        endGame()
    } else if (guess < randomnum){
        displayMessage(`Number is Smaller`)
    } else if (guess > randomnum){
        displayMessage(`Number is Greater`)
    }
}

function displayGuess(guess) {
    userInput.value = ''
    guessSlot.innerHTML += `${guess}, `
    numGuess++
    remaining.innerHTML = `${11 - numGuess}`
}
 
function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`
}

function endGame() {
    userInput.value = ''
    userInput.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML = `<h2 id='newGame'>Start New Game</h2>`
    startOver.appendChild(p)
    playGame = false
    newGame()
}

function newGame() {
    const newGameButton = document.querySelector('#newGame')
    newGameButton.addEventListener('click', function(event){
        
        randomnum = parseInt(Math.random()*100 + 1)
        prevGuess = []
        numGuess = 1
        guessSlot.innerHTML = ''
        remaining.innerHTML = `${11 - numGuess}`
        userInput.removeAttribute('disabled')
        startOver.removeChild(p)        
        playGame = true
    })
}
```


#### Project 5 : Keyboard Keypress

``` javascript
console.log('Press Anykey to find out...');

const insert  = document.getElementById('insert')

window.addEventListener('keydown', function(event){

    insert.innerHTML = `
        <div class='coolor'>
            <table>
            <tr>
                <th>Key</th>
                <th>Keycode</th>
                <th>Code</th>
            </tr>
            <tr>
                <td>${event.key}</td>
                <td>${event.keyCode}</td>
                <td>${event.code}</td>
            </tr>
            </table>        
        </div>
    `
})
```


#### Project 6 : Unlimited Colors

``` javascript
console.log("Color Change...");

let interval_id;

const randomcolor = function() {
    const hex = '0123456789ABCDEF'
    let color = '#'

    for (let i = 0; i < 6; i++) {
        color+= hex[Math.floor(Math.random() * 16)]
    }
    return color
}

const changeColor = function(){
    color = randomcolor()
    const body = document.querySelector('body')
    body.style.backgroundColor = color
}

document.querySelector('#start').addEventListener('click', function(){
    if (!interval_id) {
        interval_id = setInterval(changeColor, 1000,)        
    }
    console.log("Started");
})

document.querySelector('#stop').addEventListener('click', function(){
    clearInterval(interval_id)                
    console.log("Stopped");
    interval_id = null
})
```