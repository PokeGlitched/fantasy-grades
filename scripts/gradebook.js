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

const assignments = [
    new Assignment("Homework 1", "HW", 10, 10),
    new Assignment("Quiz 1", "Quiz", 9, 10)
]


for (let i = 0; i < assignments.length; i++) {
    let currentAssignment = assignments[i]
    currentAssignment.calculate()
}

console.log(assignments)

function groupCats() {
    
    const groups = {}

    for (let i = 0; i < assignments.length; i++) {
    let currentAssignment = assignments[i]
    let currentCat = currentAssignment.category
        if (groups[currentCat]) {
            groups[currentCat].push(currentAssignment)
        } else {
            groups[currentCat] = []
            groups[currentCat].push(currentAssignment)
        }
    }

    return groups
}

let Assignments1 = groupCats(assignments)

console.log(Assignments1)