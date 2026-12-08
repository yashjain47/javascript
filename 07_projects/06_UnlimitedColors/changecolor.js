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
