let display = document.querySelector(".display")
let currentInput = ""
let currentOperator = ""

function appendNumber(value) {
    currentInput += value
    display.value = currentInput
}

function appendOperator(operator) {
    if (currentInput === "" && operator !== ".") return
    currentInput += operator
    display.value = currentInput
}

function calculate() {
    try {
        let result = eval(currentInput)
        if (!Number.isInteger(result)) {
            result = result.toFixed(2)
        }
        currentInput = result
        display.value = currentInput
    } catch (error) {
        display.value = "Error"
        currentInput = ""
    }
}

function clearDisplay() {
    currentInput = ""
    display.value = ""
}
