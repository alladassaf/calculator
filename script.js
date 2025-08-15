const display = document.querySelector(".display")
const numContainer = document.querySelector(".num_container")
const nums = numContainer.querySelectorAll(".num")
const topEl = display.querySelector(".top")
const bottomEl = display.querySelector(".bottom")

let result = null

// console.log(topEl.textContent.split("").includes("8"))

nums.forEach(num => {
    num.addEventListener("click", () => {addNum(num)})
})

function addNum(num) {
    
    if (num.classList.contains("operation")) {
        
        
        if ((num.classList.contains("operation") && bottomEl.textContent == "") || (num.classList.contains("operation") && bottomEl.textContent == ".")) {
            return
        }
        
        if (num.classList.contains("operation") && (topEl.textContent.split("").includes("+") || topEl.textContent.split("").includes("-") || topEl.textContent.split("").includes("/") || topEl.textContent.split("").includes("*"))) {
            return
        }

        if (topEl.textContent.split("").includes("=")) {
            return
        }
        
        moveText(num, bottomEl, topEl)
    } else if (num.classList.contains("calc")) {
        
        if (bottomEl.textContent == "" || topEl.textContent.split("").includes("=")) {
            return
        }
        
        moveText(num, bottomEl, topEl)
        calculate(num, bottomEl)
        
    } else if (num.classList.contains("delete")) {

        if (result != null) {
            clearScreen()
        }

        if (bottomEl.textContent != "") {
            eraseOper(bottomEl)
        }

        
        
    } else if (num.classList.contains("erase")) {
        
        clearScreen()
        
        
        
    } else {
        if (num.textContent == "." && bottomEl.textContent.split("").includes(".")) {
            return
        }

        if (result != null) {
            return
        }

        if (topEl.textContent.split("").includes("=")) {
            return
        }
        
        bottomEl.append(num.textContent)
        console.log(num.textContent)
    }
    
}

function moveText(num, bottom, top) {

    top.append(`${bottom.textContent} ${num.textContent} `)
    bottom.textContent = ""
    
}

function eraseOper(bottomEl) {
    const chars = bottomEl.textContent.split("")

    chars.pop()
    const attachStr = chars.join("")

    bottomEl.textContent = attachStr

}

function calculate(num, bottom) {
    const equation = topEl.textContent.substring(0, topEl.textContent.indexOf("=") - 1)
    const firstNum = parseInt(equation.substring(0, equation.indexOf(" ")))
    const secondNum = parseInt(equation.substring(equation.indexOf(" ", equation.indexOf(" ") + 1)))
    const operStr = equation.substring(equation.indexOf(" ") + 1, equation.indexOf(" ", equation.indexOf(" ", equation.indexOf(" ") + 1)))
    
    console.log(`TYPE: ${typeof equation} EQUATION: ${equation}`)
    console.log(`${typeof firstNum}: ${firstNum}`)
    console.log(`${typeof secondNum}: ${secondNum}`)
    console.log(`${typeof operStr}: ${operStr}`)

    if (result != null) {
        return
    }
    
    
    switch(operStr) {
        case "+":
            result = firstNum + secondNum
        break
        case "-":
            result = firstNum - secondNum
        break
        case "*":
            result = firstNum * secondNum
        break
        case "/":
            result = firstNum / secondNum
        break

    }

    bottom.textContent = result

}

function clearScreen() {
    topEl.textContent = ""
    bottomEl.textContent = ""
    result = null
}


