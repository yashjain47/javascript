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













