const calcButtons = document.querySelector(".button-container");
const result = document.getElementById("result");

let total = "";
let firstNumber = "";
let secondNumber = "";
let operator = null;
let waitingSecondValue = false;

function calcResult(operator) {
    switch (operator) {
        case "+":
            total = Number(firstNumber) + Number(secondNumber);
            break;
        case "-":
            total = Number(firstNumber) - Number(secondNumber);
            break;
        case "x":
            total = Number(firstNumber) * Number(secondNumber);
            break;
        case "/":
            total = Number(firstNumber) / Number(secondNumber);
            break;
    }
}

function calcDisplay(e, value) {
    if (e.target.classList.contains("number")) {
        if (!waitingSecondValue) {
            firstNumber += value;
            result.value = firstNumber;
        } else {
            secondNumber += value;
            result.value = secondNumber;
        }
    } else if (e.target.classList.contains("operator")) {
        if (firstNumber !== "") {
            operator = value;
            waitingSecondValue = true;
        }
    } else if (e.target.id === "equal") {
        if (firstNumber !== "" && secondNumber !== "" && operator !== null) {
            calcResult(operator);
            result.value = total;
            firstNumber = String(total);
            secondNumber = "";
            operator = null;
            waitingSecondValue = false;
        }
    } else if (e.target.id === "clear") {
        result.value = "";
        total = "";
        firstNumber = "";
        secondNumber = "";
        operator = null;
        waitingSecondValue = false;
    }
}

calcButtons.addEventListener("click", (e) => {
    const value = e.target.textContent;
    calcDisplay(e, value);
});
