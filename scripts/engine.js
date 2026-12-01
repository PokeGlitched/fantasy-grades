let category1 = {
    name: "Tests",
    earned: 9,
    possible: 10,
    weight: 30
}

let category2 = {
    name: "HW",
    earned: 10,
    possible: 0,
    weight: 40
}

let category3 = {
    name: "Lab",
    earned: 0,
    possible: 10,
    weight: 10
}

let category4 = {
    name: "Lab",
    earned: 85,
    possible: 100,
    weight: 20
}

let categories = [
    category1,
    category2,
    category3,
    category4
]

// calculate one individual category

function calculateCategory(category){  
    if (category.possible === 0 || category.weight === 0) {
        return null
    } else {
        return Number((category.earned / category.possible * 100))    
    }
}


// calculate all categories individually

function catProcessor(categories) {
    
    let categoryResults = []
    
    for (let i = 0; i < categories.length; i++) {

    let currentCat = categories[i]
    let categoryPercent = calculateCategory(currentCat)
    
    if (categoryPercent !== null) {
        console.log(`${currentCat.name}: ${categoryPercent}%, Active`)
        categoryResults.push({name: currentCat.name, value: categoryPercent})
    } else {
        console.log(`${currentCat.name}: Inactive`)
        categoryResults.push({name: currentCat.name, value: null})
    }
}

return categoryResults
}

let results = catProcessor(categories)
console.log(results)

// calculate final grade 

function calculateOverall(categories) {
    let weightSum = 0
    let totalWeight = 0
    let totActiveCats = 0

    for (let i = 0; i < categories.length; i++) {
        let currentCat = categories[i]

        if (currentCat.possible === 0) {
            continue
        }

        weightSum += currentCat.weight * (currentCat.earned / currentCat.possible)
        totalWeight += currentCat.weight
        totActiveCats += 1
    }

    if (totalWeight === 0) {
    return "No Active Categories"
    }

    let finalGrade = (weightSum / totalWeight) * 100
    return {
        TAC: totActiveCats,
        TAW: totalWeight,
        fin: finalGrade
    }
}

let final = calculateOverall(categories)
console.log(final)

let visualContent = document.getElementById("gradeVisualContent")
catProcessor(categories)

function makeBarGraph(category) {
    let bar = document.createElement("div")
    bar.className = "categoryBar"

    let catName = document.createElement("p")
    let catPerc = document.createElement("p")

    catName.textContent = category.name
    catPerc.textContent = `${category.value}%`

    let track = document.createElement("div") 
    let fill = document.createElement("div")

    track.className = "barTrack"
    fill.className = "barFill"
    fill.style.width = `${category.value}%`

    track.appendChild(fill)
    bar.appendChild(label, percentage, track)

    return bar
}

function showBars(results) {
    visualContent.innerHTML = ""
    for (let category of results) {
        if (category.value === null) continue
        let bar = makeBarGraph(category)
        visualContent.appendChild(bar)
    }
}

const savedResults = JSON.parse(localStorage.getItem("fantasyGrades")) || [];