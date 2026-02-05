// MINI PROJECT Calculator in js

let current = "";
let first = null;
let operator = "";

function appendNumber(num) {
    current += num;
    document.getElementById("display").value = current;
}

function setOperation(op) {
    if (current === "") return;

    if (first === null) {
        first = parseFloat(current);
    }

    operator = op;
    current += op; // ⭐ expression display me rahe
    document.getElementById("display").value = current;
}

function calculate() {
    if (operator === "") {
        document.getElementById("display").value = "No Operation";
        return;
    }

    // expression ko operator ke basis pe todna
    let parts = current.split(operator);
    if (parts.length !== 2) {
        document.getElementById("display").value = "Invalid Expression";
        return;
    }

    let a = parseFloat(parts[0]);
    let b = parseFloat(parts[1]);

    let result;

    switch (operator) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                document.getElementById("display").value = "Cannot divide by zero";
                return;
            }
            result = a / b;
            break;
        case '%':
            if (b === 0) {
                document.getElementById("display").value = "Cannot divide by zero";
                return;
            }
            result = a % b;
            break;
        case '^':
            result = Math.pow(a, b);
            break;
        default:
            document.getElementById("display").value = "Invalid Operation";
            return;
    }

    document.getElementById("display").value = result;

    // reset for next calculation
    current = "" + result;
    first = null;
    operator = "";
}

function clearResult() {
    current = "";
    first = null;
    operator = "";
    document.getElementById("display").value = "";
}
