class Assignment {
    constructor(name, category, pointsEarned, pointsPossible) {
        this.name = name
        this.category = category
        this.pointsEarned = pointsEarned
        this.pointsPossible = pointsPossible    
        this.percentage = 0
    }

    calculate() {
        if (this.pointsPossible != 0){
            this.percentage = (this.pointsEarned / this.pointsPossible) * 100
        } else this.percentage = null
    }
}

let assignments = [
]


for (let i = 0; i < assignments.length; i++) {
    let currentAssignment = assignments[i]
    currentAssignment.calculate()
}

console.log(assignments)

function calculateCats(assignment_group) {
    let groups = {}
    let grades = {}

    for (let i = 0; i < assignment_group.length; i++) {
        let currentAssignment = assignment_group[i]
        let currentCat = currentAssignment.category
        if (groups[currentCat]) {
            groups[currentCat].push(currentAssignment)
        } else {
            groups[currentCat] = []
            groups[currentCat].push(currentAssignment)
        }
    }

    for (let i = 0; i < Object.keys(groups).length; i++) {
        
        let currentEarned = 0
        let currentPoss = 0
        let currentCat = Object.keys(groups)[i]
        
        for (let j = 0; j < groups[currentCat].length; j++) {
            let currentAssignment = groups[currentCat][j]
                currentEarned += currentAssignment.pointsEarned
                currentPoss += currentAssignment.pointsPossible
        }

        if (currentPoss != 0) {
            let currentCatTotal = (currentEarned / currentPoss) * 100
            grades[currentCat] = currentCatTotal
        } else {
            grades[currentCat] = null
        }  
    }
    return grades
}

let weights = {
    HW: 20, 
    Lab: 40, 
    Test: 30, 
    Quiz: 10
}

function calculateOverall(results, weights) {
    let totalWeightedGrade = 0
    let totalActiveWeight = 0

    let resultsCats = Object.keys(results)
    let weightsCats = Object.keys(weights)

    if (resultsCats.length != weightsCats.length) {
        console.log("Your category and weight counts don't match up. Please fix them!")
        return
    }

    for (let i = 0; i < resultsCats.length; i++) {
        if (!weightsCats.includes(resultsCats[i])) {
            console.log("A category is missing a weight. Please fix it before running again!")
            return
        }
    }

    for (let i = 0; i < resultsCats.length; i++) {
        let currentCat = resultsCats[i]
        let currentGrade = results[currentCat]
        let currentWeight = weights[currentCat]

        if (currentGrade === null) {
            continue
        }

        totalActiveWeight += currentWeight
        totalWeightedGrade += (currentGrade * currentWeight)
    }

    let overallGrade = 0
    
    if (totalActiveWeight === 0) {
        overallGrade = "NaN"
    } else overallGrade = totalWeightedGrade / totalActiveWeight

    return overallGrade

}


let letters = {
    "A+": 97,
    "A": 92,
    "A-": 90,
    "B+": 87,
    "B": 82,
    "B-": 80,
    "C+": 77,
    "C": 72,
    "C-": 70,
    "D+": 68,
    "D": 66,
    "D-": 65,
    "F": 0
}

function checkLetterGrade(checked) {
    let lettersCats = Object.entries(letters)   
    for (let i = 0; i < lettersCats.length; i++) {
        let currentGrade = lettersCats[i][1]
        if (checked >= currentGrade) {
            return lettersCats[i][0]

        }
    }
    return lettersCats[lettersCats.length - 1][0]
}

function changePercentage(earned, possible, percent, letter) {
    if (Number(possible.value) != 0){
    let e = Number(earned.value)
    let p = Number(possible.value)
    let percentageNumber = (e/p * 100).toFixed(2)
    percent.textContent = `${percentageNumber}%`
    letter.textContent = checkLetterGrade(percentageNumber)
    } else {
        percent.textContent = "--%"
        letter.textContent = "--"
    }
}

