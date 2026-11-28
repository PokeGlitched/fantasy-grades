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
        }
    }
}

assignments = [
    new Assignment("Homework 1", "HW", 10, 10),
    new Assignment("Quiz 1", "Quiz", 9, 10)
]

assignments[0].calculate()
console.log(assignments[0])
