const form = document.querySelector('form')
form.addEventListener('submit', (e) => {
    e.preventDefault()
    let height = parseInt(document.querySelector('#height').value)
    let weight = parseInt(document.querySelector('#weight').value)
    let results = document.querySelector('#result')

    let output = document.querySelector('#guide')


    if (height === ' ' || height < 0 || height >= 200 || isNaN(height)) {
        results.innerHTML = `please give a valid height`
    } else if (weight === ' ' || weight < 0 || isNaN(weight)) {
        results.innerHTML = `please give a valid weight`

    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2)
        results.innerHTML = ` <span> <h1>your BMI is :- ${bmi}</h1></span>`
        if (bmi < 18.6) {
            output.innerHTML = "you are under weight"
        } else if (bmi > 18.6 && bmi <= 24.9) {
            output.innerHTML = 'your bmi is normal range'
        } else if (bmi > 24.9) {
            output.innerHTML = 'you are over weighted'
        }
         
    }




})



