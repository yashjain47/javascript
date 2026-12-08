console.log("Yash Jain");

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

