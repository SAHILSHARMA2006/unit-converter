const inputArea = document.getElementById('input-area')
const convertButton = document.getElementById('convert-btn')
const lengthOut = document.getElementById('length-out')
const volumeOut = document.getElementById('volume-out')
const massOut = document.getElementById('mass-out')

convertButton.addEventListener('click', function(){
    const inputValue = Number(inputArea.value)
    const s = inputValue === 1 ? '':'s'
    const foots = inputValue === 1 ? 'foot':'feet' 
    if (inputValue){
    const meter_feet = (inputValue * 3.281).toFixed(3)
    const feet_meter = (inputValue / 3.281).toFixed(3)
    const liters_gallons = (inputValue / 3.785).toFixed(3)
    const gallons_liters = (inputValue * 3.785).toFixed(3)
    const kg_pounds = (inputValue * 2.205).toFixed(3)
    const pounds_kg = (inputValue / 2.205).toFixed(3)
    lengthOut.innerHTML = `<h3>Length (Meter/Feet)</h3><h4>${inputValue} meter${s} = ${meter_feet} ${foots} | ${inputValue} ${foots} = ${feet_meter} meter${s}</h4>`
        volumeOut.innerHTML = `<h3>Volume (Liters/Gallons)</h3><h4>${inputValue} liter${s} = ${liters_gallons} gallon${s} | ${inputValue} gallon${s} = ${gallons_liters} liter${s}</h4>`
        massOut.innerHTML = `<h3>Mass (Kilograms/Pounds)</h3><h4>${inputValue} kilo${s} = ${kg_pounds} pound${s} | ${inputValue} pound${s} = ${pounds_kg} kilo${s}</h4>` }
    else{
        alert('Enter a value')
    }
    })
   
