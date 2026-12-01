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

let assignments = []

for (let i = 0; i < assignments.length; i++) {
    let currentAssignment = assignments[i]
    currentAssignment.calculate()
}

let weights = {
    HW: 20, 
    Lab: 40, 
    Test: 30, 
    Quiz: 10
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
            grades[currentCat] = [currentEarned, currentPoss, currentCatTotal]
        } else {
            grades[currentCat] = null
        }  
    }
    return grades
}

let results = calculateCats(assignments)
localStorage.setItem("fantasyGrades", JSON.stringify(results))

function calculateOverall(results, weights) {
    let totalWeightedGrade = 0
    let totalActiveWeight = 0

    for (let category in weights) {
        let currentResult = results[category]
        let currentWeight = weights[category]
        
        if (currentResult === null || currentResult === undefined) continue
        if (currentWeight <= 0) continue

        let currentGrade = currentResult[2]

        totalActiveWeight += currentWeight
        totalWeightedGrade += (currentGrade * currentWeight)
    }

    if (totalActiveWeight === 0) return 0

    return totalWeightedGrade / totalActiveWeight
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

// #region --- DOM Elements ---
let gradeTable = document.getElementById("gradebook")
let addAssignment = document.getElementById("addAssignment")
let overallGradeText = document.getElementById("ovrGrade")
let calcGradebook = document.getElementById("calcGradebook")
let catSum = document.getElementById("catSum")
let settingsPopup = document.getElementById("settings")
let openSett = document.getElementById("open")
let closeSett = document.getElementById("close")
let weightChanges = document.getElementById("weightChanges")
let applyChanges = document.getElementById("apply")
let newCat = document.getElementById("newCat")
let newCatWeight = document.getElementById("newCatWeight")
let addCatBtn = document.getElementById("addCat")
// #endregion

function populateDropdown(dropdown) {
    for (let i = 0; i < Object.keys(weights).length; i++) {
        let currentCat = Object.keys(weights)[i]
        let currentOption = document.createElement("option")
        currentOption.textContent = `${currentCat}`
        currentOption.value = `${currentCat}`
        dropdown.appendChild(currentOption)
    }
}

function refreshDropdowns() {
    let dropdowns = gradeTable.querySelectorAll("select")
    
    for (let dropdownx of dropdowns) {
        let selectedCat = dropdownx.value
        
        dropdownx.innerHTML = ""
        populateDropdown(dropdownx)

        if (selectedCat in weights) {
            dropdownx.value = selectedCat
        } else {
            dropdownx.value = Object.keys(weights)[0]
        }
    }
}

addAssignment.addEventListener("click", () => {
    let newRow = gradeTable.insertRow()
    // console.log(newRow)

    let assignment = new Assignment("", "HW", 0, 0)
    assignments.push(assignment)
    assignment.row = newRow

    for (let i = 0; i < 7; i++) {
        let cell = newRow.insertCell()
        if (i === 0) {
            let catSelect = document.createElement("select")
            populateDropdown(catSelect)
            catSelect.addEventListener("change", () => {
                assignment.category = catSelect.value
            })
            cell.appendChild(catSelect)
        }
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
        else if (i === 6) {
            let delBtn = document.createElement("span")
            delBtn.textContent = "X"
            delBtn.classList.add("delBtn")
            delBtn.addEventListener("click", () => {
                assignments.splice(assignments.indexOf(assignment), 1)
                newRow.remove()
            })
            cell.appendChild(delBtn)
        }
        else {
            cell.textContent = "--"
        }
    }
}
)

calcGradebook.addEventListener("click", () => {
    results = calculateCats(assignments)
    localStorage.setItem("fantasyGrades", JSON.stringify(results))
    let overall = calculateOverall(results, weights)

    overallGradeText.textContent = `${(overall).toFixed(2)}% (${checkLetterGrade(overall)})`
    
    catSum.innerHTML = ""

    let cats_Grouped = Object.entries(results)

    for (let [category, group] of cats_Grouped) {
        let newLine = document.createElement("p")
        
        if (group != null) newLine.textContent = `${category}: ${(group[2]).toFixed(2)}% (${group[0]} / ${group[1]})`; else newLine.textContent = `${category}: Inactive (no graded assignments)`
        catSum.appendChild(newLine)
    }
})

openSett.addEventListener("click", () => {
    settingsPopup.classList.remove("hidden")
})

closeSett.addEventListener("click", () => {
    settingsPopup.classList.add("hidden")
})

applyChanges.addEventListener("click", () => {
    
    let inputs = weightChanges.querySelectorAll("input")

    inputs.forEach(input => {
        weights[input.dataset.category] = Number(input.value);
    })

    settingsPopup.classList.add("hidden")
})

function weightsInSetts() {
    weightChanges.innerHTML = ""

    Object.entries(weights).forEach(([category, weight]) => {
        let div = document.createElement("div")
        let span = document.createElement("span")
        span.classList.add("categoryName")
        span.dataset.category = category

        span.addEventListener("click", () => {
            let category = span.dataset.category
            assignments = assignments.filter(assignment => {
                if (assignment.category === category) {
                    assignment.row.remove()
                    return false
                }
                return true
            })
            delete weights[category]
            refreshDropdowns()
            weightsInSetts()
        })

        let input = document.createElement("input")
        input.dataset.category = category

        span.textContent = `${category} Weight: `
        input.type = "number"
        input.value = weight
        input.min = 0

        div.append(span, input)
        weightChanges.appendChild(div)
    })
}
weightsInSetts()

addCatBtn.addEventListener("click", () => {
    let newCatName = newCat.value.trim()
    let newCatValue = Number(newCatWeight.value)

    if (newCatName && newCatWeight.value !== "") {
        if (!(newCatName in weights)) {
            weights[newCatName] = newCatValue
        }
    }
    refreshDropdowns()
    weightsInSetts()
})