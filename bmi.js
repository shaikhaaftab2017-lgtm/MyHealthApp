let height = document.getElementById('height')
let weight = document.getElementById('weight')
let calculate = document.getElementById('calculate')
let clear = document.getElementById('clear')
let goal = document.getElementById('goal')
let level = document.getElementById('level')
let region = document.getElementById('region')
let week = document.getElementById('week')
let container = document.querySelector('.container')
let result = document.querySelector('.result')
let bmiResult = document.querySelector('.bmiResult')


calculate.addEventListener('click', function () {
    // console.log('clicked')
    let heightCM = parseFloat(height.value)
    let kg = parseFloat(weight.value)
    if (isNaN(heightCM) || isNaN(kg)) {
        alert('enter valid inputs')
        return;
    }

    if (goal.value === "" || level.value === "" || region.value === "" || week.value === "") {
        alert('Unselected values')
        return;
    }
    if (heightCM <= 0 || kg <= 0) {
        alert('Values must be positive')
        return;
    }

    let heightM = heightCM / 100;
    console.log(heightM)
    let bmi = kg / (heightM * heightM)
    let bmiDisplay;
    bmiDisplay = bmi.toFixed(2)

    let status = "";
    const UNDERWEIGHT = 18.5;
    const NORMAL = 25;
    const OVERWEIGHT = 30;
    if (bmi < UNDERWEIGHT) {
        // console.log('perfect weight')
        status = 'Underweight';
        console.log(bmiDisplay, status)
        // bmiResult.style.color = 'orange'
        // bmiResult.textContent = "Your BMI is: "
        // bmiResult.append(bmiDisplay)
    }
    else if (bmi < NORMAL) {
        status = 'Normal';
        // console.log(bmiDisplay, status)
        // bmiResult.style.color = 'green'
        // bmiResult.textContent = "Your BMI is: "
        // bmiResult.append(bmiDisplay)
    }
    else if (bmi < OVERWEIGHT) {
        status = 'Overweight';
        // console.log(bmiDisplay, status)
        // bmiResult.style.color = 'orange'
        // bmiResult.append(bmiDisplay)
    }
    else {
        status = 'Obese'
        // console.log(bmiDisplay, status)
        // bmiResult.style.color = 'red'
        // bmiResult.append(bmiDisplay)
    }


    let date = new Date().toLocaleDateString();
    let time = new Date().toLocaleTimeString();
    let userData = localStorage.getItem('healthInfo');
    if (userData) {
        userData = JSON.parse(userData);
    } else {
        userData = [];
    }

    userData.push({
        date: date,
        time: time,
        bmi: bmiDisplay,
        status: status,
        height: height.value,
        weight: weight.value,
        goal: goal.value,
        level: level.value
    })
    localStorage.setItem('healthInfo', JSON.stringify(userData))

    window.location.href = "../History/history.html"
    // let printData = JSON.parse(savedData)


    // console.log('your bmi is : ', printData[0].bmi)
    // console.log('you are : ', printData[0].status)
    // console.log(goal.value)
    // console.log(level.value)
    // console.log(region.value)
    // console.log(week.value)


    // bmiResult.textContent = `Your BMI is calculated click on NEXT.`

    // console.log(bmi)

    // console.log()
    height.value = "";
    weight.value = "";
    goal.value = "";
    level.value = "";
    week.value = "";
    region.value = ""

})

clear.addEventListener('click', function () {
    height.value = "";
    weight.value = "";
    goal.value = "";
    level.value = "";
    week.value = "";
    region.value = ""
    // bmiResult.textContent = ""
})
