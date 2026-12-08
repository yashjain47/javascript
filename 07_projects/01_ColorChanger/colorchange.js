console.log("Yash Jain")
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