let gradeTable = document.getElementById("gradebook")
let addAssignment = document.getElementById("addAssignment")

addAssignment.addEventListener("click", () => {
    let newRow = gradeTable.insertRow()
    // console.log(newRow)

    let assignment = new Assignment("", "HW", 0, 0)
    assignments.push(assignment)

    for (let i = 0; i < 6; i++) {
        let cell = newRow.insertCell()
        if (i === 0) cell.textContent = "HW";
        else if (i === 1) {
            let name = document.createElement("input"); 
            name.type = "text"; name.placeholder = "Assignment Name"; 
            cell.appendChild(name)
            name.addEventListener("input", () => {
                assignment.name = name.value
            })
        }
        else if (i === 2) {
            let pe = document.createElement("input"); pe.type = "number"; 
            pe.placeholder = "Points Earned";
            cell.appendChild(pe)
            pe.addEventListener("input", () => {
                let pointsEarned = newRow.cells[2].children[0]
                let pointsPossible = newRow.cells[3].children[0]
                let percentCell = newRow.cells[4]
                let letterCell = newRow.cells[5]
                changePercentage(pointsEarned, pointsPossible, percentCell, letterCell)
                assignment.pointsEarned = Number(pe.value)
                assignment.calculate()
            })
        }
        else if (i === 3) {
            let pp = document.createElement("input"); pp.type = "number"; 
            pp.min = 0; 
            pp.placeholder = "Points Possible";
            cell.appendChild(pp)
            pp.addEventListener("input", () => {
                let pointsEarned = newRow.cells[2].children[0]
                let pointsPossible = newRow.cells[3].children[0]
                let percentCell = newRow.cells[4]
                let letterCell = newRow.cells[5]
                changePercentage(pointsEarned, pointsPossible, percentCell, letterCell)
                assignment.pointsPossible = Number(pp.value)
                assignment.calculate()
            })
        }
        else if (i === 4) {
            cell.textContent = "--%"
        }
        else if (i === 5) {
            cell.textContent = "--"
        }
        else {
            cell.textContent = "--"
        }
    }
}
)

let overallGradeText = document.getElementById("ovrGrade")
let calcGradebook = document.getElementById("calcGradebook")
let catSum = document.getElementById("catSum")

calcGradebook.addEventListener("click", () => {
    let results = calculateCats(assignments)
    let overall = calculateOverall(results, weights)

    overallGradeText.textContent = `${overall}% (${checkLetterGrade(overall)})`
    
    catSum.innerHTML = ""

    cats_Grouped = Object.entries(results)

    for (let [category, group] of cats_Grouped) {
        let newLine = document.createElement("p")
        newLine.textContent = `${category}: ${group}%`
        catSum.appendChild(newLine)
    }
})

let settingsPopup = document.getElementById("settings")
let openSett = document.getElementById("open")
let closeSett = document.getElementById("close")
let weightChanges = document.getElementById("weightChanges")
let applyChanges = document.getElementById("apply")

openSett.addEventListener("click", () => {
    settingsPopup.classList.remove("hidden")
})

closeSett.addEventListener("click", () => {
    settingsPopup.classList.add("hidden")
})



function weightsInSetts() {
    weightChanges.innerHTML = ""

    Object.entries(weights).forEach(([category, weight]) => {
        let div = document.createElement("div")
        let label = document.createElement("label")
        let input = document.createElement("input")
        input.dataset.category = category


        label.textContent = `${category} Weight: `
        input.type = "number"
        input.value = weight
        input.min = 0

        div.append(label, input)
        weightChanges.appendChild(div)
    })
}

applyChanges.addEventListener("click", () => {
    
    let inputs = weightChanges.querySelectorAll("input")

    inputs.forEach(input => {
        weights[input.dataset.category] = Number(input.value);
    })

    settingsPopup.classList.add("hidden")
})

weightsInSetts()