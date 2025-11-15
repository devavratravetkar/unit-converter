/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputEl = document.getElementById("input")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

conversions()

inputEl.addEventListener('click', function() {
    inputEl.value = ""
    conversions()
})

inputEl.addEventListener('input', function() {
    conversions()
})

convertBtn.addEventListener('click', function() {
    // console.log(input)
    conversions()
})

function conversions() {
    let input = inputEl.value
    
    lengthEl.textContent = `${input} meters = ${(input * 3.28084).toFixed(3)} feet | ${input} feet = ${(input / 3.28084).toFixed(3)} meters`
    volumeEl.textContent = `${input} liters = ${(input * 0.264172).toFixed(3)} gallons | ${input} gallons = ${(input / 0.264172).toFixed(3)} liters`
    massEl.textContent = `${input} kilos = ${(input * 2.20462).toFixed(3)} pounds | ${input} pounds = ${(input / 2.20462).toFixed(3)} kilos`
}