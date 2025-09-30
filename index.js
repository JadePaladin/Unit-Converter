/*
Conversion rates
1 meter = 3.28084 feet
1 liter = 0.264172 gallon
1 kilogram = 2.20462 pound
*/

const convertBtn = document.getElementById("convert-btn")
let m2F = document.getElementById("m2f")
let l2G = document.getElementById("l2g")
let k2P = document.getElementById("k2p")
let inputVal = document.getElementById("input-box")


convertBtn.addEventListener("click", function(){
    console.log("convert button clicked") // tests the button's functionality
    render()
})

function render(){
    meter2FT()   // converts inputVal for the meters-2-feet and back
    liters2Gal() // converts inputVal for the liters-2-gallons and back
    kilos2Lbs()  // converts inputVal for the kilos-2-pounds and back
}

function meter2FT(){
    // converts inputVal for the meters-2-feet and back
    m2F.textContent = `${inputVal.value * 1} meters = ${(inputVal.value * 3.28084).toFixed(3)} feet | ${inputVal.value * 1} feet = ${(inputVal.value / 3.28084).toFixed(3)}`
}

function liters2Gal(){
    // converts inputVal for the liters-2-gallons and back
    l2G.textContent = `${inputVal.value * 1} liters = ${(inputVal.value * 0.264172).toFixed(3)} gallons | ${inputVal.value * 1} gallons = ${(inputVal.value / 0.264172).toFixed(3)} liters`
}

function kilos2Lbs(){
    // converts inputVal for the kilos-2-pounds and back
    k2P.textContent = `${inputVal.value * 1} kilos = ${(inputVal.value * 2.20462).toFixed(3)} pounds | ${inputVal.value * 1} pounds = ${(inputVal.value / 2.20462).toFixed(3)} kilos`
}



// Currently working on implementing a dark-mode toggle button
function darkMode() {
  var element = document.body;
  element.classList.toggle("dark-mode");
}