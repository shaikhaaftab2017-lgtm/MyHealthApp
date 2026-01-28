let container = document.querySelector('.container');
let heading = document.querySelector('.heading');
let historyTable = document.querySelector('.historyTable')
let row = document.querySelector('.row')
// let card = document.querySelector('.card')
let userHistory = localStorage.getItem('healthInfo');
let tableData = JSON.parse(userHistory)  || [];
if (tableData.length === 0) {
    
    historyTable.style.display = "none"
    heading.innerHTML = 'No History'
    container.append(heading)


} else {
    tableData.slice().reverse().forEach(element => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${element.date}</td>
            <td>${element.time}</td>
            <td>${element.bmi}</td>
            <td>${element.status}</td>
            <td>${element.goal}</td>
            <td>${element.level}</td>
        `
        row.append(tr)
        // row.append(tr)
        console.log(element.bmi)
        console.log(element.goal)
    });
}