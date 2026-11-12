let age = document.getElementById("age")
let results = document.getElementById("results")
let rn = Math.floor(Math.random() * 22) + 1
let arr= [rn]
let isValid = false

function limit(){
    for(let i = 0; i < 3; i++){
        if(age.value == arr[i]){
            results.textContent = "You guessed it right"
            isValid = true // set isValid to true if the guess is correct
            break // exit the loop if the guess is correct
        }else if(age.value != arr[i] && isValid == false){
            results.textContent = "Not Correct, try again"
        }else if(arr.length > 3){
            results.textContent = "You have exceeded the limit"
        }
    }
}

function condition(){
    if(age.value < 1 || age.value > 22){
        results.textContent = "Number out of range"
        isValid = false
    }else if(age.value === ""){
        results.textContent = "Null value"
    }
}

let btn = document.getElementById("btn")
btn.addEventListener("click", function(){
    condition()
    limit()
})
